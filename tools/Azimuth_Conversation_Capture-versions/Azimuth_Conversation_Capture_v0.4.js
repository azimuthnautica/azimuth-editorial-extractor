
(() => {
  "use strict";

  // ============================================================
  // AZIMUTH CONVERSATION CAPTURE
  // Version: 0.4.0
  //
  // Captura incremental de conversas do ChatGPT.
  //
  // Saídas:
  //   1. conversation.json
  //   2. images.csv
  //   3. links.csv
  //   4. manifest.json
  //
  // Execução: Console do navegador (F12)
  // ============================================================

  const VERSION = "0.4.0";

  const CONFIG = {
    scrollSelector: ".thread-scroll-container",

    // Percentual da altura visível percorrido por movimento.
    stepRatio: 0.65,

    // Tempo para renderização e carregamento do DOM.
    waitMs: 700,

    // Número de posições estáveis exigidas na extremidade.
    boundaryRetries: 4,

    // Limite de movimentos por direção e passagem.
    maxStepsPerDirection: 3000,

    // Passagens adicionais de verificação.
    maxVerificationPasses: 2,

    // Tolerância para identificar posição estável.
    scrollTolerance: 3,

    // Número máximo de tentativas sem movimento.
    maxNoMovementRetries: 5,

    // Restaurar a posição original ao finalizar.
    restoreScrollPosition: true,

    // Limite de mensagens sem identificador forte.
    // Não interrompe a captura; gera avisos.
    warnOnFallbackId: true
  };

  const startedAt = new Date().toISOString();

  const messages = new Map();
  const excludedMessages = new Map();
  const imageRecords = new Map();
  const linkRecords = new Map();

  const warnings = new Set();
  const unclassifiedMessages = new Set();
  const missingTranscriptKeys = new Set();

  const primaryDownOrder = [];
  const primaryDownOrderSet = new Set();

  const traversalPasses = [];
  const positionObservations = [];

  let scrollElement = null;

  let sequenceCounter = 0;
  let duplicateMessageCount = 0;
  let updatedMessageCount = 0;
  let orderConflictCount = 0;

  let verificationPasses = 0;
  let newMessagesOnFinalPass = 0;

  let captureError = null;

  const initialScrollState = {
    scrollTop: 0,
    scrollHeight: 0,
    clientHeight: 0
  };

  const finalTraversalState = {
    scrollTop: 0,
    scrollHeight: 0,
    clientHeight: 0,
    maxScrollTop: 0
  };

  const restoredScrollState = {
    scrollTop: null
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
      return (
        element.innerText ||
        element.textContent ||
        ""
      )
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

  function slugify(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^\w.-]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .toLowerCase();
  }

  function csvEscape(value) {
    if (value === null || value === undefined) {
      return "";
    }

    return `"${String(value).replace(/"/g, '""')}"`;
  }

  function toCSV(headers, rows) {
    return [
      headers.map(csvEscape).join(","),
      ...rows.map(row =>
        headers.map(header =>
          csvEscape(row[header])
        ).join(",")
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
    }, 15000);
  }

  function getMaxScrollTop() {
    if (!scrollElement) return 0;

    return Math.max(
      0,
      scrollElement.scrollHeight -
      scrollElement.clientHeight
    );
  }

  function getScrollState() {
    return {
      scrollTop: scrollElement.scrollTop,
      scrollHeight: scrollElement.scrollHeight,
      clientHeight: scrollElement.clientHeight,
      maxScrollTop: getMaxScrollTop()
    };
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

      const isScrollable = [
        "auto",
        "scroll"
      ].includes(style.overflowY);

      return (
        isScrollable &&
        element.scrollHeight >
        element.clientHeight + 100
      );
    });

    candidates.sort(
      (a, b) => b.scrollHeight - a.scrollHeight
    );

    return candidates[0] || null;
  }

  async function setScrollPosition(position) {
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
    const turn = element.closest(
      "[data-virtualized-turn]"
    );

    if (!turn) return null;

    return safeAttribute(
      turn,
      "data-turn-key"
    );
  }

  /*
   * O papel pode estar:
   * - no próprio elemento;
   * - em um ancestral;
   * - em um descendente.
   *
   * A procura não assume que os atributos estão
   * no mesmo elemento que contém data-transcript-key.
   */

  function getRole(element) {
    let current = element;

    while (current && current !== document.body) {
      const role = safeAttribute(
        current,
        "data-conversation-role"
      );

      if (role) {
        return {
          value: role,
          source: "ancestor",
          tagName: current.tagName,
          transcriptElementIsSource:
            current === element
        };
      }

      current = current.parentElement;
    }

    const descendant = element.querySelector(
      "[data-conversation-role]"
    );

    if (descendant) {
      return {
        value: safeAttribute(
          descendant,
          "data-conversation-role"
        ),
        source: "descendant",
        tagName: descendant.tagName,
        transcriptElementIsSource: false
      };
    }

    return {
      value: null,
      source: "not-found",
      tagName: null,
      transcriptElementIsSource: false
    };
  }

  function isExcludedMessage(transcriptKey) {
    return Boolean(
      transcriptKey &&
      transcriptKey.startsWith(
        "chatgpt-reasoning-group-"
      )
    );
  }

  function getMessageIdentity(
    element,
    role,
    turnKey,
    text
  ) {
    const transcriptKey = getTranscriptKey(element);

    if (transcriptKey) {
      return {
        id: transcriptKey,
        transcriptKey,
        hasStrongId: true
      };
    }

    /*
     * Fallback deliberadamente sinalizado.
     * Não é possível garantir deduplicação perfeita
     * sem um identificador nativo.
     */

    const fallbackSource = [
      turnKey || "no-turn",
      role || "unknown",
      text
    ].join("|");

    const id = hashString(fallbackSource);

    missingTranscriptKeys.add(id);

    if (CONFIG.warnOnFallbackId) {
      warnings.add(
        `Mensagem sem data-transcript-key: ${id}`
      );
    }

    return {
      id,
      transcriptKey: null,
      hasStrongId: false
    };
  }

  // ============================================================
  // 4. CAPTURA DE IMAGENS
  // ============================================================

  function captureImages(messageElement, messageId) {
    const elements = [
      ...messageElement.querySelectorAll("img")
    ];

    const captured = [];

    elements.forEach((img, index) => {
      const src = img.currentSrc || img.src || null;
      const rawSrc = safeAttribute(img, "src");

      const key = `${messageId}|${index}`;

      const rect = img.getBoundingClientRect();

      const record = {
        id: key,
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

      const previous = imageRecords.get(key);

      if (previous) {
        previous.lastSeenAt = now();
        previous.observations++;

        if (src) previous.src = src;
        if (rawSrc) previous.rawSrc = rawSrc;
        if (record.alt) previous.alt = record.alt;
        if (record.title) previous.title = record.title;

        previous.naturalWidth = Math.max(
          previous.naturalWidth,
          record.naturalWidth
        );

        previous.naturalHeight = Math.max(
          previous.naturalHeight,
          record.naturalHeight
        );

        previous.renderedWidth = record.renderedWidth;
        previous.renderedHeight = record.renderedHeight;
        previous.complete = record.complete;
        previous.loading = record.loading;
        previous.outerHTML = record.outerHTML;

        captured.push(previous);

      } else {
        imageRecords.set(key, record);
        captured.push(record);
      }
    });

    return captured;
  }

  // ============================================================
  // 5. CAPTURA DE LINKS
  // ============================================================

  function captureLinks(messageElement, messageId) {
    const elements = [
      ...messageElement.querySelectorAll("a[href]")
    ];

    const captured = [];

    elements.forEach((anchor, index) => {
      const href =
        anchor.href ||
        safeAttribute(anchor, "href");

      if (!href) return;

      const key = `${messageId}|${index}`;

      const record = {
        id: key,
        messageId,
        linkIndex: index,

        href,
        text: safeText(anchor),
        title: safeAttribute(anchor, "title"),

        firstSeenAt: now(),
        lastSeenAt: now(),
        observations: 1
      };

      const previous = linkRecords.get(key);

      if (previous) {
        previous.lastSeenAt = now();
        previous.observations++;

        if (href) previous.href = href;

        if (record.text.length > previous.text.length) {
          previous.text = record.text;
        }

        if (record.title) {
          previous.title = record.title;
        }

        captured.push(previous);

      } else {
        linkRecords.set(key, record);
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
    passNumber,
    position
  ) {
    const elements = [
      ...document.querySelectorAll(
        "[data-transcript-key]"
      )
    ];

    const snapshotKeys = [];

    let added = 0;
    let updated = 0;
    let excluded = 0;
    let unclassified = 0;

    elements.forEach(element => {
      const transcriptKey = getTranscriptKey(element);
      const turnKey = getTurnKey(element);

      const roleInfo = getRole(element);
      const role = roleInfo.value;

      const text = safeText(element);

      const hasMedia = Boolean(
        element.querySelector("img, a")
      );

      if (!text && !hasMedia) return;

      if (isExcludedMessage(transcriptKey)) {
        excluded++;

        const id = transcriptKey;

        if (!excludedMessages.has(id)) {
          excludedMessages.set(id, {
            id,
            transcriptKey,
            turnKey,
            role,
            text,
            firstSeenAt: now(),
            lastSeenAt: now(),
            observations: 1
          });
        } else {
          const previous = excludedMessages.get(id);

          previous.lastSeenAt = now();
          previous.observations++;

          if (text.length > previous.text.length) {
            previous.text = text;
          }
        }

        return;
      }

      const identity = getMessageIdentity(
        element,
        role,
        turnKey,
        text
      );

      const messageId = identity.id;

      snapshotKeys.push(messageId);

      if (!["user", "assistant"].includes(role)) {
        unclassified++;

        unclassifiedMessages.add(messageId);

        warnings.add(
          `Papel não identificado: ${messageId}`
        );
      }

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

        let changed = false;

        if (text.length > previous.text.length) {
          previous.text = text;
          changed = true;
        }

        if (
          role &&
          previous.role !== role
        ) {
          previous.role = role;
          previous.roleSource = roleInfo;
          changed = true;
        }

        if (!previous.turnKey && turnKey) {
          previous.turnKey = turnKey;
          changed = true;
        }

        const knownImages = new Set(
          previous.images.map(item => item.id)
        );

        for (const image of images) {
          if (!knownImages.has(image.id)) {
            previous.images.push(image);
            changed = true;
          }
        }

        const knownLinks = new Set(
          previous.links.map(item => item.id)
        );

        for (const link of links) {
          if (!knownLinks.has(link.id)) {
            previous.links.push(link);
            changed = true;
          }
        }

        if (changed) {
          previous.updatedAt = now();
          updatedMessageCount++;
          updated++;
        }

      } else {
        const record = {
          id: messageId,

          transcriptKey,
          turnKey,

          role,
          roleSource: roleInfo,

          sequence: ++sequenceCounter,

          firstSeenDirection: direction,
          firstSeenPass: passNumber,
          firstSeenAt: now(),
          lastSeenAt: now(),

          firstSeenScrollTop: position,

          observations: 1,

          text,
          images,
          links,

          hasStrongId: identity.hasStrongId
        };

        messages.set(messageId, record);

        added++;
      }

      /*
       * A ordem da primeira passagem descendente
       * é preservada separadamente.
       */

      if (
        direction === "down" &&
        passNumber === 0 &&
        !primaryDownOrderSet.has(messageId)
      ) {
        primaryDownOrderSet.add(messageId);
        primaryDownOrder.push(messageId);
      }
    });

    if (snapshotKeys.length > 0) {
      positionObservations.push({
        direction,
        passNumber,
        scrollTop: position,
        scrollHeight: scrollElement.scrollHeight,
        clientHeight: scrollElement.clientHeight,
        messageCount: snapshotKeys.length,
        timestamp: now()
      });
    }

    return {
      added,
      updated,
      excluded,
      unclassified,
      snapshotKeys
    };
  }

  // ============================================================
  // 7. PERCURSO INCREMENTAL
  // ============================================================

  async function traverse(direction, passNumber) {
    const isUp = direction === "up";

    let steps = 0;
    let addedTotal = 0;
    let updatedTotal = 0;

    let stableCount = 0;
    let noMovementCount = 0;

    let boundaryReached = false;
    let limitReached = false;

    const startState = getScrollState();

    let previousPosition = null;

    /*
     * Não saltar para a extremidade.
     *
     * O percurso começa na posição atual e avança
     * incrementalmente, capturando antes e depois
     * de cada movimento.
     */

    while (steps < CONFIG.maxStepsPerDirection) {
      let state = getScrollState();

      const beforeCapture = captureVisibleMessages(
        direction,
        passNumber,
        state.scrollTop
      );

      addedTotal += beforeCapture.added;
      updatedTotal += beforeCapture.updated;

      state = getScrollState();

      const atBoundary = isUp
        ? state.scrollTop <= CONFIG.scrollTolerance
        : state.scrollTop >=
          state.maxScrollTop - CONFIG.scrollTolerance;

      if (atBoundary) {
        stableCount++;

        if (stableCount >= CONFIG.boundaryRetries) {
          boundaryReached = true;
          break;
        }
      } else {
        stableCount = 0;
      }

      if (
        previousPosition !== null &&
        Math.abs(state.scrollTop - previousPosition) <=
          CONFIG.scrollTolerance
      ) {
        noMovementCount++;
      } else {
        noMovementCount = 0;
      }

      if (
        noMovementCount >=
        CONFIG.maxNoMovementRetries
      ) {
        warnings.add(
          `Rolagem sem movimento: ${direction}, passagem ${passNumber}.`
        );

        break;
      }

      previousPosition = state.scrollTop;

      const distance = Math.max(
        150,
        state.clientHeight * CONFIG.stepRatio
      );

      let target;

      if (isUp) {
        target = Math.max(
          0,
          state.scrollTop - distance
        );
      } else {
        /*
         * Recalcula o limite em cada movimento.
         * O scrollHeight pode crescer durante lazy loading.
         */

        target = Math.min(
          state.maxScrollTop,
          state.scrollTop + distance
        );
      }

      if (
        Math.abs(target - state.scrollTop) <=
        CONFIG.scrollTolerance
      ) {
        stableCount++;

        if (stableCount >= CONFIG.boundaryRetries) {
          boundaryReached = true;
          break;
        }
      } else {
        stableCount = 0;
      }

      await setScrollPosition(target);

      const afterState = getScrollState();

      const afterCapture = captureVisibleMessages(
        direction,
        passNumber,
        afterState.scrollTop
      );

      addedTotal += afterCapture.added;
      updatedTotal += afterCapture.updated;

      steps++;

      /*
       * Se a página não se moveu, mas o conteúdo
       * cresceu, não declarar chegada à extremidade.
       */

      const moved =
        Math.abs(
          afterState.scrollTop - state.scrollTop
        ) > CONFIG.scrollTolerance;

      if (moved) {
        noMovementCount = 0;
      } else {
        noMovementCount++;
      }

      if (
        noMovementCount >=
        CONFIG.maxNoMovementRetries
      ) {
        const currentMax = getMaxScrollTop();

        const isAtCurrentBoundary = isUp
          ? afterState.scrollTop <= CONFIG.scrollTolerance
          : afterState.scrollTop >=
            currentMax - CONFIG.scrollTolerance;

        if (isAtCurrentBoundary) {
          stableCount++;

          if (stableCount >= CONFIG.boundaryRetries) {
            boundaryReached = true;
            break;
          }
        } else {
          warnings.add(
            `Percurso interrompido sem alcançar a extremidade: ${direction}, passagem ${passNumber}.`
          );

          break;
        }
      }

      if (
        steps % 25 === 0
      ) {
        console.log(
          `[Azimuth ${VERSION}] ${direction} / passagem ${passNumber}: ` +
          `${steps} movimentos, ${messages.size} mensagens.`
        );
      }
    }

    if (
      steps >= CONFIG.maxStepsPerDirection &&
      !boundaryReached
    ) {
      limitReached = true;

      warnings.add(
        `Limite de movimentos atingido: ${direction}, passagem ${passNumber}.`
      );
    }

    // Captura final da posição.
    const finalState = getScrollState();

    const finalCapture = captureVisibleMessages(
      direction,
      passNumber,
      finalState.scrollTop
    );

    addedTotal += finalCapture.added;
    updatedTotal += finalCapture.updated;

    const result = {
      direction,
      passNumber,

      startScrollTop: startState.scrollTop,
      endScrollTop: finalState.scrollTop,

      startScrollHeight: startState.scrollHeight,
      endScrollHeight: finalState.scrollHeight,

      steps,

      addedMessages: addedTotal,
      updatedMessages: updatedTotal,

      boundaryReached,
      limitReached,

      stableCount,
      noMovementCount,

      timestamp: now()
    };

    traversalPasses.push(result);

    console.log(
      `[Azimuth ${VERSION}] Fim ${direction}, passagem ${passNumber}.`,
      result
    );

    return result;
  }

  // ============================================================
  // 8. ORDENAÇÃO CRONOLÓGICA
  // ============================================================

  function calculateChronologicalOrder() {
    const ordered = [];
    const included = new Set();

    /*
     * Primeira referência: ordem em que as mensagens
     * foram encontradas na passagem descendente inicial.
     */

    for (const id of primaryDownOrder) {
      if (
        messages.has(id) &&
        !included.has(id)
      ) {
        included.add(id);
        ordered.push(id);
      }
    }

    /*
     * Mensagens que não apareceram na primeira passagem
     * são acrescentadas ao final, pela primeira descoberta.
     * Isso não garante posição cronológica.
     */

    const remaining = [...messages.values()]
      .filter(message => !included.has(message.id))
      .sort((a, b) => a.sequence - b.sequence);

    if (remaining.length > 0) {
      orderConflictCount = remaining.length;

      warnings.add(
        `${remaining.length} mensagens não foram observadas na passagem descendente inicial. A posição cronológica exige revisão.`
      );

      remaining.forEach(message => {
        ordered.push(message.id);
      });
    }

    return ordered;
  }

  // ============================================================
  // 9. ESTATÍSTICAS E COBERTURA
  // ============================================================

  function countByRole(role) {
    return [...messages.values()].filter(
      message => message.role === role
    ).length;
  }

  function evaluateCoverage() {
    const initialUp = traversalPasses.find(
      pass =>
        pass.direction === "up" &&
        pass.passNumber === 0
    );

    const initialDown = traversalPasses.find(
      pass =>
        pass.direction === "down" &&
        pass.passNumber === 0
    );

    const finalUp = [...traversalPasses]
      .reverse()
      .find(pass => pass.direction === "up");

    const finalDown = [...traversalPasses]
      .reverse()
      .find(pass => pass.direction === "down");

    const allBoundariesReached = Boolean(
      initialUp?.boundaryReached &&
      initialDown?.boundaryReached &&
      finalUp?.boundaryReached &&
      finalDown?.boundaryReached
    );

    const roleClassificationComplete =
      unclassifiedMessages.size === 0;

    const noFallbackIds =
      missingTranscriptKeys.size === 0;

    const noOrderConflicts =
      orderConflictCount === 0;

    const noWarnings =
      warnings.size === 0;

    if (
      !captureError &&
      allBoundariesReached &&
      roleClassificationComplete &&
      noFallbackIds &&
      noOrderConflicts &&
      noWarnings &&
      newMessagesOnFinalPass === 0
    ) {
      return "verified";
    }

    if (
      captureError ||
      !allBoundariesReached ||
      !noWarnings ||
      !roleClassificationComplete ||
      !noOrderConflicts
    ) {
      return "incomplete";
    }

    return "undetermined";
  }

  // ============================================================
  // 10. EXPORTAÇÃO
  // ============================================================

  function buildExports(sectionNumber, sectionTitle) {
    const chronologicalOrder =
      calculateChronologicalOrder();

    const orderedMessages = chronologicalOrder
      .map(id => messages.get(id))
      .filter(Boolean);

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

    const coverageStatus = evaluateCoverage();

    const prefix = [
      "azimuth",
      slugify(sectionNumber),
      slugify(sectionTitle)
    ]
      .filter(Boolean)
      .join("-");

    const conversation = {
      metadata: {
        application: "Azimuth Conversation Capture",
        version: VERSION,

        extractionId: sectionNumber,
        conversationTitle: sectionTitle,

        startedAt,
        finishedAt: now(),

        captureMethod: "incremental-scroll"
      },

      messages: orderedMessages,

      excludedMessages: [
        ...excludedMessages.values()
      ],

      chronologicalOrder,

      orderReference:
        "Primeira passagem descendente",

      orderConflictCount,

      warnings: [...warnings]
    };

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

    const manifest = {
      metadata: {
        application: "Azimuth Conversation Capture",
        version: VERSION,

        extractionId: sectionNumber,
        conversationTitle: sectionTitle,

        startedAt,
        finishedAt: now(),

        captureMethod: "incremental-scroll"
      },

      coverage: {
        coverageStatus,

        verificationPasses,
        newMessagesOnFinalPass,

        initialUpReachedBoundary:
          Boolean(
            traversalPasses.find(
              pass =>
                pass.direction === "up" &&
                pass.passNumber === 0
            )?.boundaryReached
          ),

        initialDownReachedBoundary:
          Boolean(
            traversalPasses.find(
              pass =>
                pass.direction === "down" &&
                pass.passNumber === 0
            )?.boundaryReached
          ),

        orderConflictCount,

        warnings: [...warnings]
      },

      counts: {
        messageCount: messages.size,

        userMessageCount: countByRole("user"),
        assistantMessageCount: countByRole("assistant"),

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
          finalTraversalState.scrollTop,

        finalTraversalScrollHeight:
          finalTraversalState.scrollHeight,

        finalTraversalClientHeight:
          finalTraversalState.clientHeight,

        finalMaxScrollTop:
          finalTraversalState.maxScrollTop,

        restoredScrollTop:
          restoredScrollState.scrollTop
      },

      traversalPasses,

      positionObservations,

      integrity: {
        jsonMessageCount: orderedMessages.length,

        userMessageCount: countByRole("user"),
        assistantMessageCount: countByRole("assistant"),

        csvImageCount: allImages.length,
        csvLinkCount: allLinks.length,

        imageRecordsWithoutUrl:
          allImages.filter(image => !image.src).length,

        imagesWithoutNaturalDimensions:
          allImages.filter(
            image =>
              !image.naturalWidth ||
              !image.naturalHeight
          ).length,

        messagesWithoutStrongId:
          missingTranscriptKeys.size,

        unclassifiedMessages:
          unclassifiedMessages.size,

        messagesOutsidePrimaryOrder:
          orderConflictCount
      },

      limitations: [
        "Os binários das imagens não são baixados.",
        "As URLs podem depender de autenticação ou expiração.",
        "A captura depende dos elementos disponíveis no DOM.",
        "A rolagem incremental reduz o risco de saltar conteúdo virtualizado, mas não garante captura absoluta.",
        "A ordem cronológica usa a primeira passagem descendente como referência.",
        "Mensagens sem identificador nativo exigem revisão.",
        "O status verified representa estabilidade observada, não prova absoluta de completude histórica.",
        "A classificação editorial das imagens e a associação definitiva com trechos exigem revisão humana."
      ]
    };

    return {
      prefix,
      conversation,
      imagesCSV,
      linksCSV,
      manifest
    };
  }

  // ============================================================
  // 11. EXECUÇÃO PRINCIPAL
  // ============================================================

  async function main() {
    const sectionNumber = prompt(
      "Identificador da extração (ex.: guia-arrais-amador-completo):"
    );

    if (sectionNumber === null) return;

    const sectionTitle = prompt(
      "Título da conversa ou projeto:"
    );

    if (sectionTitle === null) return;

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

    console.log("======================================");
    console.log("AZIMUTH CONVERSATION CAPTURE");
    console.log("Versão:", VERSION);
    console.log("Método: rolagem incremental");
    console.log("======================================");

    console.log(
      "Contêiner identificado:",
      scrollElement
    );

    console.log(
      "Estado inicial:",
      initialScrollState
    );

    try {
      /*
       * ETAPA 1
       * Subir incrementalmente até o início.
       *
       * Se o usuário já estiver no início,
       * a captura começa nessa posição.
       */

      console.log("Etapa 1: percurso até o início.");

      await traverse("up", 0);

      /*
       * ETAPA 2
       * Descer incrementalmente até o final.
       *
       * Esta é a passagem principal para a ordem
       * cronológica e para a captura do histórico.
       */

      console.log("Etapa 2: percurso completo descendente.");

      await traverse("down", 0);

      /*
       * ETAPA 3
       * Verificações adicionais.
       */

      for (
        let pass = 1;
        pass <= CONFIG.maxVerificationPasses;
        pass++
      ) {
        verificationPasses = pass;

        const before = messages.size;

        console.log(
          `Etapa 3: verificação ${pass}, subindo.`
        );

        await traverse("up", pass);

        console.log(
          `Etapa 3: verificação ${pass}, descendo.`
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
      /*
       * Salvar o estado real do percurso ANTES
       * de restaurar a posição original.
       */

      const state = getScrollState();

      finalTraversalState.scrollTop =
        state.scrollTop;

      finalTraversalState.scrollHeight =
        state.scrollHeight;

      finalTraversalState.clientHeight =
        state.clientHeight;

      finalTraversalState.maxScrollTop =
        state.maxScrollTop;

      if (CONFIG.restoreScrollPosition) {
        try {
          await setScrollPosition(
            initialScrollState.scrollTop
          );

          restoredScrollState.scrollTop =
            scrollElement.scrollTop;

        } catch (error) {
          warnings.add(
            `Falha ao restaurar posição inicial: ${error.message}`
          );
        }
      }
    }

    // ----------------------------------------------------------
    // EXPORTAR
    // ----------------------------------------------------------

    const output = buildExports(
      sectionNumber,
      sectionTitle
    );

    console.log(
      "Preparando os quatro arquivos de saída."
    );

    downloadFile(
      `${output.prefix}-conversation.json`,
      JSON.stringify(
        output.conversation,
        null,
        2
      ),
      "application/json;charset=utf-8"
    );

    await sleep(500);

    downloadFile(
      `${output.prefix}-images.csv`,
      output.imagesCSV,
      "text/csv;charset=utf-8"
    );

    await sleep(500);

    downloadFile(
      `${output.prefix}-links.csv`,
      output.linksCSV,
      "text/csv;charset=utf-8"
    );

    await sleep(500);

    downloadFile(
      `${output.prefix}-manifest.json`,
      JSON.stringify(
        output.manifest,
        null,
        2
      ),
      "application/json;charset=utf-8"
    );

    // ----------------------------------------------------------
    // RELATÓRIO FINAL
    // ----------------------------------------------------------

    const counts = output.manifest.counts;

    console.log("");
    console.log("======================================");
    console.log("CAPTURA FINALIZADA");
    console.log("======================================");

    console.table({
      version: VERSION,
      messages: counts.messageCount,
      userMessages: counts.userMessageCount,
      assistantMessages: counts.assistantMessageCount,
      excludedMessages: counts.excludedMessageCount,
      images: counts.imageCount,
      uniqueImageUrls: counts.uniqueImageUrlCount,
      incompleteImages: counts.incompleteImageCount,
      links: counts.linkCount,
      duplicates: counts.duplicateMessageCount,
      updatedMessages: counts.updatedMessageCount,
      unclassifiedRoles: counts.unclassifiedRoleCount,
      missingTranscriptKeys: counts.missingTranscriptKeyCount,
      orderConflicts: orderConflictCount,
      verificationPasses,
      newMessagesOnFinalPass,
      coverage: output.manifest.coverage.coverageStatus
    });

    console.log(
      "Passagens de rolagem:",
      traversalPasses
    );

    console.log(
      "Avisos:",
      [...warnings]
    );

    console.log("======================================");

    alert(
      "Captura concluída.\n\n" +
      `Mensagens: ${counts.messageCount}\n` +
      `Usuário: ${counts.userMessageCount}\n` +
      `Assistente: ${counts.assistantMessageCount}\n` +
      `Imagens: ${counts.imageCount}\n` +
      `Links: ${counts.linkCount}\n` +
      `Cobertura: ${output.manifest.coverage.coverageStatus}\n\n` +
      "Foram solicitados quatro downloads.\n" +
      "Confira se todos foram salvos."
    );
  }

  // ============================================================
  // 12. INICIALIZAÇÃO
  // ============================================================

  main().catch(error => {
    console.error(
      "[Azimuth Capture] Erro fatal:",
      error
    );

    alert(
      "Erro fatal durante a captura:\n" +
      error.message
    );
  });

})();
