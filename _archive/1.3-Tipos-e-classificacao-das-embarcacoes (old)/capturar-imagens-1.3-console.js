// Captura as imagens renderizadas dentro da resposta da seção 1.3.
// Execute no Console do navegador com a conversa original aberta e a mensagem 1.3 carregada.
(() => {
  const title = '1.3 Tipos e classificação das embarcações';
  const candidates = [...document.querySelectorAll('[data-message-author-role="assistant"]')];
  const message = candidates.find(el => (el.innerText || '').includes(title));
  if (!message) {
    console.error('Mensagem da seção 1.3 não encontrada. Abra a conversa original, role até a seção 1.3 e execute novamente.');
    return;
  }
  const images = [...message.querySelectorAll('img')].map((img, index) => ({
    index,
    src: img.currentSrc || img.src || null,
    alt: img.alt || '',
    width: img.naturalWidth || img.width || 0,
    height: img.naturalHeight || img.height || 0,
    renderedWidth: Math.round(img.getBoundingClientRect().width),
    renderedHeight: Math.round(img.getBoundingClientRect().height),
    nearbyText: (img.closest('figure')?.innerText || img.parentElement?.innerText || '').slice(0, 500)
  })).filter(x => x.src && x.width >= 160 && x.height >= 100);
  const payload = {
    capturedAt: new Date().toISOString(),
    page: location.href,
    section: title,
    messageText: (message.innerText || '').slice(0, 30000),
    imageCount: images.length,
    images
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], {type:'application/json'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'captura-contexto-imagens-1.3.json';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 3000);
  console.log(`Captura concluída: ${images.length} imagens da seção 1.3.`, payload);
})();