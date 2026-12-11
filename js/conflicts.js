// Editorial conflict list, reviewed 6 Dec 2026. Not live data.
const WAR=['Iran','Israel','Palestine','Lebanon','Yemen','Saudi Arabia','Iraq','Syria','Sudan','South Sudan','Democratic Republic of the Congo','Mali','Burkina Faso','Niger','Nigeria','Somalia','Somaliland','Ethiopia','Mozambique','Libya','Central African Republic','Myanmar'];
const RISK=['Taiwan','North Korea','South Korea','Pakistan','Afghanistan','Kuwait','Bahrain','United Arab Emirates'];
const AFRICA=['Sudan','South Sudan','Democratic Republic of the Congo','Mali','Burkina Faso','Niger','Nigeria','Somalia','Somaliland','Ethiopia','Mozambique','Libya','Central African Republic'];
regionViews.africa={lat:-4,lng:18,altitude:1.15};regionViews.all={lat:22,lng:55,altitude:1.5};shift.africa=.14;
tabRe.africa=/africa|sudan|congo|\bM23\b|somali|shabaab|\bmali\b|burkina|\bniger(ia)?\b|sahel|ethiopia|tigray|mozambique|libya|boko haram/i;
regionCountries.africa=AFRICA;
labelSets.africa=['Sudan','South Sudan','Democratic Republic of the Congo','Mali','Burkina Faso','Niger','Nigeria','Somalia','Ethiopia','Mozambique','Libya','Central African Republic','Egypt','Algeria','Chad','South Africa'];
labelSets.all=['Russia','Ukraine','Iran','Israel','Yemen','Saudi Arabia','Taiwan','China','North Korea','Myanmar','Pakistan','Sudan','Democratic Republic of the Congo','Mali','Nigeria','Somalia','Ethiopia','Libya','United States','India','Türkiye'];
if(!labelSets.middleeast.includes('Iran'))labelSets.middleeast.push('Iran');
const warStyle={cap:'rgba(185,45,55,.42)',line:'#ee7b80',alt:.006},riskStyle={cap:'rgba(255,200,40,.45)',line:'#ffe27a',alt:.007};
const conStyle=styleOf;styleOf=function(f){const n=countryName(f);if(!inCyber()){
  if(WAR.includes(n)&&(mapScope==='all'||(mapScope==='middleeast'&&!AFRICA.includes(n))||(mapScope==='africa'&&AFRICA.includes(n))))return warStyle;
  if(RISK.includes(n)&&['all','taiwan','middleeast'].includes(mapScope))return riskStyle;
  if(mapScope==='africa')return{cap:'rgba(5,16,34,.05)',line:'rgba(175,220,255,.8)',alt:.004}}
 return conStyle(f)};
const conSummary=drawSummary;drawSummary=function(){if(!['africa','all','middleeast','taiwan'].includes(mapScope)){conSummary();return}
 const name={africa:'Africa',all:'Overview',middleeast:'Middle East',taiwan:'Indo-Pacific'}[mapScope],ro=lang==='ro';
 $('sumTitle').textContent=name+(ro?' – Rezumat':' – Summary');
 const rows=[(ro?'Roșu: conflict activ':'Red: active conflict'),(ro?'Galben: risc / tensiune':'Yellow: risk / tension'),(ro?'Titluri potrivite: ':'Matching headlines: ')+mapItems.length,ro?'Listă editorială, 6 dec. 2026':'Editorial list, 6 Dec 2026'];
 $('sumRows').replaceChildren(...rows.map(t=>{const d=document.createElement('div');d.textContent=t;return d}));$('regionFlag').style.visibility='hidden'};
document.querySelector('[data-map="africa"]').addEventListener('click',()=>{aim();syncTab()});
if(globeWorld&&worldCountries.length)paint();
// Romanian headline keywords (HotNews.ro) so Romanian titles also match the tabs
(function(){const ro={ukraine:'ucraina|rusia|rus[iă]|kiev|zelenski|crimeea|moscova',nato:'nato|baltic|kaliningrad|polonia.{0,40}(rus|dron)|(rus|dron).{0,40}(polonia|rom[aâ]ni[aei]|estonia|letonia|lituania|finlanda)|rom[aâ]ni[aei].{0,40}(nato|rus|spa[țt]iu aerian)',middleeast:'iran|israel|gaza|liban|yemen|siria|irak|orientul mijlociu|hamas|houthi',taiwan:'taiwan|china|chinei|coreea',energy:'curent|energie|gaze|petrol|electric|avarie|blackout',africa:'africa|sudan|congo|somalia|nigeria|etiopia|libia|mali'};
 for(const k in ro)if(tabRe[k])tabRe[k]=new RegExp(tabRe[k].source+'|'+ro[k],'i')})();
