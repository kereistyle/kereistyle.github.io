/* 2026-12-08: KS статистикасында әр оқушының нәтиже суреті (оқушы көрген PNG-мен бірдей) */
function hImage2(r,tinfo,dt){var W=1080,H=1500,cv=document.createElement('canvas');cv.width=W;cv.height=H;var c=cv.getContext('2d'),F='Inter,Arial,sans-serif',M='Inter,Arial,sans-serif';
c.fillStyle='#fbf7f0';c.fillRect(0,0,W,H);c.fillStyle='#1b1f3a';c.fillRect(0,0,W,300);
c.font='800 64px '+M;c.fillStyle='#f4f2ec';c.fillText('Керей',70,120);var kw=c.measureText('Керей ').width;c.fillStyle='#ff7350';c.fillText('Style',70+kw,120);
c.font='600 34px '+F;c.fillStyle='#d6d9ea';c.fillText('Голланд тесті нәтижесі',70,180);
c.font='400 28px '+F;c.fillStyle='#b8bdd6';c.fillText(('0'+dt.getDate()).slice(-2)+'.'+('0'+(dt.getMonth()+1)).slice(-2)+'.'+dt.getFullYear()+' · kereistyle.org',70,240);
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
hImage=function(){return hImage2(tres,tinfo,new Date())};
function ksRes(r){var s=r.sc||{},sc={},has=false;HORD.forEach(function(k){sc[k]=Math.max(0,+s[k]||0);if(sc[k])has=true});
var ord=HORD.slice().sort(function(a,b){return sc[b]-sc[a]||HORD.indexOf(a)-HORD.indexOf(b)}),code=String(r.code||'').toUpperCase().replace(/[^RIASEC]/g,'').slice(0,3);
if(!has&&code){ord=code.split('').concat(HORD.filter(function(k){return code.indexOf(k)<0}))}return {sc:sc,ord:ord,code:code||ord.slice(0,3).join('')}}
function ksImgOf(r){var c=String(r.city||'').trim(),sch=(!c||c==='Астана')?schoolKey(r.s):String(r.s||''),d=new Date(r.t);if(isNaN(d))d=new Date();
return hImage2(ksRes(r),{n:String(r.n||''),c:clsKey(r.c),s:sch},d)}
var TRK={а:'a',ә:'a',б:'b',в:'v',г:'g',ғ:'g',д:'d',е:'e',ё:'e',ж:'zh',з:'z',и:'i',й:'i',к:'k',қ:'q',л:'l',м:'m',н:'n',ң:'n',о:'o',ө:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ұ:'u',ү:'u',ф:'f',х:'h',һ:'h',ц:'ts',ч:'ch',ш:'sh',щ:'sh',ы:'y',і:'i',э:'e',ю:'yu',я:'ya'};
function ksSlug(s){return String(s||'').toLowerCase().replace(/[а-яёәғқңөұүһі]/g,function(ch){return TRK[ch]||''}).replace(/[^0-9a-z]+/g,'-').replace(/^-|-$/g,'')}
function ksShowImg(r){var go=function(){var cv=ksImgOf(r),u=cv.toDataURL('image/png'),nm='Kerey-Style-'+(ksSlug(r.n)||'oqushy')+'-'+(ksSlug(clsKey(r.c))||'')+'.png';
var d=document.createElement('div');d.className='lb ksimgov';d.innerHTML='<button class="lbx" aria-label="Жабу">×</button><div class="ksimgbox"><img alt=""><a class="btn" download>Суретті жүктеу (PNG)</a></div>';
d.querySelector('img').src=u;var a=d.querySelector('a');a.href=u;a.download=nm.replace(/-+\.png$/,'.png');
var close=function(){d.remove();document.removeEventListener('keydown',esc1)},esc1=function(e){if(e.key==='Escape')close()};
d.onclick=function(e){if(e.target===d||e.target.classList.contains('lbx'))close()};document.addEventListener('keydown',esc1);document.body.appendChild(d)};
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(go);else go()}
function ksImgDecorate(){if(!ksOpen||!ksData||!ksData.rows)return;var pn=document.querySelector('.kspn');if(!pn)return;
var add=function(tbl,rows){if(!tbl||tbl.dataset.img)return;tbl.dataset.img='1';var hr=tbl.querySelector('thead tr');if(hr)hr.insertAdjacentHTML('beforeend','<th>Нәтиже</th>');
tbl.querySelectorAll('tbody tr').forEach(function(tr,j){var r=rows[j];if(!r)return;var td=document.createElement('td'),b=document.createElement('button');b.className='ksimgb';b.type='button';b.textContent='Сурет';b.title='Оқушының нәтиже суретін ашу';b.onclick=function(){ksShowImg(r)};td.appendChild(b);tr.appendChild(td)})};
pn.querySelectorAll('.kssch').forEach(function(dt,i){if(KSG[i])add(dt.querySelector('table.kst'),KSG[i].r)});
var all=[].filter.call(pn.querySelectorAll('table.kst'),function(t){return !t.closest('.kssch')});if(all.length)add(all[all.length-1],ksData.rows)}
var _ksImgRender=render;render=function(){_ksImgRender();ksImgDecorate()};
render();
