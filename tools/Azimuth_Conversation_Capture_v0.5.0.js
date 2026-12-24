(() => {
  "use strict";

  // ============================================================
  // AZIMUTH CONVERSATION CAPTURE
  // Version: 0.5.0
  // Captura bruta; não faz associação editorial automática.
  // Execução: Console do navegador (F12).
  // ============================================================

  const VERSION = "0.5.0";
  const CONFIG = {
    scrollSelector: ".thread-scroll-container",
    stepRatio: 0.65,
    waitMs: 700,
    boundaryRetries: 4,
    maxStepsPerDirection: 3000,
    maxVerificationPasses: 4,
    requiredStableVerificationPasses: 2,
    scrollTolerance: 3,
    maxNoMovementRetries: 5,
    restoreScrollPosition: true,
    positionSampleInterval: 10
  };

  const startedAt = new Date().toISOString();
  const messages = new Map();
  const technicalElements = new Map();
  const imageRecords = new Map();
  const linkRecords = new Map();
  const warnings = new Set();
  const unclassifiedMessages = new Set();
  const missingTranscriptKeys = new Set();
  const traversalPasses = [];
  const positionObservations = [];
  const primaryDownOrder = [];
  const primaryDownOrderSet = new Set();

  let scrollElement = null;
  let sequenceCounter = 0;
  let duplicateMessageCount = 0;
  let updatedMessageCount = 0;
  let messageObservationCount = 0;
  let imageObservationCount = 0;
  let linkObservationCount = 0;
  let imageUpdateCount = 0;
  let linkUpdateCount = 0;
  let verificationPasses = 0;
  let stableVerificationPasses = 0;
  let newMessagesOnFinalPass = 0;
  let newImagesOnFinalPass = 0;
  let newLinksOnFinalPass = 0;
  let captureError = null;
  let orderConflictCount = 0;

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

  const restoredScrollState = { scrollTop: null };

  const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
  const now = () => new Date().toISOString();

  function safeText(element) {
    if (!element) return "";
    try {
      return (element.innerText || element.textContent || "")
        .replace(/\u00a0/g, " ").trim();
    } catch {
      return "";
    }
  }

  function attr(element, name) {
    try {
      return element?.getAttribute(name) || null;
    } catch {
      return null;
    }
  }

  function slugify(value) {
    return String(value || "").normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^\w.-]+/g, "-")
      .replace(/^-+|-+$/g, "").toLowerCase();
  }

  function csvEscape(value) {
    if (value === null || value === undefined) return "";
    return `"${String(value).replace(/"/g, '""')}"`;
  }

  function toCSV(headers, rows) {
    return [
      headers.map(csvEscape).join(","),
      ...rows.map(row => headers.map(key => csvEscape(row[key])).join(","))
    ].join("\r\n");
  }

  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 15000);
  }

  function findScrollContainer() {
    const preferred = document.querySelector(CONFIG.scrollSelector);

    if (preferred && preferred.scrollHeight > preferred.clientHeight) {
      return preferred;
    }

    const candidates = [...document.querySelectorAll("*")].filter(el => {
      const overflow = getComputedStyle(el).overflowY;
      return ["auto", "scroll"].includes(overflow) &&
        el.scrollHeight > el.clientHeight + 100;
    });

    candidates.sort((a, b) => b.scrollHeight - a.scrollHeight);
    return candidates[0] || null;
  }

  function getMaxScrollTop() {
    return Math.max(0, scrollElement.scrollHeight - scrollElement.clientHeight);
  }

  function getScrollState() {
    return {
      scrollTop: scrollElement.scrollTop,
      scrollHeight: scrollElement.scrollHeight,
      clientHeight: scrollElement.clientHeight,
      maxScrollTop: getMaxScrollTop()
    };
  }

  async function setScrollPosition(position) {
    scrollElement.scrollTo({ top: position, behavior: "instant" });
    await sleep(CONFIG.waitMs);
  }

  function getTranscriptKey(element) {
    return attr(element, "data-transcript-key");
  }

  function getTurnKey(element) {
    const turn = element.closest("[data-virtualized-turn]");
    return turn ? attr(turn, "data-turn-key") : null;
  }

  function getRole(element) {
    let current = element;

    while (current && current !== document.body) {
      const role = attr(current, "data-conversation-role");

      if (role) {
        return {
          value: role,
          source: current === element ? "self" : "ancestor",
          tagName: current.tagName
        };
      }

      current = current.parentElement;
    }

    const descendant = element.querySelector("[data-conversation-role]");

    if (descendant) {
      return {
        value: attr(descendant, "data-conversation-role"),
        source: "descendant",
        tagName: descendant.tagName
      };
    }

    return { value: null, source: "not-found", tagName: null };
  }

  function classifyTechnicalElement(key) {
    if (!key) return null;

    const value = key.toLowerCase();

    if (value.startsWith("chatgpt-reasoning-group-")) return "reasoning";
    if (value.startsWith("chatgpt-python-execution-")) return "python-execution";
    if (value.startsWith("chatgpt-code-execution-")) return "code-execution";

    if (
      value.startsWith("chatgpt-tool-") ||
      value.startsWith("tool-message-")
    ) {
      return "tool-message";
    }

    return null;
  }

  function classifyImage(img, src) {
    const alt = (attr(img, "alt") || "").toLowerCase();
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

    if (width > 0 && height > 0 && width <= 64 && height <= 64) {
      return "small-ui-candidate";
    }

    if (
      alt.includes("avatar") ||
      alt.includes("profile") ||
      alt.includes("icon")
    ) {
      return "ui-candidate";
    }

    if (url.startsWith("data:image/")) return "embedded-image";
    if (width >= 160 && height >= 100) return "content-candidate";

    return "unclassified";
  }

  function updateImageRecord(record, incoming) {
    let changed = false;

    const fields = [
      "src", "rawSrc", "alt", "title", "category",
      "naturalWidth", "naturalHeight",
      "renderedWidth", "renderedHeight",
      "complete", "loading", "outerHTML"
    ];

    for (const field of fields) {
      const oldValue = record[field];
      const newValue = incoming[field];
      let shouldReplace = false;

      if ([
        "naturalWidth", "naturalHeight",
        "renderedWidth", "renderedHeight"
      ].includes(field)) {
        shouldReplace =
          Number(newValue || 0) > Number(oldValue || 0) ||
          (field.startsWith("rendered") && newValue !== oldValue);
      } else if (["src", "rawSrc", "alt", "title"].includes(field)) {
        shouldReplace = Boolean(newValue) && newValue !== oldValue;
      } else {
        shouldReplace = newValue !== oldValue;
      }

      if (shouldReplace) {
        record[field] = newValue;
        changed = true;
      }
    }

    record.lastSeenAt = incoming.lastSeenAt;
    record.observations++;
    imageObservationCount++;

    if (changed) imageUpdateCount++;

    return changed;
  }

  function captureImages(messageElement, messageId) {
    const elements = [...messageElement.querySelectorAll("img")];
    const captured = [];

    elements.forEach((img, index) => {
      const rect = img.getBoundingClientRect();
      const src = img.currentSrc || img.src || null;
      const key = `${messageId}|${index}`;

      const incoming = {
        id: key,
        messageId,
        imageIndex: index,
        src,
        rawSrc: attr(img, "src"),
        alt: attr(img, "alt"),
        title: attr(img, "title"),
        category: classifyImage(img, src),
        naturalWidth: img.naturalWidth || 0,
        naturalHeight: img.naturalHeight || 0,
        renderedWidth: Math.round(rect.width),
        renderedHeight: Math.round(rect.height),
        complete: Boolean(img.complete),
        loading: attr(img, "loading"),
        outerHTML: img.outerHTML,
        firstSeenAt: now(),
        lastSeenAt: now(),
        observations: 1
      };

      const previous = imageRecords.get(key);

      if (previous) {
        updateImageRecord(previous, incoming);
        captured.push(previous);
      } else {
        imageRecords.set(key, incoming);
        imageObservationCount++;
        captured.push(incoming);
      }
    });

    return captured;
  }

  function captureLinks(messageElement, messageId) {
    const elements = [...messageElement.querySelectorAll("a[href]")];
    const captured = [];

    elements.forEach((anchor, index) => {
      const href = anchor.href || attr(anchor, "href");
      if (!href) return;

      const key = `${messageId}|${index}`;

      const incoming = {
        id: key,
        messageId,
        linkIndex: index,
        href,
        text: safeText(anchor),
        title: attr(anchor, "title"),
        firstSeenAt: now(),
        lastSeenAt: now(),
        observations: 1
      };

      const previous = linkRecords.get(key);

      if (previous) {
        let changed = false;

        if (href !== previous.href) {
          previous.href = href;
          changed = true;
        }

        if (incoming.text.length > (previous.text || "").length) {
          previous.text = incoming.text;
          changed = true;
        }

        if (incoming.title && incoming.title !== previous.title) {
          previous.title = incoming.title;
          changed = true;
        }

        previous.lastSeenAt = incoming.lastSeenAt;
        previous.observations++;
        linkObservationCount++;

        if (changed) linkUpdateCount++;

        captured.push(previous);
      } else {
        linkRecords.set(key, incoming);
        linkObservationCount++;
        captured.push(incoming);
      }
    });

    return captured;
  }

  function getMessageIdentity(element, role, turnKey, text) {
    const transcriptKey = getTranscriptKey(element);

    if (transcriptKey) {
      return {
        id: transcriptKey,
        transcriptKey,
        hasStrongId: true
      };
    }

    // IDs provisórios distintos: não fundir mensagens sem chave nativa.
    const id = `provisional-${++sequenceCounter}`;

    missingTranscriptKeys.add(id);
    warnings.add(`Mensagem sem data-transcript-key: ${id}`);

    return {
      id,
      transcriptKey: null,
      hasStrongId: false
    };
  }

  function captureVisibleMessages(direction, passNumber) {
    const turns = [...document.querySelectorAll("[data-virtualized-turn]")];
    const elements = [];
    const seenElements = new Set();

    for (const turn of turns) {
      for (const element of turn.querySelectorAll("[data-transcript-key]")) {
        if (!seenElements.has(element)) {
          seenElements.add(element);
          elements.push(element);
        }
      }
    }

    const snapshotKeys = [];
    let added = 0;
    let updated = 0;
    let technicalCount = 0;

    for (const element of elements) {
      const transcriptKey = getTranscriptKey(element);
      const turnKey = getTurnKey(element);
      const roleInfo = getRole(element);
      const role = roleInfo.value;
      const text = safeText(element);
      const hasMedia = Boolean(element.querySelector("img, a"));

      if (!text && !hasMedia) continue;

      const technicalType = classifyTechnicalElement(transcriptKey);

      if (technicalType) {
        technicalCount++;

        const previous = technicalElements.get(transcriptKey);

        if (!previous) {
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
          previous.lastSeenAt = now();
          previous.observations++;

          if (text.length > previous.text.length) {
            previous.text = text;
          }
        }

        continue;
      }

      const identity = getMessageIdentity(element, role, turnKey, text);
      const messageId = identity.id;
      const rect = element.getBoundingClientRect();
      const absoluteTop = rect.top + scrollElement.scrollTop;

      snapshotKeys.push(messageId);
      messageObservationCount++;

      if (!["user", "assistant"].includes(role)) {
        unclassifiedMessages.add(messageId);
        warnings.add(`Papel não identificado: ${messageId}`);
      }

      const images = captureImages(element, messageId);
      const links = captureLinks(element, messageId);
      const previous = messages.get(messageId);

      if (previous) {
        duplicateMessageCount++;
        previous.lastSeenAt = now();
        previous.observationCount++;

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

        if (absoluteTop !== previous.lastAbsoluteTop) {
          previous.lastAbsoluteTop = absoluteTop;
          changed = true;
        }

        const knownImageIds = new Set(previous.images.map(item => item.id));

        for (const image of images) {
          if (!knownImageIds.has(image.id)) {
            previous.images.push(image);
            knownImageIds.add(image.id);
            changed = true;
          }
        }

        const knownLinkIds = new Set(previous.links.map(item => item.id));

        for (const link of links) {
          if (!knownLinkIds.has(link.id)) {
            previous.links.push(link);
            knownLinkIds.add(link.id);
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
          firstScrollTop: scrollElement.scrollTop,
          absoluteTop,
          lastAbsoluteTop: absoluteTop,
          observationCount: 1,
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
    }

    return { added, updated, technicalCount, snapshotKeys };
  }

  function recordPosition(direction, passNumber, step, phase, state, snapshotCount) {
    const boundary =
      state.scrollTop <= CONFIG.scrollTolerance ||
      state.scrollTop >= state.maxScrollTop - CONFIG.scrollTolerance;

    if (
      step !== 0 &&
      step % CONFIG.positionSampleInterval !== 0 &&
      !boundary &&
      phase !== "final"
    ) {
      return;
    }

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

    const first = captureVisibleMessages(direction, passNumber);
    addedTotal += first.added;
    updatedTotal += first.updated;

    recordPosition(
      direction,
      passNumber,
      0,
      "initial",
      startState,
      first.snapshotKeys.length
    );

    while (steps < CONFIG.maxStepsPerDirection) {
      const state = getScrollState();

      const atBoundary = isUp
        ? state.scrollTop <= CONFIG.scrollTolerance
        : state.scrollTop >= state.maxScrollTop - CONFIG.scrollTolerance;

      if (atBoundary) {
        stableCount++;

        const snap = captureVisibleMessages(direction, passNumber);
        addedTotal += snap.added;
        updatedTotal += snap.updated;

        if (stableCount >= CONFIG.boundaryRetries) {
          boundaryReached = true;
          break;
        }

        await sleep(CONFIG.waitMs);
        continue;
      }

      stableCount = 0;

      if (
        previousPosition !== null &&
        Math.abs(state.scrollTop - previousPosition) <= CONFIG.scrollTolerance
      ) {
        noMovementCount++;
      } else {
        noMovementCount = 0;
      }

      if (noMovementCount >= CONFIG.maxNoMovementRetries) {
        warnings.add(`Rolagem sem movimento: ${direction}, passagem ${passNumber}.`);
        break;
      }

      previousPosition = state.scrollTop;

      const distance = Math.max(150, state.clientHeight * CONFIG.stepRatio);

      const target = isUp
        ? Math.max(0, state.scrollTop - distance)
        : Math.min(state.maxScrollTop, state.scrollTop + distance);

      await setScrollPosition(target);

      const afterState = getScrollState();
      const snapshot = captureVisibleMessages(direction, passNumber);

      addedTotal += snapshot.added;
      updatedTotal += snapshot.updated;
      steps++;

      recordPosition(
        direction,
        passNumber,
        steps,
        "movement",
        afterState,
        snapshot.snapshotKeys.length
      );

      const moved =
        Math.abs(afterState.scrollTop - state.scrollTop) > CONFIG.scrollTolerance;

      if (moved) {
        noMovementCount = 0;
      } else {
        noMovementCount++;

        const atCurrentBoundary = isUp
          ? afterState.scrollTop <= CONFIG.scrollTolerance
          : afterState.scrollTop >= afterState.maxScrollTop - CONFIG.scrollTolerance;

        if (
          !atCurrentBoundary &&
          noMovementCount >= CONFIG.maxNoMovementRetries
        ) {
          warnings.add(
            `Percurso interrompido sem alcançar a extremidade: ${direction}, passagem ${passNumber}.`
          );
          break;
        }
      }

      if (steps % 25 === 0) {
        console.log(
          `[Azimuth ${VERSION}] ${direction} / passagem ${passNumber}: ` +
          `${steps} movimentos; ${messages.size} mensagens.`
        );
      }
    }

    if (steps >= CONFIG.maxStepsPerDirection && !boundaryReached) {
      limitReached = true;
      warnings.add(
        `Limite de movimentos atingido: ${direction}, passagem ${passNumber}.`
      );
    }

    const finalState = getScrollState();
    const finalCapture = captureVisibleMessages(direction, passNumber);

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
      startClientHeight: startState.clientHeight,
      endClientHeight: finalState.clientHeight,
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

  function calculateChronologicalOrder() {
    const records = [...messages.values()];

    records.sort((a, b) => {
      const delta = Number(a.absoluteTop) - Number(b.absoluteTop);

      if (Number.isFinite(delta) && Math.abs(delta) > 1) {
        return delta;
      }

      return a.sequence - b.sequence;
    });

    const orderedIds = records.map(message => message.id);
    const primaryPositions = new Map(
      primaryDownOrder.map((id, index) => [id, index])
    );

    let lastPrimaryIndex = -1;

    for (const message of records) {
      if (!primaryPositions.has(message.id)) continue;

      const current = primaryPositions.get(message.id);

      if (current < lastPrimaryIndex) {
        orderConflictCount++;
      }

      lastPrimaryIndex = Math.max(lastPrimaryIndex, current);
    }

    return orderedIds;
  }

  function buildImageStatistics(images) {
    const urlCounts = new Map();

    for (const image of images) {
      if (image.src) {
        urlCounts.set(image.src, (urlCounts.get(image.src) || 0) + 1);
      }
    }

    const uniqueUrls = [...urlCounts.keys()];

    const duplicateUrlRecords = images.filter(
      image => image.src && urlCounts.get(image.src) > 1
    );

    const incompleteImages = images.filter(
      image =>
        !image.src ||
        !image.complete ||
        !image.naturalWidth ||
        !image.naturalHeight
    );

    const categoryCounts = {};

    for (const image of images) {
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

  function evaluateCoverage() {
    const initialUp = traversalPasses.find(
      p => p.direction === "up" && p.passNumber === 0
    );

    const initialDown = traversalPasses.find(
      p => p.direction === "down" && p.passNumber === 0
    );

    const verification = traversalPasses.filter(
      p => p.passNumber > 0
    );

    const allVerificationBoundaries =
      verification.length > 0 &&
      verification.every(p => p.boundaryReached && !p.limitReached);

    const allInitialBoundaries = Boolean(
      initialUp?.boundaryReached && initialDown?.boundaryReached
    );

    const noFallbackIds = missingTranscriptKeys.size === 0;
    const rolesComplete = unclassifiedMessages.size === 0;
    const noWarnings = warnings.size === 0;

    if (
      !captureError &&
      allInitialBoundaries &&
      allVerificationBoundaries &&
      stableVerificationPasses >= CONFIG.requiredStableVerificationPasses &&
      newMessagesOnFinalPass === 0 &&
      newImagesOnFinalPass === 0 &&
      newLinksOnFinalPass === 0 &&
      noFallbackIds &&
      rolesComplete &&
      orderConflictCount === 0 &&
      noWarnings
    ) {
      return "verified";
    }

    if (
      captureError ||
      !allInitialBoundaries ||
      verification.some(p => p.limitReached) ||
      missingTranscriptKeys.size > 0 ||
      !rolesComplete
    ) {
      return "incomplete";
    }

    return "undetermined";
  }

  function buildExports(sectionNumber, sectionTitle) {
    const chronologicalOrder = calculateChronologicalOrder();

    const orderedMessages = chronologicalOrder
      .map(id => messages.get(id))
      .filter(Boolean);

    const allImages = [...imageRecords.values()];
    const allLinks = [...linkRecords.values()];
    const imageStats = buildImageStatistics(allImages);
    const coverageStatus = evaluateCoverage();

    const prefix = [
      "azimuth",
      slugify(sectionNumber),
      slugify(sectionTitle)
    ].filter(Boolean).join("-");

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
      technicalElements: [...technicalElements.values()],
      chronologicalOrder,
      orderReference: "Posição vertical observada no DOM; sequência como desempate",
      orderConflictCount,
      warnings: [...warnings]
    };

    const imagesCSV = toCSV([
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
    ], allImages);

    const linksCSV = toCSV([
      "id",
      "messageId",
      "linkIndex",
      "href",
      "text",
      "title",
      "firstSeenAt",
      "lastSeenAt",
      "observations"
    ], allLinks);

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
        stableVerificationPasses,
        requiredStableVerificationPasses:
          CONFIG.requiredStableVerificationPasses,
        newMessagesOnFinalPass,
        newImagesOnFinalPass,
        newLinksOnFinalPass,

        initialUpReachedBoundary: Boolean(
          traversalPasses.find(
            p => p.direction === "up" && p.passNumber === 0
          )?.boundaryReached
        ),

        initialDownReachedBoundary: Boolean(
          traversalPasses.find(
            p => p.direction === "down" && p.passNumber === 0
          )?.boundaryReached
        ),

        orderConflictCount,
        warnings: [...warnings],

        note:
          "verified significa estabilidade observada pelo algoritmo; " +
          "não comprova completude absoluta do histórico."
      },

      counts: {
        messageCount: messages.size,
        userMessageCount: orderedMessages.filter(
          m => m.role === "user"
        ).length,
        assistantMessageCount: orderedMessages.filter(
          m => m.role === "assistant"
        ).length,

        unclassifiedMessageCount: unclassifiedMessages.size,
        technicalElementCount: technicalElements.size,

        duplicateMessageCount,
        updatedMessageCount,
        messageObservationCount,

        imageRecordCount: allImages.length,
        uniqueImageUrlCount: imageStats.uniqueUrls.length,
        duplicateImageUrlRecordCount:
          imageStats.duplicateUrlRecords.length,
        incompleteImageCount: imageStats.incompleteImages.length,
        imageObservationCount,
        imageUpdateCount,
        imageCategoryCounts: imageStats.categoryCounts,

        linkCount: allLinks.length,
        linkObservationCount,
        linkUpdateCount,

        missingTranscriptKeyCount: missingTranscriptKeys.size,
        excludedTechnicalCount: technicalElements.size
      },

      imageInventory: {
        uniqueUrls: imageStats.uniqueUrls,

        duplicateUrlCounts: [...imageStats.urlCounts.entries()]
          .filter(([, count]) => count > 1)
          .map(([url, recordCount]) => ({ url, recordCount }))
      },

      scroll: {
        initialScrollTop: initialScrollState.scrollTop,
        initialScrollHeight: initialScrollState.scrollHeight,
        initialClientHeight: initialScrollState.clientHeight,

        finalTraversalScrollTop: finalTraversalState.scrollTop,
        finalTraversalScrollHeight: finalTraversalState.scrollHeight,
        finalTraversalClientHeight: finalTraversalState.clientHeight,
        finalMaxScrollTop: finalTraversalState.maxScrollTop,

        restoredScrollTop: restoredScrollState.scrollTop
      },

      traversalPasses,
      positionObservations,

      integrity: {
        jsonMessageCount: orderedMessages.length,
        csvImageCount: allImages.length,
        csvLinkCount: allLinks.length,

        imageRecordsWithoutUrl:
          allImages.filter(i => !i.src).length,

        imagesWithoutNaturalDimensions:
          allImages.filter(i => !i.naturalWidth || !i.naturalHeight).length,

        messagesWithoutStrongId: missingTranscriptKeys.size,
        unclassifiedMessages: unclassifiedMessages.size,
        messagesOutsidePrimaryOrder: orderConflictCount,

        imageRecordsMatchCSV: allImages.length === imageRecords.size,
        linkRecordsMatchCSV: allLinks.length === linkRecords.size
      },

      limitations: [
        "Os binários das imagens não são baixados; são registradas URLs e propriedades do DOM.",
        "As URLs podem depender de autenticação ou expiração.",
        "A captura depende dos elementos disponíveis no DOM e da virtualização da interface.",
        "A ordenação por posição vertical é uma estimativa observacional; conflitos são sinalizados.",
        "Mensagens sem data-transcript-key recebem IDs provisórios distintos e exigem revisão.",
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

  async function main() {
    const sectionNumber = prompt(
      "Identificador da extração (ex.: guia-arrais-amador-m1m4):"
    );

    if (sectionNumber === null) return;

    const sectionTitle = prompt("Título da conversa ou projeto:");
    if (sectionTitle === null) return;

    scrollElement = findScrollContainer();

    if (!scrollElement) {
      alert("Não foi possível localizar o contêiner de rolagem da conversa.");
      return;
    }

    initialScrollState.scrollTop = scrollElement.scrollTop;
    initialScrollState.scrollHeight = scrollElement.scrollHeight;
    initialScrollState.clientHeight = scrollElement.clientHeight;

    console.log("======================================");
    console.log("AZIMUTH CONVERSATION CAPTURE", VERSION);
    console.log("Contêiner identificado:", scrollElement);
    console.log("Estado inicial:", initialScrollState);
    console.log("======================================");

    try {
      console.log("Etapa 1: percurso ascendente inicial.");
      await traverse("up", 0);

      console.log("Etapa 2: percurso descendente inicial.");
      await traverse("down", 0);

      let previousSignature = null;

      for (
        let pass = 1;
        pass <= CONFIG.maxVerificationPasses;
        pass++
      ) {
        verificationPasses = pass;

        const before = {
          messages: messages.size,
          images: imageRecords.size,
          links: linkRecords.size,
          height: scrollElement.scrollHeight
        };

        console.log(`Verificação ${pass}: percurso ascendente.`);
        await traverse("up", pass);

        console.log(`Verificação ${pass}: percurso descendente.`);
        await traverse("down", pass);

        const after = {
          messages: messages.size,
          images: imageRecords.size,
          links: linkRecords.size,
          height: scrollElement.scrollHeight
        };

        newMessagesOnFinalPass = after.messages - before.messages;
        newImagesOnFinalPass = after.images - before.images;
        newLinksOnFinalPass = after.links - before.links;

        const signature = [
          after.messages,
          after.images,
          after.links,
          after.height
        ].join("|");

        const stable =
          newMessagesOnFinalPass === 0 &&
          newImagesOnFinalPass === 0 &&
          newLinksOnFinalPass === 0 &&
          Math.abs(after.height - before.height) <= CONFIG.scrollTolerance &&
          traversalPasses.slice(-2).every(
            p => p.boundaryReached && !p.limitReached
          );

        if (stable && signature === previousSignature) {
          stableVerificationPasses++;
        } else if (stable) {
          stableVerificationPasses = 1;
        } else {
          stableVerificationPasses = 0;
        }

        previousSignature = signature;

        console.log(
          `Verificação ${pass}: novas mensagens=${newMessagesOnFinalPass}, ` +
          `imagens=${newImagesOnFinalPass}, links=${newLinksOnFinalPass}; ` +
          `estabilidade=${stableVerificationPasses}/` +
          `${CONFIG.requiredStableVerificationPasses}.`
        );

        if (
          stableVerificationPasses >=
          CONFIG.requiredStableVerificationPasses
        ) {
          break;
        }
      }
    } catch (error) {
      captureError = error;

      warnings.add(
        `Erro durante a captura: ${error?.message || String(error)}`
      );

      console.error("[Azimuth Capture] Erro:", error);
    } finally {
      const state = getScrollState();

      finalTraversalState.scrollTop = state.scrollTop;
      finalTraversalState.scrollHeight = state.scrollHeight;
      finalTraversalState.clientHeight = state.clientHeight;
      finalTraversalState.maxScrollTop = state.maxScrollTop;

      if (CONFIG.restoreScrollPosition) {
        try {
          await setScrollPosition(initialScrollState.scrollTop);
          restoredScrollState.scrollTop = scrollElement.scrollTop;
        } catch (error) {
          warnings.add(
            `Falha ao restaurar posição inicial: ${error?.message || String(error)}`
          );
        }
      }
    }

    const output = buildExports(sectionNumber, sectionTitle);

    console.log("Preparando os quatro arquivos de saída.");

    downloadFile(
      `${output.prefix}-conversation.json`,
      JSON.stringify(output.conversation, null, 2),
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
      JSON.stringify(output.manifest, null, 2),
      "application/json;charset=utf-8"
    );

    const counts = output.manifest.counts;

    console.log("======================================");
    console.log("CAPTURA FINALIZADA");

    console.table({
      version: VERSION,
      messages: counts.messageCount,
      userMessages: counts.userMessageCount,
      assistantMessages: counts.assistantMessageCount,
      technicalElements: counts.technicalElementCount,

      images: counts.imageRecordCount,
      uniqueImageUrls: counts.uniqueImageUrlCount,
      imageObservations: counts.imageObservationCount,
      imageUpdates: counts.imageUpdateCount,

      links: counts.linkCount,
      linkObservations: counts.linkObservationCount,
      linkUpdates: counts.linkUpdateCount,

      messageObservations: counts.messageObservationCount,
      duplicateMessages: counts.duplicateMessageCount,
      updatedMessages: counts.updatedMessageCount,

      unclassifiedMessages: counts.unclassifiedMessageCount,
      missingTranscriptKeys: counts.missingTranscriptKeyCount,
      orderConflicts: orderConflictCount,

      verificationPasses,
      stableVerificationPasses,

      coverage: output.manifest.coverage.coverageStatus
    });

    console.log("Passagens:", traversalPasses);
    console.log("Avisos:", [...warnings]);
    console.log("======================================");

    alert(
      "Captura concluída.\n\n" +
      `Mensagens: ${counts.messageCount}\n` +
      `Usuário: ${counts.userMessageCount}\n` +
      `Assistente: ${counts.assistantMessageCount}\n` +
      `Imagens: ${counts.imageRecordCount}\n` +
      `URLs únicas: ${counts.uniqueImageUrlCount}\n` +
      `Links: ${counts.linkCount}\n` +
      `Cobertura: ${output.manifest.coverage.coverageStatus}\n\n` +
      "Foram solicitados quatro downloads. Confira se todos foram salvos."
    );
  }

  main().catch(error => {
    console.error("[Azimuth Capture] Erro fatal:", error);

    alert(
      "Erro fatal durante a captura:\n" +
      (error?.message || String(error))
    );
  });
})();