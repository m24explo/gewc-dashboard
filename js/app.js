const queries={all:'(Ukraine OR Russia OR NATO OR Taiwan OR Israel OR Iran OR "South China Sea" OR missile OR drone OR "military escalation" OR "critical infrastructure")',ukraine:'(Ukraine OR Russia OR Crimea OR Donbas OR Black Sea)',nato:'(NATO OR "Article 5" OR "Eastern flank" OR "Baltic states" OR "military exercise" OR Europe)',middleeast:'(Israel OR Iran OR Lebanon OR Gaza OR "Red Sea" OR Yemen OR Syria)',taiwan:'(Taiwan OR "Taiwan Strait" OR "South China Sea" OR "People\'s Liberation Army")',energy:'("critical infrastructure" OR energy OR pipeline OR "undersea cable" OR power grid OR sabotage OR cyberattack)'};
const critical=/nuclear|declares war|invasion|missile strike|ballistic missile|chemical weapon|article 5|direct attack/i,high=/airstrike|drone attack|mobiliz|troops|military clash|explosion|sabotage|cyberattack|intercept|casualt|evacuat|emergency/i;let articles=[];const $=id=>document.getElementById(id);
function priority(a){return critical.test(a.title||'')?'critical':high.test(a.title||'')?'high':'standard'}function parseDate(d){const s=String(d||'').replace(/^(\d{4})(\d\d)(\d\d)T(\d\d)(\d\d)(\d\d)Z$/,'$1-$2-$3T$4:$5:$6Z');const t=Date.parse(s);return Number.isNaN(t)?0:t}
function fmt(d){const t=parseDate(d);return t?new Date(t).toLocaleString():'Time unavailable'}
function safeUrl(u){try{const p=new URL(u);return p.protocol==='https:'||p.protocol==='http:'?p.href:'#'}catch{return '#'}}function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function renderIntelPanels(list){
 const counts={critical:0,high:0,standard:0};list.forEach(a=>counts[priority(a)]++);
 $('criticalCount').textContent=counts.critical;$('highCount').textContent=counts.high;$('standardCount').textContent=counts.standard;
 $('threatScore').textContent=list.length;
 const ranked=[...list].sort((a,b)=>({critical:0,high:1,standard:2}[priority(a)]-{critical:0,high:1,standard:2}[priority(b)]));
 const recent=ranked.filter(a=>Date.now()-parseDate(a.seendate)<864e5);
 $('keyIncidents').innerHTML=recent.length?recent.slice(0,4).map(a=>'<div class="key-incident '+priority(a)+'"><i class="severity"></i><div><b>'+esc(a.title||'Untitled report')+'</b><small>'+esc(a.domain||'Source')+' · '+fmt(a.seendate)+'</small></div></div>').join(''):'<div class="muted">No matching reports in the current selection.</div>';
 $('eventTimeline').innerHTML=ranked.length?ranked.slice(0,5).map(a=>'<article class="timeline-event '+priority(a)+'"><time>'+esc(fmt(a.seendate))+'</time><b>'+esc(a.title||'Untitled report')+'</b><small>'+esc(a.domain||'SOURCE')+' · '+priority(a).toUpperCase()+'</small></article>').join(''):'<div class="timeline-empty">No reports available for the selected filters.</div>';
 $('timelineCount').textContent=ranked.length+' events · filtered feed';
}
function render(){const term=$('search').value.toLowerCase(),pf=$('priorityFilter').value;let list=articles.filter(a=>(!term||(a.title+' '+a.domain).toLowerCase().includes(term))&&(pf==='all'||priority(a)===pf));if($('sort').value==='newest')list.sort((a,b)=>parseDate(b.seendate)-parseDate(a.seendate));else list.sort((a,b)=>({critical:0,high:1,standard:2}[priority(a)]-{critical:0,high:1,standard:2}[priority(b)]));$('total').textContent=articles.length;$('priority').textContent=articles.filter(a=>priority(a)!=='standard').length;$('shown').textContent=list.length+' items';$('feed').innerHTML=list.length?list.map(a=>'<article class="feed-card"><div class="feed-top"><span class="tag '+priority(a)+'">'+priority(a).toUpperCase()+'</span><span class="tag">'+esc(String(a.domain||'SOURCE').toUpperCase())+'</span></div><h4><a href="'+esc(safeUrl(a.url))+'" target="_blank" rel="noopener">'+esc(a.title||'Untitled report')+'</a></h4><div class="meta"><span>'+fmt(a.seendate)+'</span><span>Open original report ↗</span></div></article>').join(''):'<div class="empty">No reports match these filters. Try another theme or search term.</div>';renderIntelPanels(list)}
async function refresh(){
 $('feedstatus').textContent='LOADING';$('feeddetail').textContent='Loading cached intelligence';$('queryStatus').textContent='Checking latest scheduled GDELT update…';
 try{
  const res=await fetch('./data/gdelt-feed.json?ts='+Date.now(),{cache:'no-store'});
  if(!res.ok)throw Error('Cached feed not ready (HTTP '+res.status+'). GitHub Actions may still be fetching the first update.');
  const data=await res.json();
  if(!Array.isArray(data.articles))throw Error('Cached feed has no article list');
  articles=data.articles.filter(a=>a.title&&a.url);
  const scope=$('region').value, terms={all:[],ukraine:['ukraine','russia','crimea','donbas','black sea'],nato:['nato','article 5','eastern flank','baltic','europe','russia'],middleeast:['israel','iran','lebanon','gaza','red sea','yemen','syria'],taiwan:['taiwan','taiwan strait','south china sea','china'],energy:['critical infrastructure','energy','pipeline','undersea cable','power grid','sabotage','cyber']};
  const wanted=terms[scope]||[];
  if(wanted.length)articles=articles.filter(a=>wanted.some(t=>(a.title+' '+(a.domain||'')).toLowerCase().includes(t)));
  $('feedstatus').textContent='CONNECTED';$('feedstatus').style.color='var(--green)';$('feeddetail').textContent=data.source||'Cached feed';$('updated').textContent=data.fetchedAt?new Date(data.fetchedAt).toLocaleTimeString():'Updated';$('queryStatus').textContent=(data.source||'Feed')+' · '+articles.length+' articles · cache updated '+(data.fetchedAt?fmt(data.fetchedAt):'recently');render();
 }catch(e){$('feedstatus').textContent='WAITING';$('feedstatus').style.color='var(--amber)';$('feeddetail').textContent='Feed cache unavailable';$('queryStatus').textContent='Feed update: '+e.message;$('feed').innerHTML='<div class="empty">The scheduled intelligence feed is not ready yet. The first GitHub Actions update runs after deployment; use the Actions tab to check “Refresh GEWC intelligence feed”.</div>'}
}
const channels={
 'UCknLrEdhRCp1aegoMqRaCZg':{name:'DW News · Germany',url:'https://www.youtube.com/@dwnews/live'},
 'UCQfwfsi5VrQ8yKZ-UWmAEFg':{name:'France 24 English · France',url:'https://www.youtube.com/@France24_en/live'},
 'UCNye-wNBqNL5ZzHSJj3l8Bg':{name:'Al Jazeera English · Qatar',url:'https://www.youtube.com/@aljazeeraenglish/live'},
 'UCoMdktPbSTixAyNGwb-UYkQ':{name:'Sky News · UK',url:'https://www.youtube.com/@SkyNews/live'},
 'UCSrZ3UV4jOidv8ppoVuvW9Q':{name:'Euronews English · Europe',url:'https://www.youtube.com/@euronews/live'},
 'UCSPEjw8F2nQDtmUKPFNF7_A':{name:'NHK World-Japan · Japan',url:'https://www.youtube.com/@NHKWORLDJAPAN/live'},
 'UCIALMKvObZNtJ6AmdCLP7Lg':{name:'Bloomberg Television · Business',url:'https://www.youtube.com/@markets/live'}
};
let channelIds=['UCknLrEdhRCp1aegoMqRaCZg'];
function renderChannels(){
 $('channelList').innerHTML=channelIds.map((id,i)=>{const ch=channels[id];return '<div class="channel-card"><div class="channel-card-head"><select aria-label="Select channel" data-channel-select="'+i+'">'+Object.entries(channels).map(([key,v])=>'<option value="'+key+'" '+(key===id?'selected':'')+'>'+esc(v.name)+'</option>').join('')+'</select><div class="channel-card-actions"><button data-channel-remove="'+i+'" title="Remove channel">✕</button></div></div><div class="live-frame"><iframe src="https://www.youtube-nocookie.com/embed/live_stream?channel='+id+'&autoplay=0" title="'+esc(ch.name)+' live stream" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div><div class="live-meta"><span>'+esc(ch.name)+'</span><a class="live-link" href="'+ch.url+'" target="_blank" rel="noopener">Open on YouTube ↗</a></div></div>'}).join('');
 document.querySelectorAll('[data-channel-select]').forEach(el=>el.addEventListener('change',()=>{channelIds[Number(el.dataset.channelSelect)]=el.value;renderChannels()}));
 document.querySelectorAll('[data-channel-remove]').forEach(el=>el.addEventListener('click',()=>{channelIds.splice(Number(el.dataset.channelRemove),1);renderChannels()}));
}
$('addChannel').addEventListener('click',()=>{if(channelIds.length>=7)return;channelIds.push($('channelAddSelect').value);renderChannels()});
renderChannels();
function setPanelRatio(mapPct,livePct){const grid=document.querySelector('.intel-top-grid');grid.style.setProperty('--map-fr',mapPct+'fr');grid.style.setProperty('--live-fr',livePct+'fr');grid.classList.remove('focus-map','focus-live');resizeGlobe()}
$('mapExpand').addEventListener('click',()=>{const grid=document.querySelector('.intel-top-grid');if(grid.classList.contains('focus-map'))setPanelRatio(68,32);else{grid.classList.remove('focus-live');grid.classList.add('focus-map');setTimeout(resizeGlobe,100)}});
$('liveExpand').addEventListener('click',()=>{const grid=document.querySelector('.intel-top-grid');if(grid.classList.contains('focus-live'))setPanelRatio(68,32);else{grid.classList.remove('focus-map');grid.classList.add('focus-live')}});
const splitter=$('panelSplitter');let resizing=false;
splitter.addEventListener('pointerdown',e=>{if(innerWidth<=800)return;resizing=true;splitter.classList.add('dragging');splitter.setPointerCapture(e.pointerId)});
splitter.addEventListener('pointermove',e=>{if(!resizing)return;const rect=document.querySelector('.intel-top-grid').getBoundingClientRect();const pct=Math.max(35,Math.min(80,((e.clientX-rect.left)/rect.width)*100));setPanelRatio(pct,100-pct)});
function stopResize(){resizing=false;splitter.classList.remove('dragging')}
splitter.addEventListener('pointerup',stopResize);splitter.addEventListener('pointercancel',stopResize);
splitter.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();const grid=document.querySelector('.intel-top-grid'),v=parseFloat(getComputedStyle(grid).getPropertyValue('--map-fr'))||68,n=Math.max(35,Math.min(80,v+(e.key==='ArrowRight'?3:-3)));setPanelRatio(n,100-n)}});

function clock(){$('clock').textContent=new Date().toISOString().slice(11,19)+' UTC'}$('refresh').addEventListener('click',refresh);['search','priorityFilter','sort'].forEach(id=>$(id).addEventListener(id==='search'?'input':'change',render));$('region').addEventListener('change',refresh);clock();setInterval(clock,1000);refresh();setInterval(refresh,300000);initMap().catch(()=>{});setInterval(()=>{if(globeWorld)loadMap()},300000);
