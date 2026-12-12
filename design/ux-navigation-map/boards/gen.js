const fs=require('fs');
const OUT='/private/tmp/claude-501/s/928685019774/scratchpad/navmap/project';
const C={bg:'#0B1426',bg2:'#13203A',surf:'#1B2949',surf2:'#243763',fg1:'#E2E8F0',fg2:'#94A3B8',fg3:'#8693A6',bd:'#243763',bds:'#354973',acc:'#FBBF24',tree:'#5B6F9E',route:'#22D3EE',root:'#22C55E',page:'#3B82F6',view:'#64748B'};
const NAVW=248,TOP=44,HDR=64;
const PW=190,PH=34,VW=176,VH=28,VG=14,LG=10,WRAP=2,FAN_GAP=40,CELLGAP=72;
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const L=NAVW+48, Y0=150, GAP=100, PITCH=180;
function P(id,name,views,parent){return {id,name,views,parent};}
const PAGES=[
 P('picker','Checkout Picker View',['Checkout Switcher'],null),
 P('model','Model View',['Page View','Lanes by Type','Hive by Type','Trace View','Edge Inspector|2','Annotations Section|2'],'picker'),
 P('schema','Schema View',['Edge Inspector|2','Relationships With Tooltips'],'picker'),
 P('cs','Changesets View',['Changeset Inbox','Changeset Review List','Change Inspector Panel','Changeset Impact Tab','Tier1 Panel','Changeset Inspector'],'picker'),
 P('review','Apply Review',['Changeset Annotations','Flagged Gaps'],'cs'),
 P('arch','Architecture View',['C4 Diagram','C4 Changeset Bar','C4 Plan Comparison Bar','C4 Export Menu','Deployment Canvas','Coverage Canvas','Coverage Heat Map'],'picker'),
];
// routes: from page/view index -> target page; lane y, gutter offset, entry offset
const ROUTES=[
 {n:1,from:['picker',0],to:'picker>model',lane:242,gx:16,entry:26,label:'Open checkout'},
 {n:2,from:['cs',1],to:'arch',lane:266,gx:16,entry:26,label:'Open in Architecture'},
 {n:3,from:['arch',1],to:'cs',lane:258,gx:16,entry:26,label:'Review in Changesets'},
 {n:4,from:['cs',3],to:'model',lane:266,gx:30,entry:44,label:'Open element'},
 {n:5,from:['arch',5],to:'model',lane:274,gx:30,entry:62,label:'Open in Model'},
];
ROUTES[0].to='model';
function layout(pages){
 const by={}; pages.forEach(p=>by[p.id]=p);
 const kids=id=>pages.filter(p=>p.parent===id);
 // row1 cells
 const r1=kids('picker'); let x=L;
 r1.forEach(p=>{p.x=x; p.row=1; p.cx=x+PW/2; x+=PW+FAN_GAP+WRAP*VW+(WRAP-1)*VG+CELLGAP;});
 // row2 under their parent
 pages.filter(p=>p.parent&&p.parent!=='picker').forEach(p=>{const par=by[p.parent]; p.row=2; p.x=par.x; p.cx=par.cx;});
 const root=by.picker; root.row=0; if(r1.length){const mid=(r1[0].cx+r1[r1.length-1].cx)/2; root.cx=mid; root.x=mid-PW/2;} else {root.x=L;root.cx=L+PW/2;}
 pages.forEach(p=>{p.y=Y0+p.row*PITCH+(p.row===1?GAP-GAP+0:0); });
 // row1 y = Y0+PH+GAP ; row2 y=row1+PITCH
 root.y=Y0; r1.forEach(p=>p.y=Y0+PH+GAP); pages.filter(p=>p.row===2).forEach(p=>p.y=Y0+PH+GAP+PITCH);
 pages.forEach(p=>{p.fanX=p.x+PW+FAN_GAP; p.vpos=p.views.map((v,i)=>{const line=Math.floor(i/WRAP),col=i%WRAP; return {x:p.fanX+col*(VW+VG),y:p.y+(PH-VH)/2+line*(VH+LG)};});});
 return by;
}
function build(o){
 const pages=o.pages.map(p=>({...p})); const by=layout(o.pages.length===PAGES.length?pages:pages);
 const W=o.W, H=o.H;
 const focus=o.focus, mode=o.routes;
 const rts=o.noRoutes?[]:ROUTES.filter(r=>by[r.from[0]]&&by[r.to]);
 const vis=rts.filter(r=>mode==='all'||(mode==='ondemand'&&focus&&(r.from[0]===focus||r.to===focus)));
 const rel=new Set(); if(focus){rel.add(focus);vis.forEach(r=>{rel.add(r.from[0]);rel.add(r.to);});}
 let tp='',ap='',rt='',badges='',nodes='';
 // tree
 const kids=id=>pages.filter(p=>p.parent===id&&by[p.id]);
 for(const p of pages){const ks=kids(p.id); if(!ks.length) continue; const pb=p.y+PH; const busY=ks[0].y-GAP+ (ks[0].row===1?36:46); // bus
   const by0=Math.min(...ks.map(k=>k.y)); const bY=by0-54;
   tp+=`M ${p.cx} ${pb} V ${bY} `; if(ks.length>1) tp+=`M ${Math.min(...ks.map(k=>k.cx),p.cx)} ${bY} H ${Math.max(...ks.map(k=>k.cx),p.cx)} `; ks.forEach(k=>{tp+=`M ${k.cx} ${bY} V ${k.y} `;});
   p._bus=bY; }
 // fans: spine + stubs
 for(const p of pages){const n=p.views.length; if(!n) continue; const sx=p.fanX-FAN_GAP/2; const lines=Math.ceil(n/WRAP); const cy=i=>p.vpos[i*WRAP].y+VH/2; ap+=`M ${p.x+PW} ${p.y+PH/2} H ${sx} `; if(lines>1) ap+=`M ${sx} ${p.y+PH/2} V ${cy(lines-1)} `; for(let l=0;l<lines;l++) ap+=`M ${sx} ${cy(l)} H ${p.fanX} `; }
 // routes
 vis.forEach((r,i)=>{
  const s=by[r.from[0]], t=by[r.to]; const v=s.vpos[r.from[1]]; const sx=v.x+VW, sy=v.y+VH/2; const gx=s.fanX+WRAP*VW+(WRAP-1)*VG+r.gx; const tx=t.x+r.entry; const ly=r.lane; const ty=t.y;
  const dir=tx>gx?1:-1; const rr=6;
  rt+=`<path d="M ${sx} ${sy} H ${gx-rr} Q ${gx} ${sy} ${gx} ${sy-rr} V ${ly+rr} Q ${gx} ${ly} ${gx+dir*rr} ${ly} H ${tx-dir*rr} Q ${tx} ${ly} ${tx} ${ly+rr} V ${ty-2}" fill="none" stroke="${C.route}" stroke-width="1.75" stroke-dasharray="7 5" marker-end="url(#rt-head)"/>`;
  const by2=(sy+ly)/2; badges+=`<div style="position:absolute;left:${gx-8}px;top:${by2-8}px;width:16px;height:16px;border-radius:999px;background:${C.route};color:#06222B;font:700 10px 'JetBrains Mono',monospace;display:flex;align-items:center;justify-content:center">${r.n}</div>`;
  if(o.hoverRoute===r.n) badges+=`<div style="position:absolute;left:${(gx+tx)/2-60}px;top:${ly-11}px;height:22px;padding:0 9px;display:flex;align-items:center;border-radius:6px;background:${C.surf2};border:1px solid ${C.route};color:${C.fg1};font:600 11.5px Inter,sans-serif;white-space:nowrap">${esc(r.label)}</div>`;
 });
 const chipP=(k)=>`<span style="margin-left:8px;padding:0 5px;border-radius:4px;border:1px solid ${C.bds};background:${C.bg2};color:${C.fg3};font:500 9.5px 'JetBrains Mono',monospace">${k}</span>`;
 for(const p of pages){
  const dim=focus&&!rel.has(p.id); const sel=focus===p.id; const op=dim?0.4:1; const col=p.parent?C.page:C.root;
  nodes+=`<div style="position:absolute;left:${p.x}px;top:${p.y}px;width:${PW}px;height:${PH}px;box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;padding:0 10px 0 10px;border-radius:7px;background:${C.surf};border:1px solid ${sel?C.acc:C.bds};border-left:4px solid ${col};opacity:${op};${sel?`outline:2px solid ${C.acc};outline-offset:2px;`:''}"><span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font:600 12.5px Inter,sans-serif;color:${C.fg1}">${esc(p.name)}</span>${chipP('P')}</div>`;
  if(kids(p.id).length) nodes+=`<div style="position:absolute;left:${p.cx-7}px;top:${p.y+PH-7+ (0)}px;width:14px;height:14px;box-sizing:border-box;border-radius:999px;border:1px solid ${C.bds};background:${C.bg2};display:flex;align-items:center;justify-content:center;opacity:${op}"><svg width="8" height="8" viewBox="0 0 8 8" aria-hidden="true"><path d="M1.5 4h5" stroke="${C.fg2}" stroke-width="1.3" stroke-linecap="round"/></svg></div>`;
  if(!p.views.length) nodes+=`<div style="position:absolute;left:${p.fanX}px;top:${p.y+(PH-VH)/2}px;width:${VW}px;height:${VH}px;box-sizing:border-box;display:flex;align-items:center;padding:0 10px;border-radius:6px;border:1px dashed ${C.bds};color:${C.fg3};font:italic 11.5px Inter,sans-serif;opacity:${op}"><span>no views</span></div>`;
  p.views.forEach((vn,i)=>{const [nm,sh]=vn.split('|'); const v=p.vpos[i];
   const tag=sh?`<span title="Shared view: drawn once under each page that composes it" style="margin-left:5px;padding:0 4px;border-radius:4px;background:${C.surf2};color:${C.fg2};font:500 9px 'JetBrains Mono',monospace">×${sh}</span>`:'';
   nodes+=`<div style="position:absolute;left:${v.x}px;top:${v.y}px;width:${VW}px;height:${VH}px;box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;padding:0 8px 0 9px;border-radius:6px;background:${C.bg2};border:1px solid ${C.bd};border-left:3px solid ${C.view};opacity:${op}"><span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font:400 11.5px Inter,sans-serif;color:${C.fg1}">${esc(nm)}${tag}</span><span style="margin-left:6px;padding:0 4px;border-radius:4px;border:1px solid ${C.bd};color:${C.fg3};font:500 9px 'JetBrains Mono',monospace">V</span></div>`;});
 }
 // not in tree
 let nit='';
 if(o.unbound){const ux=o.unboundX,uy=o.unboundY; const n=o.unbound.length; nit+=`<div style="position:absolute;left:${ux}px;top:${uy}px;width:${VW+28}px;height:${34+n*(VH+10)+4}px;box-sizing:border-box;border:1px dashed ${C.bds};border-radius:8px;padding:8px 14px"><span style="font:500 10.5px 'JetBrains Mono',monospace;letter-spacing:.08em;text-transform:uppercase;color:${C.fg3}">Not in tree</span></div>`; o.unbound.forEach((u,i)=>{nit+=`<div style="position:absolute;left:${ux+14}px;top:${uy+30+i*(VH+10)}px;width:${VW}px;height:${VH}px;box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;padding:0 8px 0 9px;border-radius:6px;background:${C.bg};border:1px solid ${C.bd};border-left:3px solid ${C.view}"><span style="font:400 11.5px Inter,sans-serif;color:${C.fg2};white-space:nowrap">${esc(u)}</span><span style="padding:0 4px;border-radius:4px;border:1px solid ${C.bd};color:${C.fg3};font:500 9px 'JetBrains Mono',monospace">V</span></div>`;});}
 // toolbar + route chips
 const tbY=H-56-46;
 const btn=(lbl,pth)=>`<button type="button" aria-label="${lbl}" style="width:30px;height:30px;border:1px solid ${C.bds};border-radius:6px;background:${C.surf};color:${C.fg2};display:flex;align-items:center;justify-content:center;padding:0"><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">${pth}</svg></button>`;
 const toolbar=`<div style="position:absolute;left:${NAVW+16}px;top:${tbY}px;display:flex;gap:6px">${btn('Zoom in','<path d="M7 3v8M3 7h8"/>')}${btn('Zoom out','<path d="M3 7h8"/>')}${btn('Fit to view','<path d="M3 5V3h2M9 3h2v2M11 9v2H9M5 11H3V9"/>')}</div>`;
 let rchips=''; if(o.routeList){let cx=NAVW+16+3*36+16; vis.forEach(r=>{rchips+=`<div style="position:absolute;left:${cx}px;top:${tbY+4}px;height:22px;display:flex;align-items:center;gap:6px;padding:0 9px 0 4px;border-radius:999px;border:1px solid ${C.bds};background:${C.bg2}"><span style="width:16px;height:16px;border-radius:999px;background:${C.route};color:#06222B;font:700 10px 'JetBrains Mono',monospace;display:flex;align-items:center;justify-content:center">${r.n}</span><span style="font:400 11.5px Inter,sans-serif;color:${C.fg1};white-space:nowrap">${esc(r.label)}</span></div>`; cx+=r.label.length*6.6+48;});}
 // chrome
 const navItem=(t,{lvl=0,act=false,sec=false}={})=>`<div style="height:30px;display:flex;align-items:center;padding:0 12px 0 ${12+lvl*16}px;gap:8px;border-radius:6px;margin:1px 8px;${act?`background:${C.surf2};box-shadow:inset 3px 0 0 ${C.acc};`:''}"><span style="width:6px;height:6px;border-radius:2px;background:${sec?C.fg3:(act?C.acc:C.bds)};flex:none"></span><span style="font:${sec?600:400} 12.5px Inter,sans-serif;color:${act||sec?C.fg1:C.fg2};white-space:nowrap">${t}</span></div>`;
 const nav=`<div style="position:absolute;left:0;top:${TOP}px;width:${NAVW}px;bottom:0;background:${C.bg2};border-right:1px solid ${C.bd};padding-top:10px"><div style="font:500 10.5px 'JetBrains Mono',monospace;letter-spacing:.08em;text-transform:uppercase;color:${C.fg3};padding:4px 20px 6px">Views</div>${navItem('Model',{sec:1})}${navItem('Schema',{sec:1})}${navItem('Changesets',{sec:1})}${navItem('Architecture',{sec:1})}${navItem('Context',{lvl:1})}${navItem('Container',{lvl:1})}${navItem('Component',{lvl:1})}${navItem('Deployment',{lvl:1})}${navItem('Coverage',{lvl:1})}${navItem('Navigation',{lvl:1,act:1})}</div>`;
 const top=`<div style="position:absolute;left:0;top:0;width:${W}px;height:${TOP}px;background:${C.bg2};border-bottom:1px solid ${C.bd};display:flex;align-items:center;gap:16px;padding:0 16px;box-sizing:border-box"><span style="font:600 13px Inter,sans-serif;color:${C.fg1};width:216px">DR Viewer</span><span style="width:360px;height:28px;border-radius:6px;border:1px solid ${C.bds};background:${C.bg};display:flex;align-items:center;padding:0 10px;font:400 12px Inter,sans-serif;color:${C.fg3}">Search elements and node types</span><span style="flex:1"></span><span style="font:500 11.5px 'JetBrains Mono',monospace;color:${C.fg2};border:1px solid ${C.bds};border-radius:6px;padding:4px 9px">viewer · main</span><span style="font:600 12px Inter,sans-serif;color:#1A1306;background:${C.acc};border-radius:6px;padding:5px 11px">DrBot</span></div>`;
 const seg=(items,on)=>`<span style="display:inline-flex;border:1px solid ${C.bds};border-radius:6px;overflow:hidden">${items.map((t,i)=>`<span style="height:28px;padding:0 11px;display:flex;align-items:center;font:500 12px Inter,sans-serif;white-space:nowrap;${i===on?`background:${C.surf2};color:${C.fg1}`:`color:${C.fg2}`}">${t}</span>`).join('')}</span>`;
 const hdr=`<div style="position:absolute;left:${NAVW}px;top:${TOP}px;width:${W-NAVW}px;height:${HDR}px;box-sizing:border-box;padding:0 24px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid ${C.bd}"><span><b style="font-size:18px;font-weight:700;color:${C.fg1}">Navigation</b><br><span style="font:400 12px Inter,sans-serif;color:${C.fg2}">Pages, the views each one holds, and how a reader moves between them</span></span><span style="display:flex;gap:16px;align-items:center"><span style="display:flex;gap:8px;align-items:center"><span style="font:500 10.5px 'JetBrains Mono',monospace;letter-spacing:.08em;text-transform:uppercase;color:${C.fg3}">Routes</span>${seg(['On demand','All','Off'],{ondemand:0,all:1,off:2}[mode])}</span>${seg(['Fit','Collapse all'],-1)}</span></div>`;
 const total=pages.reduce((a,p)=>a+p.views.length,0); const nrt=rts.length;
 const chip=(txt,hot)=>`<span style="height:26px;padding:0 11px;display:flex;align-items:center;border-radius:6px;border:1px solid ${hot?C.route:C.bds};background:${hot?'rgba(34,211,238,0.08)':C.bg2};font:500 12px Inter,sans-serif;color:${C.fg1};white-space:nowrap">${txt}</span>`;
 const strip=`<div style="position:absolute;left:${NAVW}px;top:${H-56}px;width:${W-NAVW}px;height:56px;box-sizing:border-box;padding:0 24px;border-top:1px solid ${C.bd};background:${C.bg2};display:flex;align-items:center;gap:10px">${chip(`<b>${pages.length}</b>&nbsp;pages`)}${chip(`<b>${pages.filter(p=>!p.parent).length}</b>&nbsp;root`)}${chip(`<b>${total}</b>&nbsp;views`)}${chip(o.stripRoutes||(mode==='ondemand'&&!focus?`<b>${nrt}</b>&nbsp;navigation routes · hidden`:`<b>${vis.length}</b>&nbsp;of&nbsp;<b>${nrt}</b>&nbsp;routes shown`),mode!=='off'&&vis.length>0)}${o.stripExtra!==undefined?o.stripExtra:chip('<b>3</b>&nbsp;views have no route · not in tree')}<span style="flex:1"></span><span style="display:flex;gap:14px;align-items:center;font:400 11.5px Inter,sans-serif;color:${C.fg2}"><span style="display:flex;gap:6px;align-items:center"><span style="width:14px;height:10px;border:1px solid ${C.bds};border-left:3px solid ${C.root};border-radius:3px;background:${C.surf}"></span>Root</span><span style="display:flex;gap:6px;align-items:center"><span style="width:14px;height:10px;border:1px solid ${C.bds};border-left:3px solid ${C.page};border-radius:3px;background:${C.surf}"></span>Page</span><span style="display:flex;gap:6px;align-items:center"><span style="width:14px;height:10px;border:1px solid ${C.bd};border-left:3px solid ${C.view};border-radius:3px;background:${C.bg2}"></span>View</span><span style="display:flex;gap:6px;align-items:center"><span style="width:18px;border-top:2px dashed ${C.route}"></span>Route</span></span></div>`;
 const banner=o.banner?`<div style="position:absolute;left:${L}px;top:${o.bannerY||TOP+HDR+12}px;width:${W-L-24}px;height:44px;box-sizing:border-box;padding:0 14px;display:flex;align-items:center;border-radius:8px;border:1px solid ${C.acc};background:rgba(251,191,36,0.08);font:400 12.5px Inter,sans-serif;color:${C.fg1}"><span>${o.banner}</span></div>`:'';
 const drawer=o.drawer?o.drawer(by):'';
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
<svg role="img" aria-label="Tree lines join each page to its child pages from the bus below it; ${vis.length?vis.length+' navigation routes are drawn as dashed cyan lines':'no navigation routes are drawn'}" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="position:absolute;left:0;top:0;pointer-events:none"><defs><marker id="rt-head" orient="auto" markerWidth="8" markerHeight="8" refX="6" refY="4" markerUnits="userSpaceOnUse"><path d="M0 0 L8 4 L0 8 Z" fill="${C.route}"/></marker></defs><path d="${tp}" fill="none" stroke="${C.tree}" stroke-width="1.5"/><path d="${ap}" fill="none" stroke="${C.bds}" stroke-width="1.25"/>${rt}</svg>
${nodes}${nit}${badges}${banner}${rchips}${toolbar}${nav}${top}${hdr}${strip}${drawer}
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
function drawer(by){
 const x=by.schema.x, y=by.cs.y+PITCH-34; 
 const eb=(t,m)=>`<div style="font:500 10.5px 'JetBrains Mono',monospace;letter-spacing:.08em;text-transform:uppercase;color:${C.fg3};margin:${m||0}px 0 2px">${t}</div>`;
 const row=(k,v)=>`<div style="display:flex;justify-content:space-between;gap:12px;padding:7px 0;border-bottom:1px solid ${C.bd}"><span style="font:500 10.5px 'JetBrains Mono',monospace;letter-spacing:.08em;text-transform:uppercase;color:${C.fg3}">${k}</span><span style="font:400 12.5px Inter,sans-serif;color:${C.fg1};text-align:right">${v}</span></div>`;
 const rt=(n,l,t,dir)=>`<div style="display:flex;align-items:center;gap:8px;padding:6px 0"><span style="width:16px;height:16px;flex:none;border-radius:999px;background:${C.route};color:#06222B;font:700 10px 'JetBrains Mono',monospace;display:flex;align-items:center;justify-content:center">${n}</span><span style="font:400 12.5px Inter,sans-serif;color:${C.fg1}">${l}<br><span style="font:400 11.5px Inter,sans-serif;color:${C.fg3}">${dir} ${t}</span></span></div>`;
 return `<div style="position:absolute;left:${x}px;top:${y}px;width:320px;box-sizing:border-box;padding:16px;border-radius:10px;background:rgba(27,41,73,0.94);border:1px solid ${C.bds}">${eb('Page · ux.view')}<div style="font:700 17px Inter,sans-serif;color:${C.fg1};margin:2px 0 10px">Architecture View</div>${row('Route','/architecture')}${row('Views','7')}${row('Parent','Checkout Picker View')}${eb('Routes out · 2',14)}${rt(3,'Review in Changesets','Changesets View','to')}${rt(5,'Open in Model','Model View','to')}${eb('Routes in · 1',10)}${rt(2,'Open in Architecture','Changesets View','from')}<div style="display:flex;gap:8px;margin-top:14px"><span style="height:28px;padding:0 12px;display:flex;align-items:center;border-radius:6px;background:${C.acc};color:#1A1306;font:600 12px Inter,sans-serif">Open in Model</span><span style="height:28px;padding:0 12px;display:flex;align-items:center;border-radius:6px;border:1px solid ${C.bds};color:${C.fg1};font:500 12px Inter,sans-serif">Show all routes</span></div></div>`;
}
const W=2950,H=880;
const files={
 'Main.dc.html':build({title:'Navigation map: default',pages:PAGES,routes:'ondemand',focus:null,W,H,unbound:['Inspector Drawer','DrBot Chat Drawer','Topbar Search'],unboundX:L+3*(PW+FAN_GAP+WRAP*VW+(WRAP-1)*VG+CELLGAP)+40,unboundY:Y0+PH+GAP+PITCH-6}),
 'Focus.dc.html':build({title:'Navigation map: a page in focus',pages:PAGES,routes:'ondemand',focus:'arch',hoverRoute:3,W,H,drawer,unbound:['Inspector Drawer','DrBot Chat Drawer','Topbar Search'],unboundX:L+3*(PW+FAN_GAP+WRAP*VW+(WRAP-1)*VG+CELLGAP)+40,unboundY:Y0+PH+GAP+PITCH-6}),
 'AllRoutes.dc.html':build({title:'Navigation map: all routes shown',pages:PAGES,routes:'all',focus:null,routeList:true,W,H,unbound:['Inspector Drawer','DrBot Chat Drawer','Topbar Search'],unboundX:L+3*(PW+FAN_GAP+WRAP*VW+(WRAP-1)*VG+CELLGAP)+40,unboundY:Y0+PH+GAP+PITCH-6}),
};
const P3=[P('picker','Checkout Picker View',[],null),P('model','Model View',PAGES[1].views.map(s=>s.replace('|2','')),'picker'),P('schema','Schema View',['Edge Inspector','Relationships With Tooltips'],'picker')];
files['Degenerate.dc.html']=build({title:'Navigation map: thin data',pages:P3,routes:'ondemand',focus:null,W:1900,H:820,noRoutes:1,stripRoutes:'<b>0</b>&nbsp;routes between pages · 29 flow steps lead to a route',banner:'<b>Only 3 pages, no route links between them.</b> Nothing is invented: the tree is what the route hierarchy gives, the views that have no route sit apart, and the summary says how many routes there are to draw.',unbound:['Inspector Drawer','DrBot Chat Drawer','Topbar Search'],unboundX:L,unboundY:Y0+PH+GAP+PITCH-6,bannerY:640});
for(const [f,h] of Object.entries(files)){fs.writeFileSync(OUT+'/'+f,h);const m=h.match(/height="(\d+)" viewBox/);console.log(f,h.length,m&&m[1]);}

