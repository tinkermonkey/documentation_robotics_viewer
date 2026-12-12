const fs=require('fs');
const OUT='/private/tmp/claude-501/s/928685019774/scratchpad/navmap/project';
const C={bg:'#0B1426',bg2:'#13203A',surf:'#1B2949',surf2:'#243763',fg1:'#E2E8F0',fg2:'#94A3B8',fg3:'#8693A6',bd:'#243763',bds:'#354973',acc:'#FBBF24',tree:'#5B6F9E',route:'#22D3EE',root:'#22C55E',page:'#3B82F6',view:'#64748B'};
const NAVW=248,TOP=44,HDR=64;
const PW=250,PH=112,VW=190,VH=28,LG=10,FAN_GAP=40,CELLGAP=64,BUSUP=54,GAP=110,GAP2=100;
const L=NAVW+48,Y0=150;
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const P=(id,name,desc,views,parent)=>({id,name,desc,views,parent});
const PAGES=[
 P('picker','Checkout Picker View','Every project the central process serves, each with its checkouts. Choosing one opens it, and an old link\'s section and view are carried over.',['Checkout Switcher'],null),
 P('model','Model View','A layer of the model as a graph of its elements, or in page mode as the layer or element record. A View control picks Graph, Lanes, Hive or Trace.',['Page View','Lanes by Type','Hive by Type','Trace View','Edge Inspector|2','Annotations Section|2'],'picker'),
 P('schema','Schema View','A layer of the spec as a graph of its node types and relationship schemas, or in page mode as the layer or spec node record.',['Edge Inspector|2','Relationships With Tooltips'],'picker'),
 P('cs','Changesets View','One changeset: its change list or its reach outside itself, with the changeset inspector and Apply or Discard for a staged changeset.',['Changeset Inbox','Changeset Review List','Change Inspector Panel','Changeset Impact Tab','Tier1 Panel','Changeset Inspector'],'picker'),
 P('review','Apply Review','Apply confirmation: what lands, what is left out, links deleted with their elements, and the applied result landed by layer.',['Changeset Annotations','Flagged Gaps'],'cs'),
 P('arch','Architecture View','The model as C4 diagrams: a level control, a breadcrumb of the scope and the diagram. A changeset can be laid over the diagrams.',['C4 Diagram','C4 Changeset Bar','C4 Plan Comparison Bar','C4 Export Menu','Deployment Canvas','Coverage Canvas','Coverage Heat Map'],'picker'),
];
const ROUTES=[
 {n:1,from:['picker',0],to:'model',gx:16,entry:30,label:'Open checkout'},
 {n:2,from:['cs',1],to:'arch',gx:16,entry:30,label:'Open in Architecture'},
 {n:3,from:['arch',1],to:'cs',gx:16,entry:30,label:'Review in Changesets'},
 {n:4,from:['cs',3],to:'model',gx:30,entry:50,label:'Open element'},
 {n:5,from:['arch',5],to:'model',gx:30,entry:70,label:'Open in Model'},
];
function layout(pages,exp){
 const by={}; pages.forEach(p=>by[p.id]=p);
 const isEx=p=>exp.has(p.id)&&p.views.length>0;
 const r1=pages.filter(p=>p.parent==='picker'); let x=L;
 r1.forEach(p=>{p.row=1;p.x=x;p.cx=x+PW/2;x+=PW+(isEx(p)?FAN_GAP+VW:0)+CELLGAP;});
 const root=by.picker; root.row=0;
 if(r1.length){root.cx=(r1[0].cx+r1[r1.length-1].cx)/2;} else {root.cx=L+PW/2;} root.x=root.cx-PW/2;
 const fanH=p=>isEx(p)?p.views.length*VH+(p.views.length-1)*LG:0;
 const band1=Math.max(PH,...r1.map(fanH));
 root.y=Y0; const y1=Y0+PH+GAP; r1.forEach(p=>p.y=y1);
 const y2=y1+band1+GAP2;
 pages.filter(p=>p.row===undefined&&p.parent&&p.parent!=='picker').forEach(p=>{const par=by[p.parent];p.row=2;p.x=par.x;p.cx=par.cx;p.y=y2;});
 pages.forEach(p=>{p.ex=isEx(p);p.fanX=p.x+PW+FAN_GAP;p.vpos=p.views.map((v,i)=>({x:p.fanX,y:p.y+4+i*(VH+LG)}));});
 const rows2=pages.filter(p=>p.row===2); const bottom=Math.max(...pages.map(p=>p.y+Math.max(PH,fanH(p)+4)));
 return {by,y1,y2,bottom,r1};
}
function build(o){
 const pages=o.pages.map(p=>({...p})); const exp=new Set(o.expanded); const {by,y1,y2,bottom}=layout(pages,exp);
 const W=o.W; const H=Math.round(bottom+(o.extraH||0)+110+56);
 const focus=o.focus, mode=o.routes, hl=o.highlight||[];
 const rts=o.noRoutes?[]:ROUTES.filter(r=>by[r.from[0]]&&by[r.to]);
 const vis=rts.filter(r=>mode==='all'||(mode==='ondemand'&&focus&&(r.from[0]===focus||r.to===focus)));
 const rel=new Set(); if(focus){rel.add(focus);vis.forEach(r=>{rel.add(r.from[0]);rel.add(r.to);});}
 let tp='',ap='',rt='',badges='',nodes='',sel='';
 const kids=id=>pages.filter(p=>p.parent===id);
 for(const p of pages){const ks=kids(p.id); if(!ks.length) continue; const pb=p.y+PH; const top=Math.min(...ks.map(k=>k.y)); const bY=top-BUSUP;
   tp+=`M ${p.cx} ${pb} V ${bY} `; if(ks.length>1||ks[0].cx!==p.cx) tp+=`M ${Math.min(...ks.map(k=>k.cx),p.cx)} ${bY} H ${Math.max(...ks.map(k=>k.cx),p.cx)} `; ks.forEach(k=>{tp+=`M ${k.cx} ${bY} V ${k.y} `;}); p._bus=bY;}
 for(const p of pages){ if(!p.ex) continue; const n=p.views.length; const sx=p.fanX-FAN_GAP/2; const cy=i=>p.vpos[i].y+VH/2; const py=p.y+PH/2; ap+=`M ${p.x+PW} ${py} H ${sx} M ${sx} ${Math.min(py,cy(0))} V ${Math.max(py,cy(n-1))} `; for(let i=0;i<n;i++) ap+=`M ${sx} ${cy(i)} H ${p.fanX} `; }
 const lane0=y1-62;
 const rank=[...vis].sort((a,b)=>(by[a.to].x+a.entry)-(by[b.to].x+b.entry)||a.n-b.n);
 vis.forEach((r)=>{
  const i=rank.indexOf(r);
  const s=by[r.from[0]],t=by[r.to]; let sx,sy;
  if(s.ex){const v=s.vpos[r.from[1]];sx=v.x+VW;sy=v.y+VH/2;} else {sx=s.x+PW;sy=s.y+PH/2+10;}
  const gx=(s.ex?s.fanX+VW:s.x+PW)+r.gx+(r.n===2?0:i*12); const ly=lane0+i*14; const tx=t.x+r.entry; const ty=t.y; const dir=tx>gx?1:-1,rr=6; const vs=ly>sy?1:-1;
  rt+=`<path d="M ${sx} ${sy} H ${gx-rr} Q ${gx} ${sy} ${gx} ${sy+vs*rr} V ${ly-vs*rr} Q ${gx} ${ly} ${gx+dir*rr} ${ly} H ${tx-dir*rr} Q ${tx} ${ly} ${tx} ${ly+rr} V ${ty-2}" fill="none" stroke="${C.route}" stroke-width="1.75" stroke-dasharray="7 5" marker-end="url(#rt-head)"/>`;
  badges+=`<div style="position:absolute;left:${gx-8}px;top:${(sy+ly)/2-8}px;width:16px;height:16px;border-radius:999px;background:${C.route};color:#06222B;font:700 10px 'JetBrains Mono',monospace;display:flex;align-items:center;justify-content:center">${r.n}</div>`;
  if(o.hoverRoute===r.n) badges+=`<div style="position:absolute;left:${(gx+tx)/2-60}px;top:${ly-34}px;height:22px;padding:0 9px;display:flex;align-items:center;border-radius:6px;background:${C.surf2};border:1px solid ${C.route};color:${C.fg1};font:600 11.5px Inter,sans-serif;white-space:nowrap">${esc(r.label)}</div>`;
 });
 if(o.selectEdge==='picker>model'){const a=by.picker,b=by.model; const bY=b.y-BUSUP; sel+=`<path d="M ${a.cx} ${a.y+PH} V ${bY} H ${b.cx} V ${b.y}" fill="none" stroke="${C.acc}" stroke-width="3.5"/>`; badges+=`<div style="position:absolute;left:${b.cx+10}px;top:${bY-30}px;height:22px;padding:0 9px;display:flex;align-items:center;border-radius:6px;background:${C.surf2};border:1px solid ${C.acc};color:${C.fg1};font:600 11.5px Inter,sans-serif;white-space:nowrap">Checkout Picker View to Model View</div>`;}
 const mk=(t)=>`<mark style="background:rgba(251,191,36,0.35);color:inherit;border-radius:2px;padding:0 1px">${t}</mark>`;
 const chev=(open)=>`<svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" fill="none" stroke="${C.fg2}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${open?'<path d="M2 3.5 5 6.5 8 3.5"/>':'<path d="M3.5 2 6.5 5 3.5 8"/>'}</svg>`;
 for(const p of pages){
  const dim=focus&&!rel.has(p.id); const op=dim?0.4:1; const selp=focus===p.id; const col=p.parent?C.page:C.root;
  const nv=p.views.length; const nm=hl.length?p.views.filter(v=>hl.includes(v.split('|')[0])).length:0;
  const foot=nv?`<div style="display:flex;align-items:center;gap:6px"><span style="width:22px;height:22px;border-radius:5px;border:1px solid ${C.bds};background:${C.bg2};display:flex;align-items:center;justify-content:center">${chev(p.ex)}</span><span style="font:500 11px 'JetBrains Mono',monospace;color:${C.fg2}">${nv} ${nv===1?'view':'views'}${p.ex?'':' hidden'}</span>${nm?`<span style="margin-left:auto;padding:1px 7px;border-radius:999px;background:rgba(251,191,36,0.15);border:1px solid ${C.acc};color:${C.fg1};font:600 10.5px Inter,sans-serif">${nm} ${nm===1?'match':'matches'}</span>`:''}</div>`:`<div style="height:22px"></div>`;
  nodes+=`<div style="position:absolute;left:${p.x}px;top:${p.y}px;width:${PW}px;height:${PH}px;box-sizing:border-box;padding:10px 12px 8px;display:flex;flex-direction:column;justify-content:space-between;border-radius:8px;background:${C.surf};border:1px solid ${selp?C.acc:C.bds};border-top:3px solid ${col};opacity:${op};${selp?`outline:2px solid ${C.acc};outline-offset:2px;`:''}"><div><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><span style="font:600 13px Inter,sans-serif;color:${C.fg1};white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(p.name)}</span><span style="padding:0 5px;border-radius:4px;border:1px solid ${C.bds};background:${C.bg2};color:${C.fg3};font:500 9.5px 'JetBrains Mono',monospace">P</span></div><div style="margin-top:4px;font:400 11.5px/15px Inter,sans-serif;color:${C.fg2};display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden">${esc(p.desc)}</div></div>${foot}</div>`;
  if(p.ex) p.views.forEach((vn,i)=>{const [name,sh]=vn.split('|'); const v=p.vpos[i]; const hit=hl.includes(name);
   const tag=sh?`<span title="Shared view: drawn once under each page that composes it" style="margin-left:5px;padding:0 4px;border-radius:4px;background:${C.surf2};color:${C.fg2};font:500 9px 'JetBrains Mono',monospace">×${sh}</span>`:'';
   const label=hit?mk(esc(name)):esc(name);
   nodes+=`<div style="position:absolute;left:${v.x}px;top:${v.y}px;width:${VW}px;height:${VH}px;box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;padding:0 8px 0 9px;border-radius:6px;background:${C.bg2};border:1px solid ${hit?C.acc:C.bd};border-left:3px solid ${C.view};opacity:${op};${hit?`outline:2px solid ${C.acc};outline-offset:1px;`:''}"><span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font:400 11.5px Inter,sans-serif;color:${C.fg1}">${label}${tag}</span><span style="margin-left:6px;padding:0 4px;border-radius:4px;border:1px solid ${C.bd};color:${C.fg3};font:500 9px 'JetBrains Mono',monospace">V</span></div>`;});
 }
 let nit=''; if(o.unbound){const ux=o.unboundX,uy=o.unboundY; const n=o.unbound.length; nit+=`<div style="position:absolute;left:${ux}px;top:${uy}px;width:${VW+28}px;height:${34+n*(VH+10)+4}px;box-sizing:border-box;border:1px dashed ${C.bds};border-radius:8px;padding:8px 14px"><span style="font:500 10.5px 'JetBrains Mono',monospace;letter-spacing:.08em;text-transform:uppercase;color:${C.fg3}">Not in tree</span></div>`; o.unbound.forEach((u,i)=>{nit+=`<div style="position:absolute;left:${ux+14}px;top:${uy+30+i*(VH+10)}px;width:${VW}px;height:${VH}px;box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;padding:0 8px 0 9px;border-radius:6px;background:${C.bg};border:1px solid ${C.bd};border-left:3px solid ${C.view}"><span style="font:400 11.5px Inter,sans-serif;color:${C.fg2};white-space:nowrap">${esc(u)}</span><span style="padding:0 4px;border-radius:4px;border:1px solid ${C.bd};color:${C.fg3};font:500 9px 'JetBrains Mono',monospace">V</span></div>`;});}
 const tbY=H-56-46;
 const btn=(lbl,pth)=>`<button type="button" aria-label="${lbl}" style="width:30px;height:30px;border:1px solid ${C.bds};border-radius:6px;background:${C.surf};color:${C.fg2};display:flex;align-items:center;justify-content:center;padding:0"><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">${pth}</svg></button>`;
 const toolbar=`<div style="position:absolute;left:${NAVW+16}px;top:${tbY}px;display:flex;gap:6px">${btn('Zoom in','<path d="M7 3v8M3 7h8"/>')}${btn('Zoom out','<path d="M3 7h8"/>')}${btn('Fit to view','<path d="M3 5V3h2M9 3h2v2M11 9v2H9M5 11H3V9"/>')}</div>`;
 let rchips=''; if(o.routeList){let cx=NAVW+16+3*36+16; vis.forEach(r=>{rchips+=`<div style="position:absolute;left:${cx}px;top:${tbY+4}px;height:22px;display:flex;align-items:center;gap:6px;padding:0 9px 0 4px;border-radius:999px;border:1px solid ${C.bds};background:${C.bg2}"><span style="width:16px;height:16px;border-radius:999px;background:${C.route};color:#06222B;font:700 10px 'JetBrains Mono',monospace;display:flex;align-items:center;justify-content:center">${r.n}</span><span style="font:400 11.5px Inter,sans-serif;color:${C.fg1};white-space:nowrap">${esc(r.label)}</span></div>`; cx+=r.label.length*6.6+48;});}
 const navItem=(t,{lvl=0,act=false,sec=false}={})=>`<div style="height:30px;display:flex;align-items:center;padding:0 12px 0 ${12+lvl*16}px;gap:8px;border-radius:6px;margin:1px 8px;${act?`background:${C.surf2};box-shadow:inset 3px 0 0 ${C.acc};`:''}"><span style="width:6px;height:6px;border-radius:2px;background:${sec?C.fg3:(act?C.acc:C.bds)};flex:none"></span><span style="font:${sec?600:400} 12.5px Inter,sans-serif;color:${act||sec?C.fg1:C.fg2};white-space:nowrap">${t}</span></div>`;
 const nav=`<div style="position:absolute;left:0;top:${TOP}px;width:${NAVW}px;bottom:0;background:${C.bg2};border-right:1px solid ${C.bd};padding-top:10px"><div style="font:500 10.5px 'JetBrains Mono',monospace;letter-spacing:.08em;text-transform:uppercase;color:${C.fg3};padding:4px 20px 6px">Views</div>${navItem('Architecture',{sec:1})}${navItem('Context',{lvl:1})}${navItem('Container',{lvl:1})}${navItem('Component',{lvl:1})}${navItem('Deployment',{lvl:1})}${navItem('Coverage',{lvl:1})}${navItem('Navigation',{lvl:1,act:1})}${navItem('Model',{sec:1})}${navItem('Schema',{sec:1})}${navItem('Changesets',{sec:1})}</div>`;
 const searchTxt=o.search?`<span style="color:${C.fg1}">${o.search}</span>`:`<span>Search elements and node types</span>`;
 const popup=o.search?`<div style="position:absolute;left:${NAVW-32}px;top:${TOP-6}px;width:360px;box-sizing:border-box;padding:10px;border-radius:8px;background:${C.surf};border:1px solid ${C.bds};z-index:5"><div style="font:500 10.5px 'JetBrains Mono',monospace;letter-spacing:.08em;text-transform:uppercase;color:${C.fg3};margin-bottom:6px">UX · 2 matches</div><div style="padding:6px 8px;border-radius:6px;background:${C.surf2};font:400 12.5px Inter,sans-serif;color:${C.fg1}">${mk('Coverage')} Canvas <span style="color:${C.fg3}">· view of Architecture View</span></div><div style="padding:6px 8px;font:400 12.5px Inter,sans-serif;color:${C.fg1}">${mk('Coverage')} Heat Map <span style="color:${C.fg3}">· view of Architecture View</span></div></div>`:'';
 const top=`<div style="position:absolute;left:0;top:0;width:${W}px;height:${TOP}px;background:${C.bg2};border-bottom:1px solid ${C.bd};display:flex;align-items:center;gap:16px;padding:0 16px;box-sizing:border-box"><span style="font:600 13px Inter,sans-serif;color:${C.fg1};width:216px">DR Viewer</span><span style="width:360px;height:28px;border-radius:6px;border:1px solid ${o.search?C.acc:C.bds};background:${C.bg};display:flex;align-items:center;padding:0 10px;font:400 12px Inter,sans-serif;color:${C.fg3}">${searchTxt}</span><span style="flex:1"></span><span style="font:500 11.5px 'JetBrains Mono',monospace;color:${C.fg2};border:1px solid ${C.bds};border-radius:6px;padding:4px 9px">viewer · main</span><span style="font:600 12px Inter,sans-serif;color:#1A1306;background:${C.acc};border-radius:6px;padding:5px 11px">DrBot</span></div>`;
 const seg=(items,on)=>`<span style="display:inline-flex;border:1px solid ${C.bds};border-radius:6px;overflow:hidden">${items.map((t,i)=>`<span style="height:28px;padding:0 11px;display:flex;align-items:center;font:500 12px Inter,sans-serif;white-space:nowrap;${i===on?`background:${C.surf2};color:${C.fg1}`:`color:${C.fg2}`}">${t}</span>`).join('')}</span>`;
 const hdr=`<div style="position:absolute;left:${NAVW}px;top:${TOP}px;width:${W-NAVW}px;height:${HDR}px;box-sizing:border-box;padding:0 24px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid ${C.bd}"><span><b style="font-size:18px;font-weight:700;color:${C.fg1}">Navigation</b><br><span style="font:400 12px Inter,sans-serif;color:${C.fg2}">Pages, the views each one holds, and how a reader moves between them</span></span><span style="display:flex;gap:16px;align-items:center"><span style="display:flex;gap:8px;align-items:center"><span style="font:500 10.5px 'JetBrains Mono',monospace;letter-spacing:.08em;text-transform:uppercase;color:${C.fg3}">Routes</span>${seg(['On demand','All','Off'],{ondemand:0,all:1,off:2}[mode])}</span>${seg(['Expand all','Collapse all'],-1)}</span></div>`;
 const total=pages.reduce((a,p)=>a+p.views.length,0); const nrt=rts.length;
 const chip=(txt,hot)=>`<span style="height:26px;padding:0 11px;display:flex;align-items:center;border-radius:6px;border:1px solid ${hot?C.route:C.bds};background:${hot?'rgba(34,211,238,0.08)':C.bg2};font:500 12px Inter,sans-serif;color:${C.fg1};white-space:nowrap">${txt}</span>`;
 const exN=pages.filter(p=>p.ex).length;
 const strip=`<div style="position:absolute;left:${NAVW}px;top:${H-56}px;width:${W-NAVW}px;height:56px;box-sizing:border-box;padding:0 24px;border-top:1px solid ${C.bd};background:${C.bg2};display:flex;align-items:center;gap:10px">${chip(`<b>${pages.length}</b>&nbsp;pages · <b>${exN}</b>&nbsp;expanded`)}${chip(`<b>${total}</b>&nbsp;views`)}${chip(o.stripRoutes||(mode==='ondemand'&&!focus?`<b>${nrt}</b>&nbsp;navigation routes · hidden`:`<b>${vis.length}</b>&nbsp;of&nbsp;<b>${nrt}</b>&nbsp;routes shown`),mode!=='off'&&vis.length>0)}${o.unbound?chip('<b>3</b>&nbsp;views have no route · not in tree'):''}<span style="flex:1"></span><span style="display:flex;gap:14px;align-items:center;font:400 11.5px Inter,sans-serif;color:${C.fg2}"><span style="display:flex;gap:6px;align-items:center"><span style="width:14px;height:10px;border:1px solid ${C.bds};border-top:3px solid ${C.root};border-radius:3px;background:${C.surf}"></span>Root</span><span style="display:flex;gap:6px;align-items:center"><span style="width:14px;height:10px;border:1px solid ${C.bds};border-top:3px solid ${C.page};border-radius:3px;background:${C.surf}"></span>Page</span><span style="display:flex;gap:6px;align-items:center"><span style="width:14px;height:10px;border:1px solid ${C.bd};border-left:3px solid ${C.view};border-radius:3px;background:${C.bg2}"></span>View</span><span style="display:flex;gap:6px;align-items:center"><span style="width:18px;border-top:2px dashed ${C.route}"></span>Route</span></span></div>`;
 const banner=o.banner?`<div style="position:absolute;left:${L}px;top:${o.bannerY||TOP+HDR+12}px;width:${W-L-24}px;height:44px;box-sizing:border-box;padding:0 14px;display:flex;align-items:center;border-radius:8px;border:1px solid ${C.acc};background:rgba(251,191,36,0.08);font:400 12.5px Inter,sans-serif;color:${C.fg1}"><span>${o.banner}</span></div>`:'';
 const drawer=o.drawer?o.drawer(by,y1,y2):'';
 return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${o.title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&amp;family=JetBrains+Mono:wght@500;700&amp;display=swap">
<style>
body{margin:0}
</style>
</helmet>
<div style="position:relative;width:${W}px;height:${H}px;background:${C.bg};overflow:hidden;font-family:Inter,sans-serif;font-size:13px;line-height:1.45;color:${C.fg1}">
<svg role="img" aria-label="Tree lines join each page to its child pages from the bus below it; ${vis.length?vis.length+' navigation routes are drawn as dashed cyan lines':'no navigation routes are drawn'}" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="position:absolute;left:0;top:0;pointer-events:none"><defs><marker id="rt-head" orient="auto" markerWidth="8" markerHeight="8" refX="6" refY="4" markerUnits="userSpaceOnUse"><path d="M0 0 L8 4 L0 8 Z" fill="${C.route}"/></marker></defs><path d="${tp}" fill="none" stroke="${C.tree}" stroke-width="1.5"/><path d="${ap}" fill="none" stroke="${C.bds}" stroke-width="1.25"/>${sel}${rt}</svg>
${nodes}${nit}${badges}${banner}${rchips}${toolbar}${nav}${top}${hdr}${strip}${drawer}${popup}
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":${W},"height":${H}}}'>
class Component extends DCLogic {
  renderVals() { return {}; }
}
</script>
</body>
</html>`;
}
const eb=(t,m)=>`<div style="font:500 10.5px 'JetBrains Mono',monospace;letter-spacing:.08em;text-transform:uppercase;color:${C.fg3};margin:${m||0}px 0 2px">${t}</div>`;
const kv=(k,v)=>`<div style="display:flex;justify-content:space-between;gap:12px;padding:7px 0;border-bottom:1px solid ${C.bd}"><span style="font:500 10.5px 'JetBrains Mono',monospace;letter-spacing:.08em;text-transform:uppercase;color:${C.fg3}">${k}</span><span style="font:400 12.5px Inter,sans-serif;color:${C.fg1};text-align:right">${v}</span></div>`;
const box=(x,y,w,body)=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;box-sizing:border-box;padding:16px;border-radius:10px;background:rgba(27,41,73,0.95);border:1px solid ${C.bds}">${body}</div>`;
function drawerFocus(by,y1,y2){
 const rt=(n,l,t,d)=>`<div style="display:flex;align-items:center;gap:8px;padding:6px 0"><span style="width:16px;height:16px;flex:none;border-radius:999px;background:${C.route};color:#06222B;font:700 10px 'JetBrains Mono',monospace;display:flex;align-items:center;justify-content:center">${n}</span><span style="font:400 12.5px Inter,sans-serif;color:${C.fg1}">${l}<br><span style="font:400 11.5px Inter,sans-serif;color:${C.fg3}">${d} ${t}</span></span></div>`;
 return box(2230,420,320,`${eb('Page · ux.view')}<div style="font:700 17px Inter,sans-serif;color:${C.fg1};margin:2px 0 10px">Architecture View</div>${kv('Route','/architecture')}${kv('Views','7')}${kv('Parent','Checkout Picker View')}${eb('Routes out · 2',14)}${rt(3,'Review in Changesets','Changesets View','to')}${rt(5,'Open in Model','Model View','to')}${eb('Routes in · 1',10)}${rt(2,'Open in Architecture','Changesets View','from')}`);
}
function drawerEdge(by,y1,y2){
 const c1=`${eb('Page to page · route aggregates route')}<div style="font:700 15px Inter,sans-serif;color:${C.fg1};margin:2px 0 8px">Checkout Picker View to Model View</div>${kv('Triggered by','Checkout Choice Step')}${kv('Modeled as','navigation.flowstep')}${kv('Reads','Choosing a checkout opens it')}${kv('Guard','none')}<div style="margin-top:10px;font:500 12px Inter,sans-serif;color:${C.acc}">Open the step in Model</div>`;
 const c2=`${eb('Page to view · composition')}<div style="font:700 15px Inter,sans-serif;color:${C.fg1};margin:2px 0 8px">Model View to Page View</div>${kv('Relationship','ux.view composes ux.subview')}${kv('Triggered by','nothing')}<div style="margin-top:10px;font:400 12px Inter,sans-serif;color:${C.fg2}">A view is part of its page, so no navigation happens. The edge only says which page holds it.</div>`;
 const c3=`${eb('Route · navigates to')}<div style="font:700 15px Inter,sans-serif;color:${C.fg1};margin:2px 0 8px">Changesets View to Architecture View</div>${kv('Triggered by','no trigger modeled')}<div style="margin-top:10px;font:400 12px Inter,sans-serif;color:${C.fg2}">The route is modeled but no flow step says what starts it. The inspector says so instead of guessing.</div>`;
 return box(by.picker.cx+420,by.picker.y,340,c1)+box(1560,y1,340,c2)+box(1560,y1+230,340,c3);
}
const W=2400;
const UB=['Inspector Drawer','DrBot Chat Drawer','Topbar Search'];
const allEx=['picker','model','schema','cs','review','arch'];
const base={pages:PAGES,W,unbound:UB};
const ubpos=(by,pg)=>0;
function withUb(o){return o;}
const files={};
// main: model + arch expanded, others collapsed
files['Main.dc.html']=build({...base,title:'Navigation map: default',routes:'ondemand',focus:null,expanded:['picker','model','arch'],unboundX:2020,unboundY:400});
files['Focus.dc.html']=build({...base,W:2600,title:'Navigation map: a page in focus',routes:'ondemand',focus:'arch',hoverRoute:3,expanded:['picker','cs','arch'],drawer:drawerFocus,unboundX:2260,unboundY:150});
files['AllRoutes.dc.html']=build({...base,W:2600,title:'Navigation map: all routes shown',routes:'all',focus:null,routeList:true,expanded:['picker','model','cs','arch'],unboundX:2260,unboundY:150});
files['Search.dc.html']=build({...base,title:'Navigation map: search expands to the match',routes:'ondemand',focus:null,expanded:['picker','arch'],search:'coverage',highlight:['Coverage Canvas','Coverage Heat Map'],unboundX:2020,unboundY:400});
files['Edge.dc.html']=build({...base,title:'Navigation map: an edge selected',routes:'ondemand',focus:null,expanded:['picker'],selectEdge:'picker>model',drawer:drawerEdge,extraH:260,unboundX:2020,unboundY:400});
const P3=[P('picker','Checkout Picker View',PAGES[0].desc,[],null),P('model','Model View',PAGES[1].desc,PAGES[1].views.map(s=>s.replace('|2','')),'picker'),P('schema','Schema View',PAGES[2].desc,['Edge Inspector','Relationships With Tooltips'],'picker')];
files['Degenerate.dc.html']=build({pages:P3,W:1700,title:'Navigation map: thin data',routes:'ondemand',focus:null,noRoutes:1,expanded:['model','schema'],stripRoutes:'<b>0</b>&nbsp;routes between pages · 29 flow steps lead to a route',banner:'<b>Only 3 pages, no route links between them.</b> Nothing is invented: the tree is what the route hierarchy gives, views with no route sit apart, and the summary says how many routes there are to draw.',bannerY:760,extraH:90,unbound:UB,unboundX:L,unboundY:560});
for(const [f,h] of Object.entries(files)){fs.writeFileSync(OUT+'/'+f,h);const m=h.match(/height="(\d+)" viewBox/);console.log(f,h.length,m&&m[1]);}
