/* ===== Голланд тесті ===== */
var tview=0,tq=0,tans=[],tinfo={n:'',c:'',s:'',city:'Астана',sch:'',oth:'',g:'',l:'',ok:false},tres=null,tsent='',ksOpen=false,ksData=null,ksErr='',ksBusy=false;
var HT={
R:{n:'Практик',d:'Қолмен, техникамен және нақты заттармен жұмыс істегенді ұнатасың. Нәтижесі көзге көрінетін іске бейімсің: жасау, жөндеу, құрастыру, басқару.',ex:'инженер, құрылысшы, механик, электрик, ұшқыш, агроном',dirs:[2,0]},
I:{n:'Зерттеуші',d:'Ойлануды, талдауды және себебін іздегенді ұнатасың. Ғылым, есеп, тәжірибе саған қызық. Күрделі сұраққа өз бетіңше жауап таба аласың.',ex:'бағдарламашы, дәрігер, ғалым, химик, биолог, аналитик',dirs:[0,1]},
A:{n:'Шығармашыл',d:'Қиял мен өзіндік көзқарасың күшті. Сурет, музыка, сөз, бейне арқылы ойыңды жеткізгенді ұнатасың. Қатаң ережеден гөрі еркіндікті қалайсың.',ex:'дизайнер, журналист, сәулетші, актер, музыкант, режиссер',dirs:[5]},
S:{n:'Әлеуметтік',d:'Адамдармен араласып, оларға көмектескенді ұнатасың. Түсіндіре аласың, тыңдай аласың, басқалардың көңіл күйін сезесің.',ex:'мұғалім, психолог, мейіргер, дәрігер, әлеуметтік қызметкер',dirs:[3,1]},
E:{n:'Кәсіпкер',d:'Көшбасшы болғанды, шешім қабылдағанды және адамдарды соңыңнан ертуді ұнатасың. Бәсекені, жаңа жобаны, нәтижеге жетуді жақсы көресің.',ex:'менеджер, заңгер, кәсіпкер, дипломат, маркетолог',dirs:[4]},
C:{n:'Жүйелеуші',d:'Тәртіпті, нақтылықты және анық ережені ұнатасың. Құжатпен, сандармен, деректермен мұқият жұмыс істей аласың.',ex:'бухгалтер, экономист, аудитор, логист, деректер маманы',dirs:[0,4]}};
var HQ=[
['R','Велосипедті не үйдегі техниканы өзім жөндеу'],['I','Химиядан не физикадан тәжірибе жасау'],['A','Сурет салу не дизайн ойлап табу'],['S','Сыныптасыма түсінбеген тақырыпты түсіндіру'],['E','Сынып жиналысын не топ жұмысын басқару'],['C','Құжаттарды ретке келтіріп, папкаларға жинау'],
['R','Ағаштан не металдан бір зат жасау'],['I','Күрделі математикалық есепті шешу'],['A','Өлең, әңгіме не мақала жазу'],['S','Досыма қиын жағдайда кеңес беру'],['E','Өз ісімді (бизнес) ашу'],['C','Кесте (Excel) толтырып, есеп жүргізу'],
['R','Көлік не арнайы техника жүргізу'],['I','Ғылыми кітап не мақала оқу'],['A','Музыкалық аспапта ойнау не ән айту'],['S','Науқас не қарт адамдарға көмектесу'],['E','Адамдарды өз идеяма сендіру'],['C','Мәтіннен қатені мұқият іздеп тексеру'],
['R','Электр құрылғыларын жинап, сымдарын жалғау'],['I','Адам ағзасының қалай жұмыс істейтінін зерттеу'],['A','Сахнада өнер көрсету, рөл ойнау'],['S','Кіші балаларға ойын ұйымдастыру'],['E','Бір затты сатып не жарнамалап көру'],['C','Күн тәртібі мен жоспарды нақты сақтау'],
['R','Құрылыс жұмысына қатысып, бір нәрсе салу'],['I','Бір құбылыстың себебін іздеп, талдау жасау'],['A','Бейне түсіріп, монтаждау'],['S','Волонтерлік жобаға қатысу'],['E','Іс-шара ұйымдастырып, міндеттерді бөлу'],['C','Кіріс пен шығысты есептеп отыру'],
['R','Құралдармен (балға, кілт, бұрағыш) жұмыс істеу'],['I','Микроскоппен не телескоппен бақылау жүргізу'],['A','Бөлменің не киімнің дизайнын ойлап табу'],['S','Ренжіскен адамдарды татуластыру'],['E','Пікірталаста топ атынан сөйлеу'],['C','Деректерді жүйелеп, тізімге енгізу'],
['R','Бақшада не далада қол еңбегімен жұмыс істеу'],['I','Компьютерлік бағдарлама не алгоритм құрастыру'],['A','Би билеу не қойылым дайындау'],['S','Жаңа оқушыға сыныпқа бейімделуге көмектесу'],['E','Келіссөз жүргізіп, тиімді шешімге келу'],['C','Нұсқаулық бойынша жұмысты нақты орындау']];
var HMAX=14,HORD=['R','I','A','S','E','C'];
function hScore(){var sc={R:0,I:0,A:0,S:0,E:0,C:0};HQ.forEach(function(q,i){sc[q[0]]+=(tans[i]||0)});
var ord=HORD.slice().sort(function(a,b){return sc[b]-sc[a]||HORD.indexOf(a)-HORD.indexOf(b)});return {sc:sc,ord:ord,code:ord.slice(0,3).join('')}}
function testPage(){var h='<section class="detail tst"><div class="wrap">';
if(tview===1){h+='<button class="btn alt back" id="tback">← Басты бет</button><h2 style="margin-top:22px">Голланд тесті</h2><p class="lead">Кәсіптік бейімділікті анықтайтын тест. 42 сұрақ, шамамен 7 минут. Әр әрекетке қаншалықты ұнайтынын белгіле. Дұрыс не бұрыс жауап жоқ, ойланбай, бірінші ойыңа келгенін таңда.</p>';
if(edit)h+='<div class="card" style="margin-bottom:18px"><b>Нәтижелер жіберілетін Google кестесінің сілтемесі (Apps Script):</b><p class="edrow" style="margin-top:6px">'+T('gas')+'</p></div>';
var opt=function(v,cur,lab){return '<option value="'+escA(v)+'"'+(v===cur?' selected':'')+'>'+esc(lab||v)+'</option>'},isA=tinfo.city==='Астана';
h+='<div class="tform"><label>Аты-жөнің<input id="tn" autocomplete="name" maxlength="80" value="'+escA(tinfo.n)+'" placeholder="Мысалы: Айгерім Серікова"></label>'+
'<label>Қалаң<select id="tcity">'+CITIES.map(function(c){return opt(c,tinfo.city)}).join('')+opt('Басқа',tinfo.city,'Басқа елді мекен')+'</select></label>'+
'<label id="tschw"'+(isA?'':' hidden')+'>Мектебің<select id="tsch"><option value="">Мектебіңді таңда…</option>'+(S.schools||[]).map(function(s){return opt(s,tinfo.sch)}).join('')+opt('__other',tinfo.sch,'Менің мектебім тізімде жоқ')+'</select></label>'+
'<label id="tothw"'+(isA&&tinfo.sch!=='__other'?' hidden':'')+'>'+(isA?'Мектебіңнің атауы':'Мектебің')+'<input id="toth" maxlength="120" value="'+escA(tinfo.oth)+'" placeholder="Мысалы: №5 мектеп-гимназия"></label>'+
'<div class="trow"><label>Сыныбың<select id="tg"><option value="">Сынып</option>'+GRL.map(function(g){return opt(g,tinfo.g,g+'-сынып')}).join('')+'</select></label><label>Әрпі<select id="tl"><option value="">Әріп</option>'+LTR.map(function(l){return opt(l,tinfo.l)}).join('')+'</select></label></div>'+
'<label class="tchk"><input type="checkbox" id="tok"'+(tinfo.ok?' checked':'')+'><span>Аты-жөнім мен нәтижемнің мектеп профориентологына берілуіне келісемін.</span></label>'+
'<p class="terr" id="terr" hidden></p><button class="btn" id="tstart">Тестті бастау →</button></div>'}
else if(tview===2){var q=HQ[tq],pc=Math.round(tq/HQ.length*100);
h+='<div class="tprog"><span style="width:'+pc+'%"></span></div><p class="tnum">'+(tq+1)+' / '+HQ.length+'</p><p class="tq">'+esc(q[1])+'</p><div class="tbtns">'+
'<button class="tb" data-ta="2"'+(tans[tq]===2?' aria-pressed="true"':'')+'>Ұнайды</button><button class="tb" data-ta="1"'+(tans[tq]===1?' aria-pressed="true"':'')+'>Білмеймін</button><button class="tb" data-ta="0"'+(tans[tq]===0?' aria-pressed="true"':'')+'>Ұнамайды</button></div>'+
'<button class="btn alt back" id="tprev" style="margin-top:22px">'+(tq?'← Алдыңғы сұрақ':'← Мәліметтерге оралу')+'</button>'}
else if(tview===3&&tres){var r=tres,t1=HT[r.ord[0]];
h+='<p class="who" style="margin:0">Голланд тесті нәтижесі</p><h2 style="margin-top:6px">'+esc(tinfo.n)+'</h2><p class="lead" style="margin-bottom:22px">'+esc(tinfo.c)+' · '+esc(tinfo.s)+(tinfo.city&&tinfo.city!=='Басқа'?' · '+esc(tinfo.city):'')+'</p>'+
'<div class="tcode"><span>Сенің кодың</span><b>'+r.code+'</b><small>'+r.ord.slice(0,3).map(function(k){return HT[k].n}).join(' · ')+'</small></div><div class="tbars">';
r.ord.forEach(function(k){var v=r.sc[k],pc=Math.round(v/HMAX*100);h+='<div class="tbar"><span class="tbl">'+HT[k].n+'</span><span class="tbt"><i style="width:'+pc+'%"></i></span><span class="tbv">'+pc+'%</span></div>'});
h+='</div><div class="dsec"><h3>Саған ең жақын тип: '+t1.n+'</h3><p style="max-width:46em">'+t1.d+'</p><p class="sub" style="margin-top:10px"><b>Мысал кәсіптер:</b> '+t1.ex+'.</p></div>';
var t2=HT[r.ord[1]];h+='<div class="dsec" style="margin-top:24px"><h3 style="font-size:18px">Екінші тип: '+t2.n+'</h3><p style="max-width:46em;color:var(--mut)">'+t2.d+'</p></div>';
var ds=[];r.ord.slice(0,2).forEach(function(k){HT[k].dirs.forEach(function(x){if(ds.indexOf(x)<0&&S.dirs[x])ds.push(x)})});
h+='<div class="dsec"><h3>Саған сай бағыттар</h3><p class="sub">Бағытты ашып, ішіндегі мамандықтармен таныс.</p><div class="chips">';
ds.forEach(function(x){h+='<button class="chipbtn" data-topen="'+x+'">'+esc(S.dirs[x].t)+' <b>→</b></button>'});
h+='</div></div><div class="tact"><button class="btn" id="tdl">Нәтижені жүктеу (сурет)</button><button class="btn alt" id="tagain">Қайта тапсыру</button></div>'+(tsent?'<p class="sub" style="margin-top:12px">'+tsent+'</p>':'')+
'<p class="sub" style="margin-top:18px">Тест нәтижесі — бағдар ғана, үкім емес. Нақты таңдау жасамас бұрын профориентологпен ақылдас.</p>'}
return h+'</div></section>'}
function hSend(){if(!ok(S.gas)){tsent='';return}var r=tres;
try{fetch(S.gas,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({name:tinfo.n,cls:tinfo.c,school:tinfo.s,city:tinfo.city==='Басқа'?'Басқа':tinfo.city,code:r.code,scores:r.sc})}).then(function(){tsent='Нәтижең профориентологқа жіберілді.';if(tview===3)render()}).catch(function(){tsent='Нәтижені жіберу мүмкін болмады. Интернетті тексеріп, қайта тапсырып көр.';if(tview===3)render()})}catch(e){}}
function wrapTxt(c,s,x,y,w,lh){var ws=s.split(' '),l='';ws.forEach(function(wd){var t=l?l+' '+wd:wd;if(c.measureText(t).width>w&&l){c.fillText(l,x,y);y+=lh;l=wd}else l=t});if(l){c.fillText(l,x,y);y+=lh}return y}
function hImage(){var r=tres,W=1080,H=1500,cv=document.createElement('canvas');cv.width=W;cv.height=H;var c=cv.getContext('2d'),F='Inter,Arial,sans-serif',M='Inter,Arial,sans-serif';
c.fillStyle='#fbf7f0';c.fillRect(0,0,W,H);c.fillStyle='#1b1f3a';c.fillRect(0,0,W,300);
c.font='800 64px '+M;c.fillStyle='#f4f2ec';c.fillText('Керей',70,120);var kw=c.measureText('Керей ').width;c.fillStyle='#ff7350';c.fillText('Style',70+kw,120);
c.font='600 34px '+F;c.fillStyle='#d6d9ea';c.fillText('Голланд тесті нәтижесі',70,180);
c.font='400 28px '+F;c.fillStyle='#b8bdd6';var dt=new Date();c.fillText(('0'+dt.getDate()).slice(-2)+'.'+('0'+(dt.getMonth()+1)).slice(-2)+'.'+dt.getFullYear()+' · kereistyle.org',70,240);
c.fillStyle='#1b1f3a';c.font='800 50px '+M;var y=wrapTxt(c,tinfo.n,70,390,940,60);c.font='400 30px '+F;c.fillStyle='#5b6078';y=wrapTxt(c,tinfo.c+' · '+tinfo.s,70,y+4,940,40);
y+=30;c.fillStyle='#1b1f3a';c.beginPath();c.roundRect?c.roundRect(70,y,940,170,24):c.rect(70,y,940,170);c.fill();
c.fillStyle='#b8bdd6';c.font='600 28px '+F;c.fillText('Код',110,y+62);c.fillStyle='#ff8a66';c.font='800 92px '+M;c.fillText(r.code,110,y+145);
c.fillStyle='#f4f2ec';c.font='600 30px '+F;c.fillText(r.ord.slice(0,3).map(function(k){return HT[k].n}).join(' · '),400,y+100);
y+=230;r.ord.forEach(function(k){var pc=Math.round(r.sc[k]/HMAX*100);c.fillStyle='#1b1f3a';c.font='600 30px '+F;c.fillText(HT[k].n,70,y+30);
c.fillStyle='#eee3d2';c.fillRect(330,y+8,560,28);c.fillStyle=k===r.ord[0]?'#f0532c':'#0f9d8a';if(pc)c.fillRect(330,y+8,560*pc/100,28);c.fillStyle='#1b1f3a';c.font='700 28px '+F;c.fillText(pc+'%',910,y+32);y+=62});
y+=30;c.fillStyle='#f0532c';c.font='800 36px '+M;c.fillText('Ең жақын тип: '+HT[r.ord[0]].n,70,y);y+=50;c.fillStyle='#1b1f3a';c.font='400 30px '+F;y=wrapTxt(c,HT[r.ord[0]].d,70,y,940,42);
y+=10;c.fillStyle='#5b6078';y=wrapTxt(c,'Мысал кәсіптер: '+HT[r.ord[0]].ex+'.',70,y,940,42);
c.fillStyle='#1b1f3a';c.fillRect(0,H-90,W,90);c.fillStyle='#ff7350';c.font='700 30px '+F;c.textAlign='center';c.fillText('kereistyle.org',W/2,H-35);c.textAlign='left';
return cv}
function hDownload(){var go=function(){var cv=hImage(),nm='Kerey-Style-Golland-natizhe.png';
cv.toBlob(function(b){if(!b){openLb(cv.toDataURL('image/png'));return}var u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=nm;document.body.appendChild(a);a.click();setTimeout(function(){a.remove();URL.revokeObjectURL(u)},4000)},'image/png')};
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(go);else go()}
function bindTest(){
var tb=document.getElementById('tback');if(tb)tb.onclick=function(){tview=0;render();window.scrollTo(0,0)};
var tcity=document.getElementById('tcity'),tsch=document.getElementById('tsch');
var tog=function(){var a=tcity.value==='Астана';document.getElementById('tschw').hidden=!a;var o=document.getElementById('tothw');o.hidden=a&&tsch.value!=='__other';o.firstChild.textContent=a?'Мектебіңнің атауы':'Мектебің'};
if(tcity){tcity.onchange=tog;tsch.onchange=tog}
var st=document.getElementById('tstart');if(st)st.onclick=function(){var v=function(id){return document.getElementById(id).value.trim()},n=v('tn'),city=v('tcity'),sch=v('tsch'),oth=v('toth'),g=v('tg'),l=v('tl'),okk=document.getElementById('tok').checked,er=document.getElementById('terr');
var s=city==='Астана'&&sch&&sch!=='__other'?sch:oth;
tinfo={n:n,c:g&&l?g+l:'',s:s,city:city,sch:sch,oth:oth,g:g,l:l,ok:okk};var m=n.length<3?'Аты-жөніңді толық жаз.':!s?(city==='Астана'&&sch!=='__other'?'Мектебіңді тізімнен таңда.':'Мектебіңнің атауын жаз.'):!g?'Сыныбыңды таңда.':!l?'Сыныбыңның әрпін таңда.':!okk?'Жалғастыру үшін келісім белгісін қой.':'';
if(m){er.textContent=m;er.hidden=false;return}if(tans.length!==HQ.length){tans=[];tq=0}tview=2;render();window.scrollTo(0,0)};
app.querySelectorAll('[data-ta]').forEach(function(b){b.onclick=function(){tans[tq]=+b.dataset.ta;if(tq<HQ.length-1){tq++;render()}else{tres=hScore();tsent=ok(S.gas)?'Нәтиже жіберіліп жатыр…':'';tview=3;render();window.scrollTo(0,0);hSend()}}});
var tp=document.getElementById('tprev');if(tp)tp.onclick=function(){if(tq>0){tq--;render()}else{tview=1;render()}};
var dl=document.getElementById('tdl');if(dl)dl.onclick=hDownload;
var ag=document.getElementById('tagain');if(ag)ag.onclick=function(){tans=[];tq=0;tres=null;tsent='';tview=1;render();window.scrollTo(0,0)};
app.querySelectorAll('[data-topen]').forEach(function(b){b.onclick=function(){tview=0;view=+b.dataset.topen;render();window.scrollTo(0,0)}});
app.querySelectorAll('[data-test]').forEach(function(b){b.onclick=function(){view=-1;gview=-1;sp='';eview=-1;bview=-1;sview=-1;apage=0;tview=tres?3:1;render();window.scrollTo(0,0)}});
/* KS */
var ks=document.getElementById('ksbtn');if(ks)ks.onclick=function(){ksOpen=true;ksErr='';render()};
var kx=document.getElementById('ksx');if(kx)kx.onclick=function(){ksOpen=false;render()};
var kg=document.getElementById('ksgo');if(kg)kg.onclick=ksLogin;
var kp=document.getElementById('kspass');if(kp)kp.onkeydown=function(e){if(e.key==='Enter')ksLogin()};
var kc=document.getElementById('kscsv');if(kc)kc.onclick=function(){ksCsv()};app.querySelectorAll('[data-kscsv]').forEach(function(b){b.onclick=function(){var g=KSG[+b.dataset.kscsv];if(g)ksCsv(g.r,g.n)}});
var ko=document.getElementById('ksout');if(ko)ko.onclick=function(){ksData=null;ksCred=null;ADM=null;render()};var kn=document.getElementById('ksnews');if(kn)kn.onclick=admOn}
function ksLogin(){var l=document.getElementById('kslogin').value.trim(),p=document.getElementById('kspass').value;
if(!ok(S.gas)){ksErr='Нәтижелер базасы (Google кестесі) әлі қосылмаған.';render();return}
ksBusy=true;ksErr='';render();
fetch(S.gas+(S.gas.indexOf('?')<0?'?':'&')+'action=stats&login='+encodeURIComponent(l)+'&pass='+encodeURIComponent(p)).then(function(r){return r.json()}).then(function(d){ksBusy=false;if(d&&d.ok&&d.rows){ksData=d;ksCred={l:l,p:p}}else ksErr='Логин немесе құпиясөз қате.';render()}).catch(function(){ksBusy=false;ksErr='Базаға қосылу мүмкін болмады. Интернетті тексер.';render()})}
function ksCount(rows,f){var m={};rows.forEach(function(r){var k=f(r)||'—';m[k]=(m[k]||0)+1});return Object.keys(m).map(function(k){return[k,m[k]]}).sort(function(a,b){return b[1]-a[1]})}
function ksPanel(){var h='<div class="ksov"><div class="kspn" role="dialog" aria-label="Статистика"><button class="lbx" id="ksx" aria-label="Жабу">×</button>';
if(!ksData){h+='<h3>Әкімші кіруі</h3><p class="sub">Тест нәтижелерінің статистикасы</p><label>Логин<input id="kslogin" autocomplete="username"></label><label>Құпиясөз<input id="kspass" type="password" autocomplete="current-password"></label>'+(ksErr?'<p class="terr">'+esc(ksErr)+'</p>':'')+'<button class="btn" id="ksgo"'+(ksBusy?' disabled':'')+'>'+(ksBusy?'Тексерілуде…':'Кіру')+'</button>'}
else{var rows=ksData.rows.slice().reverse(),n=rows.length;
h+='<h3>Тест статистикасы</h3><div class="kstot"><b>'+n+'</b><span>оқушы тест тапсырды</span></div>';
var tp=ksCount(rows,function(r){return String(r.code||'').charAt(0)});
h+='<h4>Басым тип бойынша</h4>';tp.forEach(function(x){var nm=HT[x[0]]?HT[x[0]].n:x[0],pc=n?Math.round(x[1]/n*100):0;h+='<div class="tbar"><span class="tbl">'+esc(nm)+'</span><span class="tbt"><i style="width:'+pc+'%"></i></span><span class="tbv">'+x[1]+'</span></div>'});
var fd=function(t){var d=new Date(t);return isNaN(d)?'':('0'+d.getDate()).slice(-2)+'.'+('0'+(d.getMonth()+1)).slice(-2)+'.'+d.getFullYear()};
KSG=[];var byC={};rows.forEach(function(r){var c=String(r.city||'').trim(),k=(!c||c==='Астана')?schoolKey(r.s):(String(r.s||'').trim()||'—');if(!c)c=(S.schools||[]).indexOf(k)>-1?'Астана':'Қала көрсетілмеген';byC[c]=byC[c]||{};(byC[c][k]=byC[c][k]||[]).push(r)});
var cs=Object.keys(byC).map(function(c){var n2=0;Object.keys(byC[c]).forEach(function(k){n2+=byC[c][k].length});return [c,n2]}).sort(function(a,b){return (a[0]==='Астана'?-1:0)-(b[0]==='Астана'?-1:0)||b[1]-a[1]});
h+='<h4>Қалалар мен мектептер бойынша</h4><p class="sub" style="margin:0">Мектепті бассаң, сол мектептің нәтижелері ашылады.</p>';
cs.forEach(function(cc){var c=cc[0],ss=Object.keys(byC[c]).map(function(k){return [k,byC[c][k]]}).sort(function(a,b){return b[1].length-a[1].length});
h+='<div class="kscity"><div class="kscityh"><b>'+esc(c)+'</b><span>'+ss.length+' мектеп · '+cc[1]+' оқушы</span></div>';
ss.forEach(function(x){var cl=ksCount(x[1],function(r){return clsKey(r.c)}),tp2=ksCount(x[1],function(r){return String(r.code||'').charAt(0)});
KSG.push({n:x[0],r:x[1]});h+='<details class="kssch"><summary><span>'+esc(x[0])+'</span><b>'+x[1].length+'</b></summary><div class="kssb"><button class="btn kscsv1" data-kscsv="'+(KSG.length-1)+'">'+ic('book').replace('class="ic"','class="ic" style="width:18px;height:18px"')+'Осы мектептің нәтижелерін Excel-ге жүктеу</button><p class="kschips">'+cl.map(function(y){return '<span>'+esc(y[0])+': '+y[1]+'</span>'}).join('')+'</p><p class="kschips">'+tp2.map(function(y){return '<span class="t">'+esc(HT[y[0]]?HT[y[0]].n:y[0])+': '+y[1]+'</span>'}).join('')+'</p><div class="tw"><table class="kst"><thead><tr><th>Күні</th><th>Аты-жөні</th><th>Сынып</th><th>Код</th></tr></thead><tbody>';
x[1].forEach(function(r){h+='<tr><td>'+fd(r.t)+'</td><td>'+esc(r.n)+'</td><td>'+esc(r.c)+'</td><td><b>'+esc(r.code)+'</b></td></tr>'});
h+='</tbody></table></div></div></details>'});h+='</div>'});
h+='<h4>Барлық нәтижелер</h4><div class="tw"><table class="kst"><thead><tr><th>Күні</th><th>Аты-жөні</th><th>Сынып</th><th>Мектеп</th><th>Қала</th><th>Код</th></tr></thead><tbody>';
rows.forEach(function(r){h+='<tr><td>'+fd(r.t)+'</td><td>'+esc(r.n)+'</td><td>'+esc(r.c)+'</td><td>'+esc(r.s)+'</td><td>'+esc(r.city||'')+'</td><td><b>'+esc(r.code)+'</b></td></tr>'});
h+='</tbody></table></div><div class="tact"><button class="btn" id="ksnews">Жаңалықтарды басқару</button><button class="btn alt" id="kscsv">Excel-ге жүктеу (CSV)</button>'+(ok(ksData.sheet)?'<a class="btn alt" href="'+escA(ksData.sheet)+'" target="_blank" rel="noopener">Google кестені ашу</a>':'')+'<button class="btn alt" id="ksout">Шығу</button></div>'}
return h+'</div></div>'}
var KSG=[];
function ksCsv(rows,nm){if(!Array.isArray(rows)){rows=ksData.rows;nm=''}var q=function(v){v=String(v==null?'':v);if(/^[=+\-@]/.test(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"'},fd=function(t){var d=new Date(t);return isNaN(d)?String(t||''):('0'+d.getDate()).slice(-2)+'.'+('0'+(d.getMonth()+1)).slice(-2)+'.'+d.getFullYear()};
var L=[['Күні','Аты-жөні','Сынып','Мектеп','Қала','Код','Басым тип','R Практик','I Зерттеуші','A Шығармашыл','S Әлеуметтік','E Кәсіпкер','C Жүйелеуші','Мектеп (оқушы жазғандай)','Сынып (оқушы жазғандай)'].map(q).join(';')];
rows.slice().sort(function(a,b){var x=clsKey(a.c),y=clsKey(b.c);return (parseInt(x)||0)-(parseInt(y)||0)||(x<y?-1:x>y?1:0)||String(a.n).localeCompare(String(b.n))}).forEach(function(r){var s=r.sc||{},c=String(r.city||'').trim(),k=(!c||c==='Астана')?schoolKey(r.s):r.s,t=String(r.code||'').charAt(0);if(!c&&(S.schools||[]).indexOf(k)>-1)c='Астана';
L.push([fd(r.t),r.n,clsKey(r.c),k,c,r.code,HT[t]?HT[t].n:'',s.R,s.I,s.A,s.S,s.E,s.C,r.s,r.c].map(q).join(';'))});
var TR={а:'a',ә:'a',б:'b',в:'v',г:'g',ғ:'g',д:'d',е:'e',ё:'e',ж:'zh',з:'z',и:'i',й:'i',к:'k',қ:'q',л:'l',м:'m',н:'n',ң:'n',о:'o',ө:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ұ:'u',ү:'u',ф:'f',х:'h',һ:'h',ц:'ts',ч:'ch',ш:'sh',щ:'sh',ы:'y',і:'i',э:'e',ю:'yu',я:'ya'};var fn='Kerey-Style-'+(nm?String(nm).toLowerCase().replace(/[а-яёәғқңөұүһі]/g,function(ch){return TR[ch]||''}).replace(/[^0-9a-z]+/g,'-').replace(/^-|-$/g,''):'barlyq-natizheler')+'.csv';
var b=new Blob(['\ufeff'+L.join('\r\n')],{type:'text/csv;charset=utf-8'}),u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=fn;document.body.appendChild(a);a.click();setTimeout(function(){a.remove();URL.revokeObjectURL(u)},4000)}

function render(){
stopSay();norm();var h='';
h+=hdr();
if(gview>=0&&S.grades[gview]){h+=gradePage(gview)}else if(view>=0&&S.dirs[view]){h+=detail(view)}else if(eview>=0&&S.edu[eview]){h+=eduDetail(eview)}else if(tview){h+=testPage()}else if(apage){h+=aboutPage()}else if(bview===-2){h+=bookIndex()}else if(bview>=0&&S.book[bview]){h+=(sview>=0&&S.book[bview].specs[sview])?specDetail(bview,sview):bookDetail(bview)}else{
if(sp){h+='<div class="spback"><div class="wrap"><button class="btn alt back" id="spback">← Басты бет</button></div></div>';
if(sp==='edu'){
h+='<section id="edu" class="alt-bg"><div class="wrap"><h2>Оқу орындары</h2><p class="lead">Мамандық таңдаған соң, қайда оқуға болатынын қарап көр.</p><p class="enote">'+T('eduNote')+'</p><div class="grid edugrid">';
S.edu.forEach(function(c,i){h+='<div class="card ecard">'+X('edu',i)+'<h3>'+T('edu.'+i+'.t')+'</h3><p>'+T('edu.'+i+'.d')+'</p><button class="btn go" data-eopen="'+i+'">Қаланы таңдау →</button></div>'});
h+='</div>'+A('edu','Оқу орнын қосу')+'</div></section>';
}else if(sp==='steps'){
h+='<section id="steps"><div class="wrap"><h2>Кәсіпті қалай таңдаймыз</h2><p class="lead">Төрт қадам — және жоспарың дайын.</p><ol class="steps">';
S.steps.forEach(function(c,i){h+='<li><div>'+(edit?'<button class="x" style="position:static;margin-bottom:6px" data-del="steps" data-i="'+i+'" aria-label="Өшіру">×</button>':'')+'<h3>'+T('steps.'+i+'.t')+'</h3><p>'+T('steps.'+i+'.d')+'</p>'+(i===0&&!edit?'<button class="btn open" data-test="1">Голланд тестін тапсыру →</button>':'')+'</div></li>'});
h+='</ol>'+A('steps','Қадам қосу')+'</div></section>';
}else if(sp==='parents'){
if(!edit){h+=parSec()}else{
h+='<section id="parents"><div class="wrap"><h2>Ата-аналарға</h2><p class="lead">Балаңыздың кәсіп таңдауына көмектесетін кеңестер, хабарландырулар және ұсыныстар.</p><div class="grid">';
S.parents.forEach(function(c,i){if(!edit&&(c.ig||c.video||c.drive)){h+=vidCard(c,i);return}h+='<div class="card pcard">'+X('parents',i)+'<div class="pimg"'+(!edit&&c.img?' data-zoom="'+i+'" tabindex="0" role="button" aria-label="Үлкейту"':'')+' style="'+fstyle(c)+'">'+(c.img?'<img src="'+c.img+'" alt="" style="'+istyle(c)+'">':'Фото')+'</div>'+(edit?'<div class="pbtns"><button class="btn" data-pick="'+i+'">Фото таңдау</button>'+(c.img?'<button class="btn alt" data-rmimg="'+i+'">Өшіру</button>':'')+'<button class="btn" data-audio="'+i+'">'+(c.audio?'Аудионы ауыстыру':'Аудио қосу')+'</button>'+(c.audio?'<button class="btn alt" data-rmaudio="'+i+'">Аудионы өшіру</button>':'')+'</div>'+(c.img?ctl(c,i):''):'')+'<div class="pbody"><div class="prow"><div class="date">'+T('parents.'+i+'.date')+'</div>'+(!edit?sayBtn(i):'')+'</div><h3>'+T('parents.'+i+'.t')+'</h3><p>'+T('parents.'+i+'.d')+'</p></div></div>'});
h+='</div>'+(edit?'<input type="file" id="pfile" accept="image/*" hidden><input type="file" id="afile" accept="audio/*" hidden><p class="socedit" id="amsg">Аудио: mp3 немесе m4a, 4 МБ-қа дейін.</p>':'')+A('parents','Жазба қосу')+'</div></section>';
}
}else if(sp==='faq'){
h+=faqSec();
}else if(sp==='contact'){
h+='<section id="contact" class="alt-bg"><div class="wrap"><h2>Байланыс</h2><div class="contact" style="margin-top:24px"><div><small>Телефон</small>'+T('contacts.phone')+'</div><div><small>Пошта</small>'+T('contacts.email')+'</div><div><small>Мекенжай</small>'+T('contacts.addr')+'</div><div><small>Қабылдау уақыты</small>'+T('contacts.hours')+'</div></div><p style="margin-top:22px"><button class="btn wabtn2" data-wa="1">'+ic('wa')+'WhatsApp арқылы кеңеске жазылу</button></p></div></section>';
}}else{
h+='<div class="hero" id="top"><div class="wrap hg"><div><div class="eyebrow">Кәсіптік бағдар · мектеп оқушыларына</div><h1>'+htitle()+'</h1><p>'+T('hero.text')+'</p><div class="cta"><button class="btn" data-test="1">'+ic('test')+'Голланд тестін тапсыру</button><a class="btn alt" href="#dirs">'+T('hero.btn')+'</a></div><ul class="stats"><li id="live"'+(LIVE&&LIVE.total>0?'><b>'+LIVE.total+'</b>оқушы тест тапсырды':' hidden>')+'</li><li><b>'+nspec()+'</b>мамандық</li><li><b>'+S.dirs.length+'</b>бағыт</li><li><b>'+HQ.length+'</b>сұрақтық тест</li></ul></div>';
h+='<div class="tcard"><div class="tt"><span>'+ic('test')+'</span><h3>Голланд тесті</h3></div><p>Қай кәсіптік типке жататыныңды біл. '+HQ.length+' сұрақ, шамамен 7 минут.</p><ul class="types">'+HORD.map(function(k,i){return '<li><b class="t'+i+'">'+k+'</b>'+HT[k].n+'</li>'}).join('')+'</ul><button class="btn" data-test="1">Тестті бастау '+ic('arr')+'</button></div></div></div>';
h+='<section id="news" class="alt-bg"><div class="wrap"><h2>Жаңалықтар мен хабарландырулар</h2><p class="lead">Іс-шаралар, хабарландырулар және сайттағы жаңалықтар.</p>'+admTools('news')+'<div class="grid ngrid">';
if(edit){S.news.forEach(function(c,i){h+='<div class="card">'+X('news',i)+'<div class="date">'+T('news.'+i+'.date')+'</div><h3>'+T('news.'+i+'.t')+'</h3><p>'+T('news.'+i+'.d')+'</p></div>'});h+='</div>'+A('news','Жаңалық қосу')}
else{colItems('news').forEach(function(c){h+=newsCard(c)});h+='</div>'}
h+='</div></section>';
h+='<section id="dirs"><div class="wrap"><h2>Кәсіптік бағыттар</h2><p class="lead">Өзіңе жақын саланы таңда да, ішіндегі мамандықтармен танысып көр.</p><div class="grid">';
S.dirs.forEach(function(c,i){var di='<span class="di c'+(i%6)+'">'+ic(DIC[i%6])+'</span>';if(edit)h+='<div class="card dir">'+X('dirs',i)+di+'<h3>'+T('dirs.'+i+'.t')+'</h3><p>'+T('dirs.'+i+'.d')+'</p><button class="btn open" data-open="'+i+'">Ашу →</button></div>';else h+='<button class="card dir" data-open="'+i+'">'+di+'<h3>'+esc(c.t)+'</h3><p>'+esc(c.d)+'</p><span class="more">Ашу '+ic('arr')+'</span></button>'});
h+='</div>'+A('dirs','Бағыт қосу')+'</div></section>';
h+=gradesSec();
}
}
h+='<footer><span class="fbrand"><span class="mk">K</span>Керей <b>Style</b></span><span>© Керей Style · Ф. Оңғарсынова атындағы №77 мектеп-гимназиясы</span><button class="ksb" id="ksbtn" aria-label="Әкімші кіруі">KS</button></footer>'+(ksOpen?ksPanel():'')+(tview===1||tview===2||ksOpen||!waNum()?'':'<button class="wafab" data-wa="1" aria-label="WhatsApp арқылы кеңеске жазылу">'+ic('wa')+'<span>Кеңеске жазылу</span></button>')+(waOpen?waPanel():'')+(ADM?'<div class="admbar"><span>Әкімші режимі</span><button id="admout">Шығу</button></div>':'');
if(owner){h+='<div class="pad"></div><div id="bar">'+(edit?'<span>Өзгерту режимі</span><button class="btn" id="save">Сақтау</button><button class="btn alt" id="cancel">Бас тарту</button>':'<span>Сіз сайт иесісіз</span><button class="btn" id="edit">Өзгерту</button>')+'</div>'}
app.innerHTML=h;bind();
}
function bind(){
app.querySelectorAll('[data-p]').forEach(function(el){el.addEventListener('input',function(){put(el.dataset.p,el.textContent)})});
app.querySelectorAll('[data-del]').forEach(function(b){b.onclick=function(){get(b.dataset.del).splice(+b.dataset.i,1);render()}});
app.querySelectorAll('[data-add]').forEach(function(b){b.onclick=function(){var k=b.dataset.add;
get(k).push(/\.fit$/.test(k)?'Жаңа белгі':/\.day$/.test(k)?{n:'Маманның аты, мамандығы',t:'Қысқаша әңгімесі.',url:''}:/\.now$/.test(k)?{g:'Сынып',items:[]}:/\.now\.\d+\.items$/.test(k)?{t:'Жаңа қадам',url:''}:/\.links$/.test(k)?{b:'Кітапша атауы',t:'Мамандық атауы'}:/\.path$/.test(k)?{t:'Жол атауы',d:'Сипаттама.'}:/\.specs$/.test(k)?{code:'B000',t:'Жаңа мамандық',thr:'',stats:[],desc:'',work:'',sal:'',skills:[]}:/\.stats$/.test(k)?{y:'2025',g:'',max:'',min:'',a:'',r:''}:/\.skills$/.test(k)?'Жаңа қабілет':k==='book'?{t:'Жаңа кітапша',d:'Қысқаша сипаттама.',specs:[]}:/\.cities$/.test(k)?{n:'Жаңа қала',url:''}:k==='edu'?{t:'Жаңа оқу орны',d:'Қысқаша сипаттама.',url:''}:k==='parents'?{date:'Күні',t:'Жаңа тақырып',d:'Мәтінді жазыңыз.',img:''}:k==='news'?{date:'Күні',t:'Жаңа тақырып',d:'Мәтінді жазыңыз.'}:k==='steps'?{t:'Жаңа қадам',d:'Сипаттама.'}:k==='dirs'?{t:'Жаңа бағыт',d:'Сипаттама.',more:'',items:[]}:{t:'Жаңа материал',d:'Қысқаша сипаттама.',url:''});render()}});
bindTest();bindNews();
var ao=document.getElementById('admout');if(ao)ao.onclick=function(){ADM=null;nform=null;NMSG.news='';NMSG.parents='';renderKeep()};
app.querySelectorAll('[data-gopen]').forEach(function(b){b.onclick=function(){gview=+b.dataset.gopen;view=-1;eview=-1;bview=-1;sview=-1;apage=0;tview=0;render();window.scrollTo(0,0)}});
var gb=document.getElementById('gback');if(gb)gb.onclick=function(){gview=-1;render();var el=document.getElementById('grades');if(el)el.scrollIntoView()};
app.querySelectorAll('[data-ggo]').forEach(function(b){b.onclick=function(){var k=b.dataset.ggo;gview=-1;if(k==='book'){bview=-2;sview=-1;render();window.scrollTo(0,0);return}if(k==='edu'){sp='edu';render();window.scrollTo(0,0);return}render();var el=document.getElementById(k);if(el)el.scrollIntoView()}});
app.querySelectorAll('[data-wa]').forEach(function(b){b.onclick=function(){waOpen=true;render();var f=document.getElementById('wname');if(f)f.focus()}});
var wx=document.getElementById('wax');if(wx)wx.onclick=function(){waOpen=false;render()};
var wov=document.getElementById('waov');if(wov)wov.onclick=function(e){if(e.target===wov){waOpen=false;render()}};
var wg=document.getElementById('wago');if(wg)wg.onclick=function(){var g=function(id){return document.getElementById(id).value.trim()},nm=g('wname'),q=g('wq'),er=document.getElementById('werr');
if(nm.length<2){er.textContent='Атыңызды жазыңыз.';er.hidden=false;return}if(q.length<3){er.textContent='Сұрағыңызды қысқаша жазыңыз.';er.hidden=false;return}
var L=['Сәлеметсіз бе! Керей Style сайты арқылы кеңеске жазылғым келеді.','Кім: '+g('wwho'),'Аты-жөні: '+nm];if(g('wcls'))L.push('Сынып: '+g('wcls'));if(g('wsch'))L.push('Мектеп: '+g('wsch'));L.push('Сұрақ: '+q);
window.open('https://wa.me/'+waNum()+'?text='+encodeURIComponent(L.join('\n')),'_blank','noopener');waOpen=false;render()};
var hd=app.querySelector('header'),mn=document.getElementById('mnu');if(mn)mn.onclick=function(){var o=hd.classList.toggle('open');mn.setAttribute('aria-expanded',o?'true':'false')};
app.querySelectorAll('header nav a').forEach(function(a){a.addEventListener('click',function(){hd.classList.remove('open');if(mn)mn.setAttribute('aria-expanded','false')})});
var hm=document.getElementById('home');if(hm)hm.onclick=function(ev){ev.preventDefault();view=-1;gview=-1;sp='';eview=-1;bview=-1;sview=-1;apage=0;tview=0;render();window.scrollTo(0,0)};
app.querySelectorAll('[data-qbook]').forEach(function(b){b.onclick=function(){bview=-2;sview=-1;render();window.scrollTo(0,0)}});
app.querySelectorAll('[data-goto]').forEach(function(b){b.onclick=function(){var l=S.dirs[view].links[+b.dataset.goto],bi=-1,si=-1;S.book.forEach(function(x,n){if(x.t===l.b)bi=n});if(bi<0)return;S.book[bi].specs.forEach(function(x,n){if(x.t===l.t)si=n});view=-1;bview=bi;sview=si;render();window.scrollTo(0,0)}});
var te=document.getElementById('toedu');if(te)te.onclick=function(){view=-1;sp='edu';render();window.scrollTo(0,0)};
app.querySelectorAll('[data-open]').forEach(function(b){b.onclick=function(){view=+b.dataset.open;render();window.scrollTo(0,0)}});
app.querySelectorAll('[data-bopen]').forEach(function(b){b.onclick=function(){bview=+b.dataset.bopen;sview=-1;render();window.scrollTo(0,0)}});
app.querySelectorAll('[data-sopen]').forEach(function(b){b.onclick=function(){sview=+b.dataset.sopen;render();window.scrollTo(0,0)}});
var bb=document.getElementById('bback');if(bb)bb.onclick=function(){bview=-2;sview=-1;render();window.scrollTo(0,0)};
var sb=document.getElementById('sback');if(sb)sb.onclick=function(){sview=-1;render();window.scrollTo(0,0)};
var bs=document.getElementById('bsearch');if(bs)bs.oninput=function(){var q=bs.value.trim().toLowerCase(),n=0;app.querySelectorAll('#slist .sitem').forEach(function(el){var ok2=!q||(el.dataset.q||'').indexOf(q)>-1;el.style.display=ok2?'':'none';if(ok2)n++});document.getElementById('bcount').textContent=n+' мамандық';document.getElementById('bnone').hidden=n>0};
app.querySelectorAll('[data-eopen]').forEach(function(b){b.onclick=function(){eview=+b.dataset.eopen;render();window.scrollTo(0,0)}});
var eb=document.getElementById('eback');if(eb)eb.onclick=function(){eview=-1;sp='edu';render();window.scrollTo(0,0)};
var bk=document.getElementById('back');if(bk)bk.onclick=function(){view=-1;render();var el=document.getElementById('dirs');if(el)el.scrollIntoView()};
var hb=document.getElementById('hback');if(hb)hb.onclick=function(){bview=-1;render();window.scrollTo(0,0)};
app.querySelectorAll('header nav a[href="#book"]').forEach(function(a){a.onclick=function(ev){ev.preventDefault();view=-1;gview=-1;sp='';eview=-1;bview=-2;sview=-1;apage=0;tview=0;render();window.scrollTo(0,0)}});
app.querySelectorAll('header nav a[href="#about"]').forEach(function(a){a.onclick=function(ev){ev.preventDefault();view=-1;gview=-1;sp='';eview=-1;bview=-1;sview=-1;apage=1;tview=0;render();window.scrollTo(0,0)}});
var ab=document.getElementById('aback');if(ab)ab.onclick=function(){apage=0;tview=0;render();window.scrollTo(0,0)};
app.querySelectorAll('header nav a:not([href="#book"]):not([href="#about"])').forEach(function(a){a.onclick=function(ev){ev.preventDefault();var id=a.getAttribute('href').slice(1);view=-1;gview=-1;eview=-1;bview=-1;sview=-1;apage=0;tview=0;sp=SPS.indexOf(id)>-1?id:'';render();if(sp){window.scrollTo(0,0)}else{var el=document.getElementById(id);if(el)el.scrollIntoView();else window.scrollTo(0,0)}}});
var spb=document.getElementById('spback');if(spb)spb.onclick=function(){sp='';render();window.scrollTo(0,0)};
var pk=document.getElementById('pick'),pf=document.getElementById('photo'),rp=document.getElementById('rmphoto');
if(pk)pk.onclick=function(){pf.click()};
if(rp)rp.onclick=function(){S.about.photo='';render()};
if(pf)pf.onchange=function(){var f=pf.files[0];if(!f)return;var img=new Image(),u=URL.createObjectURL(f);
img.onload=function(){var n=640,w=img.width,h=img.height,m=Math.min(w,h),cv=document.createElement('canvas');cv.width=cv.height=n;
cv.getContext('2d').drawImage(img,(w-m)/2,(h-m)/2,m,m,0,0,n,n);S.about.photo=cv.toDataURL('image/jpeg',.85);URL.revokeObjectURL(u);render()};
img.src=u};
var pfile=document.getElementById('pfile'),cur=-1;
app.querySelectorAll('[data-pick]').forEach(function(b){b.onclick=function(){cur=+b.dataset.pick;pfile.click()}});
app.querySelectorAll('[data-rmimg]').forEach(function(b){b.onclick=function(){S.parents[+b.dataset.rmimg].img='';render()}});
if(pfile)pfile.onchange=function(){var f=pfile.files[0];if(!f||cur<0)return;var img=new Image(),u=URL.createObjectURL(f),k=cur;
img.onload=function(){var w=img.width,h=img.height,s=Math.min(1,1400/Math.max(w,h)),W=Math.round(w*s),H=Math.round(h*s),cv=document.createElement('canvas');cv.width=W;cv.height=H;
cv.getContext('2d').drawImage(img,0,0,W,H);var c=S.parents[k];c.img=cv.toDataURL('image/jpeg',.8);c.x=50;c.y=50;c.z=100;c.h=125;URL.revokeObjectURL(u);render()};
img.src=u};
app.querySelectorAll('.pctl input').forEach(function(r){r.oninput=function(){var c=S.parents[+r.dataset.k];c[r.dataset.f]=+r.value;var card=r.closest('.pcard'),fr=card.querySelector('.pimg'),im=fr.querySelector('img');fr.style.cssText=fstyle(c);if(im)im.style.cssText=istyle(c)}});
app.querySelectorAll('[data-zoom]').forEach(function(el){var go=function(){var c=S.parents[+el.dataset.zoom];if(c&&c.img)openLb(c.img)};el.onclick=go;el.onkeydown=function(ev){if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();go()}}});
app.querySelectorAll('[data-say]').forEach(function(b){b.onclick=function(){say(b,S.parents[+b.dataset.say])}});
var afile=document.getElementById('afile'),acur=-1;
app.querySelectorAll('[data-audio]').forEach(function(b){b.onclick=function(){acur=+b.dataset.audio;afile.click()}});
app.querySelectorAll('[data-rmaudio]').forEach(function(b){b.onclick=function(){S.parents[+b.dataset.rmaudio].audio='';render()}});
if(afile)afile.onchange=function(){var f=afile.files[0],m=document.getElementById('amsg');if(!f||acur<0)return;var k=acur;
if(f.size>4*1024*1024){m.textContent='Файл тым үлкен (4 МБ-тан аспауы керек). Қысқарақ немесе жеңілірек файл таңда.';return}
var r=new FileReader();r.onload=function(){S.parents[k].audio=r.result;render()};r.onerror=function(){m.textContent='Файлды оқи алмадым, басқа файл таңдап көр.'};
r.readAsDataURL(new Blob([f],{type:f.type||'audio/mpeg'}))};
var e=document.getElementById('edit'),s=document.getElementById('save'),c=document.getElementById('cancel');
if(e)e.onclick=function(){snap=JSON.stringify(S);edit=true;render()};
if(c)c.onclick=function(){S=JSON.parse(snap);edit=false;render()};
if(s)s.onclick=save;
}
async function save(){
var b=document.getElementById('save');b.textContent='Сақталуда…';
try{
var a=await window.claude.use('artifact');
var cl=document.documentElement.cloneNode(true);
cl.querySelector('#app').innerHTML='';
cl.querySelector('#data').textContent=JSON.stringify(S,null,1).replace(/</g,'\\u003c');
await a.publish('<!DOCTYPE html>\n'+cl.outerHTML);
}catch(err){b.textContent='Қате: қайта көріңіз';console.error(err)}
}
render();liveLoad();newsLoad();
