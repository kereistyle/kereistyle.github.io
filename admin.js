/* 2026-12-07: Әкімші панелі бөлімдерге бөлінді.
   Жоғарыда батырмалар: «Голланд нәтижелері» · «Жаңалықтар» · «Хабарландырулар».
   «Голланд нәтижелері» ішінде тек мектептер, мектептің ішінде балл қорытындысы. */
(function(){var s=document.createElement('style');s.textContent=
'.admtabs{display:flex;flex-wrap:wrap;gap:8px}'+
'.admtab{border:1.5px solid var(--line);background:var(--bg);color:var(--ink);border-radius:99px;padding:9px 16px;font:700 14px var(--fb);cursor:pointer}'+
'.admtab:hover{border-color:var(--acc)}.admtab.on{background:var(--acc);border-color:var(--acc);color:#fff}'+
'.kspn .admtabs{margin:2px 0 8px;padding-right:44px}'+
'.admstrip{position:sticky;top:calc(env(safe-area-inset-top,0px) + 63px);z-index:19;background:var(--navy);color:#fff;padding:10px 20px}'+
'.admstrip .ain{max-width:1160px;margin:0 auto;display:flex;align-items:center;gap:8px 10px;flex-wrap:wrap}'+
'.admstrip .ain>span{font:800 14px var(--fh);margin-right:4px}'+
'.admstrip .admtab{background:transparent;color:#fff;border-color:rgba(255,255,255,.35);padding:7px 14px;font-size:13px}'+
'.admstrip .admtab.on{background:var(--acc);border-color:var(--acc)}'+
'.admstrip .admx{margin-left:auto;border:0;background:#fff;color:var(--navy);border-radius:99px;padding:7px 14px;font:700 13px var(--fb);cursor:pointer}'+
'html.adm{scroll-padding-top:calc(env(safe-area-inset-top,0px) + 130px)}';
document.head.appendChild(s)})();

function admTabs(cur){return '<div class="admtabs">'+[['res','Голланд нәтижелері'],['news','Жаңалықтар'],['ev','Хабарландырулар']].map(function(t){return '<button class="admtab'+(t[0]===cur?' on':'')+'" data-admgo="'+t[0]+'">'+t[1]+'</button>'}).join('')+'</div>'}

function admGo(k){if(!ksCred)return;
if(k==='res'){ksOpen=true;ksErr='';render();var p=document.querySelector('.ksov');if(p)p.scrollTop=0;return}
if(k==='news'){admOn();return}
if(k==='ev'){ADM=ksCred;ksOpen=false;nform=null;view=-1;gview=-1;eview=-1;bview=-1;sview=-1;apage=0;tview=0;sp='events';render();window.scrollTo(0,0)}}

ksPanel=function(){var h='<div class="ksov"><div class="kspn" role="dialog" aria-label="Әкімші панелі"><button class="lbx" id="ksx" aria-label="Жабу">×</button>';
if(!ksData){h+='<h3>Әкімші кіруі</h3><p class="sub">Тест нәтижелері, жаңалықтар және хабарландырулар</p><label>Логин<input id="kslogin" autocomplete="username"></label><label>Құпиясөз<input id="kspass" type="password" autocomplete="current-password"></label>'+(ksErr?'<p class="terr">'+esc(ksErr)+'</p>':'')+'<button class="btn" id="ksgo"'+(ksBusy?' disabled':'')+'>'+(ksBusy?'Тексерілуде…':'Кіру')+'</button>'}
else{var rows=ksData.rows.slice().reverse(),n=rows.length;
var fd=function(t){var d=new Date(t);return isNaN(d)?'':('0'+d.getDate()).slice(-2)+'.'+('0'+(d.getMonth()+1)).slice(-2)+'.'+d.getFullYear()};
h+='<h3>Әкімші панелі</h3>'+admTabs('res')+'<div class="kstot"><b>'+n+'</b><span>оқушы Голланд тестін тапсырды</span></div>';
KSG=[];var byC={};rows.forEach(function(r){var c=String(r.city||'').trim(),k=(!c||c==='Астана')?schoolKey(r.s):(String(r.s||'').trim()||'—');if(!c)c=(S.schools||[]).indexOf(k)>-1?'Астана':'Қала көрсетілмеген';byC[c]=byC[c]||{};(byC[c][k]=byC[c][k]||[]).push(r)});
var cs=Object.keys(byC).map(function(c){var n2=0;Object.keys(byC[c]).forEach(function(k){n2+=byC[c][k].length});return [c,n2]}).sort(function(a,b){return (a[0]==='Астана'?-1:0)-(b[0]==='Астана'?-1:0)||b[1]-a[1]});
h+='<h4>Мектептер</h4><p class="sub" style="margin:0">Мектепті бассаң, сол мектептің балл қорытындысы ашылады.</p>';
if(!n)h+='<p class="sub">Әзірге ешкім тест тапсырған жоқ.</p>';
cs.forEach(function(cc){var c=cc[0],ss=Object.keys(byC[c]).map(function(k){return [k,byC[c][k]]}).sort(function(a,b){return b[1].length-a[1].length});
h+='<div class="kscity"><div class="kscityh"><b>'+esc(c)+'</b><span>'+ss.length+' мектеп · '+cc[1]+' оқушы</span></div>';
ss.forEach(function(x){var cl=ksCount(x[1],function(r){return clsKey(r.c)}),tp2=ksCount(x[1],function(r){return String(r.code||'').charAt(0)});
KSG.push({n:x[0],r:x[1]});h+='<details class="kssch"><summary><span>'+esc(x[0])+'</span><b>'+x[1].length+'</b></summary><div class="kssb"><button class="btn kscsv1" data-kscsv="'+(KSG.length-1)+'">'+ic('book').replace('class="ic"','class="ic" style="width:18px;height:18px"')+'Осы мектептің нәтижелерін Excel-ге жүктеу</button><p class="kschips">'+cl.map(function(y){return '<span>'+esc(y[0])+': '+y[1]+'</span>'}).join('')+'</p><p class="kschips">'+tp2.map(function(y){return '<span class="t">'+esc(HT[y[0]]?HT[y[0]].n:y[0])+': '+y[1]+'</span>'}).join('')+'</p><div class="tw"><table class="kst"><thead><tr><th>Күні</th><th>Аты-жөні</th><th>Сынып</th><th>Код</th></tr></thead><tbody>';
x[1].forEach(function(r){h+='<tr><td>'+fd(r.t)+'</td><td>'+esc(r.n)+'</td><td>'+esc(r.c)+'</td><td><b>'+esc(r.code)+'</b></td></tr>'});
h+='</tbody></table></div></div></details>'});h+='</div>'});
h+='<div class="tact"><button class="btn alt" id="kscsv">Барлық нәтижелерді Excel-ге жүктеу</button>'+(ok(ksData.sheet)?'<a class="btn alt" href="'+escA(ksData.sheet)+'" target="_blank" rel="noopener">Google кестені ашу</a>':'')+'<button class="btn alt" id="ksout">Шығу</button></div>'}
return h+'</div></div>'};

var _admRender=render;
render=function(){_admRender();
document.documentElement.classList.toggle('adm',!!ADM);
if(ADM){var b=app.querySelector('.admbar');if(b)b.remove();var hd=app.querySelector('header');
if(hd&&!app.querySelector('.admstrip'))hd.insertAdjacentHTML('afterend','<div class="admstrip"><div class="ain"><span>Әкімші панелі</span>'+admTabs(sp==='events'?'ev':(sp?'':'news'))+'<button class="admx" id="admx">Шығу</button></div></div>')}
app.querySelectorAll('[data-admgo]').forEach(function(x){x.onclick=function(){admGo(x.dataset.admgo)}});
var ax=document.getElementById('admx');if(ax)ax.onclick=function(){ADM=null;nform=null;NMSG.news='';NMSG.parents='';evForm=null;renderKeep()}};
render();
