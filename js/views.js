// Left menu drives the whole page: map stage, feed, timeline, indicators, alerts and guides
const V=[
 {id:'home',i:'⌂',ro:'Tablou principal',en:'Dashboard',map:'ukraine'},
 {id:'geo',i:'◎',ro:'Geopolitică și conflicte',en:'Geopolitics & conflicts',map:'ukraine'},
 {id:'cyber',i:'⛨',ro:'Securitate cibernetică',en:'Cybersecurity',re:/cyber|hack|ransomware|malware|ddos|phishing|data breach/i},
 {id:'net',i:'⌁',ro:'Internet și rețele mobile',en:'Internet & mobile',re:/internet (outage|blackout|disrupt)|telecom|mobile network|\b[45]G\b|undersea cable|subsea cable|starlink/i},
 {id:'power',i:'⚡',ro:'Energie și pene de curent',en:'Energy & outages',stage:'outage',re:/blackout|power (cut|outage|failure|grid|plant)|electricity|\benergy\b|pipeline|refinery/i},
 {id:'weather',i:'☁',ro:'Meteo și climă',en:'Weather & climate',stage:'weather',re:/storm|flood|heatwave|hurricane|typhoon|cyclone|snow|drought|climate|weather/i},
 {id:'disaster',i:'△',ro:'Dezastre naturale',en:'Natural disasters',re:/earthquake|quake|tsunami|volcan|wildfire|landslide|flood/i},
 {id:'health',i:'✚',ro:'Sănătate',en:'Health',re:/outbreak|epidemic|pandemic|virus|disease|\bWHO\b|ebola|measles|influenza/},
 {id:'cams',i:'◉',ro:'Webcam-uri live',en:'Live webcams',map:'ukraine',goto:'camPanel'},
 {id:'media',i:'▷',ro:'Fluxuri media',en:'Media streams',map:'ukraine',goto:'livePanel'},
 {id:'guides',i:'☂',ro:'Ghiduri de urgență',en:'Emergency guides',stage:'guides'}];
V.find(v=>v.id==='health').re=/outbreak|epidemic|pandemic|\bvirus|disease|World Health|ebola|measles|influenza/i;
const guides={ro:[['⚡ Pană de curent',['Folosește lanterne, nu lumânări lângă materiale inflamabile.','Scoate din priză aparatele sensibile.','Economisește bateria telefonului; ține un radio cu baterii.','Nu folosi generatorul sau grătarul în interior.']],
 ['☢ Risc nuclear / radiologic',['Intră într-o clădire, cât mai spre centru sau la subsol.','Închide ferestrele, ușile și ventilația.','Ascultă radioul și anunțurile autorităților.','Nu lua pastile de iod fără indicația autorităților.']],
 ['〰 Cutremur',['În timpul seismului: la pământ, adăpostește-te, ține-te.','Stai departe de ferestre și nu folosi liftul.','După: verifică scurgerile de gaz și fii atent la replici.']],
 ['🔥 Incendiu',['Ieși imediat și sună la 112.','Mergi aplecat dacă este fum.','Nu te întoarce după bunuri.']],
 ['🎒 Trusă de urgență (72h)',['Apă și alimente neperisabile.','Medicamente, trusă de prim ajutor.','Lanternă, radio, baterii, baterie externă.','Copii ale actelor și puțin numerar.']]],
 en:[['⚡ Power outage',['Use torches, keep candles away from flammables.','Unplug sensitive devices.','Save phone battery; keep a battery radio.','Never run a generator or grill indoors.']],
 ['☢ Nuclear / radiological',['Get inside a building, towards the centre or basement.','Close windows, doors and ventilation.','Follow radio and official announcements.','Take iodine tablets only if authorities say so.']],
 ['〰 Earthquake',['Drop, cover and hold on.','Stay away from windows; no lifts.','Afterwards check for gas leaks and expect aftershocks.']],
 ['🔥 Fire',['Get out and call 112.','Stay low in smoke.','Do not go back for belongings.']],
 ['🎒 72h kit',['Water and non-perishable food.','Medicines and first aid kit.','Torch, radio, batteries, power bank.','Document copies and some cash.']]]};
let view=V[0];const el=id=>document.getElementById(id);
const dayNews=re=>allNews.filter(a=>Date.now()-parseDate(a.seendate)<864e5&&(!re||re.test(a.title)));
const reOf=v=>v.re||(v.id==='geo'?/war|military|missile|strike|troops|nato|army|drone/i:null);
function drawNav(){document.querySelector('.side-nav').innerHTML=V.map(v=>'<button data-view="'+v.id+'" class="'+(v===view?'active':'')+'"><span>'+v.i+'</span>'+v[lang]+'</button>').join('')}
function drawPanels(){const ro=lang==='ro';
 el('kpis').innerHTML=V.filter(v=>reOf(v)).map(v=>{const n=dayNews(reOf(v)).length;return '<button data-view="'+v.id+'" class="kpi'+(v===view?' active':'')+'"><span>'+v.i+'</span><small>'+v[lang]+'</small><strong>'+(allNews.length?n:'—')+'</strong><em>'+(ro?'știri / 24h':'headlines / 24h')+'</em></button>'}).join('');
 const top=dayNews(reOf(view)||(view.map&&tabRe[mapScope])).filter(a=>priority(a)!=='standard').sort((a,b)=>(priority(b)==='critical')-(priority(a)==='critical')||parseDate(b.seendate)-parseDate(a.seendate)).slice(0,5);
 el('viewTitle').textContent=view[lang];
 el('viewAlerts').innerHTML=top.length?top.map(a=>link(a,'va '+priority(a),'<b>'+esc(title(a))+'</b><small>'+esc(a.domain||'')+' · '+ago(a)+'</small>')).join(''):'<div class="muted">'+(ro?'Niciun titlu prioritar în ultimele 24h pentru această secțiune. Asta nu garantează lipsa riscului.':'No priority headlines in 24h. This does not guarantee there is no risk.')+'</div>';
 el('viewHead').textContent=ro?'TITLURI PRIORITARE (24H)':'PRIORITY HEADLINES (24H)';
 el('viewNote').textContent=ro?'Numărători de titluri din fluxul curent. Date din surse dedicate: în așteptare.':'Headline counts from the current feed. Dedicated data sources: pending.';
 el('guideStage').innerHTML='<div class="guide-grid">'+guides[lang].map(([t,l])=>'<article><h4>'+t+'</h4><ul>'+l.map(x=>'<li>'+x+'</li>').join('')+'</ul></article>').join('')+'</div><p class="map-foot">'+(ro?'Sfaturi generale. Urmează RO-Alert și autoritățile. Urgențe: 112.':'General advice. Follow official alerts. Emergencies: 112.')+'</p>'}
function setView(id){const v=V.find(x=>x.id===id);if(!v)return;view=v;
 if(wxOpen)wxShow(false);if(outOpen)outShow(false);
 tabRe.all=v.map?null:reOf(v);const scope=v.map||'all';
 document.body.dataset.view=v.id;document.body.classList.toggle('topic',!v.map);
 setScope(scope);tabShown=null;syncTab();loadMap();
 const guide=v.stage==='guides';el('guideStage').hidden=!guide;document.querySelector('.map-stage').hidden=guide;
 if(v.stage==='weather')wxShow(true);if(v.stage==='outage')outShow(true);
 drawNav();drawPanels();drawTimeline();
 (el(v.goto||'overview')).scrollIntoView({behavior:'smooth'})}
document.addEventListener('click',e=>{const b=e.target.closest('[data-view]');if(b&&b!==document.body){setView(b.dataset.view);return}
 // map tabs belong to the conflict views: leave topic or guide mode
 if(e.target.closest('[data-map]')){tabRe.all=null;el('guideStage').hidden=true;if(!view.map){view=V[1];delete document.body.dataset.view;document.body.classList.remove('topic');tabShown=null;syncTab();loadMap()}drawNav();drawPanels()}
 if(e.target.closest('[data-lang]')){drawNav();drawPanels();if(outOpen)outDraw()}});
document.addEventListener('gewc:map',drawPanels);
const baseApply=applyLanguage;applyLanguage=function(){baseApply();drawNav();drawPanels()};
drawNav();drawPanels();

// nPerf: link only; their terms require written permission to reuse maps or data
const baseDraw=drawPanels;drawPanels=function(){baseDraw();if(view.id!=='net')return;
 const a=document.createElement('a');a.className='ext';a.target='_blank';a.rel='noopener noreferrer';
 a.href='https://www.nperf.com/ro/map/RO/-/171617.Vodafone-Mobile/signal?ll=45.52944081525669&lg=25.1092529296875&zoom=7';
 a.textContent=lang==='ro'?'Hartă de acoperire mobilă Vodafone România pe nPerf ↗':'Vodafone Romania mobile coverage map on nPerf ↗';
 el('viewNote').append(document.createElement('br'),a)};
document.removeEventListener('gewc:map',baseDraw);document.addEventListener('gewc:map',drawPanels);drawPanels();
