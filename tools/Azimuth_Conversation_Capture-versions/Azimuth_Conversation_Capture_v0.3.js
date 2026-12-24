(() => {
  "use strict";

  // ============================================================
  // AZIMUTH CONVERSATION CAPTURE
  // Version: 0.3.0
  // ============================================================

  const VERSION = "0.3.0";

  const CONFIG = {
    scrollSelector: ".thread-scroll-container",
    stepRatio: 0.75,
    waitMs: 650,
    boundaryRetries: 4,
    maxStepsPerDirection: 2500,
    maxVerificationPasses: 2,
    maxNoGrowthRetries: 5,
    scrollSettleTolerance: 3,
    restoreScrollPosition: true
  };

  const startedAt = new Date().toISOString();

  const messages = new Map();
  const excludedMessages = new Map();
  const imageRecords = new Map();
  const linkRecords = new Map();

  const warnings = [];
  const traversalPasses = [];

  let duplicateMessageCount = 0;
  let updatedMessageCount = 0;
  let missingTranscriptKeyCount = 0;
  let unclassifiedRoleCount = 0;
  let orderConflictCount = 0;

  let sequenceCounter = 0;
  let verificationPasses = 0;
  let newMessagesOnFinalPass = 0;

  let scrollElement = null;

  const initialScrollState = {
    scrollTop: 0,
    scrollHeight: 0,
    clientHeight: 0
  };

  const traversalScrollState = {
    finalScrollTop: 0,
    finalScrollHeight: 0,
    finalClientHeight: 0,
    maxScrollTop: 0
  };

  const restoredScrollState = {
    restoredScrollTop: null
  };

  // ------------------------------------------------------------
  // UTILITIES
  // ------------------------------------------------------------

  const sleep = ms =>
    new Promise(resolve => setTimeout(resolve, ms));

  const now = () => new Date().toISOString();

  const safeText = element => {
    if (!element) return "";

    try {
      return (element.innerText || element.textContent || "")
        .replace(/\u00a0/g, " ")
        .trim();
    } catch {
      return "";
    }
  };

  const safeAttribute = (element, name) => {
    try {
      return element?.getAttribute(name) || null;
    } catch {
      return null;
    }
  };

  const hashString = value => {
    let hash = 0;

    for (let i = 0; i < value.length; i++) {
      hash = ((hash << 5) - hash) + value.charCodeAt(i);
      hash |= 0;
    }

    return `fallback-${Math.abs(hash)}`;
  };

  const downloadFile = (filename, content, mimeType) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);

    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;

    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();

    setTimeout(() => URL.revokeObjectURL(url), 5000);
  };

  const csvEscape = value => {
    if (value === null || value === undefined) return "";

    const text = String(value);
    return `"${text.replace(/"/g, '""')}"`;
  };

  const toCSV = (headers, rows) => {
    return [
      headers.map(csvEscape).join(","),
      ...rows.map(row => headers.map(h => csvEscape(row[h])).join(","))
    ].join("\n");
  };

  // ------------------------------------------------------------
  // SCROLL CONTAINER
  // ------------------------------------------------------------

  function findScrollContainer() {
    const preferred = document.querySelector(CONFIG.scrollSelector);

    if (preferred && preferred.scrollHeight > preferred.clientHeight) {
      return preferred;
    }

    const candidates = [...document.querySelectorAll("*")]
      .filter(element => {
        const style = getComputedStyle(element);

        const scrollable =
          ["auto", "scroll"].includes(style.overflowY) &&
          element.scrollHeight > element.clientHeight + 100;

        return scrollable;
      })
      .sort((a, b) => b.scrollHeight - a.scrollHeight);

    return candidates[0] || null;
  }

  function getMaxScrollTop() {
    if (!scrollElement) return 0;

    return Math.max(
      0,
      scrollElement.scrollHeight - scrollElement.clientHeight
    );
  }

  async function moveScroll(position) {
    scrollElement.scrollTo({
      top: position,
      behavior: "instant"
    });

    await sleep(CONFIG.waitMs);
  }

  // ------------------------------------------------------------
  // MESSAGE IDENTIFICATION
  // ------------------------------------------------------------

  function getTranscriptKey(element) {
    return safeAttribute(element, "data-transcript-key");
  }

  function getTurnKey(element) {
    const ownKey = safeAttribute(element, "data-turn-key");

    if (ownKey) return ownKey;

    const parent = element.closest("[data-virtualized-turn]");

    return safeAttribute(parent, "data-turn-key");
  }

  function getRole(element) {
    return safeAttribute(element, "data-conversation-role");
  }

  function getMessageId(element, role, text, turnKey) {
    const transcriptKey = getTranscriptKey(element);

    if (transcriptKey) {
      return {
        id: transcriptKey,
        hasStrongId: true
      };
    }

    missingTranscriptKeyCount++;

    const fallbackSource = [
      role || "unknown",
      turnKey || "no-turn",
      text
    ].join("|");

    return {
      id: hashString(fallbackSource),
      hasStrongId: false
    };
  }

  function isExcludedMessage(element, transcriptKey, role) {
    const key = transcriptKey || "";

    return (
      key.startsWith("chatgpt-reasoning-group-") ||
      (!role && key.startsWith("chatgpt-reasoning-group-"))
    );
  }

  // ------------------------------------------------------------
  // IMAGE CAPTURE
  // ------------------------------------------------------------

  function captureImages(messageElement, messageId) {
    const images = [...messageElement.querySelectorAll("img")];

    const captured = [];

    images.forEach((img, index) => {
      const src = img.currentSrc || img.src || null;
      const rawSrc = safeAttribute(img, "src");

      const imageKey = [
        messageId,
        index,
        src || rawSrc || "no-src"
      ].join("|");

      const record = {
        id: imageKey,
        messageId,
        imageIndex: index,
        src,
        rawSrc,
        alt: safeAttribute(img, "alt"),
        title: safeAttribute(img, "title"),
        naturalWidth: img.naturalWidth || 0,
        naturalHeight: img.naturalHeight || 0,
        renderedWidth: Math.round(img.getBoundingClientRect().width),
        renderedHeight: Math.round(img.getBoundingClientRect().height),
        complete: Boolean(img.complete),
        loading: safeAttribute(img, "loading"),
        outerHTML: img.outerHTML,
        firstSeenAt: now(),
        lastSeenAt: now(),
        observations: 1
      };

      const previous = imageRecords.get(imageKey);

      if (previous) {
        previous.lastSeenAt = now();
        previous.observations++;

        // Atualiza os dados quando a imagem termina de carregar.
        if (
          record.naturalWidth > previous.naturalWidth ||
          record.naturalHeight > previous.naturalHeight ||
          (record.src && record.src !== previous.src)
        ) {
          Object.assign(previous, {
            src: record.src || previous.src,
            rawSrc: record.rawSrc || previous.rawSrc,
            naturalWidth: Math.max(
              previous.naturalWidth,
              record.naturalWidth
            ),
            naturalHeight: Math.max(
              previous.naturalHeight,
              record.naturalHeight
            ),
            renderedWidth: record.renderedWidth,
            renderedHeight: record.renderedHeight,
            complete: record.complete,
            outerHTML: record.outerHTML
          });
        }

        captured.push(previous);
      } else {
        imageRecords.set(imageKey, record);
        captured.push(record);
      }
    });

    return captured;
  }

  // ------------------------------------------------------------
  // LINK CAPTURE
  // ------------------------------------------------------------

  function captureLinks(messageElement, messageId) {
    const anchors = [...messageElement.querySelectorAll("a[href]")];

    const captured = [];

    anchors.forEach((anchor, index) => {
      const href = anchor.href || safeAttribute(anchor, "href");

      if (!href) return;

      const linkKey = `${messageId}|${index}|${href}`;

      const record = {
        id: linkKey,
        messageId,
        linkIndex: index,
        href,
        text: safeText(anchor),
        title: safeAttribute(anchor, "title"),
        firstSeenAt: now(),
        lastSeenAt: now(),
        observations: 1
      };

      const previous = linkRecords.get(linkKey);

      if (previous) {
        previous.lastSeenAt = now();
        previous.observations++;

        if (record.text.length > previous.text.length) {
          previous.text = record.text;
        }

        captured.push(previous);
      } else {
        linkRecords.set(linkKey, record);
        captured.push(record);
      }
    });

    return captured;
  }

  // ------------------------------------------------------------
  // MESSAGE CAPTURE
  // ------------------------------------------------------------

  function captureVisibleMessages(direction, passNumber) {
    const turns = [
      ...document.querySelectorAll("[data-virtualized-turn]")
    ];

    const snapshotKeys = [];

    let added = 0;
    let updated = 0;

    turns.forEach(turn => {
      const transcripts = [
        ...turn.querySelectorAll("[data-transcript-key]")
      ];

      transcripts.forEach(element => {
        const transcriptKey = getTranscriptKey(element);
        const role = getRole(element);
        const turnKey = getTurnKey(element);
        const text = safeText(element);

        if (!text && !element.querySelector("img, a")) return;

        const identity = getMessageId(
          element,
          role,
          text,
          turnKey
        );

        const messageId = identity.id;

        if (isExcludedMessage(element, transcriptKey, role)) {
          if (!excludedMessages.has(messageId)) {
            excludedMessages.set(messageId, {
              id: messageId,
              transcriptKey,
              turnKey,
              role,
              text,
              firstSeenAt: now(),
              lastSeenAt: now()
            });
          }

          return;
        }

        if (!role) {
          unclassifiedRoleCount++;
          warnings.push(
            `Mensagem sem papel identificado: ${messageId}`
          );
        }

        if (!identity.hasStrongId) {
          warnings.push(
            `Mensagem sem data-transcript-key: ${messageId}`
          );
        }

        if (!["user", "assistant"].includes(role)) {
          warnings.push(
            `Papel não reconhecido (${role || "null"}): ${messageId}`
          );
        }

        snapshotKeys.push(messageId);

        const images = captureImages(element, messageId);
        const links = captureLinks(element, messageId);

        const previous = messages.get(messageId);

        if (previous) {
          duplicateMessageCount++;

          previous.lastSeenAt = now();
          previous.observations++;

          let wasUpdated = false;

          if (text.length > previous.text.length) {
            previous.text = text;
            wasUpdated = true;
          }

          if (images.length > previous.images.length) {
            previous.images = images;
            wasUpdated = true;
          }

          if (links.length > previous.links.length) {
            previous.links = links;
            wasUpdated = true;
          }

          if (wasUpdated) {
            updated++;
            updatedMessageCount++;
            previous.updatedAt = now();
          }
        } else {
          const record = {
            id: messageId,
            transcriptKey,
            turnKey,
            role,
            sequence: ++sequenceCounter,
            firstSeenDirection: direction,
            firstSeenAt: now(),
            lastSeenAt: now(),
            observations: 1,
            text,
            images,
            links,
            hasStrongId: identity.hasStrongId
          };

          messages.set(messageId, record);
          added++;
        }
      });
    });

    return {
      added,
      updated,
      snapshotKeys,
      timestamp: now(),
      direction,
      passNumber
    };
  }

  // ------------------------------------------------------------
  // TRAVERSAL
  // ------------------------------------------------------------

  async function traverse(direction, passNumber) {
    const isUp = direction === "up";

    let steps = 0;
    let stableCount = 0;
    let noGrowthCount = 0;
    let boundaryReached = false;

    let addedTotal = 0;
    let updatedTotal = 0;

    let previousPosition = null;

    const startPosition = scrollElement.scrollTop;

    if (isUp) {
      await moveScroll(0);
    } else {
      await moveScroll(getMaxScrollTop());
    }

    while (steps < CONFIG.maxStepsPerDirection) {
      const capture = captureVisibleMessages(direction, passNumber);

      addedTotal += capture.added;
      updatedTotal += capture.updated;

      const currentPosition = scrollElement.scrollTop;
      const maxPosition = getMaxScrollTop();

      const atBoundary = isUp
        ? currentPosition <= CONFIG.scrollSettleTolerance
        : currentPosition >= maxPosition - CONFIG.scrollSettleTolerance;

      if (capture.added > 0) {
        noGrowthCount = 0;
      } else {
        noGrowthCount++;
      }

      if (atBoundary) {
        stableCount++;
      } else {
        stableCount = 0;
      }

      if (stableCount >= CONFIG.boundaryRetries) {
        boundaryReached = true;
        break;
      }

      if (noGrowthCount >= CONFIG.maxNoGrowthRetries && atBoundary) {
        boundaryReached = true;
        break;
      }

      if (
        previousPosition !== null &&
        Math.abs(currentPosition - previousPosition) <=
          CONFIG.scrollSettleTolerance &&
        !atBoundary
      ) {
        warnings.push(
          `Rolagem sem progresso na direção ${direction}, passagem ${passNumber}.`
        );

        break;
      }

      previousPosition = currentPosition;

      const distance = Math.max(
        200,
        scrollElement.clientHeight * CONFIG.stepRatio
      );

      const nextPosition = isUp
        ? Math.max(0, currentPosition - distance)
        : Math.min(maxPosition, currentPosition + distance);

      await moveScroll(nextPosition);

      steps++;
    }

    // Captura adicional na posição final desta passagem.
    const finalCapture = captureVisibleMessages(direction, passNumber);

    addedTotal += finalCapture.added;
    updatedTotal += finalCapture.updated;

    const result = {
      direction,
      passNumber,
      startPosition,
      endPosition: scrollElement.scrollTop,
      steps,
      addedMessages: addedTotal,
      updatedMessages: updatedTotal,
      boundaryReached,
      stableCount,
      noGrowthCount,
      timestamp: now()
    };

    traversalPasses.push(result);

    return result;
  }

  // ------------------------------------------------------------
  // CHRONOLOGICAL ORDER
  // ------------------------------------------------------------

  function calculateChronologicalOrder() {
    const nodes = new Set(messages.keys());
    const edges = new Map();

    nodes.forEach(id => edges.set(id, new Set()));

    // Cada snapshot registra a ordem DOM observada.
    // Relações repetidas são consolidadas.
    const snapshots = traversalPasses
      .map(pass => pass.snapshotKeys || [])
      .filter(snapshot => snapshot.length > 1);

    // A ordem DOM de cada captura é coletada durante a execução
    // em orderSnapshots, abaixo.
    orderSnapshots.forEach(snapshot => {
      const keys = snapshot.keys.filter(key => nodes.has(key));

      for (let i = 0; i < keys.length - 1; i++) {
        if (keys[i] !== keys[i + 1]) {
          edges.get(keys[i]).add(keys[i + 1]);
        }
      }
    });

    const indegree = new Map();

    nodes.forEach(id => indegree.set(id, 0));

    edges.forEach(targets => {
      targets.forEach(target => {
        indegree.set(target, (indegree.get(target) || 0) + 1);
      });
    });

    const queue = [];

    indegree.forEach((degree, id) => {
      if (degree === 0) queue.push(id);
    });

    // Critério de desempate: primeira sequência de descoberta.
    queue.sort((a, b) =>
      messages.get(a).sequence - messages.get(b).sequence
    );

    const ordered = [];

    while (queue.length > 0) {
      const current = queue.shift();
      ordered.push(current);

      edges.get(current).forEach(target => {
        const nextDegree = indegree.get(target) - 1;
        indegree.set(target, nextDegree);

        if (nextDegree === 0) {
          queue.push(target);

          queue.sort((a, b) =>
            messages.get(a).sequence - messages.get(b).sequence
          );
        }
      });
    }

    orderConflictCount = nodes.size - ordered.length;

    if (orderConflictCount > 0) {
      warnings.push(
        `Conflito na ordenação cronológica: ${orderConflictCount} mensagens não puderam ser ordenadas pelas relações observadas.`
      );

      const remaining = [...nodes].filter(id => !ordered.includes(id));

      remaining.sort((a, b) =>
        messages.get(a).sequence - messages.get(b).sequence
      );

      ordered.push(...remaining);
    }

    return ordered;
  }

  const orderSnapshots = [];

  // ------------------------------------------------------------
  // CAPTURE WRAPPER
  // ------------------------------------------------------------

  const originalCaptureVisibleMessages = captureVisibleMessages;

  // Preserva snapshots de ordem DOM para a ordenação cronológica.
  captureVisibleMessages = function(direction, passNumber) {
    const result = originalCaptureVisibleMessages(direction, passNumber);

    if (result.snapshotKeys.length > 0) {
      orderSnapshots.push({
        direction,
        passNumber,
        timestamp: result.timestamp,
        keys: result.snapshotKeys
      });
    }

    return result;
  };

  // ------------------------------------------------------------
  // MAIN
  // ------------------------------------------------------------

  async function main() {
    const sectionNumber = prompt(
      "Número da seção ou módulo a capturar:"
    );

    if (sectionNumber === null) return;

    const sectionTitle = prompt(
      "Título da seção ou módulo:"
    );

    if (sectionTitle === null) return;

    scrollElement = findScrollContainer();

    if (!scrollElement) {
      alert(
        "Não foi possível localizar o contêiner de rolagem da conversa."
      );
      return;
    }

    initialScrollState.scrollTop = scrollElement.scrollTop;
    initialScrollState.scrollHeight = scrollElement.scrollHeight;
    initialScrollState.clientHeight = scrollElement.clientHeight;

    console.log(
      `[Azimuth Capture ${VERSION}] Iniciando captura...`
    );

    console.log("Contêiner:", scrollElement);
    console.log("Posição inicial:", initialScrollState);

    try {
      // Primeira varredura: topo e depois final.
      console.log("Passagem inicial: subindo até o início.");

      await traverse("up", 0);

      console.log("Passagem inicial: descendo até o final.");

      await traverse("down", 0);

      // Passagens de verificação.
      for (
        let pass = 1;
        pass <= CONFIG.maxVerificationPasses;
        pass++
      ) {
        verificationPasses = pass;

        const before = messages.size;

        console.log(
          `Verificação ${pass}: subindo até o início.`
        );

        await traverse("up", pass);

        console.log(
          `Verificação ${pass}: descendo até o final.`
        );

        await traverse("down", pass);

        const added = messages.size - before;

        newMessagesOnFinalPass = added;

        console.log(
          `Verificação ${pass}: ${added} novas mensagens.`
        );

        if (added === 0) {
          break;
        }
      }

    } catch (error) {
      warnings.push(`Erro durante captura: ${error.message}`);
      console.error(error);

    } finally {
      // Registrar posição real de término ANTES da restauração.
      traversalScrollState.finalScrollTop = scrollElement.scrollTop;
      traversalScrollState.finalScrollHeight = scrollElement.scrollHeight;
      traversalScrollState.finalClientHeight = scrollElement.clientHeight;
      traversalScrollState.maxScrollTop = getMaxScrollTop();

      if (CONFIG.restoreScrollPosition) {
        await moveScroll(initialScrollState.scrollTop);

        restoredScrollState.restoredScrollTop =
          scrollElement.scrollTop;
      }
    }

    // ----------------------------------------------------------
    // ORDERING
    // ----------------------------------------------------------

    const chronologicalOrder = calculateChronologicalOrder();

    const orderedMessages = chronologicalOrder
      .map(id => messages.get(id))
      .filter(Boolean);

    // ----------------------------------------------------------
    // INTEGRITY
    // ----------------------------------------------------------

    const allImages = [...imageRecords.values()];
    const allLinks = [...linkRecords.values()];

    const uniqueImageUrls = new Set(
      allImages
        .map(image => image.src)
        .filter(Boolean)
    );

    const incompleteImages = allImages.filter(image =>
      !image.src ||
      !image.complete ||
      image.naturalWidth === 0 ||
      image.naturalHeight === 0
    );

    const boundaryPasses = traversalPasses.filter(
      pass => pass.boundaryReached
    );

    const lastPasses = traversalPasses.slice(-2);

    const lastPassesReachedBoundaries =
      lastPasses.length === 2 &&
      lastPasses.every(pass => pass.boundaryReached);

    const noNewMessagesOnFinalPass =
      newMessagesOnFinalPass === 0;

    let coverageStatus = "undetermined";

    if (
      warnings.length === 0 &&
      lastPassesReachedBoundaries &&
      noNewMessagesOnFinalPass &&
      orderConflictCount === 0
    ) {
      coverageStatus = "verified";
    } else if (
      warnings.length > 0 ||
      !lastPassesReachedBoundaries ||
      newMessagesOnFinalPass > 0 ||
      orderConflictCount > 0
    ) {
      coverageStatus = "incomplete";
    }

    // ----------------------------------------------------------
    // CONVERSATION JSON
    // ----------------------------------------------------------

    const conversation = {
      metadata: {
        application: "Azimuth Conversation Capture",
        version: VERSION,
        sectionNumber,
        sectionTitle,
        startedAt,
        finishedAt: now()
      },

      messages: orderedMessages,

      excludedMessages: [...excludedMessages.values()],

      chronologicalOrder,

      orderConflictCount,

      warnings
    };

    // ----------------------------------------------------------
    // IMAGES CSV
    // ----------------------------------------------------------

    const imagesCSV = toCSV(
      [
        "id",
        "messageId",
        "imageIndex",
        "src",
        "rawSrc",
        "alt",
        "title",
        "naturalWidth",
        "naturalHeight",
        "renderedWidth",
        "renderedHeight",
        "complete",
        "loading",
        "firstSeenAt",
        "lastSeenAt",
        "observations"
      ],
      allImages
    );

    // ----------------------------------------------------------
    // LINKS CSV
    // ----------------------------------------------------------

    const linksCSV = toCSV(
      [
        "id",
        "messageId",
        "linkIndex",
        "href",
        "text",
        "title",
        "firstSeenAt",
        "lastSeenAt",
        "observations"
      ],
      allLinks
    );

    // ----------------------------------------------------------
    // MANIFEST
    // ----------------------------------------------------------

    const manifest = {
      metadata: {
        application: "Azimuth Conversation Capture",
        version: VERSION,
        sectionNumber,
        sectionTitle,
        startedAt,
        finishedAt: now()
      },

      coverage: {
        coverageStatus,
        verificationPasses,
        newMessagesOnFinalPass,
        boundaryPassCount: boundaryPasses.length,
        orderConflictCount,
        warnings
      },

      counts: {
        messageCount: messages.size,
        userMessageCount: orderedMessages.filter(
          message => message.role === "user"
        ).length,
        assistantMessageCount: orderedMessages.filter(
          message => message.role === "assistant"
        ).length,
        excludedMessageCount: excludedMessages.size,
        duplicateMessageCount,
        updatedMessageCount,
        imageCount: allImages.length,
        uniqueImageUrlCount: uniqueImageUrls.size,
        incompleteImageCount: incompleteImages.length,
        linkCount: allLinks.length,
        missingTranscriptKeyCount,
        unclassifiedRoleCount
      },

      scroll: {
        initialScrollTop: initialScrollState.scrollTop,
        initialScrollHeight: initialScrollState.scrollHeight,
        initialClientHeight: initialScrollState.clientHeight,

        finalTraversalScrollTop:
          traversalScrollState.finalScrollTop,

        finalTraversalScrollHeight:
          traversalScrollState.finalScrollHeight,

        finalTraversalClientHeight:
          traversalScrollState.finalClientHeight,

        maxScrollTop:
          traversalScrollState.maxScrollTop,

        restoredScrollTop:
          restoredScrollState.restoredScrollTop
      },

      traversalPasses,

      integrity: {
        jsonMessageCount: orderedMessages.length,
        csvImageCount: allImages.length,
        csvLinkCount: allLinks.length,
        imageRecordsWithoutUrl: allImages.filter(
          image => !image.src
        ).length,
        imagesWithoutNaturalDimensions: allImages.filter(
          image =>
            !image.naturalWidth ||
            !image.naturalHeight
        ).length
      },

      limitations: [
        "Os arquivos binários das imagens não são baixados.",
        "As URLs registradas podem depender de autenticação ou expiração.",
        "A captura depende dos elementos presentes no DOM da interface.",
        "A ordenação cronológica é inferida pelas relações observadas no DOM.",
        "O status verified representa estabilidade observada pelo algoritmo, não prova absoluta de completude histórica.",
        "A associação editorial definitiva entre imagens e trechos exige revisão humana.",
        "A captura não classifica imagens como editoriais, decorativas ou elementos de interface."
      ]
    };

    // ----------------------------------------------------------
    // DOWNLOADS
    // ----------------------------------------------------------

    const prefix = [
      "azimuth",
      String(sectionNumber).trim().replace(/[^\w.-]+/g, "-"),
      String(sectionTitle).trim().replace(/[^\w.-]+/g, "-")
    ].filter(Boolean).join("-").toLowerCase();

    downloadFile(
      `${prefix}-conversation.json`,
      JSON.stringify(conversation, null, 2),
      "application/json"
    );

    await sleep(300);

    downloadFile(
      `${prefix}-images.csv`,
      imagesCSV,
      "text/csv;charset=utf-8"
    );

    await sleep(300);

    downloadFile(
      `${prefix}-links.csv`,
      linksCSV,
      "text/csv;charset=utf-8"
    );

    await sleep(300);

    downloadFile(
      `${prefix}-manifest.json`,
      JSON.stringify(manifest, null, 2),
      "application/json"
    );

    console.log("======================================");
    console.log("AZIMUTH CAPTURE — CONCLUÍDO");
    console.log("======================================");
    console.log("Mensagens:", messages.size);
    console.log("Imagens:", allImages.length);
    console.log("URLs únicas:", uniqueImageUrls.size);
    console.log("Links:", allLinks.length);
    console.log("Mensagens excluídas:", excludedMessages.size);
    console.log("Conflitos de ordenação:", orderConflictCount);
    console.log("Cobertura:", coverageStatus);
    console.log("Avisos:", warnings);
    console.log("======================================");

    alert(
      "Captura concluída.\n\n" +
      `Mensagens: ${messages.size}\n` +
      `Imagens: ${allImages.length}\n` +
      `Links: ${allLinks.length}\n` +
      `Cobertura: ${coverageStatus}\n\n` +
      "Foram gerados quatro arquivos."
    );
  }

  main().catch(error => {
    console.error(
      "[Azimuth Capture] Erro fatal:",
      error
    );

    alert(
      "Erro durante a captura:\n" + error.message
    );
  });

})();