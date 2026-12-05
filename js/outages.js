// Power outage tab: own map coloured by news mentions (not measured grid data) + links to outage maps
const outRe=/blackout|power (cut|outage|failure)s?|without (power|electricity)|power grid|electricity (cut|outage|supply)|energy infrastructure/i;
const outLinks={'':[['Europa · powercut.io','https://powercut.io/'],['Lume · blackoutmap.net','https://blackoutmap.net/power']],
 Ukraine:[['Ukraine · alerts.energy (hartă și programări)','https://alerts.energy/en']],Romania:[['România · Rețele Electrice (doar zonele operatorului)','https://www.reteleelectrice.ro/en/outages/']]};
let outOpen=false;
const $id=id=>document.getElementById(id),SVG='http://www.w3.org/2000/svg';
function outItems(n){return headlineMentions(n,allNews.filter(a=>outRe.test(a.title)))}
function outDraw(){const sel=$id('outCountry'),pick=sel.value,svg=$id('outMap');
 if(sel.options.length<2)[...worldCountries].map(countryName).filter(n=>n!=='Crimea').sort().forEach(n=>sel.add(new Option(n,n)));
 let box=[-25,-72,75,40];svg.replaceChildren();
 worldCountries.forEach(f=>{const n=countryName(f),g=f.geometry,polys=g.type==='Polygon'?[g.coordinates]:g.coordinates,count=f.properties.occupied?0:outItems(n).length;
  const p=document.createElementNS(SVG,'path');p.setAttribute('d',polys.map(q=>'M'+q[0].map(c=>c[0]+' '+-c[1]).join('L')+'Z').join(''));
  p.setAttribute('fill',count>2?'#ff435d':count?'#ffb33f':'#15324d');if(n===pick)p.classList.add('picked');
  const t=document.createElementNS(SVG,'title');t.textContent=n+' · '+count+' știri despre pene de curent';p.append(t);p.onclick=()=>{if(!f.properties.occupied){sel.value=n;outDraw()}};svg.append(p);
  if(n===pick){const big=polys.reduce((a,b)=>b[0].length>a[0].length?b:a)[0],x=big.map(c=>c[0]),y=big.map(c=>-c[1]),w=Math.max(...x)-Math.min(...x),h=Math.max(...y)-Math.min(...y);box=[Math.min(...x)-w*.4-3,Math.min(...y)-h*.4-3,w*1.8+6,h*1.8+6]}});
 svg.setAttribute('viewBox',box.join(' '));
 const items=pick?outItems(pick):allNews.filter(a=>outRe.test(a.title));
 $id('outNews').innerHTML='<b>'+esc(pick||'Toate țările')+' · '+items.length+' știri despre pene de curent</b>'+(items.length?'<div class="country-reports">'+items.slice(0,8).map(a=>link(a,'',esc(title(a))+'<small>'+esc(a.domain||'')+' · '+ago(a)+'</small>')).join('')+'</div>':'<p>Nicio știre în fluxul curent. Asta nu înseamnă că nu există întreruperi.</p>');
 $id('outLinks').innerHTML=[...(outLinks[pick]||[]),...outLinks['']].map(([n,u])=>'<a href="'+u+'" target="_blank" rel="noopener noreferrer">'+esc(n)+' ↗</a>').join('')}
function outShow(on){if(on&&wxOpen)wxShow(false);outOpen=on;$id('outStage').hidden=!on;document.querySelector('.map-stage').hidden=on;$id('outTab').classList.toggle('active',on);
 document.querySelectorAll('[data-map]').forEach(b=>b.classList.toggle('active',!on&&b.dataset.map===mapScope));if(on){outDraw();$id('outFrame').src='https://edmro.maps.arcgis.com/apps/webappviewer/index.html?id=2cd727b1ddb84896a8cb6dc6245af3e5'}else $id('outFrame').removeAttribute('src')}
$id('outTab').addEventListener('click',()=>outShow(true));
$id('wxTab').addEventListener('click',()=>{if(outOpen){outShow(false);wxShow(true)}});
document.querySelectorAll('[data-map]').forEach(b=>b.addEventListener('click',()=>{if(outOpen)outShow(false)}));
$id('outCountry').addEventListener('change',outDraw);
$id('outDark').addEventListener('click',()=>$id('outFrame').classList.toggle('dark'));
