// Home dashboard layout. Numbers come from the headline feed; panels without a source say so.
const CATS=[
 ['geo','🛡','Geopolitic','Geopolitical',/war|military|missile|strike|troops|nato|army|drone/i,'#ff435d'],
 ['cyber','🔐','Cyber','Cyber',V.find(v=>v.id==='cyber').re,'#2bb8ff'],
 ['power','⚡','Energie','Energy',V.find(v=>v.id==='power').re,'#ffc23f'],
 ['finance','🏦','Financiar','Financial',/\bbank(s|ing)?\b|financial|stock market|payments?\b|inflation|currency/i,'#9b7bff'],
 ['net','📡','Internet & Telecom','Internet & Telecom',V.find(v=>v.id==='net').re,'#36e0d0'],
 ['disaster','🌋','Natural','Natural',V.find(v=>v.id==='disaster').re,'#4fe08a'],
 ['health','✚','Sănătate','Health',V.find(v=>v.id==='health').re,'#e7f2ff'],
 ['supply','📦','Aprovizionare','Supply',/supply chain|shipping|\bport\b|cargo|logistics|shortage|export ban/i,'#d9a066']];
[['finance','€','Financiar și plăți','Finance & payments'],['supply','▣','Aprovizionare și logistică','Supply & logistics']].forEach(([id,i,ro,en])=>V.splice(-3,0,{id,i,ro,en,re:CATS.find(c=>c[0]===id)[4]}));
V.splice(-3,0,{id:'food',i:'❀',ro:'Alimente și agricultură',en:'Food & agriculture',re:/\bfood\b|harvest|grain|wheat|famine|agricultur/i},
 {id:'water',i:'≋',ro:'Apă și resurse',en:'Water & resources',re:/drinking water|water (supply|crisis|shortage)|reservoir|rare earth|lithium/i},
 {id:'space',i:'✦',ro:'Spațiu și sateliți',en:'Space & satellites',re:/satellite|solar (storm|flare)|\bGPS\b|spacecraft|orbit/i},
 {id:'social',i:'⚑',ro:'Risc social și proteste',en:'Social risk & protests',re:/protest|riot|general strike|unrest|demonstrat/i});
const D={ro:{risk:'Indice din știri',levels:['SCĂZUT','MODERAT','RIDICAT','CRITIC'],active:'Titluri pe categorii (24h)',total:'Total mențiuni',layers:'Straturi hartă',l:['Marcaje incidente','Lumini orașe','Zone de conflict'],alerts:'Alerte din știri (24h)',none:'Niciun titlu prioritar. Nu garantează lipsa riscului.',fc:'Prognoză risc (AI)',wait:'În așteptare: nu există încă un model sau o sursă validată.',chain:'Analiză de impact',example:'Schemă ilustrativă, nu un incident real.',nodes:['Atac cibernetic','Plăți și bănci','Retail și comerț','Servicii publice','Transport','Aprovizionare','Impact populație'],avail:'Disponibilitate servicii esențiale',nosrc:'Fără sursă de date conectată.',av:['Internet','GSM/4G/5G','Energie','Bănci și plăți','Cloud'],maps:'Hărți live și date',mp:['Conflict','Cyber','Energie','Meteo','Cutremure (USGS) ↗','Cabluri submarine ↗'],rec:'Recomandări pentru public',recs:['Urmărește RO-Alert și autoritățile locale.','Pregătește surse alternative de energie și comunicare.','Păstrează provizii: apă, alimente, medicamente.','Verifică informația din cel puțin două surse.'],guides:'Ghiduri de pregătire →',unit:'știri',note:'Estimare automată, neoficială'},
 en:{risk:'Headline index',levels:['LOW','MODERATE','HIGH','CRITICAL'],active:'Headlines by category (24h)',total:'Total mentions',layers:'Map layers',l:['Incident markers','City lights','Conflict zones'],alerts:'News alerts (24h)',none:'No priority headlines. This does not guarantee there is no risk.',fc:'AI risk forecast',wait:'Pending: no validated model or source yet.',chain:'Impact chain',example:'Illustrative diagram, not a real incident.',nodes:['Cyber attack','Payments & banks','Retail','Public services','Transport','Supply','Population impact'],avail:'Essential services availability',nosrc:'No data source connected.',av:['Internet','GSM/4G/5G','Energy','Banks & payments','Cloud'],maps:'Live maps and data',mp:['Conflict','Cyber','Energy','Weather','Earthquakes (USGS) ↗','Submarine cables ↗'],rec:'Public recommendations',recs:['Follow official alerts and local authorities.','Prepare backup power and communication.','Keep water, food and medicine.','Check claims in at least two sources.'],guides:'Preparedness guides →',unit:'news',note:'Automatic, unofficial estimate'}};
const dash=document.createElement('div');dash.id='dash';
dash.innerHTML='<div class="d-main"><div class="d-top" id="dTop"></div><div class="d-map"><div id="dMapSlot"></div><div class="d-over"><section class="d-box" id="dCounts"></section><section class="d-box" id="dLayers"></section></div></div><div class="d-tiles" id="dTiles"></div></div><div class="d-side"><section class="d-box alert" id="dAlerts"></section><section class="d-box" id="dForecast"></section><section class="d-box" id="dChain"></section></div><div class="d-bottom"><div id="dTimeSlot"></div><section class="d-box" id="dAvail"></section><section class="d-box" id="dMaps"></section><section class="d-box" id="dRec"></section></div>';
document.getElementById('overview').prepend(dash);
const layers=[true,true,true];
const score=list=>Math.min(10,list.reduce((s,a)=>s+({critical:2,high:1}[priority(a)]||.25),0));
const colorOf=s=>s>=7.5?'#ff435d':s>=5?'#ff8a3d':s>=2.5?'#ffc23f':'#4fe08a';
const levelOf=(s,t)=>t.levels[s>=7.5?3:s>=5?2:s>=2.5?1:0];
function drawDash(){const t=D[lang],i=lang==='ro'?2:3,has=allNews.length>0;
 const rows=CATS.map(c=>({c,list:dayNews(c[4])})).map(r=>({...r,s:score(r.list)}));
 const top3=rows.map(r=>r.s).sort((a,b)=>b-a).slice(0,4),g=top3.reduce((a,b)=>a+b,0)/4;
 el('dTop').innerHTML='<div class="d-risk" style="--c:'+colorOf(g)+';--p:'+g*10+'"><i></i><div><small>'+t.risk+'</small><b>'+(has?g.toFixed(1):'—')+'<em>/10</em></b><strong>'+(has?levelOf(g,t):'')+'</strong><small>'+t.note+'</small></div></div>'+rows.map(r=>'<button class="d-score" data-view="'+r.c[0]+'" style="--c:'+r.c[5]+'"><span>'+r.c[1]+'</span><small>'+r.c[i]+'</small><b>'+(has?r.s.toFixed(1):'—')+'</b></button>').join('');
 el('dCounts').innerHTML='<h3>'+t.active+'</h3>'+rows.map(r=>'<button data-view="'+r.c[0]+'"><span>'+r.c[1]+' '+r.c[i]+'</span><b style="color:'+r.c[5]+'">'+r.list.length+'</b></button>').join('')+'<p><span>'+t.total+'</span><b>'+rows.reduce((s,r)=>s+r.list.length,0)+'</b></p>';
 el('dLayers').innerHTML='<h3>'+t.layers+'</h3>'+t.l.map((n,k)=>'<label><input type="checkbox" data-layer="'+k+'"'+(layers[k]?' checked':'')+'> '+n+'</label>').join('');
 el('dTiles').innerHTML=rows.slice(1).map(r=>'<button data-view="'+r.c[0]+'" style="--c:'+r.c[5]+'"><span>'+r.c[1]+'</span><b>'+r.c[i]+'</b><small>'+r.list.length+' '+t.unit+'</small></button>').join('')+'<button data-view="weather" style="--c:#7fcaff"><span>🌀</span><b>'+V.find(v=>v.id==='weather')[lang]+'</b><small>'+dayNews(V.find(v=>v.id==='weather').re).length+' '+t.unit+'</small></button>';
 const al=dayNews().filter(a=>priority(a)!=='standard').sort((a,b)=>(priority(b)==='critical')-(priority(a)==='critical')||parseDate(b.seendate)-parseDate(a.seendate));
 el('dAlerts').innerHTML='<h3>⚠ '+t.alerts+'<em>'+al.length+'</em></h3>'+(al.length?al.slice(0,5).map(a=>{const c=CATS.find(c=>c[4].test(a.title));return link(a,'d-alert','<span>'+(c?c[1]:'⚠')+'</span><div><b>'+esc(title(a))+'</b><small>'+esc(a.domain||'')+' · '+ago(a)+'</small></div>')}).join(''):'<p class="muted">'+t.none+'</p>');
 el('dForecast').innerHTML='<h3>🧠 '+t.fc+'</h3>'+[0,2,1,5,3].map(k=>'<div class="d-fc"><span>'+CATS[k][1]+' '+CATS[k][i]+'</span><i></i><b>—</b></div>').join('')+'<p class="muted">'+t.wait+'</p>';
 const n=t.nodes;el('dChain').innerHTML='<h3>⛓ '+t.chain+'</h3><div class="d-chain"><div class="src">🕵<b>'+n[0]+'</b></div><div>'+n.slice(1,4).map(x=>'<span>'+x+'</span>').join('')+'</div><div>'+n.slice(4).map(x=>'<span>'+x+'</span>').join('')+'</div></div><p class="muted">'+t.example+'</p>';
 el('dAvail').innerHTML='<h3>'+t.avail+'</h3><div class="d-rings">'+t.av.map(x=>'<div><i>—</i><small>'+x+'</small></div>').join('')+'</div><p class="muted">'+t.nosrc+'</p>';
 const ext=u=>'href="'+u+'" target="_blank" rel="noopener noreferrer"';
 el('dMaps').innerHTML='<h3>'+t.maps+'</h3><div class="d-maps">'+['geo','cyber','power','weather'].map((v,k)=>'<button data-view="'+v+'">'+['⚔','🔐','⚡','🌦'][k]+'<small>'+t.mp[k]+'</small></button>').join('')+'<a '+ext('https://earthquake.usgs.gov/earthquakes/map/')+'>〰<small>'+t.mp[4]+'</small></a><a '+ext('https://www.submarinecablemap.com/')+'>🌐<small>'+t.mp[5]+'</small></a></div>';
 el('dRec').innerHTML='<h3>💡 '+t.rec+'</h3><ul>'+t.recs.map(x=>'<li>'+x+'</li>').join('')+'</ul><button class="d-wide" data-view="guides">'+t.guides+'</button>'}
// move the globe and timeline into the home grid, and back for every other view
const mapHome=el('mapPanel'),timeHome=el('timelinePanel'),mapMark=document.createComment('map'),timeMark=document.createComment('time');mapHome.before(mapMark);timeHome.before(timeMark);
function placeHome(){const home=view.id==='home';if(document.body.classList.contains('home')===home)return;document.body.classList.toggle('home',home);
 if(home){el('dMapSlot').append(mapHome);el('dTimeSlot').append(timeHome)}else{mapMark.after(mapHome);timeMark.after(timeHome)}}
// incident markers: one per country, for the category with most headlines in 24h
const baseLabels=drawLabels;drawLabels=function(){baseLabels();if(!layers[0]||!globeWorld)return;
 const marks=[];(labelSets[mapScope]||[]).forEach(n=>{const f=worldCountries.find(c=>countryName(c)===n);if(!f)return;const mine=headlineMentions(n,dayNews());
  const best=CATS.map(c=>[c,mine.filter(a=>c[4].test(a.title)).length]).sort((a,b)=>b[1]-a[1])[0];
  if(best&&best[1]){const fx=labelFix[n];marks.push({mark:best[0],count:best[1],name:n,lat:(fx?fx[0]:f.properties.lat)-2.6,lng:fx?fx[1]:f.properties.lng})}});
 const labels=globeWorld.htmlElementsData().filter(d=>!d.mark),make=globeWorld.htmlElement();
 if(!baseLabels.make)baseLabels.make=make;
 globeWorld.htmlElement(d=>{if(!d.mark){const e=document.createElement('div');e.className='geo-label'+(d.name==='Russia'?' big':d.name==='Ukraine'?' mid':'');e.textContent=d.name;return e}
  const b=document.createElement('button');b.className='geo-mark';b.style.setProperty('--c',d.mark[5]);b.textContent=d.mark[1];b.title=d.name+' · '+d.count;b.onclick=()=>showCountryArticles(d.name);return b}).htmlElementsData(labels.concat(marks))};
let marked=0;
document.addEventListener('change',e=>{const k=e.target.dataset&&e.target.dataset.layer;if(k===undefined)return;layers[k]=e.target.checked;if(!globeWorld)return;
 if(k==='0')drawLabels();if(k==='1')globeWorld.globeMaterial().emissiveIntensity=layers[1]?1:0;if(k==='2'){if(layers[2])drawZones();else globeWorld.pointsData([]).ringsData([])}});
const prevPanels=drawPanels;drawPanels=function(){prevPanels();placeHome();drawDash();if(allNews.length&&worldCountries.length&&marked!==allNews.length+mapScope){marked=allNews.length+mapScope;drawLabels()}};
document.removeEventListener('gewc:map',prevPanels);document.addEventListener('gewc:map',drawPanels);
const prevSet=setView;setView=function(id){prevSet(id);placeHome();if(id==='home')scrollTo({top:0,behavior:'smooth'})};
// choosing a map tab on the dashboard keeps the dashboard layout
drawNav();drawPanels();setInterval(drawPanels,60000);

// Globe look: close tilted view with curved horizon, neon halo and golden city lights
Object.assign(regionViews,{ukraine:{lat:35,lng:25,altitude:.58},nato:{lat:37,lng:16,altitude:.72},middleeast:{lat:17,lng:44,altitude:.66},taiwan:{lat:10,lng:119,altitude:.8},energy:{lat:18,lng:40,altitude:1.1},all:{lat:20,lng:18,altitude:1.5}});
const shift={ukraine:.46,nato:.44,middleeast:.42,taiwan:.4,energy:.28,all:.12};
const halo=document.createElement('div');halo.id='halo';
function drawHalo(){if(!globeWorld)return;const box=el('liveMap'),w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;
 const alt=globeWorld.pointOfView().altitude,r=Math.tan(Math.asin(1/(1+alt)))/Math.tan(globeWorld.camera().fov*Math.PI/360)*h/2,off=globeWorld.globeOffset();
 Object.assign(halo.style,{width:2*r+'px',height:2*r+'px',left:w/2+off[0]-r+'px',top:h/2+off[1]-r+'px'})}
function aim(){if(!globeWorld)return;globeWorld.globeOffset([0,Math.round(el('liveMap').clientHeight*(shift[mapScope]||.2))]);drawHalo()}
function styleGlobe(){if(!globeWorld||!worldCountries.length){setTimeout(styleGlobe,300);return}
 el('liveMap').parentNode.insertBefore(halo,el('liveMap').nextSibling);
 globeWorld.globeImageUrl('assets/earth-lights.jpg').atmosphereColor('#1fb4ff').atmosphereAltitude(.17).onZoom(drawHalo);
 const tune=()=>{const m=globeWorld.globeMaterial();if(!m.map||!/earth-lights/.test(m.map.image&&m.map.image.src||'')){setTimeout(tune,300);return}
  m.color=m.color||m.emissive.clone();m.color.setRGB(.35,.4,.5);m.emissive.setRGB(1,1,1);m.emissiveMap=m.map;m.map.anisotropy=8;m.emissiveIntensity=layers[1]?1:0;m.needsUpdate=true};tune();
 new ResizeObserver(()=>requestAnimationFrame(aim)).observe(el('liveMap'));globeWorld.pointOfView(regionViews[mapScope],0);aim()}
const baseStyle=styleOf;styleOf=function(f){const s=baseStyle(f),n=countryName(f);
 if(f.properties.occupied)return s;
 if(s.glow)return{...s,cap:n==='Russia'?'rgba(205,14,34,.40)':'rgba(10,120,255,.38)',line:n==='Russia'?'#ff5a68':'#8fdcff'};
 return s.cap==='rgba(5,16,34,.16)'?{...s,cap:'rgba(5,16,34,.05)',line:'rgba(175,220,255,.85)'}:s};
glowPaths=function(){const out=[];worldCountries.forEach(f=>{const s=styleOf(f);if(!s.glow)return;const g=f.geometry;(g.type==='Polygon'?[g.coordinates]:g.coordinates).forEach(p=>{if(p[0].length<12)return;
 [[.5,.1],[.24,.28],[.07,1]].forEach(([width,o])=>out.push({points:p[0],width,color:'rgba('+s.glow+','+o+')',alt:s.alt+.001}))})});return out};
const baseSet=setScope;setScope=function(s){baseSet(s);aim()};
el('regionSelect').addEventListener('change',aim);document.querySelectorAll('[data-map]').forEach(b=>b.addEventListener('click',aim));
styleGlobe();
