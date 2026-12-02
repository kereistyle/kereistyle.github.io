/* 2026-12-02: «Ата-аналарға» бөлімінде тек бейне қалады; әкімші режимінде база жүктелгенін күтеміз */
S.parents=(S.parents||[]).filter(function(p){return p.drive});
function loadCol(col){if(!ok(S.gas))return Promise.resolve(false);return fetch(S.gas+(S.gas.indexOf('?')<0?'?':'&')+'action=news&col='+col).then(function(r){return r.json()}).then(function(d){if(d&&d.ok&&Array.isArray(d.items)&&d.col===col){REM[col]=d.items;return true}return false}).catch(function(){return false})}
admOn=function(){if(!ksCred)return;ADM=ksCred;ksOpen=false;view=-1;gview=-1;sp='';eview=-1;bview=-1;sview=-1;apage=0;tview=0;NMSG.news='';NMSG.parents='';render();var el=document.getElementById('news');if(el)el.scrollIntoView();
var need=['news','parents'].filter(function(c){return REM[c]===null});
Promise.all(need.map(loadCol)).then(function(){if(REM.news===null){NMSG.news='Жаңалықтар базасына қосылу мүмкін болмады. Бетті жаңартып, қайта кіріңіз.';renderKeep();return}
return seedCol('news').then(function(){if(REM.parents===null){NMSG.parents='«Ата-аналарға» базасына қосылу мүмкін болмады. Бетті жаңартып, қайта кіріңіз.';renderKeep();return}return seedCol('parents')})}).catch(function(){})};
render();
