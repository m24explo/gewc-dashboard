// Weather tab: official Ventusky embed (animated air flow, temperature, precipitation)
const wxPos={all:'35;20;3',ukraine:'49;30;5',nato:'54;20;4',middleeast:'31;44;5',taiwan:'25;120;4',energy:'35;35;3'};
let wxLayer='wind-10m',wxOpen=false;
function wxLoad(){const u='https://www.ventusky.com/?p='+(wxPos[mapScope]||wxPos.all)+'&l='+wxLayer;const f=document.getElementById('wxFrame');f.replaceChildren();const a=document.createElement('a');a.className='ext';a.href=u;a.target='_blank';a.rel='noopener noreferrer';a.textContent='Deschide Ventusky pentru regiunea selectată ↗';const p=document.createElement('p');p.textContent='Harta meteo animată se deschide pe site-ul Ventusky (încorporarea a fost scoasă). Codul stratului ('+wxLayer+') nu a fost verificat.';f.append(p,a);document.querySelectorAll('[data-wx]').forEach(b=>b.classList.toggle('active',b.dataset.wx===wxLayer))}
function wxShow(on){wxOpen=on;document.getElementById('weatherStage').hidden=!on;document.querySelector('.map-stage').hidden=on;document.getElementById('wxTab').classList.toggle('active',on);
 document.querySelectorAll('[data-map]').forEach(b=>b.classList.toggle('active',!on&&b.dataset.map===mapScope));
 if(on)wxLoad()}
document.getElementById('wxTab').addEventListener('click',()=>wxShow(true));
document.querySelectorAll('[data-map]').forEach(b=>b.addEventListener('click',()=>{if(wxOpen)wxShow(false)}));
document.querySelectorAll('[data-wx]').forEach(b=>b.addEventListener('click',()=>{wxLayer=b.dataset.wx;wxLoad()}));
