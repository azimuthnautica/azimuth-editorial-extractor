(() => {
"use strict";

/*
AZIMUTH DOM DIAGNOSTIC v0.1.0
Somente leitura. NÃO rola a página, NÃO captura mensagens e NÃO altera o DOM.
Uso no Console:
  AzimuthDOMDiagnostic.run()
  AzimuthDOMDiagnostic.export()
*/

const VERSION = "0.1.0";
const now = () => new Date().toISOString();
const clean = (s, max=500) => String(s || "").replace(/\s+/g, " ").trim().slice(0, max);
const rectOf = el => {
  const r = el.getBoundingClientRect();
  return {x:Math.round(r.x), y:Math.round(r.y), top:Math.round(r.top),
    bottom:Math.round(r.bottom), width:Math.round(r.width), height:Math.round(r.height)};
};
const attrsOf = el => [...el.attributes].filter(a =>
  a.name.startsWith("data-") || ["id","class","role","aria-label","aria-roledescription"].includes(a.name)
).reduce((o,a) => (o[a.name]=clean(a.value,220),o), {});
const shortSelector = el => {
  if (!el) return null;
  const bits = [];
  let n = el;
  for (let i=0; n && i<4 && n.nodeType===1; i++,n=n.parentElement) {
    let b=n.tagName.toLowerCase();
    if (n.id) b += "#" + n.id;
    if (typeof n.className==="string" && n.className.trim())
      b += "." + n.className.trim().split(/\s+/).slice(0,3).join(".");
    bits.unshift(b);
  }
  return bits.join(" > ");
};
const sample = (el, index) => ({
  index, tag:el.tagName.toLowerCase(), selector:shortSelector(el),
  attrs:attrsOf(el), rect:rectOf(el),
  textLength:(el.innerText || el.textContent || "").length,
  text:clean(el.innerText || el.textContent || "",360),
  childCount:el.children.length,
  parent:el.parentElement ? {
    tag:el.parentElement.tagName.toLowerCase(),
    attrs:attrsOf(el.parentElement),
    selector:shortSelector(el.parentElement)
  } : null
});
const queryGroup = (selector, limit=12) => {
  let nodes=[];
  try { nodes=[...document.querySelectorAll(selector)]; } catch(e) {}
  return {selector,count:nodes.length,samples:nodes.slice(0,limit).map(sample)};
};

function run() {
  const selectors = [
    "[data-message-author-role]",
    "[data-message-id]",
    "[data-transcript-key]",
    "[data-conversation-role]",
    "[data-turn-key]",
    "[data-virtualized-turn]",
    "[data-testid*='conversation']",
    "[data-testid*='message']",
    "main article",
    "main [role='listitem']",
    "[role='article']"
  ];

  const groups = selectors.map(s => queryGroup(s, 15));

  const all = [...document.querySelectorAll("body *")];
  const scrollables = all.filter(el => {
    const cs=getComputedStyle(el);
    return /(auto|scroll|overlay)/.test(cs.overflowY) &&
      el.scrollHeight > el.clientHeight + 200 && el.clientHeight > 80;
  }).map(el => {
    const cs=getComputedStyle(el);
    return {
      selector:shortSelector(el),tag:el.tagName.toLowerCase(),attrs:attrsOf(el),
      overflowY:cs.overflowY,position:cs.position,
      scrollTop:Math.round(el.scrollTop),scrollHeight:el.scrollHeight,
      clientHeight:el.clientHeight,maxScroll:el.scrollHeight-el.clientHeight,
      rect:rectOf(el),textLength:(el.innerText||"").length,
      textStart:clean(el.innerText||"",180)
    };
  }).sort((a,b)=>b.scrollHeight-a.scrollHeight).slice(0,30);

  const se=document.scrollingElement;
  const docScroll=se ? {
    tag:se.tagName.toLowerCase(),scrollTop:se.scrollTop,
    scrollHeight:se.scrollHeight,clientHeight:se.clientHeight
  } : null;

  const dataAttrs = {};
  for (const el of all) {
    for (const a of [...el.attributes]) {
      if (a.name.startsWith("data-")) {
        dataAttrs[a.name]=(dataAttrs[a.name]||0)+1;
      }
    }
  }
  const commonDataAttrs=Object.entries(dataAttrs)
    .sort((a,b)=>b[1]-a[1]).slice(0,100)
    .map(([name,count])=>({name,count}));

  const title = document.title;
  const url = location.href;
  const bodyText = document.body?.innerText || "";
  const boundary = "Próxima etapa: consolidação editorial e revisão técnica";
  const result = {
    diagnostic:"Azimuth DOM Diagnostic",
    version:VERSION,
    generatedAt:now(),
    page:{title,url,pathname:location.pathname,readyState:document.readyState},
    viewport:{width:innerWidth,height:innerHeight,devicePixelRatio},
    documentScroll:docScroll,
    body:{textLength:bodyText.length,containsBoundaryTitle:bodyText.includes(boundary),
      beginning:clean(bodyText,500),ending:clean(bodyText.slice(-700),700)},
    totalBodyElements:all.length,
    commonDataAttributes:commonDataAttrs,
    selectorGroups:groups,
    scrollableCandidates:scrollables,
    notes:[
      "Diagnóstico somente leitura; nenhuma rolagem foi executada.",
      "Contagens representam somente elementos presentes no DOM neste instante.",
      "A presença de um seletor não prova que ele represente uma mensagem completa.",
      "A inspeção deve ser repetida em posições diferentes da conversa para avaliar virtualização."
    ]
  };

  window.__AZIMUTH_DOM_DIAGNOSTIC__ = result;
  console.group(`[Azimuth DOM Diagnostic ${VERSION}]`);
  console.log("Página:",result.page);
  console.log("Rolagem do documento:",docScroll);
  console.log("Atributos data-* mais comuns:",commonDataAttrs);
  console.table(groups.map(g=>({selector:g.selector,count:g.count})));
  console.table(scrollables.map(s=>({selector:s.selector,scrollTop:s.scrollTop,scrollHeight:s.scrollHeight,clientHeight:s.clientHeight,textLength:s.textLength})));
  console.log("Relatório completo:",result);
  console.info("Diagnóstico concluído. Para baixar o JSON: AzimuthDOMDiagnostic.export()");
  console.groupEnd();
  return result;
}

function exportReport() {
  const result=window.__AZIMUTH_DOM_DIAGNOSTIC__;
  if (!result) return console.error("[Azimuth] Execute AzimuthDOMDiagnostic.run() primeiro.");
  const blob=new Blob([JSON.stringify(result,null,2)],{type:"application/json"});
  const url=URL.createObjectURL(blob);
  const a=document.createElement("a");
  a.href=url;a.download="azimuth-dom-diagnostic-v0.1.0.json";
  document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),15000);
  console.info("[Azimuth] Relatório JSON solicitado para download.");
  return result;
}

window.AzimuthDOMDiagnostic={run,export:exportReport,version:VERSION};
console.info(`[Azimuth DOM Diagnostic ${VERSION}] Carregado. Execute AzimuthDOMDiagnostic.run().`);
})();