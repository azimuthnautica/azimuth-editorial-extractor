(() => {
  "use strict";

  const section = (prompt("Número da seção (ex.: 1.2):") || "").trim();
  if (!section) {
    alert("Captura cancelada: informe o número da seção.");
    return;
  }

  const title = (prompt("Título ou trecho do cabeçalho da seção:") || "").trim();
  if (!title) {
    alert("Captura cancelada: informe o título da seção.");
    return;
  }

  const normalize = value => (value || "").replace(/\s+/g, " ").trim();
  const headings = [...document.querySelectorAll("h1,h2,h3,h4,[role='heading']")];

  const heading = headings.find(el =>
    normalize(el.innerText || el.textContent)
      .toLowerCase()
      .includes(title.toLowerCase())
  );

  if (!heading) {
    alert("Cabeçalho não encontrado no DOM atual. Role até a seção ficar visível e tente novamente.");
    return;
  }

  const assistantTurn = heading.closest('[data-message-author-role="assistant"]');
  const virtualizedTurn = heading.closest("[data-virtualized-turn]");
  const article = heading.closest("article");
  const container = assistantTurn || virtualizedTurn || article || heading.parentElement;

  const messageText = normalize(container.innerText || container.textContent);
  const headingText = normalize(heading.innerText || heading.textContent);

  const images = [...container.querySelectorAll("img")].map((img, index) => {
    const rect = img.getBoundingClientRect();
    const nearbyText = normalize(
      img.parentElement?.innerText ||
      img.closest("figure")?.innerText ||
      img.parentElement?.parentElement?.innerText ||
      ""
    );

    return {
      index: index + 1,
      src: img.src || "",
      currentSrc: img.currentSrc || "",
      srcAttribute: img.getAttribute("src") || "",
      alt: img.alt || "",
      naturalWidth: img.naturalWidth,
      naturalHeight: img.naturalHeight,
      renderedWidth: Math.round(rect.width),
      renderedHeight: Math.round(rect.height),
      complete: img.complete,
      loading: img.loading || "",
      visibleInViewport:
        rect.bottom > 0 &&
        rect.right > 0 &&
        rect.top < window.innerHeight &&
        rect.left < window.innerWidth,
      nearbyText,
      outerHTML: img.outerHTML
    };
  });

  const payload = {
    schemaVersion: "0.1",
    capturedAt: new Date().toISOString(),
    page: location.href,
    section,
    requestedTitle: title,
    matchedHeading: headingText,
    containerType: assistantTurn
      ? "assistant-message"
      : virtualizedTurn
        ? "virtualized-turn"
        : article
          ? "article"
          : "heading-parent-fallback",
    messageText,
    imageCount: images.length,
    images
  };

  const safeSection = section.replace(/[^\w.-]+/g, "-");

  const downloadText = (filename, content, type) => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  };

  downloadText(
    `azimuth-capture-${safeSection}.json`,
    JSON.stringify(payload, null, 2),
    "application/json;charset=utf-8"
  );

  const csvCell = value =>
    `"${String(value ?? "").replace(/"/g, '""').replace(/\r?\n/g, " ")}"`;

  const csvRows = [
    ["index", "src", "currentSrc", "alt", "naturalWidth", "naturalHeight",
     "renderedWidth", "renderedHeight", "complete", "loading", "nearbyText"],
    ...images.map(img => [
      img.index, img.src, img.currentSrc, img.alt, img.naturalWidth,
      img.naturalHeight, img.renderedWidth, img.renderedHeight,
      img.complete, img.loading, img.nearbyText
    ])
  ];

  const csv = "\uFEFF" + csvRows
    .map(row => row.map(csvCell).join(";"))
    .join("\r\n");

  downloadText(
    `azimuth-images-${safeSection}.csv`,
    csv,
    "text/csv;charset=utf-8"
  );

  alert(
    `Captura concluída.\n` +
    `Seção: ${section} — ${headingText}\n` +
    `Imagens encontradas: ${images.length}\n\n` +
    `Foram gerados um JSON e um CSV na pasta de downloads do navegador.\n` +
    `A captura considera somente o contêiner localizado no DOM atual.`
  );
})();
