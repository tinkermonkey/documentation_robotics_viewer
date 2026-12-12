const fs=require('fs');
const OUT='/private/tmp/claude-501/s/928685019774/scratchpad/navmap/project';
const C={bg:'#0B1426',bg2:'#13203A',surf:'#1B2949',surf2:'#243763',fg1:'#E2E8F0',fg2:'#94A3B8',fg3:'#8693A6',bd:'#243763',bds:'#354973',acc:'#FBBF24',ux:'#38BDF8',tree:'#4B5F8F'};
const NAVW=248,TOP=44,HDR=64,W=1440;
const PW=208,PH=44,SW=168,SH=28,SG=10,CG=14,WRAP=4,FG=44,X0=NAVW+210,IND=48;
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const PAGES=[
 {id:'picker',name:'Checkout Picker View',route:'/',depth:0,parent:null,subs:['Checkout Switcher']},
 {id:'model',name:'Model View',route:'/model',depth:1,parent:'picker',subs:['Page View','Lanes by Type','Hive by Type','Trace View','Edge Inspector|2','Annotations Section|2']},
 {id:'schema',name:'Schema View',route:'/schema',depth:1,parent:'picker',subs:['Edge Inspector|2','Relationships With Tooltips']},
 {id:'cs',name:'Changesets View',route:'/changesets',depth:1,parent:'picker',subs:['Changeset Inbox','Changeset Review List','Change Inspector Panel','Changeset Impact Tab','Tier1 Panel','Changeset Inspector']},
 {id:'review',name:'Apply Review',route:'/changesets/:id',depth:2,parent:'cs',subs:['Changeset Annotations','Flagged Gaps']},
 {id:'arch',name:'Architecture View',route:'/architecture',depth:1,parent:'picker',subs:['C4 Diagram','C4 Changeset Bar','C4 Plan Comparison Bar','C4 Export Menu','Deployment Canvas','Coverage Canvas','Coverage Heat Map']},
];
const ROUTES=[
 {n:1,from:'picker',to:'model',lane:270,ao:8,bo:-8,label:'Open checkout'},
 {n:2,from:'cs',to:'arch',lane:282,ao:8,bo:-8,label:'Open in Architecture'},
 {n:3,from:'arch',to:'cs',lane:294,ao:8,bo:-8,label:'Review in Changesets'},
 {n:4,from:'cs',to:'model',lane:306,ao:16,bo:-16,label:'Open element'},
 {n:5,from:'arch',to:'model',lane:318,ao:16,bo:-8-16+16-16+8,label:'Open in Model'},
];
ROUTES[4].bo=-16; ROUTES[0].bo=-8; ROUTES[3].bo=-24;

function build(o){
 const pages=o.pages.map(p=>({...p}));
 const mapTop=TOP+HDR+12+(o.bannerH||0);
 let y=mapTop;
 for(const p of pages){
  const n=p.subs.length; const rows=n?Math.min(WRAP,n):1;
  const fanH=n?rows*SH+(rows-1)*SG:SH; const inner=Math.max(fanH,PH);
  p.x=X0+p.depth*IND; p.y=y+16+(inner-PH)/2; p.cy=p.y+PH/2; p.fanTop=y+16+(inner-fanH)/2; p.fanX=p.x+PW+FG; p.band=[y,y+inner+32]; y+=inner+32;
 }
 const by={}; pages.forEach(p=>by[p.id]=p);
 const focus=o.focus; const mode=o.routes; // 'ondemand'|'all'|'off'
 const vis=ROUTES.filter(r=>by[r.from]&&by[r.to]).filter(r=>mode==='all'||(mode==='ondemand'&&focus&&(r.from===focus||r.to===focus)));
 const rel=new Set(); if(focus){rel.add(focus);vis.forEach(r=>{rel.add(r.from);rel.add(r.to);});}
 const bottom=y+(o.extraBottom||0)+72;
 const H=bottom+56;
 let svg='',nodes='';
 // tree + attachments
 let tp='',ap='';
 for(const p of pages){
  const kids=pages.filter(k=>k.parent===p.id);
  if(kids.length){const tx=p.x+20; const last=kids[kids.length-1]; tp+=`M ${tx} ${p.y+PH} V ${last.cy} `; kids.forEach(k=>{tp+=`M ${tx} ${k.cy} H ${k.x} `;});}
  const n=p.subs.length; if(n){
   const sx=p.x+PW+FG/2; const rows=Math.min(WRAP,n);
   const cyOf=i=>p.fanTop+(i%WRAP)*(SH+SG)+SH/2;
   ap+=`M ${p.x+PW} ${p.cy} H ${sx} M ${sx} ${cyOf(0)} V ${cyOf(rows-1)} `;
   for(let i=0;i<n;i++){const col=Math.floor(i/WRAP); const sxn=p.fanX+col*(SW+CG); if(col===0) ap+=`M ${sx} ${cyOf(i)} H ${sxn} `; else ap+=`M ${sxn-CG} ${cyOf(i)} H ${sxn} `;}
  }
 }
 svg+=`<path d="${tp}" fill="none" stroke="${C.tree}" stroke-width="1.5"/>`;
 svg+=`<path d="${ap}" fill="none" stroke="${C.bds}" stroke-width="1.25"/>`;
 // routes
 let rt='',bd='';
 vis.forEach((r,i)=>{
  const a=by[r.from],b=by[r.to]; const ax=a.x,ay=a.cy+r.ao,bx=b.x,bY=b.cy+r.bo; const lx=r.lane; const dir=bY>ay?1:-1,rr=8;
  rt+=`<path d="M ${ax} ${ay} H ${lx+rr} Q ${lx} ${ay} ${lx} ${ay+dir*rr} V ${bY-dir*rr} Q ${lx} ${bY} ${lx+rr} ${bY} H ${bx-3}" fill="none" stroke="${C.acc}" stroke-width="1.75" stroke-dasharray="7 5" marker-end="url(#rt-head)"/>`;
  const t=0.3+0.18*i; const my=ay+(bY-ay)*(t%0.9);
  bd+=`<div style="position:absolute;left:${lx-8}px;top:${my-8}px;width:16px;height:16px;border-radius:999px;background:${C.acc};color:#1A1306;font:700 10px 'JetBrains Mono',monospace;display:flex;align-items:center;justify-content:center">${r.n}</div>`;
  if(o.hoverRoute===r.n){const hy=ay+(bY-ay)*0.5; bd+=`<div style="position:absolute;left:${lx+14}px;top:${hy-11}px;height:22px;padding:0 9px;display:flex;align-items:center;border-radius:6px;background:${C.surf2};border:1px solid ${C.acc};color:${C.fg1};font:600 11.5px Inter,sans-serif;white-space:nowrap">${esc(r.label)}</div>`;}
 });
 const routeLabelAria=vis.length?`${vis.length} navigation routes drawn as dashed amber lines in the left gutter`:'No navigation routes drawn';
 // page + sub nodes
 for(const p of pages){
  const dim=focus&&!rel.has(p.id); const sel=focus===p.id;
  const op=dim?0.4:1;
  nodes+=`<div style="position:absolute;left:${p.x}px;top:${p.y}px;width:${PW}px;height:${PH}px;box-sizing:border-box;display:flex;align-items:center;padding:0 12px;border-radius:8px;background:${C.surf};border:1px solid ${sel?C.acc:C.bds};border-left:4px solid ${C.ux};opacity:${op};${sel?`outline:2px solid ${C.acc};outline-offset:2px;`:''}"><span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis"><b style="font-size:13px;font-weight:600;color:${C.fg1}">${esc(p.name)}</b><br><span style="font:500 10.5px 'JetBrains Mono',monospace;color:${C.fg3}">${esc(p.route||'no route')}</span></span></div>`;
  if(!p.subs.length){nodes+=`<div style="position:absolute;left:${p.fanX}px;top:${p.fanTop}px;width:${SW}px;height:${SH}px;box-sizing:border-box;display:flex;align-items:center;padding:0 10px;border-radius:6px;border:1px dashed ${C.bds};color:${C.fg3};font:italic 12px Inter,sans-serif;opacity:${op}"><span>no sub-views</span></div>`;}
  p.subs.forEach((s,i)=>{
   const [nm,sh]=s.split('|'); const col=Math.floor(i/WRAP),row=i%WRAP;
   const sx=p.fanX+col*(SW+CG), sy=p.fanTop+row*(SH+SG);
   const tag=sh?`<span title="Shared sub-view: drawn once under each page that composes it" style="margin-left:6px;padding:0 5px;border-radius:4px;background:${C.surf2};color:${C.fg2};font:500 9.5px 'JetBrains Mono',monospace">×${sh}</span>`:'';
   const so=dim?0.4:1;
   nodes+=`<div style="position:absolute;left:${sx}px;top:${sy}px;width:${SW}px;height:${SH}px;box-sizing:border-box;display:flex;align-items:center;padding:0 10px;border-radius:6px;background:${C.bg2};border:1px solid ${C.bd};border-left:3px solid #7DD3FC;opacity:${so}"><span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font:400 12px Inter,sans-serif;color:${C.fg1}">${esc(nm)}${tag}</span></div>`;
  });
 }
 const lastBand=pages[pages.length-1].band[1];
 // unbound row
 let ub='';
 if(o.unbound){
  const uy=lastBand+8;
  ub+=`<div style="position:absolute;left:${X0}px;top:${uy}px;font:500 10.5px 'JetBrains Mono',monospace;letter-spacing:.08em;text-transform:uppercase;color:${C.fg3}">Not in the tree · no route</div>`;
  o.unbound.forEach((u,i)=>{ub+=`<div style="position:absolute;left:${X0+i*(PW+16)}px;top:${uy+24}px;width:${PW}px;height:${PH}px;box-sizing:border-box;display:flex;align-items:center;padding:0 12px;border-radius:8px;background:${C.bg};border:1px dashed ${C.bds};border-left:4px dashed ${C.ux}"><span style="white-space:nowrap"><b style="font-size:13px;font-weight:600;color:${C.fg2}">${esc(u)}</b><br><span style="font:500 10.5px 'JetBrains Mono',monospace;color:${C.fg3}">overlay · unbound</span></span></div>`;});
 }
 // toolbar
 const tbY=lastBand+(o.extraBottom||0)+10;
 const btn=(lbl,p)=>`<button type="button" aria-label="${lbl}" style="width:30px;height:30px;border:1px solid ${C.bds};border-radius:6px;background:${C.surf};color:${C.fg2};display:flex;align-items:center;justify-content:center;padding:0"><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">${p}</svg></button>`;
 const toolbar=`<div style="position:absolute;left:${NAVW+16}px;top:${tbY}px;display:flex;gap:6px">${btn('Zoom in','<path d="M7 3v8M3 7h8"/>')}${btn('Zoom out','<path d="M3 7h8"/>')}${btn('Fit to view','<path d="M3 5V3h2M9 3h2v2M11 9v2H9M5 11H3V9"/>')}</div>`;
 // route chips (all mode)
 let rchips='';
 if(o.routeList){let cx=NAVW+16+3*36+16; vis.forEach(r=>{const w=r.label.length*6.6+44; rchips+=`<div style="position:absolute;left:${cx}px;top:${tbY+4}px;height:22px;display:flex;align-items:center;gap:6px;padding:0 9px 0 4px;border-radius:999px;border:1px solid ${C.bds};background:${C.bg2}"><span style="width:16px;height:16px;border-radius:999px;background:${C.acc};color:#1A1306;font:700 10px 'JetBrains Mono',monospace;display:flex;align-items:center;justify-content:center">${r.n}</span><span style="font:400 11.5px Inter,sans-serif;color:${C.fg1};white-space:nowrap">${esc(r.label)}</span></div>`; cx+=w;});}
 // nav
 const navItem=(t,{lvl=0,act=false,sec=false}={})=>`<div style="height:30px;display:flex;align-items:center;padding:0 12px 0 ${12+lvl*16}px;gap:8px;border-radius:6px;margin:1px 8px;${act?`background:${C.surf2};box-shadow:inset 3px 0 0 ${C.acc};`:''}"><span style="width:6px;height:6px;border-radius:2px;background:${sec?C.fg3:(act?C.acc:C.bds)};flex:none"></span><span style="font:${sec?600:400} 12.5px Inter,sans-serif;color:${act?C.fg1:(sec?C.fg1:C.fg2)};white-space:nowrap">${t}</span></div>`;
 const nav=`<div style="position:absolute;left:0;top:${TOP}px;width:${NAVW}px;bottom:0;background:${C.bg2};border-right:1px solid ${C.bd};padding-top:10px"><div style="font:500 10.5px 'JetBrains Mono',monospace;letter-spacing:.08em;text-transform:uppercase;color:${C.fg3};padding:4px 20px 6px">Views</div>${navItem('Model',{sec:1})}${navItem('Schema',{sec:1})}${navItem('Changesets',{sec:1})}${navItem('Architecture',{sec:1})}${navItem('Context',{lvl:1})}${navItem('Container',{lvl:1})}${navItem('Component',{lvl:1})}${navItem('Deployment',{lvl:1})}${navItem('Coverage',{lvl:1})}${navItem('Navigation',{lvl:1,act:1})}</div>`;
 const top=`<div style="position:absolute;left:0;top:0;width:${W}px;height:${TOP}px;background:${C.bg2};border-bottom:1px solid ${C.bd};display:flex;align-items:center;gap:16px;padding:0 16px;box-sizing:border-box"><span style="font:600 13px Inter,sans-serif;color:${C.fg1};width:216px">DR Viewer</span><span style="width:360px;height:28px;border-radius:6px;border:1px solid ${C.bds};background:${C.bg};display:flex;align-items:center;padding:0 10px;font:400 12px Inter,sans-serif;color:${C.fg3}">Search elements and node types</span><span style="flex:1"></span><span style="font:500 11.5px 'JetBrains Mono',monospace;color:${C.fg2};border:1px solid ${C.bds};border-radius:6px;padding:4px 9px">viewer · main</span><span style="font:600 12px Inter,sans-serif;color:#1A1306;background:${C.acc};border-radius:6px;padding:5px 11px">DrBot</span></div>`;
 const seg=(items,on)=>`<span style="display:inline-flex;border:1px solid ${C.bds};border-radius:6px;overflow:hidden">${items.map((t,i)=>`<span style="height:28px;padding:0 11px;display:flex;align-items:center;font:500 12px Inter,sans-serif;white-space:nowrap;${i===on?`background:${C.surf2};color:${C.fg1}`:`color:${C.fg2}`}">${t}</span>`).join('')}</span>`;
 const hdr=`<div style="position:absolute;left:${NAVW}px;top:${TOP}px;width:${W-NAVW}px;height:${HDR}px;box-sizing:border-box;padding:0 24px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid ${C.bd}"><span><b style="font-size:18px;font-weight:700;color:${C.fg1}">Navigation</b><br><span style="font:400 12px Inter,sans-serif;color:${C.fg2}">Pages, the views each one holds, and how a reader moves between them</span></span><span style="display:flex;gap:16px;align-items:center"><span style="display:flex;gap:8px;align-items:center"><span style="font:500 10.5px 'JetBrains Mono',monospace;letter-spacing:.08em;text-transform:uppercase;color:${C.fg3}">Routes</span>${seg(['On demand','All','Off'],{ondemand:0,all:1,off:2}[mode])}</span>${seg(['Fit','Collapse all'],-1)}</span></div>`;
 const total=pages.reduce((a,p)=>a+p.subs.length,0);
 const nrt=ROUTES.filter(r=>by[r.from]&&by[r.to]).length;
 const chip=(txt,hot)=>`<span style="height:26px;padding:0 11px;display:flex;align-items:center;border-radius:6px;border:1px solid ${hot?C.acc:C.bds};background:${hot?'rgba(251,191,36,0.1)':C.bg2};font:500 12px Inter,sans-serif;color:${C.fg1};white-space:nowrap">${txt}</span>`;
 const strip=`<div style="position:absolute;left:${NAVW}px;top:${H-56}px;width:${W-NAVW}px;height:56px;box-sizing:border-box;padding:0 24px;border-top:1px solid ${C.bd};background:${C.bg2};display:flex;align-items:center;gap:10px">${chip(`<b>${pages.length}</b>&nbsp;pages`)}${chip(`<b>${total}</b>&nbsp;sub-views`)}${chip(o.stripRoutes||(mode==='ondemand'&&!focus?`<b>${nrt}</b>&nbsp;navigation routes · hidden`:`<b>${vis.length}</b>&nbsp;of&nbsp;<b>${nrt}</b>&nbsp;routes shown`),mode!=='off'&&vis.length>0)}${o.stripExtra||chip('<b>3</b>&nbsp;views have no route · outside the tree',false)}<span style="flex:1"></span><span style="display:flex;gap:14px;align-items:center;font:400 11.5px Inter,sans-serif;color:${C.fg2}"><span style="display:flex;gap:6px;align-items:center"><span style="width:16px;height:10px;border:1px solid ${C.bds};border-left:3px solid ${C.ux};border-radius:3px;background:${C.surf}"></span>Page</span><span style="display:flex;gap:6px;align-items:center"><span style="width:16px;height:10px;border:1px solid ${C.bd};border-left:3px solid #7DD3FC;border-radius:3px;background:${C.bg2}"></span>Sub-view</span><span style="display:flex;gap:6px;align-items:center"><span style="width:18px;border-top:2px dashed ${C.acc}"></span>Route</span></span></div>`;
 const banner=o.banner?`<div style="position:absolute;left:${X0-120}px;top:${TOP+HDR+12}px;width:${W-(X0-120)-24}px;height:44px;box-sizing:border-box;padding:0 14px;display:flex;align-items:center;border-radius:8px;border:1px solid ${C.acc};background:rgba(251,191,36,0.08);font:400 12.5px Inter,sans-serif;color:${C.fg1}"><span>${o.banner}</span></div>`:'';
 const drawer=o.drawer?o.drawer(mapTop):'';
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
<svg role="img" aria-label="${routeLabelAria}; tree lines join pages to child pages and pages to their sub-views" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="position:absolute;left:0;top:0;pointer-events:none"><defs><marker id="rt-head" orient="auto" markerWidth="8" markerHeight="8" refX="6" refY="4" markerUnits="userSpaceOnUse"><path d="M0 0 L8 4 L0 8 Z" fill="${C.acc}"/></marker></defs>${svg}${rt}</svg>
${nodes}${ub}${bd}${banner}${rchips}${toolbar}${nav}${top}${hdr}${strip}${drawer}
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
// drawer for focus board
function drawer(mapTop){
 const row=(k,v)=>`<div style="display:flex;justify-content:space-between;gap:12px;padding:7px 0;border-bottom:1px solid ${C.bd}"><span style="font:500 10.5px 'JetBrains Mono',monospace;letter-spacing:.08em;text-transform:uppercase;color:${C.fg3}">${k}</span><span style="font:400 12.5px Inter,sans-serif;color:${C.fg1};text-align:right">${v}</span></div>`;
 const rt=(n,l,t,dir)=>`<div style="display:flex;align-items:center;gap:8px;padding:6px 0"><span style="width:16px;height:16px;flex:none;border-radius:999px;background:${C.acc};color:#1A1306;font:700 10px 'JetBrains Mono',monospace;display:flex;align-items:center;justify-content:center">${n}</span><span style="font:400 12.5px Inter,sans-serif;color:${C.fg1}">${l}<br><span style="font:400 11.5px Inter,sans-serif;color:${C.fg3}">${dir} ${t}</span></span></div>`;
 return `<div style="position:absolute;left:1124px;top:${mapTop}px;width:300px;box-sizing:border-box;padding:16px;border-radius:10px;background:rgba(27,41,73,0.92);border:1px solid ${C.bds}"><span style="font:500 10.5px 'JetBrains Mono',monospace;letter-spacing:.08em;text-transform:uppercase;color:${C.fg3}">Page · ux.view</span><div style="font:700 17px Inter,sans-serif;color:${C.fg1};margin:2px 0 10px">Architecture View</div>${row('Route','/architecture')}${row('Sub-views','7')}${row('Parent','Checkout Picker View')}<div style="font:500 10.5px 'JetBrains Mono',monospace;letter-spacing:.08em;text-transform:uppercase;color:${C.fg3};margin:14px 0 2px">Routes out · 2</div>${rt(3,'Review in Changesets','Changesets View','to')}${rt(5,'Open in Model','Model View','to')}<div style="font:500 10.5px 'JetBrains Mono',monospace;letter-spacing:.08em;text-transform:uppercase;color:${C.fg3};margin:10px 0 2px">Routes in · 1</div>${rt(2,'Open in Architecture','Changesets View','from')}<div style="display:flex;gap:8px;margin-top:14px"><span style="height:28px;padding:0 12px;display:flex;align-items:center;border-radius:6px;background:${C.acc};color:#1A1306;font:600 12px Inter,sans-serif">Open in Architecture</span><span style="height:28px;padding:0 12px;display:flex;align-items:center;border-radius:6px;border:1px solid ${C.bds};color:${C.fg1};font:500 12px Inter,sans-serif">Open element</span></div></div>`;
}
const files={
 'Main.dc.html':build({title:'Navigation map: default',pages:PAGES,routes:'ondemand',focus:null}),
 'Focus.dc.html':build({title:'Navigation map: a page in focus',pages:PAGES,routes:'ondemand',focus:'arch',hoverRoute:3,drawer}),
 'AllRoutes.dc.html':build({title:'Navigation map: all routes shown',pages:PAGES,routes:'all',focus:null,routeList:true,extraBottom:0}),
};
const P3=[
 {id:'picker',name:'Checkout Picker View',route:null,depth:0,parent:null,subs:[]},
 {id:'model',name:'Model View',route:'/model',depth:1,parent:'picker',subs:PAGES[1].subs.map(s=>s.replace('|2',''))},
 {id:'schema',name:'Schema View',route:null,depth:1,parent:'picker',subs:['Edge Inspector','Relationships With Tooltips']},
];
files['Degenerate.dc.html']=build({title:'Navigation map: thin data',pages:P3,routes:'ondemand',focus:null,bannerH:56,banner:'<b>Only 1 of 3 views here is bound to a route.</b> The others have no route and no navigation links to draw, so they are shown as they are: unbound pages stay in the tree, overlays sit apart.',unbound:['Inspector Drawer','DrBot Chat Drawer','Topbar Search'],stripRoutes:'<b>0</b>&nbsp;routes between pages · 29 flow steps lead to a route',stripExtra:'',extraBottom:84});
for(const [f,h] of Object.entries(files)){
 fs.writeFileSync(OUT+'/'+f,h);
 const m=h.match(/height="(\d+)" viewBox/); console.log(f,h.length,'H=',m&&m[1]);
}
