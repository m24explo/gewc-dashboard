// Region views, labels and headline filters for the Africa and Overview tabs.
// No country is coloured as "war"/"risk": there is no documented data source for that yet (see data/sources.json, docs/AUDIT.md).
const AFRICA=['Sudan','South Sudan','Democratic Republic of the Congo','Mali','Burkina Faso','Niger','Nigeria','Somalia','Somaliland','Ethiopia','Mozambique','Libya','Central African Republic'];
regionViews.africa={lat:-4,lng:18,altitude:1.15};regionViews.all={lat:22,lng:55,altitude:1.5};shift.africa=.14;
tabRe.africa=/africa|sudan|congo|\bM23\b|somali|shabaab|\bmali\b|burkina|\bniger(ia)?\b|sahel|ethiopia|tigray|mozambique|libya|boko haram/i;
regionCountries.africa=AFRICA;
labelSets.africa=['Sudan','South Sudan','Democratic Republic of the Congo','Mali','Burkina Faso','Niger','Nigeria','Somalia','Ethiopia','Mozambique','Libya','Central African Republic','Egypt','Algeria','Chad','South Africa'];
labelSets.all=['Russia','Ukraine','Iran','Israel','Yemen','Saudi Arabia','Taiwan','China','North Korea','Pakistan','Sudan','Democratic Republic of the Congo','Nigeria','Somalia','Ethiopia','United States','India','Türkiye'];
if(!labelSets.middleeast.includes('Iran'))labelSets.middleeast.push('Iran');
const conSummary=drawSummary;drawSummary=function(){if(!['africa','all','middleeast','taiwan'].includes(mapScope)){conSummary();return}
 const name={africa:'Africa',all:'Overview',middleeast:'Middle East',taiwan:'Indo-Pacific'}[mapScope],ro=lang==='ro';
 $('sumTitle').textContent=name+(ro?' – Rezumat':' – Summary');
 const rows=[(ro?'Titluri potrivite (cuvinte-cheie): ':'Matching headlines (keywords): ')+mapItems.length,ro?'Țările nu sunt colorate după nivel de conflict: nu există încă o sursă documentată.':'Countries are not coloured by conflict level: no documented source yet.'];
 $('sumRows').replaceChildren(...rows.map(t=>{const d=document.createElement('div');d.textContent=t;return d}));$('regionFlag').style.visibility='hidden'};
document.querySelector('[data-map="africa"]').addEventListener('click',()=>{aim();syncTab()});
if(globeWorld&&worldCountries.length)paint();
// Romanian headline keywords (HotNews.ro) so Romanian titles also match the tabs
(function(){const ro={ukraine:'ucraina|rusia|rus[iă]|kiev|zelenski|crimeea|moscova',nato:'nato|baltic|kaliningrad|polonia.{0,40}(rus|dron)|(rus|dron).{0,40}(polonia|rom[aâ]ni[aei]|estonia|letonia|lituania|finlanda)|rom[aâ]ni[aei].{0,40}(nato|rus|spa[țt]iu aerian)',middleeast:'iran|israel|gaza|liban|yemen|siria|irak|orientul mijlociu|hamas|houthi',taiwan:'taiwan|china|chinei|coreea',energy:'curent|energie|gaze|petrol|electric|avarie|blackout',africa:'africa|sudan|congo|somalia|nigeria|etiopia|libia|mali'};
 for(const k in ro)if(tabRe[k])tabRe[k]=new RegExp(tabRe[k].source+'|'+ro[k],'i')})();
