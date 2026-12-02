/* Керей Style — «Хабарландырулар»: олимпиада, грант, Open Day және т.б. мүмкіндіктер */
var EV=null,EVALL=null,evTried=false,EVOK=false,evF={g:'',c:''},evForm=null,evBusy=false,evMsg='';
var EVCAT=['Олимпиада, ғылыми жоба','Грант, стипендия','Кәсіби бағдар','Колледжге қабылдау, Open Day','Мамандық фестивалі','IT, AI, робототехника','Экскурсия, өндіріс орны','Форум, конференция, конкурс'];
var EVCLR=['#3b6ef5','#c98500','#f0532c','#0f9d8a','#e2445c','#6b4fe0','#1f8a5b','#8a5a2b'];
NAV=NAV.replace('<a href="#news">Жаңалықтар</a>','<a href="#news">Жаңалықтар</a><a href="#events">Хабарландырулар</a>');
SPS.push('events');
function evToday(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function evOpen(e){return !e.dl||e.dl>=evToday()}
function evGr(s){var r=[];String(s||'').replace(/(\d{1,2})\s*[–\-—]\s*(\d{1,2})|(\d{1,2})/g,function(m,a,b,c){if(a){for(var i=+a;i<=+b&&i<=11;i++)r.push(i)}else r.push(+c)});return r}
function evDmy(iso){var m=String(iso||'').match(/^(\d{4})-(\d{2})-(\d{2})$/);return m?m[3]+'.'+m[2]+'.'+m[1]:''}
function evList(){var L=(ADM&&EVALL?EVALL:EV)||[];return L.filter(function(e){return (!evF.g||evGr(e.gr).indexOf(+evF.g)>-1)&&(!evF.c||e.cat===evF.c)}).sort(function(a,b){var oa=evOpen(a),ob=evOpen(b);if(oa!==ob)return oa?-1:1;if(a.pub!==b.pub)return a.pub===false?-1:1;var x=a.dl||'9999',y=b.dl||'9999';return oa?(x<y?-1:x>y?1:0):(x<y?1:x>y?-1:0)})}
function evBadge(e){var i=EVCAT.indexOf(e.cat);return e.cat?'<span class="evcat" style="--c:'+(EVCLR[i]||'#5b6078')+'">'+esc(e.cat)+'</span>':''}
function evStat(e){return e.pub===false?'<span class="evst evun">Тексерілмеген</span>':evOpen(e)?'<span class="evst evon">Қабылдау ашық</span>':'<span class="evst evoff">Мерзімі аяқталған</span>'}
function evMini(e){return '<button class="evmini'+(evOpen(e)?'':' evpast')+'" data-evgo="'+escA(e.id)+'">'+'<span class="evtop">'+evBadge(e)+evStat(e)+'</span><b>'+esc(e.t)+'</b><span class="evmeta">'+(e.gr?esc(e.gr)+' сынып':'')+(e.dl?(e.gr?' · ':'')+'тіркелу '+evDmy(e.dl)+' дейін':'')+'</span></button>'}
function evCard(e){var h='<article class="card evcard'+(evOpen(e)?'':' evpast')+(e.pub===false?' evunpub':'')+'" id="ev-'+escA(e.id)+'"><div class="evtop">'+evBadge(e)+evStat(e)+'</div><h3>'+esc(e.t)+'</h3><dl class="evdl">';
[['Қатысатын сыныптар',e.gr],['Өтетін күні',e.date],['Тіркелу мерзімі',e.dl?evDmy(e.dl)+' дейін':''],['Өтетін орны',e.place],['Қатысу шарттары',e.cond]].forEach(function(r){if(r[1])h+='<dt>'+r[0]+'</dt><dd>'+esc(r[1])+'</dd>'});
h+='</dl><div class="evact">'+(e.link?'<a class="btn" href="'+escA(e.link)+'" target="_blank" rel="noopener">Тіркелу →</a>':'')+(e.src?'<a class="more" href="'+escA(e.src)+'" target="_blank" rel="noopener">Ақпарат көзі ↗</a>':'')+'</div>';
if(e.note&&ADM)h+='<p class="evnote">'+esc(e.note)+'</p>';
if(ADM&&e.id)h+='<div class="nact">'+(e.pub===false?'<button class="btn" data-evpub="'+escA(e.id)+'"'+(evBusy?' disabled':'')+'>Жариялау</button>':'')+'<button class="btn alt" data-evedit="'+escA(e.id)+'"'+(evBusy?' disabled':'')+'>Өзгерту</button><button class="btn alt ndel" data-evdel="'+escA(e.id)+'"'+(evBusy?' disabled':'')+'>Өшіру</button></div>';
return h+'</article>'}
function evFilters(full){var h='<div class="evf"><div class="evchips"><button class="evchip'+(evF.g?'':' on')+'" data-evg="">Барлық сынып</button>';for(var g=5;g<=11;g++)h+='<button class="evchip'+(evF.g==g?' on':'')+'" data-evg="'+g+'">'+g+'</button>';h+='</div>';
if(full){h+='<select id="evcsel" aria-label="Санат"><option value="">Барлық санат</option>'+EVCAT.map(function(c){return '<option'+(evF.c===c?' selected':'')+'>'+esc(c)+'</option>'}).join('')+'</select>'}return h+'</div>'}
function evAdmin(){if(!ADM)return '';return '<div class="nadm"><button class="btn" id="evadd"'+(evBusy?' disabled':'')+'>+ Мүмкіндік қосу</button>'+(evMsg?'<span class="nmsg">'+esc(evMsg)+'</span>':'')+'</div>'+(evForm?evFormH():'')}
function evFormH(){var f=evForm,inp=function(id,lab,v,ph,t){return '<label>'+lab+'<input id="'+id+'"'+(t?' type="'+t+'"':'')+' value="'+escA(v||'')+'"'+(ph?' placeholder="'+escA(ph)+'"':'')+'></label>'};
return '<div class="nform" id="evform"><h3>'+(f.id?'Мүмкіндікті өзгерту':'Жаңа мүмкіндік')+'</h3>'+inp('ef_t','Іс-шара атауы *',f.t,'Мысалы: «ШЫҢ» олимпиадасы')+
'<label>Санаты<select id="ef_cat">'+EVCAT.map(function(c){return '<option'+(f.cat===c?' selected':'')+'>'+esc(c)+'</option>'}).join('')+'</select></label>'+
'<div class="trow">'+inp('ef_gr','Сыныптар *',f.gr,'Мысалы: 5–11 немесе 8, 9')+inp('ef_dl','Тіркелу мерзімі',f.dl,'','date')+'</div>'+
inp('ef_date','Өтетін күні',f.date,'Мысалы: 25 желтоқсан 2026')+inp('ef_place','Өтетін орны',f.place,'Мысалы: Астана, Дарын орталығы')+
'<label>Қатысу шарттары<textarea id="ef_cond" rows="3" maxlength="1500">'+esc(f.cond||'')+'</textarea></label>'+inp('ef_link','Тіркелу сілтемесі',f.link,'https://…')+inp('ef_src','Ақпарат көзі (сілтеме)',f.src,'https://…')+
'<p class="terr" id="eferr" hidden></p><div class="tact" style="margin-top:6px"><button class="btn" id="efsave"'+(evBusy?' disabled':'')+'>'+(evBusy?'Сақталуда…':'Жариялау')+'</button><button class="btn alt" id="efcancel" type="button">Бас тарту</button></div></div>'}
function evAside(){var L=evList(),open=L.filter(evOpen),show=(open.length?open:L).slice(0,4);
var h='<aside class="evaside"><div class="evh"><h3>Хабарландырулар</h3><span>Оқушыларға арналған мүмкіндіктер</span></div>'+evFilters(false)+(ADM?evAdmin():'')+'<div class="evminis">';
h+=show.length?show.map(evMini).join(''):'<p class="evempty">'+(EV===null&&!ADM?'Жүктелуде…':evF.g?evF.g+'-сынып үшін ашық мүмкіндік әзірге жоқ.':'Жақын арада жаңа мүмкіндіктер осында шығады.')+'</p>';
return h+'</div><button class="btn alt evall" data-evall="1">Барлық хабарландырулар'+(L.length?' ('+L.length+')':'')+' →</button></aside>'}
function evPage(){var L=evList();return '<section id="events"><div class="wrap"><h2>Хабарландырулар</h2><p class="lead">Олимпиадалар, гранттар, Open Day, фестивальдер, экскурсиялар: Астана оқушылары қатыса алатын нақты мүмкіндіктер. Сыныбыңды таңдап, өзіңе сайын тап.</p>'+evFilters(true)+evAdmin()+'<div class="evgrid">'+(L.length?L.map(evCard).join(''):'<p class="evempty">Бұл сүзгі бойынша мүмкіндік табылмады.</p>')+'</div></div></section>'}
function evLoad(){if(!ok(S.gas))return;fetch(S.gas+(S.gas.indexOf('?')<0?'?':'&')+'action=events').then(function(r){return r.json()}).then(function(d){if(d&&d.ok&&d.col==='events'&&Array.isArray(d.items)){EV=d.items;EVOK=true;renderKeep()}else{EV=[];renderKeep()}}).catch(function(){EV=EV||[];renderKeep()})}
function evAct(action,item){if(!ADM)return Promise.reject();if(!EVOK){evMsg='Хабарландырулар базасы әлі қосылмаған: Google кестенің кодын жаңартыңыз.';renderKeep();return Promise.reject(new Error('noapi'))}evBusy=true;evMsg='';renderKeep();return gasPost({action:action,login:ADM.l,pass:ADM.p,item:item}).then(function(d){evBusy=false;if(d&&d.ok&&d.col==='events'){EVALL=d.items||[];EV=EVALL.filter(function(e){return e.pub});return d}throw new Error(d&&d.error==='auth'?'auth':'fail')}).catch(function(e){evBusy=false;evMsg=e&&e.message==='auth'?'Құпиясөз қате, қайта кіріңіз.':'Сақтау мүмкін болмады. Google кестенің коды жаңартылғанын тексеріңіз.';renderKeep();throw e})}
function evAllLoad(){if(!ADM||EVALL||evTried||!EVOK)return;evTried=true;evAct('ev_all',{}).then(function(){renderKeep()}).catch(function(){})}
var _evRender=render;
render=function(){_evRender();if(!ADM){EVALL=null;evForm=null;evTried=false}
var ns=document.getElementById('news');if(ns&&!sp){var w=ns.querySelector('.wrap'),g=w&&w.querySelector('.ngrid');if(g&&!w.querySelector('.evaside')){var box=document.createElement('div');box.className='nwrap';g.parentNode.insertBefore(box,g);box.appendChild(g);box.insertAdjacentHTML('beforeend',evAside())}}
if(sp==='events'){var b=app.querySelector('.spback');if(b)b.insertAdjacentHTML('afterend',evPage())}
if(ADM&&!EVALL&&!evBusy)evAllLoad();
evBind()};
function evBind(){
app.querySelectorAll('[data-evg]').forEach(function(b){b.onclick=function(){evF.g=b.dataset.evg;renderKeep()}});
var cs=document.getElementById('evcsel');if(cs)cs.onchange=function(){evF.c=cs.value;renderKeep()};
app.querySelectorAll('[data-evall]').forEach(function(b){b.onclick=function(){view=-1;gview=-1;eview=-1;bview=-1;sview=-1;apage=0;tview=0;sp='events';render();window.scrollTo(0,0)}});
app.querySelectorAll('[data-evgo]').forEach(function(b){b.onclick=function(){var id=b.dataset.evgo;view=-1;gview=-1;eview=-1;bview=-1;sview=-1;apage=0;tview=0;sp='events';evF.c='';render();var el=document.getElementById('ev-'+id);if(el){el.scrollIntoView({block:'center'});el.classList.add('evhl')}else window.scrollTo(0,0)}});
var ad=document.getElementById('evadd');if(ad)ad.onclick=function(){evForm={id:'',t:'',cat:EVCAT[0],gr:'',dl:'',date:'',place:'',cond:'',link:'',src:''};renderKeep();var f=document.getElementById('ef_t');if(f)f.focus()};
app.querySelectorAll('[data-evedit]').forEach(function(b){b.onclick=function(){var e=(EVALL||EV||[]).filter(function(x){return x.id===b.dataset.evedit})[0];if(!e)return;evForm=JSON.parse(JSON.stringify(e));if(sp!=='events'){sp='events'}render();var el=document.getElementById('evform');if(el)el.scrollIntoView({block:'center'})}});
app.querySelectorAll('[data-evdel]').forEach(function(b){b.onclick=function(){var e=(EVALL||[]).filter(function(x){return x.id===b.dataset.evdel})[0];if(!e||!window.confirm('«'+e.t+'» өшіресіз бе? Оны қайтару мүмкін болмайды.'))return;evAct('ev_del',{id:e.id}).then(function(){evMsg='Өшірілді.';renderKeep()}).catch(function(){})}});
app.querySelectorAll('[data-evpub]').forEach(function(b){b.onclick=function(){evAct('ev_pub',{id:b.dataset.evpub}).then(function(){evMsg='Жарияланды.';renderKeep()}).catch(function(){})}});
if(!evForm)return;
var keep=function(){['t','cat','gr','dl','date','place','cond','link','src'].forEach(function(k){var el=document.getElementById('ef_'+k);if(el)evForm[k]=el.value})};
app.querySelectorAll('#evform input,#evform select,#evform textarea').forEach(function(el){el.oninput=keep;el.onchange=keep});
var cc=document.getElementById('efcancel');if(cc)cc.onclick=function(){evForm=null;renderKeep()};
var sv=document.getElementById('efsave');if(sv)sv.onclick=function(){keep();var f=evForm,er=document.getElementById('eferr'),bad=function(m){er.textContent=m;er.hidden=false};
if(String(f.t).trim().length<3)return bad('Іс-шара атауын жазыңыз.');if(!evGr(f.gr).length)return bad('Сыныптарды жазыңыз, мысалы: 5–11 немесе 8, 9.');
if(f.link&&!/^https?:\/\//.test(f.link.trim()))return bad('Тіркелу сілтемесі https:// деп басталуы керек.');if(f.src&&!/^https?:\/\//.test(f.src.trim()))return bad('Ақпарат көзінің сілтемесі https:// деп басталуы керек.');
var it={};['id','t','cat','gr','dl','date','place','cond','link','src','note'].forEach(function(k){it[k]=String(f[k]||'').trim()});
evAct(f.id?'ev_edit':'ev_add',it).then(function(){evForm=null;evMsg=f.id?'Өзгертілді.':'Жарияланды.';renderKeep()}).catch(function(){})}
}
render();evLoad();
