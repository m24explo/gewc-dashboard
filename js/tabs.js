// One source of truth: the active map tab filters the feed and the webcam list
const tabRe={ukraine:/ukrain|russia|crimea|donbas|donetsk|kharkiv|kyiv|zaporizh|kherson|odes|kremlin|putin|zelensk|black sea|moscow/i,
 nato:/\bnato\b|article 5|eastern flank|baltic|estonia|latvia|lithuania|\bpol(and|ish)\b|romania|finland|kaliningrad|suwalki/i,
 middleeast:/israel|\biran|leban|gaza|red sea|yemen|houthi|syria|hezbollah|hamas|\biraq|saudi|palestin|west bank/i,
 taiwan:/taiwan|south china sea|\bchin(a|ese)\b|beijing|japan|korea|philippin|indo-pacific/i,
 energy:/infrastructure|\benergy\b|pipeline|undersea|subsea|power (grid|plant)|sabotage|cyber|refinery|oil tanker|blackout/i};
const W='https://www.skylinewebcams.com/',C=W+'en/webcam/',U=W+'webcam/ukraine/';
const camUA=[['Kyiv · Maidan',U+'kyiv-city-council/kyiv/maidan-square.html'],['Kyiv · panorama',U+'kyiv-city-council/kyiv/panorama.html'],['Odesa · Potemkin Stairs',U+'odessa/odessa/potemkin-stairs.html'],['Odesa · Derybasivska',U+'odessa/odessa/derybasivska-street.html'],['Mykolaiv',U+'mykolaiv-oblast/mykolaiv/mykolaiv.html'],['Sumy',U+'sumy-oblast/sumy/streets.html'],['Chernihiv',U+'chernihiv-oblast/chernihiv/krasna-square.html'],['YouTube · Intel Cams','https://www.youtube.com/@intelcamslive/streams']];
const cams={ukraine:camUA,
 nato:[['Poland',C+'poland.html'],['Romania',C+'romania.html'],['Finland',C+'finland.html']],
 middleeast:[['Jerusalem · panorama',C+'israel/jerusalem-district/jerusalem/panorama.html'],['Jerusalem · Western Wall',C+'israel/jerusalem-district/jerusalem/western-wall.html'],['Israel',C+'israel.html'],['Istanbul',C+'turkey/marmara/istanbul.html']],
 taiwan:[['Taipei',C+'taiwan/new-taipei-city/taipei-city/taipei-city.html'],['Taiwan',C+'taiwan.html'],['Japan',C+'japan.html'],['South Korea',C+'south-korea.html'],['Philippines',C+'philippines.html']],
 energy:[['Istanbul · Bosphorus region',C+'turkey/marmara/istanbul.html'],['Webcams · world',C+'.'.slice(1)]]};
cams.energy=[['Istanbul',C+'turkey/marmara/istanbul.html'],['All countries',W+'en/webcam.html']];
cams.all=[['All countries',W+'en/webcam.html'],camUA[0],cams.middleeast[0],cams.taiwan[0]];
function drawCams(){const list=cams[mapScope]||cams.all,html=list.map(([n,u])=>'<a href="'+u+'" target="_blank" rel="noopener noreferrer"><i></i>'+esc(n)+' ↗</a>').join('');
 $('camSide').innerHTML=html;$('camGrid').innerHTML=html;$('camScope').textContent=$('regionSelect').selectedOptions[0].textContent}
let tabShown=null;
function syncTab(){if(tabShown===mapScope)return;tabShown=mapScope;$('region').value=mapScope;drawCams();render();drawAlert()}
document.addEventListener('gewc:map',syncTab);
document.querySelectorAll('[data-map]').forEach(b=>b.addEventListener('click',syncTab));
$('regionSelect').addEventListener('change',syncTab);
$('region').addEventListener('change',()=>{if($('region').value!==mapScope)setScope($('region').value);syncTab()});
syncTab();
