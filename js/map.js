const mapQueries={all:'(Ukraine OR Russia OR NATO OR Taiwan OR Israel OR Iran OR "South China Sea" OR missile OR drone OR "military escalation" OR "critical infrastructure")',ukraine:'(Ukraine OR Russia OR Crimea OR Donbas OR Black Sea)',nato:'(NATO OR "Article 5" OR "Eastern flank" OR "Baltic states" OR military)',middleeast:'(Israel OR Iran OR Lebanon OR Gaza OR "Red Sea" OR Yemen OR Syria)',taiwan:'(Taiwan OR "Taiwan Strait" OR "South China Sea" OR China)',energy:'("critical infrastructure" OR energy OR pipeline OR "undersea cable" OR power grid OR sabotage)'};
const countryAliases={'United States':['United States','U.S.','US'],'United Kingdom':['United Kingdom','Britain','British','UK'],'Russia':['Russia','Russian'],'Ukraine':['Ukraine'],'Iran':['Iran'],'Israel':['Israel'],'South Korea':['South Korea'],'North Korea':['North Korea'],'Taiwan':['Taiwan'],'China':['China','Chinese'],'Türkiye':['Türkiye','Turkey'],'Czechia':['Czechia','Czech Republic'],'Myanmar':['Myanmar','Burma'],'Democratic Republic of the Congo':['DR Congo','Congo'],'United Arab Emirates':['UAE','United Arab Emirates'],'Syria':['Syria'],'Lebanon':['Lebanon'],'Palestine':['Palestine','Gaza'],'Moldova':['Moldova'],'Poland':['Poland'],'Germany':['Germany'],'France':['France'],'Romania':['Romania'],'Japan':['Japan'],'India':['India'],'Pakistan':['Pakistan'],'Saudi Arabia':['Saudi Arabia']};
const regionCountries={
 all:null,
 ukraine:['Ukraine','Russia'],
 nato:['Iceland','Norway','Denmark','United Kingdom','France','Germany','Belgium','Netherlands','Luxembourg','Portugal','Spain','Italy','Greece','Türkiye','Poland','Czechia','Slovakia','Hungary','Romania','Bulgaria','Estonia','Latvia','Lithuania','Finland','Sweden','Albania','Croatia','Montenegro','North Macedonia','Slovenia','Russia'],
 middleeast:['Türkiye','Cyprus','Syria','Lebanon','Israel','Palestine','Jordan','Iraq','Iran','Kuwait','Saudi Arabia','Bahrain','Qatar','United Arab Emirates','Oman','Yemen','Egypt'],
 taiwan:['China','Taiwan','Japan','South Korea','North Korea','Philippines','Vietnam','Laos','Cambodia','Thailand','Malaysia','Singapore','Indonesia','Brunei','Myanmar','India','Pakistan','Bangladesh','Sri Lanka','Australia'],
 energy:['Norway','United Kingdom','Denmark','Egypt','Türkiye','Yemen','Djibouti','Oman','Iran','Saudi Arabia','United Arab Emirates','Qatar','Iraq','Israel','Panama','Singapore','Malaysia','Indonesia','Japan','South Korea','Taiwan','China','Russia','Ukraine']
};
const natoEuropeMembers=['Iceland','Norway','Denmark','United Kingdom','France','Germany','Belgium','Netherlands','Luxembourg','Portugal','Spain','Italy','Greece','Türkiye','Poland','Czechia','Slovakia','Hungary','Romania','Bulgaria','Estonia','Latvia','Lithuania','Finland','Sweden','Albania','Croatia','Montenegro','North Macedonia','Slovenia'];
const conflictPattern=/\b(airstrike|air strike|missile|drone attack|shelling|bombardment|invasion|offensive|ground assault|troops clash|armed clash|fighting|battle|combat|casualties|killed|wounded|explosion|artillery|rocket attack|military strike|attack on|attacks on|war zone|ceasefire violation)\b/i;

let globeWorld=null,worldCountries=[],mapScope='ukraine',mapItems=[],lightsOn=true,mapRequest=0;
const regionViews={all:{lat:24,lng:18,altitude:2.2},ukraine:{lat:49,lng:24,altitude:.8},nato:{lat:54,lng:18,altitude:1.15},middleeast:{lat:28,lng:44,altitude:1},taiwan:{lat:23,lng:119,altitude:1.2},energy:{lat:30,lng:40,altitude:1.8}};
const scopedTerms={all:[],ukraine:['ukraine','russia','crimea','donbas','black sea'],nato:['nato','article 5','eastern flank','baltic','europe','russia'],middleeast:['israel','iran','lebanon','gaza','red sea','yemen','syria'],taiwan:['taiwan','south china sea','china'],energy:['critical infrastructure','energy','pipeline','undersea cable','power grid','sabotage','cyber']};
const countryName=f=>f.properties.name;
function headlineMentions(country,items){const terms=(countryAliases[country]||[country]).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));
 // short acronyms (US, UK) must match case-sensitively, otherwise "us" counts as the United States
 const res=terms.map(t=>new RegExp('(^|[^A-Za-z])'+t+'($|[^A-Za-z])',t.length<=3?'':'i'));return items.filter(a=>res.some(r=>r.test(a.title||'')))}
function inScope(n){const a=regionCountries[mapScope];return !a||a.includes(n)}
function styleOf(f){const n=countryName(f),p=f.properties;
 if(p.occupied)return{cap:'rgba(255,20,40,.85)',line:'#ff8a95',alt:.008};
 if(n==='Russia'&&['all','ukraine','nato','energy'].includes(mapScope))return{cap:'rgba(170,16,34,.48)',line:'#ff4256',alt:.006,glow:'255,45,70'};
 if(n==='Ukraine'&&['all','ukraine','energy'].includes(mapScope))return{cap:'rgba(20,100,215,.45)',line:'#63c4ff',alt:.007,glow:'45,165,255'};
 if(mapScope==='nato'&&natoEuropeMembers.includes(n))return{cap:'rgba(20,100,215,.32)',line:'#7fcaff',alt:.005};
 if(['middleeast','taiwan','energy'].includes(mapScope)&&inScope(n))return{cap:p.conflicts?'rgba(190,28,45,.45)':'rgba(20,110,200,.3)',line:'#7fcaff',alt:.005};
 return{cap:'rgba(5,16,34,.16)',line:'rgba(150,200,245,.7)',alt:.004}}
function glowPaths(){const out=[];worldCountries.forEach(f=>{const s=styleOf(f);if(!s.glow)return;const g=f.geometry;(g.type==='Polygon'?[g.coordinates]:g.coordinates).forEach(poly=>{if(poly[0].length<12)return;
 [[.26,.22],[.05,.95]].forEach(([w,o])=>out.push({points:poly[0],width:w,color:'rgba('+s.glow+','+o+')',alt:s.alt+.001}))})});return out}
const labelSets={ukraine:['Russia','Ukraine','Norway','Sweden','Finland','Estonia','Latvia','Lithuania','Belarus','Poland','Germany','Czechia','Slovakia','Austria','Hungary','Romania','Moldova','Italy','Türkiye'],
 all:['Russia','Ukraine','United States','China','India','Brazil','Australia','Canada','Iran','Türkiye','France','Germany','Japan','Egypt'],
 middleeast:['Türkiye','Syria','Lebanon','Israel','Jordan','Iraq','Iran','Saudi Arabia','Yemen','Oman','Qatar','Egypt','Cyprus'],
 taiwan:['China','Taiwan','Japan','South Korea','North Korea','Philippines','Vietnam','Malaysia','Indonesia','India']};
labelSets.nato=labelSets.ukraine.concat('France','Spain','United Kingdom','Iceland','Greece','Bulgaria');
labelSets.energy=['Russia','Ukraine','Norway','Türkiye','Egypt','Yemen','Oman','Iran','Saudi Arabia','Iraq','China','Japan','Singapore'];
const labelFix={Russia:[55,41],Ukraine:[49.3,31],Norway:[61.2,8.5],Sweden:[62.5,15.8],Finland:[63.8,26.5],Romania:[45.7,24.8],Türkiye:[39,34],Italy:[43,12],Germany:[51,10]};
function drawLabels(){const set=labelSets[mapScope];const data=set.map(n=>{const f=worldCountries.find(c=>countryName(c)===n);if(!f)return null;const fx=labelFix[n];return{name:n,lat:fx?fx[0]:f.properties.lat,lng:fx?fx[1]:f.properties.lng}}).filter(Boolean);
 globeWorld.htmlElementsData(data).htmlLat('lat').htmlLng('lng').htmlAltitude(.012).htmlElement(d=>{const e=document.createElement('div');e.className='geo-label'+(d.name==='Russia'?' big':d.name==='Ukraine'?' mid':'');e.textContent=d.name;return e})
  .htmlElementVisibilityModifier((e,v)=>{e.style.opacity=v?1:0})}
function drawSummary(){const names={all:'Overview',ukraine:'Ukraine / Russia',nato:'NATO / Russia',middleeast:'Middle East',taiwan:'Indo-Pacific',energy:'Infrastructure'};
 const hits=mapItems.filter(a=>conflictPattern.test(a.title)).length;$('sumTitle').textContent=names[mapScope]+' – Summary';
 const rows=mapScope==='ukraine'?[['Active conflict: ','Eastern Ukraine'],['Status: ','Ongoing']]:[['Matching headlines: ',String(mapItems.length)]];
 rows.push(['Conflict-related headlines: ',String(hits)]);if(mapScope==='ukraine')rows.push(['Intensity: ','High','em']);
 $('sumRows').replaceChildren(...rows.map(([k,v,t])=>{const d=document.createElement('div'),s=document.createElement(t||'span');s.textContent=v;d.append(k,s);return d}));
 $('regionFlag').style.visibility=mapScope==='ukraine'?'visible':'hidden'}
function paint(){if(!globeWorld||!worldCountries.length)return;
 globeWorld.polygonsData([...worldCountries]).polygonCapColor(f=>styleOf(f).cap).polygonStrokeColor(f=>styleOf(f).line).polygonAltitude(f=>styleOf(f).alt);
 globeWorld.pathsData(glowPaths());if(drawnScope!==mapScope){drawnScope=mapScope;drawLabels();drawZones()}drawSummary();document.dispatchEvent(new Event('gewc:map'))}
let drawnScope=null;
// illustrative pulse points over the current conflict area, not verified strike coordinates
const conflictZones=[[48.0,37.8],[48.6,38.2],[47.5,35.8],[46.7,33.0],[49.7,37.6]];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
function drawZones(){const z=['ukraine','all','nato'].includes(mapScope)?conflictZones.map(([lat,lng],i)=>({lat,lng,i})):[];
 globeWorld.pointsData(z).pointColor(()=>'#ff5a3c').pointAltitude(.012).pointRadius(.16);
 globeWorld.ringsData(calm?[]:z).ringColor(()=>t=>'rgba(255,60,50,'+(1-t)+')').ringAltitude(.013).ringMaxRadius(1.8).ringPropagationSpeed(1.1).ringRepeatPeriod(d=>1100+d.i*170)}
function setScope(scope){mapScope=scope;$('regionSelect').value=scope;document.querySelectorAll('[data-map]').forEach(b=>b.classList.toggle('active',b.dataset.map===scope));if(!globeWorld)return;paint();globeWorld.pointOfView(regionViews[scope],1600);loadMap()}
function resizeGlobe(){if(!globeWorld)return;const el=$('liveMap');globeWorld.width(el.clientWidth).height(el.clientHeight)}
async function loadMap(){if(!globeWorld)return;const request=++mapRequest;
 try{if(!worldCountries.length){const r=await fetch('./data/countries.geojson');if(!r.ok)throw Error('boundaries HTTP '+r.status);worldCountries=(await r.json()).features;paint()}
  const r=await fetch('./data/gdelt-feed.json?ts='+Date.now(),{cache:'no-store'});if(!r.ok)throw Error('feed HTTP '+r.status);const data=await r.json();if(request!==mapRequest)return;
  const wanted=scopedTerms[mapScope];mapItems=(data.articles||[]).filter(a=>a.title&&a.url&&(!wanted.length||wanted.some(t=>a.title.toLowerCase().includes(t))));
  worldCountries.forEach(f=>{const m=headlineMentions(countryName(f),mapItems);f.properties.count=m.length;f.properties.conflicts=m.filter(a=>conflictPattern.test(a.title)).length});
  paint();$('mapStatus').textContent=mapItems.length+' matching reports'}
 catch(e){if(request===mapRequest)$('mapStatus').textContent='Map data unavailable · '+e.message}}
function showCountryArticles(country){const name=country==='Crimea'?'Crimea':country,rows=headlineMentions(name,mapItems).slice(0,8);
 $('mapDetail').innerHTML='<b>'+esc(name)+'</b> · '+rows.length+' related reports'+(rows.length?'<div class="country-reports">'+rows.map(a=>'<a href="'+esc(safeUrl(a.url))+'" target="_blank" rel="noopener noreferrer"><b>'+esc(title(a))+'</b><small>'+esc(a.domain||'')+' · '+esc(fmt(a.seendate))+'</small></a>').join('')+'</div>':'<p>No matching headlines in the current feed.</p>')}
async function initMap(){const el=$('liveMap');
 try{if(typeof Globe!=='function')throw Error('3D library did not load');
  globeWorld=new Globe(el,{rendererConfig:{antialias:true,powerPreference:'high-performance'}}).globeImageUrl('assets/earth-night.jpg').backgroundImageUrl('assets/night-sky.png').showAtmosphere(true).atmosphereColor('#00b7ff').atmosphereAltitude(.28)
   .polygonSideColor(()=>'rgba(30,110,200,.12)').polygonsTransitionDuration(0)
   .polygonLabel(f=>'<b>'+esc(countryName(f)+(f.properties.occupied?' (Ukraine, occupied)':''))+'</b><br>'+(f.properties.count||0)+' matching headlines')
   .onPolygonClick(f=>showCountryArticles(countryName(f))).onPolygonHover(f=>{el.style.cursor=f?'pointer':'grab'})
   .pathPoints('points').pathPointLat(p=>p[1]).pathPointLng(p=>p[0]).pathPointAlt((p,i,d)=>.009).pathColor('color').pathStroke('width').pathTransitionDuration(0)
   .width(el.clientWidth).height(el.clientHeight);
  const m=globeWorld.globeMaterial();m.color.setRGB(.75,.9,1.25);m.emissive.setRGB(.55,.6,.75);m.emissiveMap=m.map;
  globeWorld.onGlobeReady(()=>{const mt=globeWorld.globeMaterial();mt.emissiveMap=mt.map;if(mt.map)mt.map.anisotropy=8;mt.needsUpdate=true});
  globeWorld.pointOfView(regionViews[mapScope],0);
  globeWorld.renderer().setPixelRatio(Math.min(devicePixelRatio,1.5));const c=globeWorld.controls();c.enableDamping=true;c.dampingFactor=.12;
  // stop rendering while the globe is off screen or the tab is hidden
  let seen=true;const run=()=>seen&&!document.hidden?globeWorld.resumeAnimation():globeWorld.pauseAnimation();
  new IntersectionObserver(e=>{seen=e[0].isIntersecting;run()}).observe(el);document.addEventListener('visibilitychange',run);new ResizeObserver(resizeGlobe).observe(el);
  const zoom=k=>{const v=globeWorld.pointOfView();globeWorld.pointOfView({altitude:Math.min(4,Math.max(.3,v.altitude*k))},300)};
  $('ctlIn').onclick=()=>zoom(.75);$('ctlOut').onclick=()=>zoom(1.33);$('ctlGlobe').onclick=()=>setScope('all');$('ctlFocus').onclick=()=>globeWorld.pointOfView(regionViews[mapScope],900);
  $('ctlLayers').onclick=()=>{lightsOn=!lightsOn;globeWorld.globeMaterial().emissiveIntensity=lightsOn?1:0};
  await loadMap()}
 catch(e){$('mapStatus').textContent='3D globe error · '+e.message}}
document.querySelectorAll('[data-map]').forEach(b=>b.addEventListener('click',()=>setScope(b.dataset.map)));
document.getElementById('regionSelect').addEventListener('change',e=>setScope(e.target.value));
document.getElementById('mapRefresh').addEventListener('click',loadMap);
