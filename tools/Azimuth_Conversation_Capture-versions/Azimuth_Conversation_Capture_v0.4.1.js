
(() => {
  "use strict";

  // ============================================================
  // AZIMUTH CONVERSATION CAPTURE
  // Version: 0.4.1
  //
  // Estabilização da v0.4.0
  //
  // Mantém:
  // - Rolagem incremental
  // - Captura antes e depois de cada movimento
  // - Passagem inicial ascendente e descendente
  // - Passagens de verificação
  // - Restauração da posição inicial
  //
  // Melhorias:
  // - Separação de elementos técnicos
  // - Classificação indicativa de imagens
  // - Inventário de URLs únicas
  // - Diagnóstico de imagens duplicadas
  // - Diagnóstico de papéis não identificados
  // - Redução do volume dos dados de diagnóstico
  // - Verificação de consistência dos arquivos
  //
  // Saídas:
  // 1. conversation.json
  // 2. images.csv
  // 3. links.csv
  // 4. manifest.json
  //
  // Execução: Console do navegador (F12)
  // ============================================================

  const VERSION = "0.4.1";

  const CONFIG = {
    scrollSelector: ".thread-scroll-container",

    stepRatio: 0.65,
    waitMs: 700,

    boundaryRetries: 4,
    maxStepsPerDirection: 3000,
    maxVerificationPasses: 2,

    scrollTolerance: 3,
    maxNoMovementRetries: 5,

    restoreScrollPosition: true,

    positionSampleInterval: 10,
    recordBoundaryObservations: true
  };

  const startedAt = new Date().toISOString();

  const messages = new Map();
  const technicalElements = new Map();
  const imageRecords = new Map();
  const linkRecords = new Map();

  const warnings = new Set();
  const unclassifiedMessages = new Set();
  const missingTranscriptKeys = new Set();

  const primaryDownOrder = [];
  const primaryDownOrderSet = new Set();

  const traversalPasses = [];
  const positionObservations = [];

  const imageUrlFirstSeen = new Map();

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
  // 3. IDENTIFICAÇÃO E CLASSIFICAÇÃO DE ELEMENTOS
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
          source: current === element
            ? "self"
            : "ancestor",
          tagName: current.tagName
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
        tagName: descendant.tagName
      };
    }

    return {
      value: null,
      source: "not-found",
      tagName: null
    };
  }

  function classifyTechnicalElement(transcriptKey) {
    if (!transcriptKey) return null;

    const key = transcriptKey.toLowerCase();

    if (
      key.startsWith("chatgpt-reasoning-group-")
    ) {
      return "reasoning";
    }

    if (
      key.startsWith("chatgpt-python-execution-")
    ) {
      return "python-execution";
    }

    if (
      key.startsWith("chatgpt-code-execution-")
    ) {
      return "code-execution";
    }

    if (
      key.startsWith("chatgpt-tool-") ||
      key.startsWith("tool-message-")
    ) {
      return "tool-message";
    }

    return null;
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

    const fallbackSource = [
      turnKey || "no-turn",
      role || "unknown",
      text
    ].join("|");

    const id = hashString(fallbackSource);

    missingTranscriptKeys.add(id);

    warnings.add(
      `Mensagem sem data-transcript-key: ${id}`
    );

    return {
      id,
      transcriptKey: null,
      hasStrongId: false
    };
  }

  // ============================================================
  // 4. CLASSIFICAÇÃO INDICATIVA DE IMAGENS
  // ============================================================

  function classifyImage(img, src) {
    const alt = (
      safeAttribute(img, "alt") || ""
    ).toLowerCase();

    const url = String(src || "").toLowerCase();

    const width = img.naturalWidth || 0;
    const height = img.naturalHeight || 0;

    if (
      url.includes("google.com/s2/favicons") ||
      url.includes("favicon") ||
      url.includes("gstatic.com/favicon")
    ) {
      return "favicon";
    }

    if (
      width > 0 &&
      height > 0 &&
      width <= 64 &&
      height <= 64
    ) {
      return "small-ui-candidate";
    }

    if (
      alt.includes("avatar") ||
      alt.includes("profile") ||
      alt.includes("icon")
    ) {
      return "ui-candidate";
    }

    if (url.startsWith("data:image/")) {
      return "embedded-image";
    }

    if (
      width > 0 &&
      height > 0 &&
      width >= 160 &&
      height >= 100
    ) {
      return "content-candidate";
    }

    return "unclassified";
  }

  // ============================================================
  // 5. CAPTURA DE IMAGENS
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

      const category = classifyImage(img, src);

      const record = {
        id: key,
        messageId,
        imageIndex: index,

        src,
        rawSrc,

        alt: safeAttribute(img, "alt"),
        title: safeAttribute(img, "title"),

        category,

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

        previous.category = category;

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

      if (src && !imageUrlFirstSeen.has(src)) {
        imageUrlFirstSeen.set(src, key);
      }
    });

    return captured;
  }

  // ============================================================
  // 6. CAPTURA DE LINKS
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
  // 7. CAPTURA DE MENSAGENS VISÍVEIS
  // ============================================================

  function captureVisibleMessages(
    direction,
    passNumber,
    position
  ) {
    const elements = [
      ...document.querySelectorAll("[data-transcript-key]")
    ];

    const snapshotKeys = [];

    let added = 0;
    let updated = 0;
    let technicalCount = 0;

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

      const technicalType =
        classifyTechnicalElement(transcriptKey);

      if (technicalType) {
        technicalCount++;

        if (!technicalElements.has(transcriptKey)) {
          technicalElements.set(transcriptKey, {
            id: transcriptKey,
            transcriptKey,
            turnKey,
            technicalType,
            role,
            text,
            firstSeenAt: now(),
            lastSeenAt: now(),
            observations: 1
          });
        } else {
          const previous =
            technicalElements.get(transcriptKey);

          previous.lastSeenAt = now();
          previous.observations++;

          if (text.length > previous.text.length) {
            previous.text = text;
          }
        }

        // Encerra somente o processamento deste elemento.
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

        if (role && previous.role !== role) {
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

      if (
        direction === "down" &&
        passNumber === 0 &&
        !primaryDownOrderSet.has(messageId)
      ) {
        primaryDownOrderSet.add(messageId);
        primaryDownOrder.push(messageId);
      }
    });

    return {
      added,
      updated,
      technicalCount,
      snapshotKeys
    };
  }

  // ============================================================
  // 8. OBSERVAÇÕES DE POSIÇÃO
  // ============================================================

  function recordPosition(
    direction,
    passNumber,
    step,
    phase,
    state,
    snapshotCount
  ) {
    const isBoundary =
      state.scrollTop <= CONFIG.scrollTolerance ||
      state.scrollTop >=
        state.maxScrollTop - CONFIG.scrollTolerance;

    const shouldRecord =
      step === 0 ||
      step % CONFIG.positionSampleInterval === 0 ||
      (
        CONFIG.recordBoundaryObservations &&
        isBoundary
      ) ||
      phase === "final";

    if (!shouldRecord) return;

    positionObservations.push({
      direction,
      passNumber,
      step,
      phase,

      scrollTop: state.scrollTop,
      scrollHeight: state.scrollHeight,
      clientHeight: state.clientHeight,
      maxScrollTop: state.maxScrollTop,

      visibleTranscriptCount: snapshotCount,
      totalCapturedMessages: messages.size,

      timestamp: now()
    });
  }

  // ============================================================
  // 9. PERCURSO INCREMENTAL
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

    const initialCapture = captureVisibleMessages(
      direction,
      passNumber,
      startState.scrollTop
    );

    addedTotal += initialCapture.added;
    updatedTotal += initialCapture.updated;

    recordPosition(
      direction,
      passNumber,
      0,
      "initial",
      startState,
      initialCapture.snapshotKeys.length
    );

    while (steps < CONFIG.maxStepsPerDirection) {
      const state = getScrollState();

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

      const target = isUp
        ? Math.max(0, state.scrollTop - distance)
        : Math.min(
            state.maxScrollTop,
            state.scrollTop + distance
          );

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

      recordPosition(
        direction,
        passNumber,
        steps,
        "movement",
        afterState,
        afterCapture.snapshotKeys.length
      );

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

      if (steps % 25 === 0) {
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

    const finalState = getScrollState();

    const finalCapture = captureVisibleMessages(
      direction,
      passNumber,
      finalState.scrollTop
    );

    addedTotal += finalCapture.added;
    updatedTotal += finalCapture.updated;

    recordPosition(
      direction,
      passNumber,
      steps,
      "final",
      finalState,
      finalCapture.snapshotKeys.length
    );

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
  // 10. ORDENAÇÃO CRONOLÓGICA
  // ============================================================

  function calculateChronologicalOrder() {
    const ordered = [];
    const included = new Set();

    for (const id of primaryDownOrder) {
      if (
        messages.has(id) &&
        !included.has(id)
      ) {
        included.add(id);
        ordered.push(id);
      }
    }

    const remaining = [...messages.values()]
      .filter(message => !included.has(message.id))
      .sort((a, b) => a.sequence - b.sequence);

    if (remaining.length > 0) {
      orderConflictCount = remaining.length;

      warnings.add(
        `${remaining.length} mensagens não foram observadas na passagem descendente inicial. Revisar posição cronológica.`
      );

      remaining.forEach(message => {
        ordered.push(message.id);
      });
    }

    return ordered;
  }

  // ============================================================
  // 11. INVENTÁRIO E INTEGRIDADE DE IMAGENS
  // ============================================================

  function buildImageStatistics(allImages) {
    const urlCounts = new Map();

    for (const image of allImages) {
      if (!image.src) continue;

      urlCounts.set(
        image.src,
        (urlCounts.get(image.src) || 0) + 1
      );
    }

    const duplicateUrlRecords = allImages.filter(
      image =>
        image.src &&
        urlCounts.get(image.src) > 1
    );

    const uniqueUrls = [...urlCounts.keys()];

    const incompleteImages = allImages.filter(
      image =>
        !image.src ||
        !image.complete ||
        image.naturalWidth === 0 ||
        image.naturalHeight === 0
    );

    const categoryCounts = {};

    for (const image of allImages) {
      categoryCounts[image.category] =
        (categoryCounts[image.category] || 0) + 1;
    }

    return {
      uniqueUrls,
      urlCounts,
      duplicateUrlRecords,
      incompleteImages,
      categoryCounts
    };
  }

  // ============================================================
  // 12. COBERTURA
  // ============================================================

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
  // 13. EXPORTAÇÃO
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

    const imageStats =
      buildImageStatistics(allImages);

    const coverageStatus =
      evaluateCoverage();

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

      technicalElements: [
        ...technicalElements.values()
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
        "category",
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

        userMessageCount: orderedMessages.filter(
          message => message.role === "user"
        ).length,

        assistantMessageCount: orderedMessages.filter(
          message => message.role === "assistant"
        ).length,

        unclassifiedMessageCount:
          unclassifiedMessages.size,

        technicalElementCount:
          technicalElements.size,

        duplicateMessageCount,
        updatedMessageCount,

        imageRecordCount: allImages.length,

        uniqueImageUrlCount:
          imageStats.uniqueUrls.length,

        duplicateImageUrlRecordCount:
          imageStats.duplicateUrlRecords.length,

        incompleteImageCount:
          imageStats.incompleteImages.length,

        imageCategoryCounts:
          imageStats.categoryCounts,

        linkCount: allLinks.length,

        missingTranscriptKeyCount:
          missingTranscriptKeys.size,

        excludedTechnicalCount:
          technicalElements.size
      },

      imageInventory: {
        uniqueUrls: imageStats.uniqueUrls,

        duplicateUrlCounts: [
          ...imageStats.urlCounts.entries()
        ]
          .filter(([, count]) => count > 1)
          .map(([url, count]) => ({
            url,
            recordCount: count
          }))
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

        userMessageCount: orderedMessages.filter(
          message => message.role === "user"
        ).length,

        assistantMessageCount: orderedMessages.filter(
          message => message.role === "assistant"
        ).length,

        technicalElementCount:
          technicalElements.size,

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
          orderConflictCount,

        imageRecordsMatchCSV:
          allImages.length === imageRecords.size,

        linkRecordsMatchCSV:
          allLinks.length === linkRecords.size
      },

      limitations: [
        "Os binários das imagens não são baixados.",
        "As URLs podem depender de autenticação ou expiração.",
        "A captura depende dos elementos disponíveis no DOM.",
        "A rolagem incremental reduz o risco de saltar conteúdo virtualizado, mas não garante captura absoluta.",
        "A ordem cronológica usa a primeira passagem descendente como referência.",
        "Mensagens sem identificador nativo exigem revisão.",
        "O status verified representa estabilidade observada, não prova absoluta de completude histórica.",
        "A classificação de imagens é técnica e indicativa, não editorial.",
        "A associação definitiva das imagens ao manuscrito exige revisão humana."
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
  // 14. EXECUÇÃO PRINCIPAL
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
      console.log("Etapa 1: percurso até o início.");

      await traverse("up", 0);

      console.log("Etapa 2: percurso descendente completo.");

      await traverse("down", 0);

      for (
        let pass = 1;
        pass <= CONFIG.maxVerificationPasses;
        pass++
      ) {
        verificationPasses = pass;

        const before = messages.size;

        console.log(
          `Verificação ${pass}: percurso ascendente.`
        );

        await traverse("up", pass);

        console.log(
          `Verificação ${pass}: percurso descendente.`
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

    // ==========================================================
    // 15. EXPORTAÇÃO DOS ARQUIVOS
    // ==========================================================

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

    await sleep(700);

    downloadFile(
      `${output.prefix}-images.csv`,
      output.imagesCSV,
      "text/csv;charset=utf-8"
    );

    await sleep(700);

    downloadFile(
      `${output.prefix}-links.csv`,
      output.linksCSV,
      "text/csv;charset=utf-8"
    );

    await sleep(700);

    downloadFile(
      `${output.prefix}-manifest.json`,
      JSON.stringify(
        output.manifest,
        null,
        2
      ),
      "application/json;charset=utf-8"
    );

    // ==========================================================
    // 16. RELATÓRIO FINAL
    // ==========================================================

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

      technicalElements: counts.technicalElementCount,

      images: counts.imageRecordCount,
      uniqueImageUrls: counts.uniqueImageUrlCount,
      duplicateImageRecords:
        counts.duplicateImageUrlRecordCount,

      incompleteImages: counts.incompleteImageCount,

      links: counts.linkCount,

      duplicates: counts.duplicateMessageCount,
      updatedMessages: counts.updatedMessageCount,

      unclassifiedMessages:
        counts.unclassifiedMessageCount,

      missingTranscriptKeys:
        counts.missingTranscriptKeyCount,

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
      "Distribuição das imagens:",
      counts.imageCategoryCounts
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
      `Elementos técnicos: ${counts.technicalElementCount}\n` +
      `Imagens: ${counts.imageRecordCount}\n` +
      `URLs únicas: ${counts.uniqueImageUrlCount}\n` +
      `Links: ${counts.linkCount}\n` +
      `Cobertura: ${output.manifest.coverage.coverageStatus}\n\n` +
      "Foram solicitados quatro downloads.\n" +
      "Confira se todos foram salvos."
    );
  }

  // ============================================================
  // 17. INICIALIZAÇÃO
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