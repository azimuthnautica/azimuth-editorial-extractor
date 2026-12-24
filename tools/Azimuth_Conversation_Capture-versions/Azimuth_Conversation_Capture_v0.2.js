
(async () => {
  "use strict";

  const VERSION = "0.2.0";
  const CONFIG = {
    stepRatio: 0.80,
    waitMs: 400,
    boundaryRetries: 4,
    maxStepsPerDirection: 1500,
    restoreScrollPosition: true
  };

  const sectionNumber = prompt("Número da seção ou módulo:");
  if (sectionNumber === null) return;

  const sectionTitle = prompt("Título da seção ou módulo:");
  if (sectionTitle === null) return;

  const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

  const now = () => new Date().toISOString();

  const cleanFileName = value =>
    String(value || "conversation")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-zA-Z0-9_-]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .toLowerCase();

  const hashText = value => {
    let hash = 2166136261;
    for (let i = 0; i < value.length; i++) {
      hash ^= value.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return (hash >>> 0).toString(16);
  };

  function findScrollContainer() {
    const preferred = document.querySelector(".thread-scroll-container");
    if (preferred && preferred.scrollHeight > preferred.clientHeight + 100) {
      return preferred;
    }

    const candidates = [...document.querySelectorAll("*")]
      .filter(el => {
        const style = getComputedStyle(el);
        return (
          ["auto", "scroll"].includes(style.overflowY) &&
          el.scrollHeight > el.clientHeight + 500
        );
      })
      .sort((a, b) => b.scrollHeight - a.scrollHeight);

    return candidates[0] || null;
  }

  const scroller = findScrollContainer();

  if (!scroller) {
    alert("Não foi possível identificar o contêiner de rolagem da conversa.");
    return;
  }

  const originalScrollTop = scroller.scrollTop;
  const originalScrollHeight = scroller.scrollHeight;

  const conversationId =
    location.pathname.split("/").filter(Boolean).pop() || "unknown";

  const conversationUrl = location.href;

  const messages = new Map();
  const excludedMessages = new Map();
  const imageRecords = new Map();
  const linkRecords = new Map();

  let totalSteps = 0;

  function captureVisibleMessages(direction) {
    const turns = [
      ...document.querySelectorAll("[data-virtualized-turn]")
    ];

    turns.forEach((turn, turnIndex) => {
      const turnKey =
        turn.querySelector("[data-turn-key]")
          ?.getAttribute("data-turn-key") || null;

      const transcriptMessages = [
        ...turn.querySelectorAll("[data-transcript-key]")
      ];

      transcriptMessages.forEach((message, messageIndex) => {
        const transcriptKey =
          message.getAttribute("data-transcript-key");

        const role = message
          .querySelector("[data-conversation-role]")
          ?.getAttribute("data-conversation-role") || null;

        const text = (message.innerText || "").trim();

        if (!text && !message.querySelector("img,a")) return;

        const fallbackKey = hashText(
          `${role || "unknown"}|${text}`
        );

        const messageId = transcriptKey || `fallback-${fallbackKey}`;

        const rect = message.getBoundingClientRect();

        const messageData = {
          id: messageId,
          transcriptKey,
          turnKey,
          role,
          text,
          textLength: text.length,
          turnIndexAtCapture: turnIndex,
          messageIndexAtCapture: messageIndex,
          firstSeenDirection: direction,
          position: {
            top: Math.round(rect.top),
            bottom: Math.round(rect.bottom),
            height: Math.round(rect.height)
          },
          images: [],
          links: []
        };

        if (!["user", "assistant"].includes(role)) {
          excludedMessages.set(messageId, {
            id: messageId,
            transcriptKey,
            turnKey,
            role,
            textLength: text.length,
            textStart: text.slice(0, 300)
          });
          return;
        }

        if (!messages.has(messageId)) {
          messages.set(messageId, messageData);
        }

        const storedMessage = messages.get(messageId);

        // Preserva o texto mais completo encontrado.
        if (text.length > storedMessage.text.length) {
          storedMessage.text = text;
          storedMessage.textLength = text.length;
        }

        const images = [...message.querySelectorAll("img")];

        images.forEach((img, imageIndex) => {
          const src = img.currentSrc || img.src || null;
          const rawSrc = img.getAttribute("src");

          const imageKey = `${messageId}|${src || rawSrc || imageIndex}`;

          if (!imageRecords.has(imageKey)) {
            const imageRect = img.getBoundingClientRect();

            const imageData = {
              id: imageKey,
              messageId,
              transcriptKey,
              turnKey,
              imageIndex,
              src,
              rawSrc,
              alt: img.alt || "",
              naturalWidth: img.naturalWidth || 0,
              naturalHeight: img.naturalHeight || 0,
              renderedWidth: Math.round(imageRect.width),
              renderedHeight: Math.round(imageRect.height),
              complete: img.complete,
              loading: img.loading || null,
              capturedAt: now()
            };

            imageRecords.set(imageKey, imageData);
            storedMessage.images.push(imageKey);
          }
        });

        const anchors = [...message.querySelectorAll("a[href]")];

        anchors.forEach((anchor, linkIndex) => {
          const href = anchor.href;
          if (!href) return;

          const linkKey = `${messageId}|${href}`;

          if (!linkRecords.has(linkKey)) {
            const linkData = {
              id: linkKey,
              messageId,
              transcriptKey,
              turnKey,
              linkIndex,
              href,
              text: (anchor.innerText || anchor.getAttribute("aria-label") || "").trim()
            };

            linkRecords.set(linkKey, linkData);
            storedMessage.links.push(linkKey);
          }
        });
      });
    });
  }

  async function traverse(direction) {
    let stableBoundaryCount = 0;
    let previousPosition = -1;
    let steps = 0;

    while (steps < CONFIG.maxStepsPerDirection) {
      captureVisibleMessages(direction);

      const maxScroll = Math.max(
        0,
        scroller.scrollHeight - scroller.clientHeight
      );

      const atBoundary = direction === "up"
        ? scroller.scrollTop <= 2
        : scroller.scrollTop >= maxScroll - 2;

      if (atBoundary) {
        if (Math.abs(scroller.scrollTop - previousPosition) < 2) {
          stableBoundaryCount++;
        } else {
          stableBoundaryCount = 0;
        }

        if (stableBoundaryCount >= CONFIG.boundaryRetries) break;
      } else {
        stableBoundaryCount = 0;
      }

      previousPosition = scroller.scrollTop;

      const step = Math.max(
        250,
        Math.floor(scroller.clientHeight * CONFIG.stepRatio)
      );

      const target = direction === "up"
        ? Math.max(0, scroller.scrollTop - step)
        : Math.min(maxScroll, scroller.scrollTop + step);

      scroller.scrollTo({ top: target, behavior: "instant" });

      await sleep(CONFIG.waitMs);

      steps++;
      totalSteps++;

      if (steps % 20 === 0) {
        console.log(
          `[Azimuth v${VERSION}] ${direction}: ${steps} passos | ` +
          `${messages.size} mensagens | ${imageRecords.size} imagens`
        );
      }
    }

    captureVisibleMessages(direction);

    return {
      direction,
      steps,
      finalScrollTop: scroller.scrollTop,
      finalScrollHeight: scroller.scrollHeight
    };
  }

  console.log("AZIMUTH CONVERSATION CAPTURE v0.2");
  console.log("Iniciando captura progressiva...");
  console.log("Não feche nem navegue para outra página durante o processo.");

  // Primeira captura: posição atual.
  captureVisibleMessages("initial");

  // Percorre até o início da conversa.
  const upward = await traverse("up");

  // Percorre novamente até o final, capturando o restante.
  const downward = await traverse("down");

  // Captura final da posição alcançada.
  captureVisibleMessages("final");

  const orderedMessages = [...messages.values()];

  const orderedImages = [...imageRecords.values()];
  const orderedLinks = [...linkRecords.values()];

  const roleCounts = {
    user: orderedMessages.filter(m => m.role === "user").length,
    assistant: orderedMessages.filter(m => m.role === "assistant").length
  };

  const conversation = {
    schemaVersion: VERSION,
    capturedAt: now(),
    section: {
      number: sectionNumber.trim(),
      title: sectionTitle.trim()
    },
    source: {
      url: conversationUrl,
      conversationId,
      pageTitle: document.title
    },
    capture: {
      method: "progressive-dom-scroll",
      scrollContainer: {
        className: scroller.className,
        initialScrollTop: originalScrollTop,
        initialScrollHeight: originalScrollHeight,
        finalScrollHeight: scroller.scrollHeight
      },
      directions: [upward, downward],
      totalSteps,
      messageCount: orderedMessages.length,
      imageCount: orderedImages.length,
      linkCount: orderedLinks.length,
      excludedMessageCount: excludedMessages.size,
      roleCounts
    },
    messages: orderedMessages,
    images: orderedImages,
    links: orderedLinks,
    excludedMessages: [...excludedMessages.values()]
  };

  const manifest = {
    schemaVersion: VERSION,
    generatedAt: now(),
    section: conversation.section,
    source: conversation.source,
    statistics: conversation.capture,
    files: [
      "conversation.json",
      "images.csv",
      "manifest.json"
    ],
    notes: [
      "Captura bruta da interface original.",
      "Nenhuma classificação editorial automática foi realizada.",
      "URLs foram registradas, mas os arquivos binários das imagens não foram baixados.",
      "Mensagens fora dos papéis user e assistant foram registradas separadamente."
    ]
  };

  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");

    anchor.href = url;
    anchor.download = filename;
    anchor.style.display = "none";

    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();

    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }

  function csvEscape(value) {
    const text = value == null ? "" : String(value);
    return `"${text.replace(/"/g, '""')}"`;
  }

  const csvColumns = [
    "messageId",
    "transcriptKey",
    "turnKey",
    "imageIndex",
    "src",
    "rawSrc",
    "alt",
    "naturalWidth",
    "naturalHeight",
    "renderedWidth",
    "renderedHeight",
    "complete",
    "loading"
  ];

  const csvRows = [
    csvColumns.join(","),
    ...orderedImages.map(image =>
      csvColumns.map(column => csvEscape(
        column === "messageId" ? image.messageId : image[column]
      )).join(",")
    )
  ];

  const prefix = `azimuth-${cleanFileName(sectionNumber)}-${cleanFileName(sectionTitle)}`;

  downloadFile(
    `${prefix}-conversation.json`,
    JSON.stringify(conversation, null, 2),
    "application/json;charset=utf-8"
  );

  await sleep(500);

  downloadFile(
    `${prefix}-images.csv`,
    "\uFEFF" + csvRows.join("\r\n"),
    "text/csv;charset=utf-8"
  );

  await sleep(500);

  downloadFile(
    `${prefix}-manifest.json`,
    JSON.stringify(manifest, null, 2),
    "application/json;charset=utf-8"
  );

  if (CONFIG.restoreScrollPosition) {
    await sleep(1000);
    scroller.scrollTo({
      top: originalScrollTop,
      behavior: "instant"
    });
  }

  console.log("AZIMUTH CAPTURE CONCLUÍDA");
  console.table({
    mensagens: orderedMessages.length,
    usuarios: roleCounts.user,
    assistente: roleCounts.assistant,
    imagens: orderedImages.length,
    links: orderedLinks.length,
    mensagensExcluidasDoTextoEditorial: excludedMessages.size,
    passosDeRolagem: totalSteps
  });

  console.log("Arquivos gerados:", prefix);
  console.log("Revise os downloads antes de iniciar outra captura.");

  return {
    conversation,
    manifest
  };
})();
