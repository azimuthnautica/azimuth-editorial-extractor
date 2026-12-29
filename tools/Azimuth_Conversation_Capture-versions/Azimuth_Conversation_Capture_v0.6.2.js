(() => {
"use strict";

/*
AZIMUTH CONVERSATION CAPTURE v0.6.0
Captura integral de mensagens. IndexedDB + checkpoint por etapa.
Comandos no console:
  AzimuthCapture.start()   inicia ou retoma
  AzimuthCapture.stop()    interrompe com checkpoint
  AzimuthCapture.status()  mostra estado
  AzimuthCapture.export()  exporta os quatro arquivos
A captura termina somente ao encontrar a mensagem que contém o título
final configurado. A mensagem é preservada integralmente.
*/
const VERSION = "0.6.2";
const CFG = {
  scrollSelector: ".thread-scroll-container",
  stepRatio: 0.55,
  waitMs: 650,
  checkpointEverySteps: 1,
  boundaryTitle: "Próxima etapa: consolidação editorial e revisão técnica",
  extractionId: "guia-arrais-amador-m5-m10-v0.6.0",
  conversationTitle: "Guia do Arrais-Amador — Módulos 05 a 10",
  dbName: "AzimuthConversationCapture",
  dbVersion: 1,
  storeName: "sessions"
};
const KEY = location.pathname + "|" + CFG.extractionId;
const now = () => new Date().toISOString();
const sleep = ms => new Promise(r => setTimeout(r, ms));
const textOf = el => (el?.innerText || el?.textContent || "").replace(/\u00a0/g," ").trim();
const attr = (el,n) => el?.getAttribute(n) || null;
const slug = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^\w.-]+/g,"-").replace(/^-+|-+$/g,"").toLowerCase();
const csvCell = v => v == null ? "" : `"${String(v).replace(/"/g,'""')}"`;
const csv = (headers, rows) => [headers.map(csvCell).join(","), ...rows.map(r=>headers.map(h=>csvCell(r[h])).join(","))].join("\r\n");

let db, running = false, stopRequested = false, session = null, scrollEl = null;

function openDB() {
  return new Promise((resolve,reject) => {
    const req = indexedDB.open(CFG.dbName, CFG.dbVersion);
    req.onupgradeneeded = () => {
      const d = req.result;
      if (!d.objectStoreNames.contains(CFG.storeName)) d.createObjectStore(CFG.storeName,{keyPath:"key"});
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
function readSession() {
  return new Promise((resolve,reject) => {
    const req = db.transaction(CFG.storeName,"readonly").objectStore(CFG.storeName).get(KEY);
    req.onsuccess = () => resolve(req.result || null);
    req.onerror = () => reject(req.error);
  });
}
function saveSession() {
  session.updatedAt = now();
  return new Promise((resolve,reject) => {
    const tx = db.transaction(CFG.storeName,"readwrite");
    tx.objectStore(CFG.storeName).put(session);
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });
}
function findScroll() {
  const preferred = document.querySelector(CFG.scrollSelector);
  if (preferred && preferred.scrollHeight > preferred.clientHeight) return preferred;
  return [...document.querySelectorAll("*")]
    .filter(e => ["auto","scroll"].includes(getComputedStyle(e).overflowY) && e.scrollHeight > e.clientHeight + 100)
    .sort((a,b)=>b.scrollHeight-a.scrollHeight)[0] || null;
}
function visibleTurns() {
  return [...document.querySelectorAll("[data-virtualized-turn]")];
}
function collectVisible() {
  let added=0, updated=0, foundBoundary=false;
  const turns = visibleTurns();
  for (const turn of turns) {
    const nodes = [...turn.querySelectorAll("[data-transcript-key]")];
    for (const el of nodes) {
      const id = attr(el,"data-transcript-key");
      if (!id) continue;
      const roleNode = el.closest("[data-conversation-role]") || el.querySelector("[data-conversation-role]");
      const role = attr(roleNode,"data-conversation-role");
      const body = textOf(el);
      const rect = el.getBoundingClientRect();
      const absoluteTop = rect.top + scrollEl.scrollTop;
      const imgs = [...el.querySelectorAll("img")].map((im,i)=>{
        const r=im.getBoundingClientRect();
        return {id:`${id}|${i}`,messageId:id,imageIndex:i,src:im.currentSrc||im.src||null,rawSrc:attr(im,"src"),alt:attr(im,"alt"),title:attr(im,"title"),category:(im.naturalWidth>=160&&im.naturalHeight>=100)?"content-candidate":"unclassified",naturalWidth:im.naturalWidth||0,naturalHeight:im.naturalHeight||0,renderedWidth:Math.round(r.width),renderedHeight:Math.round(r.height),complete:!!im.complete,loading:attr(im,"loading"),firstSeenAt:now(),lastSeenAt:now(),observations:1};
      });
      const links = [...el.querySelectorAll("a[href]")].map((a,i)=>({id:`${id}|${i}`,messageId:id,linkIndex:i,href:a.href||attr(a,"href"),text:textOf(a),title:attr(a,"title"),firstSeenAt:now(),lastSeenAt:now(),observations:1}));
      let rec=session.messages[id];
      if (!rec) {
        rec={id,transcriptKey:id,turnKey:attr(turn,"data-turn-key"),role,roleSource:roleNode?"data-conversation-role":"not-found",firstSeenAt:now(),lastSeenAt:now(),firstScrollTop:scrollEl.scrollTop,absoluteTop,lastAbsoluteTop:absoluteTop,observationCount:1,text:body,images:imgs,links};
        session.messages[id]=rec; added++;
      } else {
        rec.lastSeenAt=now(); rec.observationCount++;
        if (body.length>(rec.text||"").length) {rec.text=body;updated++;}
        if (role) rec.role=role;
        rec.lastAbsoluteTop=absoluteTop;
        for (const im of imgs) {
          const old=rec.images.find(x=>x.id===im.id);
          if (!old) rec.images.push(im);
          else {old.lastSeenAt=now();old.observations++;if(im.naturalWidth>old.naturalWidth)Object.assign(old,im);}
        }
        for (const a of links) {
          const old=rec.links.find(x=>x.id===a.id);
          if (!old) rec.links.push(a);
          else {old.lastSeenAt=now();old.observations++;if(a.text.length>(old.text||"").length)old.text=a.text;}
        }
      }
      if (!session.firstMessageId) session.firstMessageId=id;
      session.lastVisibleMessageId=id;
      if (body.includes(CFG.boundaryTitle)) {
        session.boundaryMessageId=id;
        session.boundaryFoundAt=now();
        foundBoundary=true;
      }
    }
  }
  session.counts={messages:Object.keys(session.messages).length,images:Object.values(session.messages).reduce((n,m)=>n+m.images.length,0),links:Object.values(session.messages).reduce((n,m)=>n+m.links.length,0)};
  session.lastBatch={at:now(),added,updated,visibleTurns:turns.length,scrollTop:scrollEl.scrollTop,scrollHeight:scrollEl.scrollHeight};
  return {added,updated,foundBoundary};
}
function stateLabel() {
  if (!session) return "ready";
  if (session.boundaryMessageId) return "boundary_found";
  if (session.status==="capture_interrupted") return "capture_interrupted";
  if (session.status==="boundary_not_found") return "boundary_not_found";
  return session.status || "not_started";
}
function status() {
  const s={
    version:VERSION,
    key:KEY,
    conversationTitle:CFG.conversationTitle,
    extractionId:CFG.extractionId,
    status:stateLabel(),
    sessionExists:!!session,
    counts:session?.counts||null,
    scrollTop:session?.scrollTop??null,
    boundaryMessageId:session?.boundaryMessageId||null,
    updatedAt:session?.updatedAt||null
  };
  console.table(s);
  if (!session) console.info("[Azimuth] Nenhuma sessão encontrada para esta conversa. Estado: ready.");
  return s;
}
async function start() {
  if (running) {console.warn("[Azimuth] Já existe uma execução ativa.");return;}
  db = db || await openDB();
  session = await readSession();
  if (!session) session={key:KEY,version:VERSION,extractionId:CFG.extractionId,conversationTitle:CFG.conversationTitle,startedAt:now(),status:"capturing",messages:{},counts:{messages:0,images:0,links:0},checkpoints:0,events:[],boundaryTitle:CFG.boundaryTitle};
  if (session.boundaryMessageId) {console.info("[Azimuth] Limite final já encontrado. Use export().");status();return;}
  scrollEl=findScroll();
  if (!scrollEl) {console.error("[Azimuth] Contêiner de rolagem não encontrado.");return;}
  running=true;stopRequested=false;session.status="capturing";
  const initial = !session.startedTraversal;
  if (initial) {
    session.initialScrollTop=scrollEl.scrollTop;
    session.startedTraversal=true;
    await scrollEl.scrollTo({top:0,behavior:"instant"});
    await sleep(CFG.waitMs);
    session.reachedTop = scrollEl.scrollTop <= 4;
    if (!session.reachedTop) {
      session.status="capture_interrupted";session.events.push({at:now(),type:"top_not_reached",scrollTop:scrollEl.scrollTop});
      await saveSession();running=false;console.error("[Azimuth] Não foi possível confirmar o início do histórico. Não prossiga; verifique o contêiner.");return;
    }
  } else {
    scrollEl.scrollTo({top:Math.min(session.scrollTop||0,scrollEl.scrollHeight-scrollEl.clientHeight),behavior:"instant"});
    await sleep(CFG.waitMs);
  }
  console.info(`[Azimuth ${VERSION}] Captura ${initial?"iniciada":"retomada"}. Para interromper: AzimuthCapture.stop()`);
  try {
    let steps=0, noMove=0, lastTop=-1;
    while (!stopRequested) {
      const result=collectVisible();
      if (result.foundBoundary) {
        session.status="boundary_found";
        session.finishedAt=now();
        session.events.push({at:now(),type:"boundary_found",messageId:session.boundaryMessageId});
        await saveSession();
        console.info("[Azimuth] Limite final encontrado. Mensagem integral preservada.",session.boundaryMessageId);
        break;
      }
      const top=scrollEl.scrollTop, max=Math.max(0,scrollEl.scrollHeight-scrollEl.clientHeight);
      session.scrollTop=top;
      if (top>=max-4) {
        session.status="boundary_not_found";
        session.events.push({at:now(),type:"bottom_reached_without_boundary",steps});
        await saveSession();
        console.warn("[Azimuth] Fim da rolagem alcançado, mas título-limite não encontrado. Captura NÃO concluída.");
        break;
      }
      const distance=Math.max(180,scrollEl.clientHeight*CFG.stepRatio);
      scrollEl.scrollTo({top:Math.min(max,top+distance),behavior:"instant"});
      await sleep(CFG.waitMs);
      steps++;
      if (Math.abs(scrollEl.scrollTop-top)<=3) noMove++; else noMove=0;
      if (noMove>=5) {
        session.status="capture_interrupted";session.events.push({at:now(),type:"scroll_stalled",steps,scrollTop:scrollEl.scrollTop});
        await saveSession();console.warn("[Azimuth] Rolagem sem avanço. Checkpoint salvo; use status() e corrija antes de retomar.");break;
      }
      if (steps%CFG.checkpointEverySteps===0) {
        session.scrollTop=scrollEl.scrollTop;
        session.checkpoints++;
        await saveSession();
      }
      if (steps%10===0) console.info(`[Azimuth] ${steps} passos | ${session.counts.messages} mensagens | ${session.counts.images} imagens | scroll ${Math.round(scrollEl.scrollTop)}/${Math.round(max)}`);
    }
    if (stopRequested && !session.boundaryMessageId) {
      session.status="capture_interrupted";session.scrollTop=scrollEl.scrollTop;
      session.events.push({at:now(),type:"user_stop",scrollTop:session.scrollTop});
      await saveSession();console.warn("[Azimuth] Interrompida pelo usuário. Checkpoint persistido.");
    }
  } catch(e) {
    session.status="capture_interrupted";session.error=String(e?.stack||e);session.scrollTop=scrollEl?.scrollTop??session.scrollTop;
    session.events.push({at:now(),type:"error",error:String(e)});
    await saveSession();console.error("[Azimuth] Erro; checkpoint salvo.",e);
  } finally { running=false;status(); }
}
async function stop() {
  if (!running) {console.warn("[Azimuth] Nenhuma captura ativa.");return;}
  stopRequested=true;
}
function exportFiles() {
  if (!session) {console.error("[Azimuth] Nenhuma sessão carregada. Execute status() ou start().");return;}
  const msgs=Object.values(session.messages).sort((a,b)=>(a.absoluteTop??0)-(b.absoluteTop??0));
  const images=msgs.flatMap(m=>m.images||[]);
  const links=msgs.flatMap(m=>m.links||[]);
  const state=stateLabel();
  const prefix=`azimuth-m5-m10-${slug(CFG.conversationTitle)}`;
  const conversation={metadata:{application:"Azimuth Conversation Capture",version:VERSION,extractionId:CFG.extractionId,conversationTitle:CFG.conversationTitle,startedAt:session.startedAt,finishedAt:session.finishedAt||null,captureMethod:"incremental-scroll-indexeddb",captureStatus:state,boundaryTitle:CFG.boundaryTitle,boundaryMessageId:session.boundaryMessageId||null},messages:msgs,chronologicalOrder:msgs.map(m=>m.id),orderReference:"Posição vertical observada no DOM; mensagens preservadas integralmente.",warnings:session.events||[]};
  const imageRows=images.map(x=>({...x}));
  const linkRows=links.map(x=>({...x}));
  const manifest={metadata:conversation.metadata,coverage:{coverageStatus:state,boundaryFound:!!session.boundaryMessageId,boundaryMessageId:session.boundaryMessageId||null,initialBoundaryReached:!!session.reachedTop,bottomReached:state==="boundary_not_found",checkpointCount:session.checkpoints||0,events:session.events||[],note:"boundary_found confirma apenas a ocorrência do título na mensagem capturada; não comprova ausência de mensagens omitidas pela virtualização do DOM."},counts:{messageCount:msgs.length,userMessageCount:msgs.filter(m=>m.role==="user").length,assistantMessageCount:msgs.filter(m=>m.role==="assistant").length,imageCount:images.length,uniqueImageUrlCount:new Set(images.map(x=>x.src).filter(Boolean)).size,linkCount:links.length},session:{startedAt:session.startedAt,updatedAt:session.updatedAt,scrollTop:session.scrollTop??null}};
  const download=(name,data,type)=>{const u=URL.createObjectURL(new Blob([data],{type}));const a=document.createElement("a");a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),15000);};
  download(`${prefix}-conversation.json`,JSON.stringify(conversation,null,2),"application/json");
  download(`${prefix}-images.csv`,csv(["id","messageId","imageIndex","src","rawSrc","alt","title","category","naturalWidth","naturalHeight","renderedWidth","renderedHeight","complete","loading","firstSeenAt","lastSeenAt","observations"],imageRows),"text/csv;charset=utf-8");
  download(`${prefix}-links.csv`,csv(["id","messageId","linkIndex","href","text","title","firstSeenAt","lastSeenAt","observations"],linkRows),"text/csv;charset=utf-8");
  download(`${prefix}-manifest.json`,JSON.stringify(manifest,null,2),"application/json");
  console.info("[Azimuth] Exportação solicitada. Estado:",state);
  return manifest;
}
async function load() { db=db||await openDB();session=await readSession();return session; }
window.AzimuthCapture={start,stop,status:async()=>{await load();return status();},export:async()=>{await load();return exportFiles();},config:CFG};
console.info(`[Azimuth Conversation Capture ${VERSION}] Carregado. Execute AzimuthCapture.start().`);
})();