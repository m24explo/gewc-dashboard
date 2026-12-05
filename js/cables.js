// Submarine cables layer for the Cybersecurity view. Data: TeleGeography via Tristan-Hotham/submarine-cables (CC BY-NC-SA)
let cables=null,cablePaths=[],picked=null;
const CT={ro:{head:'CABLURI SUBMARINE',find:'Caută un cablu…',hint:'Apasă pe un traseu sau caută după nume.',status:'Status',ok:'În funcțiune',plan:'Planificat',since:'În funcțiune din',due:'Dată estimată',land:'Puncte de conectare',countries:'Țări conectate',damage:'Posibilă avarie menționată în știri',nodmg:'Avarii/deconectări: sursa nu oferă stare în timp real și nu există știri potrivite în flux.',partial:'listă parțială',src:'Date: TeleGeography (CC BY-NC-SA), prelucrate. Instantaneu din 2026.'},
 en:{head:'SUBMARINE CABLES',find:'Search a cable…',hint:'Click a route or search by name.',status:'Status',ok:'In service',plan:'Planned',since:'In service since',due:'Expected',land:'Landing points',countries:'Connected countries',damage:'Possible damage mentioned in news',nodmg:'Damage/disconnection: the source has no live status and no matching headline is in the feed.',partial:'partial list',src:'Data: TeleGeography (CC BY-NC-SA), processed. 2026 snapshot.'}};
const damageRe=/cut|damage|sever|fault|disrupt|sabotage|outage|broken|disconnect/i;
const cableNews=c=>{const base=c.n.replace(/\s*\(.*?\)/g,'').toLowerCase();return base.length<4?[]:allNews.filter(a=>damageRe.test(a.title)&&/cable/i.test(a.title)&&a.title.toLowerCase().includes(base))};
const inCyber=()=>view.id==='cyber';
function cableColor(c){return c===picked?'#ffffff':cableNews(c).length?'#ff435d':c.s==='planned'?'#b98cff':'#35e0ff'}
function buildPaths(){cablePaths=[];(cables||[]).forEach(c=>c.g.forEach(points=>cablePaths.push({points,cable:c,color:cableColor(c),width:c===picked?.35:null,alt:c===picked?.016:.012})))}
function drawCables(){if(!globeWorld||!cables||!inCyber())return;buildPaths();globeWorld.pointsData([]).ringsData([]).pathsData(cablePaths)}
const baseGlow=glowPaths;glowPaths=function(){if(inCyber()&&cables){buildPaths();return cablePaths}return baseGlow()};
function cablePanel(){const t=CT[lang];el('cabHead').textContent=t.head+(cables?' · '+cables.length:'');el('cabFind').placeholder=t.find;el('cabSrc').textContent=t.src;
 const c=picked;if(!c){el('cabInfo').innerHTML='<p>'+t.hint+'</p><p><i style="background:#35e0ff"></i>'+t.ok+' <i style="background:#b98cff"></i>'+t.plan+' <i style="background:#ff435d"></i>'+t.damage+'</p>';return}
 const news=cableNews(c),chips=l=>l.map(x=>'<span>'+esc(x)+'</span>').join('')||'—';
 el('cabInfo').innerHTML='<h4>'+esc(c.n)+'</h4><dl><dt>'+t.status+'</dt><dd style="color:'+(news.length?'#ff6b7d':c.s==='planned'?'#c9a8ff':'#4fe0a1')+'">'+(news.length?t.damage:c.s==='planned'?t.plan:t.ok)+'</dd><dt>'+(c.s==='planned'?t.due:t.since)+'</dt><dd>'+esc(c.y||'—')+'</dd></dl><b>'+t.land+' ('+c.l.length+(c.l.length<c.t?'/'+c.t+', '+t.partial:'')+')</b><div class="chips">'+chips(c.l)+'</div><b>'+t.countries+'</b><div class="chips">'+chips(c.c)+'</div>'+(news.length?news.slice(0,3).map(a=>link(a,'va critical',esc(title(a)))).join(''):'<p class="muted">'+t.nodmg+'</p>')}
function pickCable(c){picked=c;drawCables();cablePanel();if(c&&globeWorld){const line=c.g.reduce((a,b)=>b.length>a.length?b:a),m=line[line.length>>1];globeWorld.pointOfView({lat:m[1],lng:m[0],altitude:1},900)}}
async function showCables(){el('cabPanel').hidden=!inCyber();if(!inCyber()){picked=null;return}cablePanel();
 if(!cables){try{const r=await fetch('data/cables.json');if(!r.ok)throw Error(r.status);cables=await r.json()}catch(e){el('cabInfo').textContent='Cable data unavailable: '+e.message;return}
  el('cabList').replaceChildren(...cables.map(c=>new Option(c.n)))}
 if(!inCyber())return;cablePanel();
 const wait=()=>{if(!globeWorld||!worldCountries.length)return setTimeout(wait,300);
  globeWorld.pathLabel(d=>d.cable?'<b>'+esc(d.cable.n)+'</b>':'').onPathClick(d=>{if(d.cable)pickCable(d.cable)}).onPathHover(d=>{el('liveMap').style.cursor=d?'pointer':'grab'});
  paint();drawCables();globeWorld.pointOfView({lat:38,lng:-15,altitude:1.25},900);globeWorld.globeOffset([0,Math.round(el('liveMap').clientHeight*.14)]);drawHalo()};wait()}
el('cabFind').addEventListener('change',e=>{const c=(cables||[]).find(c=>c.n===e.target.value);if(c)pickCable(c)});
const cabSet=setView;setView=function(id){cabSet(id);showCables()};
document.addEventListener('click',e=>{if(e.target.closest('[data-map]')){el('cabPanel').hidden=true;picked=null;paint()}if(e.target.closest('[data-lang]')&&inCyber())cablePanel()});
el('mapDetail').before(el('cabPanel'));

// Callout on the map with an arrow pointing at the selected cable
const call=document.createElement('div');call.id='cabCall';call.hidden=true;call.innerHTML='<button id="cabClose" aria-label="Close">×</button>';
const arrow=document.createElementNS('http://www.w3.org/2000/svg','svg');arrow.id='cabArrow';
arrow.innerHTML='<line/><circle class="tip" r="5"/><circle class="ring" r="11"/>';
const stage=document.querySelector('.map-stage');call.append(el('cabInfo'));stage.append(arrow,call);
const hint=document.createElement('p');hint.id='cabHint';el('cabSrc').before(hint);
let anchor=null,clicked=null,frame=0;
function nearest(c,to){const pts=[];c.g.forEach(l=>l.forEach((p,i)=>{pts.push(p);const q=l[i+1];if(q&&Math.abs(q[0]-p[0])<180)for(let k=1;k<10;k++)pts.push([p[0]+(q[0]-p[0])*k/10,p[1]+(q[1]-p[1])*k/10])}));
 if(!to){const l=c.g.reduce((a,b)=>b.length>a.length?b:a);return l[l.length>>1]}
 const d=p=>Math.hypot((((p[0]-to.lng+540)%360)-180)*Math.cos(to.lat*Math.PI/180),p[1]-to.lat);return pts.reduce((a,b)=>d(b)<d(a)?b:a)}
function follow(){cancelAnimationFrame(frame);const on=picked&&inCyber()&&!stage.hidden;call.hidden=!on;arrow.style.display=on?'':'none';if(!on)return;
 const v=globeWorld.pointOfView(),r=Math.PI/180,[lng,lat]=anchor;
 const seen=Math.sin(lat*r)*Math.sin(v.lat*r)+Math.cos(lat*r)*Math.cos(v.lat*r)*Math.cos((lng-v.lng)*r)>1/(1+v.altitude);
 const s=globeWorld.getScreenCoords(lat,lng,.016),box=stage.getBoundingClientRect(),c=call.getBoundingClientRect();
 const inside=seen&&s.x>0&&s.y>0&&s.x<box.width&&s.y<box.height&&getComputedStyle(call).position==='absolute';arrow.style.display=inside?'':'none';
 if(inside){const x1=s.x<c.left-box.left?c.left-box.left:c.right-box.left,y1=Math.min(Math.max(s.y,c.top-box.top+24),c.bottom-box.top-24),line=arrow.querySelector('line');
  line.setAttribute('x1',x1);line.setAttribute('y1',y1);line.setAttribute('x2',s.x);line.setAttribute('y2',s.y);arrow.querySelectorAll('circle').forEach(n=>{n.setAttribute('cx',s.x);n.setAttribute('cy',s.y)})}
 frame=requestAnimationFrame(follow)}
const basePanel=cablePanel;cablePanel=function(){basePanel();hint.textContent=picked?'':CT[lang].hint};
pickCable=function(c){picked=c;drawCables();cablePanel();if(!c){follow();return}
 const p=nearest(c,clicked);anchor=p;if(!clicked)globeWorld.pointOfView({lat:p[1],lng:p[0]+14,altitude:1},900);clicked=null;el('cabInfo').scrollTop=0;follow()};
const cabShow=showCables;showCables=async function(){await cabShow();follow();if(!inCyber())return;
 const bind=()=>{if(!cables||!globeWorld||!globeWorld.onPathClick())return setTimeout(bind,400);globeWorld.onPathClick((d,e,at)=>{if(d.cable){clicked=at||null;pickCable(d.cable)}})};setTimeout(bind,400)};
el('cabClose').addEventListener('click',()=>pickCable(null));
document.addEventListener('click',e=>{if(e.target.closest('[data-map],#wxTab,#outTab'))follow()});

// no conflict highlighting behind the cables
const cabStyle=styleOf;styleOf=function(f){return inCyber()?{cap:'rgba(5,16,34,.05)',line:'rgba(175,220,255,.7)',alt:.004}:cabStyle(f)};
