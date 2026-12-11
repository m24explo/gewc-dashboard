// Transparency layer: keyword-match counts instead of risk scales, and the data-source registry panel.
(function(){
 // Alert window: counts of headlines containing missile/nuclear keywords. No scale, no risk level.
 const T={ro:{head:'Titluri: rachete / nucleare (24h)',note:'Număr de titluri care conțin cuvinte-cheie. Nu este evaluare de risc și nu este alertă oficială. În urgențe urmează RO-Alert și autoritățile.',m:'rachete',n:'nucleare',none:'Niciun titlu potrivit în acest tab.',zones:'Titluri'},
  en:{head:'Headlines: missiles / nuclear (24h)',note:'Count of headlines containing keywords. Not a risk assessment and not an official alert. In an emergency follow official alerts.',m:'missile',n:'nuclear',none:'No matching headline in this tab.',zones:'Headlines'}};
 drawAlert=function(){const S=T[lang],re=typeof tabRe!=='undefined'?tabRe[mapScope]:null;
  let day=allNews.filter(a=>Date.now()-parseDate(a.seendate)<864e5&&(!re||re.test(a.title))&&!accidentRe.test(a.title));
  if(mapScope==='nato')day=day.filter(a=>natoHitRe.test(a.title));
  const mh=day.filter(a=>missileRe.test(a.title)&&actionRe.test(a.title)),th=day.filter(a=>threatRe.test(a.title)&&actionRe.test(a.title)),hits=[...new Set([...mh,...th])];
  const n=hits.filter(a=>nuclearRe.test(a.title)).length;
  $('alertBox').classList.remove('hot');$('alertTitle').textContent=S.head;
  $('alertList').innerHTML='<div class="g-tab">'+esc($('regionSelect').selectedOptions[0].textContent)+'</div><div class="g-count">🚀 '+mh.length+' '+S.m+' · ☢ '+n+' '+S.n+'</div>'+(hits.length?hits.slice(0,3).map(a=>link(a,'alert-item',esc(title(a))+'<small>'+esc(a.domain||'')+' · '+ago(a)+'</small>')).join(''):'<div>'+S.none+'</div>');
  $('alertNote').textContent=S.note};
 drawAlert();
 // Source registry panel
 const cls={ok:'ok',failing:'bad',license_review:'rev',disabled:'rev'},lab={ok:'OK',failing:'FAILING',license_review:'LICENSE REVIEW',disabled:'DISABLED'};
 async function drawSources(){try{
  const [reg,feed]=await Promise.all([fetch('data/sources.json').then(r=>r.json()),fetch('data/gdelt-feed.json?ts='+Date.now(),{cache:'no-store'}).then(r=>r.json())]);
  const h=Object.fromEntries((feed.sources||[]).map(s=>[s.id,s]));
  const [st,,det]=feedHealth(feed);$('srcHealth').textContent=st+' · '+det;
  $('srcList').replaceChildren(...reg.sources.map(s=>{const x=h[s.id]||{},state=x.state||(s.enabled?'ok':'license_review');
   const row=document.createElement('div');row.className='src-row';
   const a=document.createElement('div'),b=document.createElement('div'),c=document.createElement('div');
   a.textContent=s.name;const sm=document.createElement('small');sm.textContent=s.status;a.append(sm);
   const badge=document.createElement('span');badge.className='st '+(cls[state]||'rev');badge.textContent=lab[state]||state.toUpperCase();b.append(badge);
   const last=document.createElement('small');last.textContent=x.last_success_at?'last success: '+fmt(x.last_success_at):(s.enabled?'no successful fetch recorded':'not fetched');b.append(last);
   c.textContent=s.enabled?s.attribution:'Disabled until terms are reviewed: '+(s.allowed_use||'');
   const l=document.createElement('small');l.textContent='License: '+s.license+' · ';if(s.terms_url){const t=document.createElement('a');t.href=s.terms_url;t.target='_blank';t.rel='noopener noreferrer';t.textContent='terms ↗';l.append(t)}c.append(l);
   row.append(a,b,c);return row}));
  $('srcNote').textContent='Reviewed '+reg.reviewed_at+'. Periodic collection, not live. Source status is separate from event confidence. Headlines belong to their publishers; GEWC links to the originals.';
 }catch(e){$('srcList').textContent='Source registry unavailable: '+e.message}}
 drawSources();setInterval(drawSources,300000);
})();
