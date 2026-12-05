// Language switch, event timeline, missile/nuclear alert window
let lang='ro';try{lang=localStorage.getItem('gewcLang')||'ro'}catch{}
const T={ro:{feed:'FLUX DE INFORMAȚII',timeline:'CRONOLOGIE EVENIMENTE',now:'Acum',active:'Monitorizarea continuă',none:'Nu există evenimente recente.',alert:'ALERTĂ RACHETE / NUCLEAR',calm:'Nicio mențiune în ultimele 24h.',note:'Din titluri de știri. Nu este o alertă oficială.',nuclear:'NUCLEAR',missile:'RACHETE',open:'Deschide raportul ↗',missing:'Traducerea apare după rularea workflow-ului.',m:'min în urmă',h:'h în urmă',d:'zile în urmă'},
 en:{feed:'INTELLIGENCE FEED',timeline:'EVENT TIMELINE',now:'Now',active:'Monitoring continues',none:'No recent events.',alert:'MISSILE / NUCLEAR ALERT',calm:'No mentions in the last 24h.',note:'From news headlines. Not an official warning.',nuclear:'NUCLEAR',missile:'MISSILE',open:'Open original report ↗',missing:'',m:'min ago',h:'h ago',d:'days ago'}};
const L=k=>T[lang][k];
const title=a=>(lang==='ro'&&a.title_ro)||a.title||'';
function ago(a){const m=Math.max(0,Math.round((Date.now()-parseDate(a.seendate))/6e4));return m<60?m+' '+L('m'):m<1440?Math.round(m/60)+' '+L('h'):Math.round(m/1440)+' '+L('d')}
const link=(a,cls,inner)=>'<a class="'+cls+'" href="'+esc(safeUrl(a.url))+'" target="_blank" rel="noopener noreferrer">'+inner+'</a>';
let allNews=[];
function drawTimeline(){const items=(mapItems.length?mapItems:allNews).filter(a=>parseDate(a.seendate)&&priority(a)!=='standard').sort((a,b)=>parseDate(b.seendate)-parseDate(a.seendate)).slice(0,4).reverse();
 $('eventTimeline').innerHTML=items.length?items.map(a=>link(a,'tl '+priority(a),'<time>'+ago(a)+'</time><b>'+esc(title(a))+'</b><small>'+esc(a.domain||'')+'</small>')).join('')+'<div class="tl now"><time>'+L('now')+'</time><b>'+L('active')+'</b></div>':'<div class="timeline-empty">'+L('none')+'</div>';
 $('timelineCount').textContent=$('regionSelect').selectedOptions[0].textContent}
const nuclearRe=/\b(nuclear|atomic|radiation|warhead)\b/i,missileRe=/\b(missiles?|ballistic|rockets?|ICBM)\b/i;
function drawAlert(){const hits=allNews.filter(a=>Date.now()-parseDate(a.seendate)<864e5&&(nuclearRe.test(a.title)||missileRe.test(a.title))).sort((a,b)=>(nuclearRe.test(b.title)-nuclearRe.test(a.title))||parseDate(b.seendate)-parseDate(a.seendate));
 const box=$('alertBox');box.classList.toggle('hot',hits.length>0);$('alertTitle').textContent=L('alert')+(hits.length?' · '+hits.length:'');$('alertNote').textContent=L('note');
 $('alertList').innerHTML=hits.length?hits.slice(0,3).map(a=>link(a,'alert-item','<em>'+L(nuclearRe.test(a.title)?'nuclear':'missile')+'</em> '+esc(title(a))+' <small>'+ago(a)+'</small>')).join(''):'<div>'+L('calm')+'</div>'}
function applyLanguage(){document.documentElement.lang=lang;document.querySelectorAll('[data-lang]').forEach(b=>b.classList.toggle('active',b.dataset.lang===lang));
 $('feedTitle').textContent=L('feed');$('timelineTitle').textContent=L('timeline');
 $('langNote').textContent=lang==='ro'&&allNews.length&&!allNews.some(a=>a.title_ro)?L('missing'):'';
 if(articles.length)render();drawTimeline();drawAlert()}
document.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>{lang=b.dataset.lang;try{localStorage.setItem('gewcLang',lang)}catch{}applyLanguage()});
$('alertToggle').onclick=()=>$('alertBox').classList.toggle('min');
async function loadAlerts(){try{const r=await fetch('./data/gdelt-feed.json?ts='+Date.now(),{cache:'no-store'});allNews=(await r.json()).articles.filter(a=>a.title&&a.url);applyLanguage()}catch{$('alertList').textContent='—'}}
document.addEventListener('gewc:map',drawTimeline);
loadAlerts();setInterval(loadAlerts,300000);
