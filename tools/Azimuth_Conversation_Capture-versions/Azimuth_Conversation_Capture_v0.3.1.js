(() => {
  "use strict";

  // ============================================================
  // AZIMUTH CONVERSATION CAPTURE
  // Version: 0.3.1
  //
  // Captura mensagens, imagens e links de uma conversa do ChatGPT.
  //
  // Saídas:
  //   1. conversation.json
  //   2. images.csv
  //   3. links.csv
  //   4. manifest.json
  //
  // Execução: Console do navegador (F12)
  // ============================================================

  const VERSION = "0.3.1";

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

  const warnings = new Set();
  const orderSnapshots = [];
  const traversalPasses = [];

  const missingTranscriptKeys = new Set();
  const unclassifiedMessages = new Set();

  let duplicateMessageCount = 0;
  let updatedMessageCount = 0;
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

  // ============================================================
  // 1. UTILITÁRIOS
  // ============================================================

  const sleep = ms =>
    new Promise(resolve => setTimeout(resolve, ms));

  const now = () =>
    new Date().toISOString();

  function safeText(element) {
    if (!element) return "";

    try {
      return (element.innerText || element.textContent || "")
        .replace(/\u00a0/g, " ")
        .trim();
    } catch {
      return "";
    }
  }

  function safeAttribute(element, name) {
    try {
      return element?.getAttribute(name) || null;
    } catch {
      return null;
    }
  }

  function hashString(value) {
    let hash = 0;

    for (let i = 0; i < value.length; i++) {
      hash = ((hash << 5) - hash) + value.charCodeAt(i);
      hash |= 0;
    }

    return `fallback-${Math.abs(hash)}`;
  }

  function csvEscape(value) {
    if (value === null || value === undefined) {
      return "";
    }

    const text = String(value);

    return `"${text.replace(/"/g, '""')}"`;
  }

  function toCSV(headers, rows) {
    return [
      headers.map(csvEscape).join(","),
      ...rows.map(row =>
        headers.map(header => csvEscape(row[header])).join(",")
      )
    ].join("\r\n");
  }

  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], {
      type: mimeType
    });

    const url = URL.createObjectURL(blob);

    const anchor = document.createElement("a");

    anchor.href = url;
    anchor.download = filename;

    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();

    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 10000);
  }

  function slugify(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^\w.-]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .toLowerCase();
  }

  // ============================================================
  // 2. LOCALIZAÇÃO DO CONTÊINER DE ROLAGEM
  // ============================================================

  function findScrollContainer() {
    const preferred = document.querySelector(
      CONFIG.scrollSelector
    );

    if (
      preferred &&
      preferred.scrollHeight > preferred.clientHeight
    ) {
      return preferred;
    }

    const candidates = [
      ...document.querySelectorAll("*")
    ].filter(element => {
      const style = getComputedStyle(element);

      const scrollable = [
        "auto",
        "scroll"
      ].includes(style.overflowY);

      return (
        scrollable &&
        element.scrollHeight > element.clientHeight + 100
      );
    });

    candidates.sort(
      (a, b) => b.scrollHeight - a.scrollHeight
    );

    return candidates[0] || null;
  }

  function getMaxScrollTop() {
    if (!scrollElement) return 0;

    return Math.max(
      0,
      scrollElement.scrollHeight -
      scrollElement.clientHeight
    );
  }

  async function moveScroll(position) {
    scrollElement.scrollTo({
      top: position,
      behavior: "instant"
    });

    await sleep(CONFIG.waitMs);
  }

  // ============================================================
  // 3. IDENTIFICAÇÃO DAS MENSAGENS
  // ============================================================

  function getTranscriptKey(element) {
    return safeAttribute(
      element,
      "data-transcript-key"
    );
  }

  function getTurnKey(element) {
    const ownKey = safeAttribute(
      element,
      "data-turn-key"
    );

    if (ownKey) return ownKey;

    const parent = element.closest(
      "[data-virtualized-turn]"
    );

    return safeAttribute(
      parent,
      "data-turn-key"
    );
  }

  function getRole(element) {
    return safeAttribute(
      element,
      "data-conversation-role"
    );
  }

  function getMessageIdentity(
    element,
    role,
    text,
    turnKey
  ) {
    const transcriptKey = getTranscriptKey(element);

    if (transcriptKey) {
      return {
        id: transcriptKey,
        transcriptKey,
        hasStrongId: true
      };
    }

    const fallbackSource = [
      role || "unknown",
      turnKey || "no-turn",
      text
    ].join("|");

    const fallbackId = hashString(fallbackSource);

    missingTranscriptKeys.add(fallbackId);

    warnings.add(
      `Mensagem sem data-transcript-key: ${fallbackId}`
    );

    return {
      id: fallbackId,
      transcriptKey: null,
      hasStrongId: false
    };
  }

  function isExcludedMessage(transcriptKey) {
    if (!transcriptKey) return false;

    return transcriptKey.startsWith(
      "chatgpt-reasoning-group-"
    );
  }

  // ============================================================
  // 4. CAPTURA DE IMAGENS
  // ============================================================

  function captureImages(messageElement, messageId) {
    const images = [
      ...messageElement.querySelectorAll("img")
    ];

    const captured = [];

    images.forEach((img, index) => {
      const src = img.currentSrc || img.src || null;
      const rawSrc = safeAttribute(img, "src");

      const imageKey = [
        messageId,
        index,
        src || rawSrc || "no-src"
      ].join("|");

      const rect = img.getBoundingClientRect();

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

        renderedWidth: Math.round(rect.width),
        renderedHeight: Math.round(rect.height),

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

        previous.naturalWidth = Math.max(
          previous.naturalWidth,
          record.naturalWidth
        );

        previous.naturalHeight = Math.max(
          previous.naturalHeight,
          record.naturalHeight
        );

        if (record.src) {
          previous.src = record.src;
        }

        if (record.rawSrc) {
          previous.rawSrc = record.rawSrc;
        }

        if (record.alt) {
          previous.alt = record.alt;
        }

        previous.renderedWidth = record.renderedWidth;
        previous.renderedHeight = record.renderedHeight;
        previous.complete = record.complete;
        previous.outerHTML = record.outerHTML;

        captured.push(previous);

      } else {
        imageRecords.set(imageKey, record);
        captured.push(record);
      }
    });

    return captured;
  }

  // ============================================================
  // 5. CAPTURA DE LINKS
  // ============================================================

  function captureLinks(messageElement, messageId) {
    const anchors = [
      ...messageElement.querySelectorAll("a[href]")
    ];

    const captured = [];

    anchors.forEach((anchor, index) => {
      const href =
        anchor.href ||
        safeAttribute(anchor, "href");

      if (!href) return;

      const linkKey = [
        messageId,
        index,
        href
      ].join("|");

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

        if (record.title) {
          previous.title = record.title;
        }

        captured.push(previous);

      } else {
        linkRecords.set(linkKey, record);
        captured.push(record);
      }
    });

    return captured;
  }

  // ============================================================
  // 6. CAPTURA DAS MENSAGENS VISÍVEIS
  // ============================================================

  function captureVisibleMessages(
    direction,
    passNumber
  ) {
    const turns = [
      ...document.querySelectorAll(
        "[data-virtualized-turn]"
      )
    ];

    const snapshotKeys = [];

    let added = 0;
    let updated = 0;

    turns.forEach(turn => {
      const transcripts = [
        ...turn.querySelectorAll(
          "[data-transcript-key]"
        )
      ];

      transcripts.forEach(element => {
        const transcriptKey = getTranscriptKey(element);
        const role = getRole(element);
        const turnKey = getTurnKey(element);
        const text = safeText(element);

        if (
          !text &&
          !element.querySelector("img, a")
        ) {
          return;
        }

        const identity = getMessageIdentity(
          element,
          role,
          text,
          turnKey
        );

        const messageId = identity.id;

        // Grupos de raciocínio são preservados separadamente.
        if (isExcludedMessage(transcriptKey)) {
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
          } else {
            excludedMessages.get(messageId).lastSeenAt = now();
          }

          return;
        }

        if (!["user", "assistant"].includes(role)) {
          unclassifiedMessages.add(messageId);

          warnings.add(
            `Papel não reconhecido para mensagem ${messageId}: ${role || "null"}`
          );
        }

        snapshotKeys.push(messageId);

        const images = captureImages(
          element,
          messageId
        );

        const links = captureLinks(
          element,
          messageId
        );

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

          // As imagens e os links são mantidos como registros
          // individuais nos respectivos Maps.
          // Aqui atualizamos as referências da mensagem.

          const imageIds = images.map(image => image.id);
          const linkIds = links.map(link => link.id);

          const previousImageIds = new Set(
            previous.images.map(image => image.id)
          );

          const previousLinkIds = new Set(
            previous.links.map(link => link.id)
          );

          for (const image of images) {
            if (!previousImageIds.has(image.id)) {
              previous.images.push(image);
              wasUpdated = true;
            }
          }

          for (const link of links) {
            if (!previousLinkIds.has(link.id)) {
              previous.links.push(link);
              wasUpdated = true;
            }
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

    // Preserva a ordem DOM observada em cada captura.
    if (snapshotKeys.length > 0) {
      orderSnapshots.push({
        direction,
        passNumber,
        timestamp: now(),
        keys: snapshotKeys
      });
    }

    return {
      added,
      updated,
      snapshotKeys
    };
  }

  // ============================================================
  // 7. PERCURSO DO HISTÓRICO
  // ============================================================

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

    // Posicionamento na extremidade correspondente.
    if (isUp) {
      await moveScroll(0);
    } else {
      await moveScroll(getMaxScrollTop());
    }

    while (
      steps < CONFIG.maxStepsPerDirection
    ) {
      const capture = captureVisibleMessages(
        direction,
        passNumber
      );

      addedTotal += capture.added;
      updatedTotal += capture.updated;

      const currentPosition = scrollElement.scrollTop;
      const maxPosition = getMaxScrollTop();

      const atBoundary = isUp
        ? currentPosition <= CONFIG.scrollSettleTolerance
        : currentPosition >=
          maxPosition - CONFIG.scrollSettleTolerance;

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

      if (
        stableCount >= CONFIG.boundaryRetries
      ) {
        boundaryReached = true;
        break;
      }

      if (
        previousPosition !== null &&
        Math.abs(
          currentPosition - previousPosition
        ) <= CONFIG.scrollSettleTolerance &&
        !atBoundary
      ) {
        warnings.add(
          `Rolagem sem progresso na direção ${direction}, passagem ${passNumber}.`
        );

        break;
      }

      if (
        noGrowthCount >= CONFIG.maxNoGrowthRetries &&
        atBoundary
      ) {
        boundaryReached = true;
        break;
      }

      previousPosition = currentPosition;

      const distance = Math.max(
        200,
        scrollElement.clientHeight *
        CONFIG.stepRatio
      );

      const nextPosition = isUp
        ? Math.max(
            0,
            currentPosition - distance
          )
        : Math.min(
            maxPosition,
            currentPosition + distance
          );

      await moveScroll(nextPosition);

      steps++;
    }

    // Captura final da posição alcançada.
    const finalCapture = captureVisibleMessages(
      direction,
      passNumber
    );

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

  // ============================================================
  // 8. ORDENAÇÃO CRONOLÓGICA
  // ============================================================

  function calculateChronologicalOrder() {
    const nodes = new Set(messages.keys());

    const edges = new Map();

    nodes.forEach(id => {
      edges.set(id, new Set());
    });

    /*
     * A primeira passagem descendente é a referência principal.
     *
     * As verificações posteriores não participam da ordenação,
     * pois a virtualização pode produzir observações conflitantes.
     */

    const primarySnapshots = orderSnapshots.filter(
      snapshot =>
        snapshot.direction === "down" &&
        snapshot.passNumber === 0
    );

    for (const snapshot of primarySnapshots) {
      const keys = snapshot.keys.filter(
        key => nodes.has(key)
      );

      for (
        let i = 0;
        i < keys.length - 1;
        i++
      ) {
        const current = keys[i];
        const next = keys[i + 1];

        if (current !== next) {
          edges.get(current).add(next);
        }
      }
    }

    const indegree = new Map();

    nodes.forEach(id => {
      indegree.set(id, 0);
    });

    edges.forEach(targets => {
      targets.forEach(target => {
        indegree.set(
          target,
          indegree.get(target) + 1
        );
      });
    });

    const sequenceOf = id =>
      messages.get(id)?.sequence ??
      Number.MAX_SAFE_INTEGER;

    const queue = [];

    indegree.forEach((degree, id) => {
      if (degree === 0) {
        queue.push(id);
      }
    });

    queue.sort(
      (a, b) => sequenceOf(a) - sequenceOf(b)
    );

    const ordered = [];

    while (queue.length > 0) {
      const current = queue.shift();

      ordered.push(current);

      for (const target of edges.get(current)) {
        const nextDegree =
          indegree.get(target) - 1;

        indegree.set(target, nextDegree);

        if (nextDegree === 0) {
          queue.push(target);

          queue.sort(
            (a, b) => sequenceOf(a) - sequenceOf(b)
          );
        }
      }
    }

    orderConflictCount =
      nodes.size - ordered.length;

    if (orderConflictCount > 0) {
      warnings.add(
        `A ordenação encontrou ${orderConflictCount} mensagens em conflito. ` +
        "Essas mensagens foram posicionadas pelo critério de primeira descoberta."
      );

      const orderedSet = new Set(ordered);

      const remaining = [...nodes].filter(
        id => !orderedSet.has(id)
      );

      remaining.sort(
        (a, b) => sequenceOf(a) - sequenceOf(b)
      );

      ordered.push(...remaining);
    }

    return ordered;
  }

  // ============================================================
  // 9. EXECUÇÃO PRINCIPAL
  // ============================================================

  async function main() {
    const sectionNumber = prompt(
      "Identificador da extração (ex.: arrais-amador-completo):"
    );

    if (sectionNumber === null) {
      return;
    }

    const sectionTitle = prompt(
      "Título da conversa ou projeto:"
    );

    if (sectionTitle === null) {
      return;
    }

    scrollElement = findScrollContainer();

    if (!scrollElement) {
      alert(
        "Não foi possível localizar o contêiner de rolagem da conversa."
      );

      return;
    }

    initialScrollState.scrollTop =
      scrollElement.scrollTop;

    initialScrollState.scrollHeight =
      scrollElement.scrollHeight;

    initialScrollState.clientHeight =
      scrollElement.clientHeight;

    console.log(
      `[Azimuth Capture ${VERSION}] Iniciando captura.`
    );

    console.log(
      "Contêiner de rolagem:",
      scrollElement
    );

    console.log(
      "Posição inicial:",
      initialScrollState
    );

    let captureError = null;

    try {
      // --------------------------------------------------------
      // PASSAGEM INICIAL: INÍCIO -> FINAL
      // --------------------------------------------------------

      console.log(
        "Passagem inicial: subindo até o início."
      );

      await traverse("up", 0);

      console.log(
        "Passagem inicial: descendo até o final."
      );

      await traverse("down", 0);

      // --------------------------------------------------------
      // PASSAGENS DE VERIFICAÇÃO
      // --------------------------------------------------------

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
      captureError = error;

      warnings.add(
        `Erro durante a captura: ${error.message}`
      );

      console.error(
        "[Azimuth Capture] Erro:",
        error
      );

    } finally {
      // Salva as posições reais antes de restaurar a página.
      traversalScrollState.finalScrollTop =
        scrollElement.scrollTop;

      traversalScrollState.finalScrollHeight =
        scrollElement.scrollHeight;

      traversalScrollState.finalClientHeight =
        scrollElement.clientHeight;

      traversalScrollState.maxScrollTop =
        getMaxScrollTop();

      if (CONFIG.restoreScrollPosition) {
        try {
          await moveScroll(
            initialScrollState.scrollTop
          );

          restoredScrollState.restoredScrollTop =
            scrollElement.scrollTop;

        } catch (restoreError) {
          warnings.add(
            `Não foi possível restaurar a posição inicial: ${restoreError.message}`
          );
        }
      }
    }

    // ----------------------------------------------------------
    // ORDENAÇÃO
    // ----------------------------------------------------------

    const chronologicalOrder =
      calculateChronologicalOrder();

    const orderedMessages = chronologicalOrder
      .map(id => messages.get(id))
      .filter(Boolean);

    // ----------------------------------------------------------
    // REGISTROS
    // ----------------------------------------------------------

    const allImages = [
      ...imageRecords.values()
    ];

    const allLinks = [
      ...linkRecords.values()
    ];

    const uniqueImageUrls = new Set(
      allImages
        .map(image => image.src)
        .filter(Boolean)
    );

    const incompleteImages = allImages.filter(
      image =>
        !image.src ||
        !image.complete ||
        image.naturalWidth === 0 ||
        image.naturalHeight === 0
    );

    // ----------------------------------------------------------
    // COBERTURA
    // ----------------------------------------------------------

    const lastPasses = traversalPasses.slice(-2);

    const lastPassesReachedBoundaries =
      lastPasses.length === 2 &&
      lastPasses.every(
        pass => pass.boundaryReached
      );

    let coverageStatus = "undetermined";

    if (
      !captureError &&
      warnings.size === 0 &&
      lastPassesReachedBoundaries &&
      newMessagesOnFinalPass === 0 &&
      orderConflictCount === 0
    ) {
      coverageStatus = "verified";

    } else if (
      captureError ||
      warnings.size > 0 ||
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

        extractionId: sectionNumber,
        conversationTitle: sectionTitle,

        startedAt,
        finishedAt: now()
      },

      messages: orderedMessages,

      excludedMessages: [
        ...excludedMessages.values()
      ],

      chronologicalOrder,

      orderConflictCount,

      warnings: [
        ...warnings
      ]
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

        extractionId: sectionNumber,
        conversationTitle: sectionTitle,

        startedAt,
        finishedAt: now()
      },

      coverage: {
        coverageStatus,

        verificationPasses,
        newMessagesOnFinalPass,

        orderConflictCount,

        warnings: [
          ...warnings
        ]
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

        missingTranscriptKeyCount:
          missingTranscriptKeys.size,

        unclassifiedRoleCount:
          unclassifiedMessages.size
      },

      scroll: {
        initialScrollTop:
          initialScrollState.scrollTop,

        initialScrollHeight:
          initialScrollState.scrollHeight,

        initialClientHeight:
          initialScrollState.clientHeight,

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
        jsonMessageCount:
          orderedMessages.length,

        csvImageCount:
          allImages.length,

        csvLinkCount:
          allLinks.length,

        imageRecordsWithoutUrl:
          allImages.filter(
            image => !image.src
          ).length,

        imagesWithoutNaturalDimensions:
          allImages.filter(
            image =>
              !image.naturalWidth ||
              !image.naturalHeight
          ).length,

        messagesWithoutStrongId:
          missingTranscriptKeys.size,

        unclassifiedMessages:
          unclassifiedMessages.size
      },

      limitations: [
        "Os arquivos binários das imagens não são baixados.",
        "As URLs registradas podem depender de autenticação ou expiração.",
        "A captura depende dos elementos presentes no DOM da interface.",
        "A ordenação cronológica é inferida pelas relações observadas no DOM.",
        "A primeira passagem descendente é a referência principal da ordenação.",
        "O status verified representa estabilidade observada pelo algoritmo, não prova absoluta de completude histórica.",
        "A associação editorial definitiva entre imagens e trechos exige revisão humana.",
        "A captura não classifica imagens como editoriais, decorativas ou elementos de interface.",
        "Mensagens sem identificador transcript podem ser identificadas por hash de conteúdo e podem exigir revisão."
      ]
    };

    // ----------------------------------------------------------
    // DOWNLOAD DOS ARQUIVOS
    // ----------------------------------------------------------

    const prefix = [
      "azimuth",
      slugify(sectionNumber),
      slugify(sectionTitle)
    ]
      .filter(Boolean)
      .join("-");

    downloadFile(
      `${prefix}-conversation.json`,
      JSON.stringify(conversation, null, 2),
      "application/json;charset=utf-8"
    );

    await sleep(400);

    downloadFile(
      `${prefix}-images.csv`,
      imagesCSV,
      "text/csv;charset=utf-8"
    );

    await sleep(400);

    downloadFile(
      `${prefix}-links.csv`,
      linksCSV,
      "text/csv;charset=utf-8"
    );

    await sleep(400);

    downloadFile(
      `${prefix}-manifest.json`,
      JSON.stringify(manifest, null, 2),
      "application/json;charset=utf-8"
    );

    // ----------------------------------------------------------
    // RELATÓRIO FINAL
    // ----------------------------------------------------------

    console.log("");
    console.log("==========================================");
    console.log("AZIMUTH CONVERSATION CAPTURE — CONCLUÍDO");
    console.log("==========================================");

    console.log("Versão:", VERSION);
    console.log("Mensagens:", messages.size);
    console.log("Mensagens do usuário:", manifest.counts.userMessageCount);
    console.log("Mensagens do assistente:", manifest.counts.assistantMessageCount);

    console.log("Mensagens excluídas:", excludedMessages.size);

    console.log("Imagens:", allImages.length);
    console.log("URLs únicas:", uniqueImageUrls.size);
    console.log("Imagens incompletas:", incompleteImages.length);

    console.log("Links:", allLinks.length);

    console.log(
      "Mensagens duplicadas observadas:",
      duplicateMessageCount
    );

    console.log(
      "Mensagens atualizadas:",
      updatedMessageCount
    );

    console.log(
      "Mensagens sem identificador forte:",
      missingTranscriptKeys.size
    );

    console.log(
      "Conflitos de ordenação:",
      orderConflictCount
    );

    console.log(
      "Passagens de verificação:",
      verificationPasses
    );

    console.log(
      "Novas mensagens na última verificação:",
      newMessagesOnFinalPass
    );

    console.log(
      "Status da cobertura:",
      coverageStatus
    );

    console.log("Avisos:", [...warnings]);

    console.log("==========================================");

    alert(
      "Captura concluída.\n\n" +
      `Mensagens: ${messages.size}\n` +
      `Imagens: ${allImages.length}\n` +
      `Links: ${allLinks.length}\n` +
      `Cobertura: ${coverageStatus}\n\n` +
      "Foram solicitados quatro downloads.\n" +
      "Confira se todos foram salvos."
    );
  }

  // ============================================================
  // 10. INICIALIZAÇÃO
  // ============================================================

  main().catch(error => {
    console.error(
      "[Azimuth Capture] Erro fatal:",
      error
    );

    alert(
      "Erro durante a captura:\n" +
      error.message
    );
  });

})();