(() => {
"use strict";
/* AZIMUTH CONVERSATION CAPTURE v0.8.2
   Diagnóstico: AzimuthCapture082.diagnose()
   Captura: AzimuthCapture082.start()
   Interromper: AzimuthCapture082.stop()
   Estado: AzimuthCapture082.status()
   Exportar: AzimuthCapture082.export()
*/
const VERSION="0.8.2";
const CFG={
 expectedTitle:"Editorial 02 - Arrais-Amador (M5 a M10)",
 boundaryTitle:"Próxima etapa: consolidação editorial e revisão técnica",
 scrollSelector:".thread-scroll-container",stepRatio:0.30,waitMs:650,
 checkpointEverySteps:1,maxSteps:7000,
 dbName:"AzimuthConversationCapture_v082",dbVersion:1,storeName:"sessions",
 extractionId:"guia-arrais-amador-m5-m10-v0.8.2"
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
const KEY=`${conversationId||"no-conversation-id"}|${CFG.extractionId}`;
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
function mediaForTurn(turn,contentNodes,turnKey){
 const media=[];
 const candidates=[...turn.querySelectorAll("img, a[href], video, audio, source")];
 const messageFor=(el)=>{
  const y=el.getBoundingClientRect().top;
  let best=0,bestDistance=Infinity;
  contentNodes.forEach((n,i)=>{
   const r=n.getBoundingClientRect();
   const center=r.top+(r.height/2);
   const d=Math.abs(y-center);
   if(d<bestDistance){bestDistance=d;best=i;}
  });
  return best;
 };
 candidates.forEach((el,index)=>{
  const r=el.getBoundingClientRect(),messageIndex=messageFor(el),tag=el.tagName.toLowerCase();
  if(tag==="a"){
   media.push({kind:"link",messageIndex,index,href:el.href||attr(el,"href"),rawHref:attr(el,"href"),
    text:textOf(el),title:attr(el,"title"),ariaLabel:attr(el,"aria-label"),
    firstSeenAt:now(),lastSeenAt:now(),observations:1});
  }else{
   const src=el.currentSrc||el.src||attr(el,"src")||attr(el,"poster")||null;
   const w=el.naturalWidth||el.videoWidth||0,h=el.naturalHeight||el.videoHeight||0;
   media.push({kind:"image",messageIndex,index,tag,src,rawSrc:attr(el,"src"),poster:attr(el,"poster"),
    alt:attr(el,"alt"),title:attr(el,"title"),naturalWidth:w,naturalHeight:h,
    renderedWidth:Math.round(r.width),renderedHeight:Math.round(r.height),complete:!!el.complete,
    isBlobUrl:!!src&&src.startsWith("blob:"),classification:src?.startsWith("blob:")?"blob-unresolved":(w>=160&&h>=100?"visual-candidate":"media-or-ui"),
    firstSeenAt:now(),lastSeenAt:now(),observations:1});
  }
 });
 return media;
}
function assetsForMessage(media,messageIndex,id){
 const images=[],links=[];
 for(const x of media.filter(x=>x.messageIndex===messageIndex)){
  if(x.kind==="image")images.push({...x,id:`${id}::image::${x.index}`,messageId:id});
  else links.push({...x,id:`${id}::link::${x.index}`,messageId:id});
 }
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
function readVisible(){
 const records=[],turnReports=[],errors=[];
 for(const turn of turns()){
  const turnKey=attr(turn,"data-turn-key");
  if(!turnKey){errors.push({type:"missing_turn_key"});continue;}
  const contentNodes=[...turn.querySelectorAll("[data-transcript-key]")];
  const roleNodes=[...turn.querySelectorAll("[data-conversation-role]")];
  const roles=roleNodes.map(h=>attr(h,"data-conversation-role"));
  const valid=contentNodes.length>0 && contentNodes.length===roleNodes.length &&
    roles.every(r=>["user","assistant"].includes(r));
  const turnMedia=valid?mediaForTurn(turn,contentNodes,turnKey):[];
  turnReports.push({turnKey,contentCount:contentNodes.length,roleMarkerCount:roleNodes.length,roles,structureValid:valid});
  if(!valid){
   errors.push({type:"turn_structure_mismatch",turnKey,contentCount:contentNodes.length,roleCount:roleNodes.length,roles});
   continue;
  }
  for(let ordinal=0;ordinal<contentNodes.length;ordinal++){
   const node=contentNodes[ordinal],role=roles[ordinal];
   if(isReasoning(node))continue;
   const transcriptKey=attr(node,"data-transcript-key"),body=textOf(node);
   if(!transcriptKey||!body){errors.push({type:"empty_or_unidentified_message",turnKey,ordinal});continue;}
   const id=`${conversationId}::${turnKey}::${role}::${transcriptKey}::${ordinal}`;
   const r=node.getBoundingClientRect(),absoluteTop=Math.round(r.top+(scrollEl?.scrollTop||0));
   const a=assetsForMessage(turnMedia,ordinal,id);
   records.push({id,conversationId,turnKey,role,transcriptKey,ordinal,text:body,textLength:body.length,
    absoluteTop,images:a.images,links:a.links});
  }
 }
 return {records,turnReports,errors};
}
function collect(){
 const batch=readVisible();let added=0,updated=0;
 for(const rec of batch.records){
  const old=session.messages[rec.id];
  if(!old){
   session.sequenceCounter++;
   session.messages[rec.id]={...rec,identityMethod:"conversationId+turnKey+orderedRoleMarker+transcriptKey+ordinal",
    sequence:session.sequenceCounter,firstSeenAt:now(),lastSeenAt:now(),firstScrollTop:Math.round(scrollEl.scrollTop),
    firstAbsoluteTop:rec.absoluteTop,lastAbsoluteTop:rec.absoluteTop,observationCount:1};
   added++;
  }else{
   old.lastSeenAt=now();old.observationCount++;old.lastAbsoluteTop=rec.absoluteTop;
   if(rec.textLength>(old.textLength||0)){old.text=rec.text;old.textLength=rec.textLength;updated++;}
   old.images=merge(old.images,rec.images);old.links=merge(old.links,rec.links);
  }
  if(rec.text.includes(CFG.boundaryTitle)){
   session.boundaryMessageId=rec.id;session.boundaryFoundAt ||= now();session.boundaryTextLength=rec.textLength;
  }
 }
 const ms=Object.values(session.messages);
 session.counts={messages:ms.length,userMessages:ms.filter(x=>x.role==="user").length,
  assistantMessages:ms.filter(x=>x.role==="assistant").length,
  images:ms.reduce((n,x)=>n+x.images.length,0),links:ms.reduce((n,x)=>n+x.links.length,0)};
 session.lastBatch={at:now(),added,updated,visibleTurns:batch.turnReports.length,
  structureErrors:batch.errors.length,scrollTop:Math.round(scrollEl.scrollTop),
  scrollHeight:scrollEl.scrollHeight,clientHeight:scrollEl.clientHeight};
 if(batch.errors.length)session.events.push({at:now(),type:"visible_structure_warnings",items:batch.errors});
 return {added,updated,found:!!session.boundaryMessageId,errors:batch.errors,turnReports:batch.turnReports};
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
  turns:turns().map((t,i)=>{
   const contents=[...t.querySelectorAll("[data-transcript-key]")],markers=[...t.querySelectorAll("[data-conversation-role]")];
   const valid=contents.length>0&&contents.length===markers.length&&markers.every(h=>["user","assistant"].includes(attr(h,"data-conversation-role")));
   return {index:i,turnKey:attr(t,"data-turn-key"),nodes:contents.map((n,j)=>({
    transcriptKey:attr(n,"data-transcript-key"),role:attr(markers[j],"data-conversation-role"),
    textLength:textOf(n).length,isReasoning:isReasoning(n),
    imageCount:n.querySelectorAll("img").length,linkCount:n.querySelectorAll("a[href]").length})),
    roleMarkerCount:markers.length,structureValid:valid};
  }),
  selectorCounts:{virtualizedTurns:document.querySelectorAll("[data-virtualized-turn]").length,
   turnKeys:document.querySelectorAll("[data-turn-key]").length,transcriptKeys:document.querySelectorAll("[data-transcript-key]").length,
   conversationRoles:document.querySelectorAll("[data-conversation-role]").length}};
 console.log("[Azimuth 0.8.2] Diagnóstico:",report);return report;
}
function sample(){
 validate();scrollEl=getScrollElement();if(!scrollEl)throw Error("Contêiner de rolagem não encontrado.");
 const batch=readVisible();
 const result={version:VERSION,conversationTitle,conversationId,visibleTurnCount:batch.turnReports.length,
  turnReports:batch.turnReports,structureErrors:batch.errors,
  sample:batch.records.map(m=>({role:m.role,turnKey:m.turnKey,transcriptKey:m.transcriptKey,
   textLength:m.textLength,preview:m.text.slice(0,180),imageCount:m.images.length,linkCount:m.links.length,
   containsBoundaryTitle:m.text.includes(CFG.boundaryTitle)})),
  sampleValid:batch.records.length>0&&batch.errors.length===0&&batch.records.every(m=>["user","assistant"].includes(m.role))};
 console.log("[Azimuth 0.8.2] Amostragem:",result);return result;
}
function validate(){
 if(!conversationId)throw Error("UUID da conversa não identificado na URL.");
 if(!conversationTitle.includes(CFG.expectedTitle))throw Error(`Título inesperado: ${conversationTitle}`);
 if(!getScrollElement())throw Error("Contêiner de rolagem não encontrado.");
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
 console.info(`[Azimuth ${VERSION}] Captura iniciada. Interromper: AzimuthCapture082.stop()`);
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
 if(!session.boundaryMessageId)console.warn("[Azimuth] ATENÇÃO: exportação de captura incompleta. O limite editorial não foi confirmado.");
 const conversation={metadata:{application:"Azimuth Conversation Capture",version:VERSION,extractionId:CFG.extractionId,
  conversationTitle:session.conversationTitle,conversationId:session.conversationId,url:session.url,startedAt:session.startedAt,
  finishedAt:session.finishedAt||null,captureStatus:state,boundaryTitle:CFG.boundaryTitle,boundaryMessageId:session.boundaryMessageId||null,
  identityMethod:"conversationId+turnKey+orderedRoleMarker+transcriptKey+ordinal"},
  messages,chronologicalOrder:messages.map(m=>m.id),ordering:"first-seen traversal order; not vertical position",events:session.events};
 const manifest={metadata:conversation.metadata,coverage:{status:state,boundaryFound:!!session.boundaryMessageId,
  initialBoundaryReached:!!session.reachedTop,bottomReached:state==="boundary_not_found",checkpointCount:session.checkpoints,
  uniqueTurnCount:new Set(messages.map(m=>m.turnKey)).size,
  note:"boundary_found comprova a presença do título na mensagem capturada, mas não prova ausência de mensagens omitidas. Auditoria de cobertura obrigatória.",
  mediaCaptureScope:"turn-container; media associated to nearest content node by vertical proximity",
  mediaCountsAreObservedDOMOnly:true,
  captureIsComplete:!!session.boundaryMessageId,
  warnings:session.events.filter(e=>e.type==="visible_structure_warnings").length},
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
window.AzimuthCapture082={diagnose,sample,start,stop,status:async()=>{await load();return status();},export:exportFiles,config:CFG,version:VERSION};
console.info(`[Azimuth Conversation Capture ${VERSION}] Carregado. Execute AzimuthCapture082.diagnose().`);
})();