
(() => {
  const secao = prompt("Número da seção:", "1.4");
  if (!secao) return;

  const tituloBusca = prompt(
    "Título da seção:",
    "Nomenclatura e partes de uma embarcação"
  );
  if (!tituloBusca) return;

  const norm = s => (s || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();

  const headings = [
    ...document.querySelectorAll("h1,h2,h3,h4,[role='heading']")
  ];

  const heading = headings.find(el =>
    norm(el.innerText).includes(norm(secao)) &&
    norm(el.innerText).includes(norm(tituloBusca))
  ) || headings.find(el =>
    norm(el.innerText).includes(norm(tituloBusca))
  );

  if (!heading) {
    alert("Cabeçalho não encontrado.");
    return;
  }

  // Identifica o contexto da mensagem que contém o título.
  let node = heading;
  let chosen = null;

  for (let i = 0; i < 12 && node; i++, node = node.parentElement) {
    const imgs = [...node.querySelectorAll("img")]
      .filter(img => img.currentSrc || img.src);

    if (node.matches?.("[data-message-author-role], article")) {
      chosen = { el: node, imgs };
      break;
    }

    if (imgs.length) chosen = { el: node, imgs };
  }

  if (!chosen || !chosen.imgs.length) {
    alert("Nenhuma imagem encontrada.");
    return;
  }

  const seen = new Set();

  const records = chosen.imgs
    .map(img => {
      const url = img.currentSrc || img.src;
      if (!url || seen.has(url)) return null;
      seen.add(url);

      return {
        nome: `${secao}-img-${String(seen.size).padStart(3, "0")}`,
        alt: img.alt || "",
        url,
        largura: img.naturalWidth || 0,
        altura: img.naturalHeight || 0
      };
    })
    .filter(Boolean);

  const meta = {
    secao,
    titulo: heading.innerText.trim(),
    data_captura: new Date().toISOString(),
    url_conversa: location.href,
    total_imagens: records.length,
    imagens: records
  };

  function save(name, blob) {
    const a = document.createElement("a");
    const url = URL.createObjectURL(blob);
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }

  const csvCell = v => `"${String(v ?? "").replace(/"/g, '""')}"`;

  const csv = [
    "arquivo,url,alt,largura,altura",
    ...records.map(r => [
      r.nome + ".jpg",
      r.url,
      r.alt,
      r.largura,
      r.altura
    ].map(csvCell).join(","))
  ].join("\r\n");

  save(
    `captura-${secao}.json`,
    new Blob([JSON.stringify(meta, null, 2)], {
      type: "application/json"
    })
  );

  save(
    `inventario-${secao}.csv`,
    new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8"
    })
  );

  const escapeHtml = s => String(s || "")
    .replace(/[&<>"]/g, c => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;"
    }[c]));

  const cards = records.map(r => `
    <article>
      <img src="${r.url}" alt="">
      <h3>${r.nome}</h3>
      <p>${escapeHtml(r.alt || "Sem descrição")}</p>
      <p>${r.largura} × ${r.altura}px</p>
      <a href="${r.url}" target="_blank">Abrir imagem original</a>
    </article>
  `).join("");

  const html = `
    <!doctype html>
    <html lang="pt-br">
    <meta charset="utf-8">
    <title>Galeria ${secao}</title>
    <style>
      body {
        font: 15px Arial;
        background: #f3f4f6;
        margin: 24px;
      }
      main {
        display: grid;
        grid-template-columns:
          repeat(auto-fill, minmax(240px, 1fr));
        gap: 16px;
      }
      article {
        background: white;
        border: 1px solid #ddd;
        border-radius: 9px;
        padding: 12px;
        overflow-wrap: anywhere;
      }
      img {
        width: 100%;
        height: 190px;
        object-fit: contain;
        background: #eee;
      }
    </style>
    <h1>Galeria — Seção ${secao}</h1>
    <p>${records.length} imagens encontradas.</p>
    <main>${cards}</main>
    </html>
  `;

  save(
    `galeria-${secao}.html`,
    new Blob([html], { type: "text/html;charset=utf-8" })
  );

  // Testa o download dos arquivos originais.
  (async () => {
    let ok = 0;
    const falhas = [];

    for (const r of records) {
      try {
        const response = await fetch(r.url);

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const blob = await response.blob();

        if (!blob.type.startsWith("image/")) {
          throw new Error("Resposta não é imagem");
        }

        const extensoes = {
          "image/jpeg": "jpg",
          "image/png": "png",
          "image/webp": "webp",
          "image/gif": "gif"
        };

        const ext = extensoes[blob.type] || "jpg";

        save(`${r.nome}.${ext}`, blob);
        ok++;

        await new Promise(resolve => setTimeout(resolve, 500));

      } catch (e) {
        falhas.push({
          arquivo: r.nome,
          erro: String(e)
        });
      }
    }

    save(
      `resultado-download-${secao}.json`,
      new Blob([
        JSON.stringify({
          secao,
          total: records.length,
          baixadas: ok,
          falhas
        }, null, 2)
      ], { type: "application/json" })
    );

    alert(
      `Seção ${secao}\n` +
      `${records.length} imagens identificadas\n` +
      `${ok} downloads iniciados\n` +
      `${falhas.length} falhas`
    );

    console.table(falhas);
  })();

  console.log("Captura preparada:", meta);

  alert(
    `${records.length} imagens identificadas.\n` +
    "JSON, CSV e galeria foram gerados.\n" +
    "O download das imagens será tentado agora."
  );
})();