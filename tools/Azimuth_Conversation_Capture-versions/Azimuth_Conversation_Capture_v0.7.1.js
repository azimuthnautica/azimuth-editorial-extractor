(() => {
"use strict";
/* AZIMUTH CONVERSATION CAPTURE v0.7.0
   Diagnóstico: AzimuthCapture071.diagnose()
   Captura: AzimuthCapture071.start()
   Interromper: AzimuthCapture071.stop()
   Estado: AzimuthCapture071.status()
   Exportar: AzimuthCapture071.export()
*/
const VERSION="0.7.1";
const CFG={
 expectedTitle:"Editorial 02 - Arrais-Amador (M5 a M10)",
 boundaryTitle:"Próxima etapa: consolidação editorial e revisão técnica",
 scrollSelector:".thread-scroll-container",stepRatio:0.42,waitMs:550,
 checkpointEverySteps:1,maxSteps:5000,
 dbName:"AzimuthConversationCapture_v071",dbVersion:1,storeName:"sessions",
 extractionId:"guia-arrais-amador-m5-m10-v0.7.1"
};
const now=()=>new Date().toISOString(),sleep=ms=>new Promise(r=>setTimeout(r,ms));
const clean=v=>String(v??"").replace(/\u00a0/g," ").trim();
const textOf=e=>clean(e?.innerText||e?.textContent||"");
const attr=(e,n)=>e?.getAttribute?.(n)||null;
const slug=s=>String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^\w.-]+/g,"-").replace(/^-+|-+$/g,"").toLowerCase();
const csvCell=v=>v==null?"":`"${String(v).replace(/"/g,'""')}"`;
const makeCSV=(h,rows)=>[h.map(csvCell).join(","),...rows.map(r=>h.map(k=>csvCell(r[k])).join(","))].join("\r\n");
const pathMatch=location.pathname.match(/\/c\/([0-9a-f-]{36})(?:\/|$)/i);
const conversationId=pathMatch?.[1]||null;
const conversationTitle=clean(document.title).replace(/\s*\|\s*ChatGPT\s*$/i,"");
const KEY=`${location.pathname}|${CFG.extractionId}`;
let db=null,session=null,scrollEl=null,running=false,stopRequested=false;

function openDB(){return new Promise((resolve,reject)=>{
 const q=indexedDB.open(CFG.dbName,CFG.dbVersion);
 q.onupgradeneeded=()=>{if(!q.result.objectStoreNames.contains(CFG.storeName))q.result.createObjectStore(CFG.storeName,{keyPath:"key"});};
 q.onsuccess=()=>resolve(q.result);q.onerror=()=>reject(q.error);
});}
async function ensureDB(){db ||= await openDB();return db;}
function readSession(){return new Promise((resolve,reject)=>{
 const q=db.transaction(CFG.storeName,"readonly").objectStore(CFG.storeName).get(KEY);
 q.onsuccess=()=>resolve(q.result||null);q.onerror=()=>reject(q.error);
});}
function saveSession(){session.updatedAt=now();return new Promise((resolve,reject)=>{
 const tx=db.transaction(CFG.storeName,"readwrite");tx.objectStore(CFG.storeName).put(session);
 tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);
});}
async function load(){await ensureDB();session=await readSession();return session;}
function getScrollElement(){
 const p=document.querySelector(CFG.scrollSelector);
 if(p&&p.scrollHeight>p.clientHeight)return p;
 const xs=[...document.querySelectorAll("body *")].filter(e=>{
  const c=getComputedStyle(e);return /(auto|scroll|overlay)/.test(c.overflowY)&&e.scrollHeight>e.clientHeight+200&&e.clientHeight>100;
 });
 xs.sort((a,b)=>b.scrollHeight-a.scrollHeight);return xs[0]||null;
}
// O DOM observado usa um wrapper data-virtualized-turn externo, mas o data-turn-key
// está em um DIV interno. Os H4 de papel são irmãos dos nós de conteúdo.
function turns(){return [...document.querySelectorAll("[data-turn-key]")];}
function isReasoning(node){
 const k=attr(node,"data-transcript-key")||"";
 return k.startsWith("chatgpt-reasoning-group")||!!node.closest("[data-history-section^='recap:']");
}
function assets(node,id){
 const images=[...node.querySelectorAll("img")].map((im,i)=>{
  const r=im.getBoundingClientRect(),src=im.currentSrc||im.src||attr(im,"src")||null,w=im.naturalWidth||0,h=im.naturalHeight||0;
  return {id:`${id}::image::${i}`,messageId:id,index:i,src,rawSrc:attr(im,"src"),alt:attr(im,"alt"),title:attr(im,"title"),
   naturalWidth:w,naturalHeight:h,renderedWidth:Math.round(r.width),renderedHeight:Math.round(r.height),
   complete:!!im.complete,isBlobUrl:!!src&&src.startsWith("blob:"),
   classification:src?.startsWith("blob:")?"blob-unresolved":(w>=160&&h>=100?"visual-candidate":"small-or-ui"),
   firstSeenAt:now(),lastSeenAt:now(),observations:1};
 });
 const links=[...node.querySelectorAll("a[href]")].map((a,i)=>({id:`${id}::link::${i}`,messageId:id,index:i,
  href:a.href||attr(a,"href"),text:textOf(a),title:attr(a,"title"),firstSeenAt:now(),lastSeenAt:now(),observations:1}));
 return {images,links};
}
function merge(oldItems,newItems){
 const m=new Map((oldItems||[]).map(x=>[x.id,x]));
 for(const x of newItems){const o=m.get(x.id);if(!o)m.set(x.id,x);else{
  o.lastSeenAt=now();o.observations=(o.observations||1)+1;
  if((x.naturalWidth||0)>(o.naturalWidth||0))Object.assign(o,x);
  if(x.text&&x.text.length>(o.text||"").length)o.text=x.text;
 }}
 return [...m.values()];
}
function collect(){
 let added=0,updated=0,skipped=0,found=false;
 for(const turn of turns()){
  const turnKey=attr(turn,"data-turn-key");if(!turnKey){skipped++;continue;}
  const contentNodes=[...turn.querySelectorAll("[data-transcript-key]")];
  const roleNodes=[...turn.querySelectorAll("[data-conversation-role]")];
  // Só associa por ordem quando a cardinalidade é idêntica e cada papel é válido.
  // Se o DOM não for inequívoco, não adivinha nem registra mensagens desse turno.
  if(contentNodes.length!==roleNodes.length || contentNodes.length===0 ||
     roleNodes.some(h=>!["user","assistant"].includes(attr(h,"data-conversation-role")))){
   skipped+=contentNodes.length;
   session.events.push({at:now(),type:"turn_structure_mismatch",turnKey,contentCount:contentNodes.length,roleCount:roleNodes.length});
   continue;
  }
  for(let ordinal=0;ordinal<contentNodes.length;ordinal++){
   const node=contentNodes[ordinal], role=attr(roleNodes[ordinal],"data-conversation-role");
   if(isReasoning(node)){skipped++;continue;}
   const transcriptKey=attr(node,"data-transcript-key"),body=textOf(node);
   if(!transcriptKey||!body){skipped++;continue;}
   // Identidade composta com associação conteúdo/papel pela ordem validada no turno.
   const id=`${conversationId}::${turnKey}::${role}::${transcriptKey}::${ordinal}`;
   const r=node.getBoundingClientRect(),absoluteTop=Math.round(r.top+scrollEl.scrollTop);
   const a=assets(node,id),host=node.querySelector("[data-final-response]")||node.closest("[data-final-response]");
   const responseAttributes={};
   for(const n of ["data-turn-response","data-local-conversation-final-assistant","data-content-search-unit-key","data-chatgpt-search-message-ids"]){
    const v=attr(node,n)||attr(host,n);if(v)responseAttributes[n]=v;
   }
   const old=session.messages[id];
   if(!old){
    session.sequenceCounter++;
    session.messages[id]={id,conversationId,turnKey,role,transcriptKey,
     identityMethod:"conversationId+turnKey+orderedRoleMarker+transcriptKey+ordinal",sequence:session.sequenceCounter,
     firstSeenAt:now(),lastSeenAt:now(),firstScrollTop:Math.round(scrollEl.scrollTop),
     firstAbsoluteTop:absoluteTop,lastAbsoluteTop:absoluteTop,observationCount:1,
     text:body,textLength:body.length,responseAttributes,images:a.images,links:a.links};
    added++;
   }else{
    old.lastSeenAt=now();old.observationCount++;old.lastAbsoluteTop=absoluteTop;
    if(body.length>(old.textLength||0)){old.text=body;old.textLength=body.length;updated++;}
    Object.assign(old.responseAttributes,responseAttributes);
    old.images=merge(old.images,a.images);old.links=merge(old.links,a.links);
   }
   if(body.includes(CFG.boundaryTitle)){session.boundaryMessageId=id;session.boundaryFoundAt ||= now();session.boundaryTextLength=body.length;found=true;}
  }
 }
 const ms=Object.values(session.messages);
 session.counts={messages:ms.length,userMessages:ms.filter(x=>x.role==="user").length,
  assistantMessages:ms.filter(x=>x.role==="assistant").length,
  images:ms.reduce((n,x)=>n+x.images.length,0),links:ms.reduce((n,x)=>n+x.links.length,0)};
 session.lastBatch={at:now(),added,updated,skipped,visibleTurns:turns().length,
  scrollTop:Math.round(scrollEl.scrollTop),scrollHeight:scrollEl.scrollHeight,clientHeight:scrollEl.clientHeight};
 return {added,updated,skipped,found};
}
function stateLabel(){return !session?"ready":session.boundaryMessageId?"boundary_found":session.status||"not_started";}
function status(){
 const s={version:VERSION,conversationTitle,conversationId,expectedTitle:CFG.expectedTitle,
  extractionId:CFG.extractionId,status:stateLabel(),sessionExists:!!session,counts:session?.counts||null,
  scrollTop:session?.scrollTop??null,boundaryMessageId:session?.boundaryMessageId||null,
  checkpoints:session?.checkpoints||0,lastBatch:session?.lastBatch||null,updatedAt:session?.updatedAt||null};
 console.table(s);return s;
}
function diagnose(){
 const sc=getScrollElement();
 const report={version:VERSION,generatedAt:now(),page:{title:conversationTitle,url:location.href,conversationId},
  identityCheck:{expectedTitle:CFG.expectedTitle,titleMatches:conversationTitle.includes(CFG.expectedTitle),hasConversationId:!!conversationId},
  scroll:sc?{selector:CFG.scrollSelector,scrollTop:Math.round(sc.scrollTop),scrollHeight:sc.scrollHeight,
   clientHeight:sc.clientHeight,maxScroll:sc.scrollHeight-sc.clientHeight}:null,
  turns:turns().map((t,i)=>({index:i,turnKey:attr(t,"data-turn-key"),
   nodes:[...t.querySelectorAll("[data-transcript-key]")].map((n,j)=>({transcriptKey:attr(n,"data-transcript-key"),
    role:attr([...t.querySelectorAll("[data-conversation-role]")][j],"data-conversation-role"),
    textLength:textOf(n).length,isReasoning:isReasoning(n),
    turnResponse:attr(n,"data-turn-response"),finalAssistant:attr(n,"data-local-conversation-final-assistant")})),
   roleMarkerCount:t.querySelectorAll("[data-conversation-role]").length,
   structureValid:t.querySelectorAll("[data-transcript-key]").length>0 &&
    t.querySelectorAll("[data-transcript-key]").length===t.querySelectorAll("[data-conversation-role]").length &&
    [...t.querySelectorAll("[data-conversation-role]")].every(h=>["user","assistant"].includes(attr(h,"data-conversation-role")))})),
  selectorCounts:{virtualizedTurns:document.querySelectorAll("[data-virtualized-turn]").length,
   turnKeys:document.querySelectorAll("[data-turn-key]").length,transcriptKeys:document.querySelectorAll("[data-transcript-key]").length,
   conversationRoles:document.querySelectorAll("[data-conversation-role]").length}};
 console.log("[Azimuth 0.7.1] Diagnóstico:",report);return report;
}
function validate(){
 if(!conversationId)throw Error("UUID da conversa não identificado na URL.");
 if(!conversationTitle.includes(CFG.expectedTitle))throw Error(`Título inesperado: ${conversationTitle}`);
 if(!document.querySelector(CFG.scrollSelector))throw Error(`Contêiner ${CFG.scrollSelector} não encontrado.`);
}
async function start(){
 if(running){console.warn("[Azimuth] Captura já ativa.");return;}
 validate();await load();
 if(session&&session.conversationId!==conversationId)throw Error("Sessão pertence a outra conversa.");
 if(!session)session={key:KEY,version:VERSION,extractionId:CFG.extractionId,conversationTitle,conversationId,url:location.href,
  startedAt:now(),status:"capturing",messages:{},sequenceCounter:0,counts:{messages:0,images:0,links:0},
  checkpoints:0,events:[],boundaryTitle:CFG.boundaryTitle,scrollTop:0};
 if(session.boundaryMessageId){console.info("[Azimuth] Limite já encontrado. Use export().");status();return;}
 scrollEl=getScrollElement();if(!scrollEl)throw Error("Contêiner de rolagem não encontrado.");
 running=true;stopRequested=false;session.status="capturing";
 if(!session.startedTraversal){
  scrollEl.scrollTo({top:0,behavior:"instant"});await sleep(CFG.waitMs);
  session.reachedTop=scrollEl.scrollTop<=4;
  if(!session.reachedTop){session.status="capture_interrupted";session.events.push({at:now(),type:"top_not_reached",scrollTop:scrollEl.scrollTop});await saveSession();running=false;console.error("[Azimuth] Topo não confirmado.");return;}
  session.startedTraversal=true;
 }else{
  scrollEl.scrollTo({top:Math.min(session.scrollTop||0,scrollEl.scrollHeight-scrollEl.clientHeight),behavior:"instant"});
  await sleep(CFG.waitMs);
 }
 console.info(`[Azimuth ${VERSION}] Captura iniciada. Interromper: AzimuthCapture071.stop()`);
 try{
  let steps=0,stalled=0;
  while(!stopRequested&&steps<CFG.maxSteps){
   const b=collect();
   if(b.found){session.status="boundary_found";session.finishedAt=now();session.events.push({at:now(),type:"boundary_found",messageId:session.boundaryMessageId});await saveSession();console.info("[Azimuth] Limite encontrado.");break;}
   const top=scrollEl.scrollTop,max=Math.max(0,scrollEl.scrollHeight-scrollEl.clientHeight);session.scrollTop=Math.round(top);
   if(top>=max-4){
    await sleep(CFG.waitMs);const last=collect();
    if(last.found){session.status="boundary_found";session.finishedAt=now();await saveSession();break;}
    session.status="boundary_not_found";session.events.push({at:now(),type:"bottom_without_boundary",steps,scrollTop:Math.round(scrollEl.scrollTop),scrollHeight:scrollEl.scrollHeight});
    await saveSession();console.warn("[Azimuth] Fundo alcançado sem o título-limite. Captura não concluída.");break;
   }
   const distance=Math.max(160,Math.round(scrollEl.clientHeight*CFG.stepRatio));
   scrollEl.scrollTo({top:Math.min(max,top+distance),behavior:"instant"});await sleep(CFG.waitMs);steps++;
   if(Math.abs(scrollEl.scrollTop-top)<=3)stalled++;else stalled=0;
   if(steps%CFG.checkpointEverySteps===0){session.scrollTop=Math.round(scrollEl.scrollTop);session.checkpoints++;await saveSession();}
   if(steps%20===0)console.info(`[Azimuth] ${steps} passos | ${session.counts.messages} mensagens | ${session.counts.images} imagens | ${Math.round(scrollEl.scrollTop)}/${scrollEl.scrollHeight-scrollEl.clientHeight}`);
   if(stalled>=6){session.status="capture_interrupted";session.events.push({at:now(),type:"scroll_stalled",steps});await saveSession();console.warn("[Azimuth] Rolagem travada; checkpoint salvo.");break;}
  }
  if(steps>=CFG.maxSteps&&!session.boundaryMessageId){session.status="capture_interrupted";session.events.push({at:now(),type:"max_steps_reached",steps});await saveSession();}
  if(stopRequested&&!session.boundaryMessageId){session.status="capture_interrupted";session.scrollTop=Math.round(scrollEl.scrollTop);session.events.push({at:now(),type:"user_stop"});await saveSession();console.warn("[Azimuth] Interrompida; checkpoint salvo.");}
 }catch(e){session.status="capture_interrupted";session.error=String(e?.stack||e);session.scrollTop=Math.round(scrollEl?.scrollTop??session.scrollTop??0);session.events.push({at:now(),type:"error",error:String(e)});await saveSession();console.error("[Azimuth] Erro; checkpoint salvo.",e);}
 finally{running=false;status();}
}
async function stop(){if(!running){console.warn("[Azimuth] Nenhuma captura ativa.");return;}stopRequested=true;}
async function exportFiles(){
 await load();if(!session)throw Error("Nenhuma sessão encontrada.");
 const messages=Object.values(session.messages).sort((a,b)=>a.sequence-b.sequence),images=messages.flatMap(m=>m.images),links=messages.flatMap(m=>m.links),state=stateLabel();
 const conversation={metadata:{application:"Azimuth Conversation Capture",version:VERSION,extractionId:CFG.extractionId,
  conversationTitle:session.conversationTitle,conversationId:session.conversationId,url:session.url,startedAt:session.startedAt,
  finishedAt:session.finishedAt||null,captureStatus:state,boundaryTitle:CFG.boundaryTitle,boundaryMessageId:session.boundaryMessageId||null,
  identityMethod:"conversationId+turnKey+orderedRoleMarker+transcriptKey+ordinal"},
  messages,chronologicalOrder:messages.map(m=>m.id),ordering:"first-seen traversal order; not vertical position",events:session.events};
 const manifest={metadata:conversation.metadata,coverage:{status:state,boundaryFound:!!session.boundaryMessageId,
  initialBoundaryReached:!!session.reachedTop,bottomReached:state==="boundary_not_found",checkpointCount:session.checkpoints,
  uniqueTurnCount:new Set(messages.map(m=>m.turnKey)).size,
  note:"boundary_found comprova a presença do título, não ausência de mensagens omitidas; auditoria de cobertura obrigatória."},
  counts:{messageCount:messages.length,userMessageCount:messages.filter(m=>m.role==="user").length,
   assistantMessageCount:messages.filter(m=>m.role==="assistant").length,imageCount:images.length,linkCount:links.length,
   uniqueImageUrls:new Set(images.map(x=>x.src).filter(Boolean)).size,blobImageCount:images.filter(x=>x.isBlobUrl).length},
  session:{startedAt:session.startedAt,updatedAt:session.updatedAt,scrollTop:session.scrollTop}};
 const prefix=`azimuth-m5-m10-${slug(session.conversationTitle)}-v${VERSION}`;
 const download=(name,data,type)=>{const u=URL.createObjectURL(new Blob([data],{type})),a=document.createElement("a");a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),20000);};
 download(`${prefix}-conversation.json`,JSON.stringify(conversation,null,2),"application/json");
 download(`${prefix}-images.csv`,makeCSV(["id","messageId","index","src","rawSrc","alt","title","naturalWidth","naturalHeight","renderedWidth","renderedHeight","complete","isBlobUrl","classification","firstSeenAt","lastSeenAt","observations"],images),"text/csv;charset=utf-8");
 download(`${prefix}-links.csv`,makeCSV(["id","messageId","index","href","text","title","firstSeenAt","lastSeenAt","observations"],links),"text/csv;charset=utf-8");
 download(`${prefix}-manifest.json`,JSON.stringify(manifest,null,2),"application/json");
 console.info("[Azimuth] Exportação solicitada. Estado:",state);return manifest;
}
window.AzimuthCapture071={diagnose,start,stop,status:async()=>{await load();return status();},export:exportFiles,config:CFG,version:VERSION};
console.info(`[Azimuth Conversation Capture ${VERSION}] Carregado. Execute AzimuthCapture071.diagnose().`);
})();