(function(){
'use strict';
var D=window.B1_DATA;
function $(id){return document.getElementById(id);}
function H(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
if(!D||!D.units){
  $('unit-list').innerHTML='<div style="padding:32px;text-align:center;color:#8E8E93">Не вдалося завантажити словник (words.js).</div>';
  return;
}

/* ═══ ДАНІ ═══ */
var UNITS=D.units,WORD={};
UNITS.forEach(function(u){
  u._ids=new Set();
  u.words.forEach(function(w){WORD[w.id]=w;u._ids.add(w.id);});
});
var TOTAL=Object.keys(WORD).length;

/* ═══ ЛОКАЛІЗАЦІЯ (uk / en) ═══ */
var LANGS={
  uk:{flag:'🇺🇦',code:'UA',learned:'вивчено',totalWords:'всього слів',progress:'прогрес',cards:'🃏 Картки',pairs:'🧩 Пари',write:'✏️ Письмо',
    levelNames:['Початківець','Основа','Просунутий','B1 Готовий','B1 Профі'],writePrompt:'Напиши по-німецьки...',checkBtn:'Перевірити',nextBtn:'Далі →',
    correct:'Вірно! ✅',skipBtn:'Пропустити',result:'Результат',toThemes:'До тем',repeatBtn:'Повторити',matchTitle:'зістав слово з перекладом',
    allLearned:'Всі слова вивчено!',cardsLabel:'Картки',wordsLearned:'слів вивчено',remaining:'залишилось',again:'↺ Ще раз',know:'✓ Знаю',
    cookieText:'Ми використовуємо Google Analytics для анонімної статистики відвідувань. Дозволити?',cookieYes:'Дозволити',cookieNo:'Відхилити',cookieLink:'Налаштування cookie',
    loadErr:'Не вдалося завантажити словник'},
  en:{flag:'🇬🇧',code:'EN',learned:'learned',totalWords:'total words',progress:'progress',cards:'🃏 Cards',pairs:'🧩 Pairs',write:'✏️ Write',
    levelNames:['Beginner','Elementary','Intermediate','B1 Ready','B1 Pro'],writePrompt:'Write in German...',checkBtn:'Check',nextBtn:'Next →',
    correct:'Correct! ✅',skipBtn:'Skip',result:'Result',toThemes:'Back',repeatBtn:'Repeat',matchTitle:'match word with translation',
    allLearned:'All words learned!',cardsLabel:'Cards',wordsLearned:'words learned',remaining:'remaining',again:'↺ Again',know:'✓ I know it',
    cookieText:'We use Google Analytics for anonymous visit statistics. Allow?',cookieYes:'Allow',cookieNo:'Decline',cookieLink:'Cookie settings',
    loadErr:'Could not load the vocabulary'}
};
var lang='uk';
try{var sl=localStorage.getItem('dB1_lang');if(sl&&LANGS[sl])lang=sl;}catch(e){}
function t(k){return(LANGS[lang]||LANGS.uk)[k]||k;}
function unitTitle(u){return u.title[lang]||u.title.uk;}
function tr(w){return lang==='en'&&w.en?w.en:w.uk;}
function exTr(w){return lang==='en'?(w.exEn||''):(w.exUk||'');}

/* ═══ ПРОГРЕС (стабільні id слів) ═══ */
var SK='dB1v15',OLD_SK='dB1v14';
var K=new Set(),S2=new Set(),G={a:[],s3:{}};
function save(){
  try{localStorage.setItem(SK,JSON.stringify({v:15,k:Array.from(K),a:G.a,s2:Array.from(S2),s3:G.s3}));}catch(e){}
}
function load(){
  var raw=null;
  try{raw=localStorage.getItem(SK);}catch(e){}
  if(raw){
    try{
      var d=JSON.parse(raw);
      (d.k||[]).forEach(function(id){if(WORD[id])K.add(id);});
      G.a=(d.a||[]).filter(function(id){return WORD[id]&&!K.has(id);});
      (d.s2||[]).forEach(function(id){if(WORD[id])S2.add(id);});
      G.s3=d.s3||{};
    }catch(e){}
    return;
  }
  migrate();
}
/* Старий формат dB1v14 зберігав індекси слів у темі → переводимо в id */
function migrate(){
  try{
    var old=JSON.parse(localStorage.getItem(OLD_SK)||'null');
    if(!old||!old.deck)return;
    Object.keys(old.deck).forEach(function(uid){
      var map=D.legacy&&D.legacy[uid];if(!map)return;
      var d=old.deck[uid]||{};
      (d.known||[]).forEach(function(i){var id=map[i];if(id)K.add(id);});
      (d.again||[]).forEach(function(i){var id=map[i];if(id&&G.a.indexOf(id)<0)G.a.push(id);});
      (d.s2done||[]).forEach(function(i){var id=map[i];if(id)S2.add(id);});
    });
    G.a=G.a.filter(function(id){return !K.has(id);});
    save();
  }catch(e){}
}
load();
function knownIn(u){var n=0;u.words.forEach(function(w){if(K.has(w.id))n++;});return n;}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var x=a[i];a[i]=a[j];a[j]=x;}return a;}

/* ═══ ГОЛОВНИЙ ЕКРАН ═══ */
function renderApp(){
  var tk=K.size,tw=TOTAL,pct=tw>0?Math.round(tk/tw*100):0;
  var lvls=t('levelNames');
  var thr=[Math.round(tw*.1),Math.round(tw*.3),Math.round(tw*.6),Math.round(tw*.85),tw];
  var lv=lvls[0];for(var i=0;i<thr.length;i++){if(tk<=thr[i]){lv=lvls[i];break;}}
  $('hdr-fill').style.width=pct+'%';
  $('hdr-sub').textContent=tk+' / '+tw+' '+t('wordsLearned');
  $('hdr-l').textContent=tk+' '+t('wordsLearned');
  $('hdr-r').textContent=lv;
  $('sv1').textContent=tk;$('sv2').textContent=tw;$('sv3').textContent=pct+'%';
  $('sl1').textContent=t('learned');$('sl2').textContent=t('totalWords');$('sl3').textContent=t('progress');
  $('lf').textContent=LANGS[lang].flag;$('lc').textContent=LANGS[lang].code;
  $('cookie-link').textContent=t('cookieLink');
  var html='';
  UNITS.forEach(function(u){
    var known=knownIn(u),wt=u.words.length,p=wt>0?Math.round(known/wt*100):0;
    html+='<div class="unit" style="border-left:4px solid '+u.color+'">'+
      '<div class="unit-hdr"><div class="unit-icon" style="background:'+u.color+'22">'+u.icon+'</div>'+
      '<div class="unit-info"><div class="unit-title">'+H(unitTitle(u))+'</div>'+
      '<div class="unit-bar-row"><div class="unit-bar"><div class="unit-bar-fill" style="width:'+p+'%;background:'+u.color+'"></div></div>'+
      '<div class="unit-pct">'+known+'/'+wt+'</div></div></div></div>'+
      '<div class="unit-btns">'+
      '<button class="ubtn ubtn-1" data-uid="'+u.id+'" data-stage="1">'+t('cards')+'</button>'+
      '<button class="ubtn ubtn-2" data-uid="'+u.id+'" data-stage="2">'+t('pairs')+'</button>'+
      '<button class="ubtn ubtn-3" data-uid="'+u.id+'" data-stage="3">'+t('write')+'</button>'+
      '</div></div>';
  });
  var el=$('unit-list');el.innerHTML=html;
  el.querySelectorAll('.ubtn').forEach(function(btn){
    btn.addEventListener('click',function(){
      var uid=btn.getAttribute('data-uid'),st=btn.getAttribute('data-stage'),unit=null;
      for(var i=0;i<UNITS.length;i++){if(UNITS[i].id===uid){unit=UNITS[i];break;}}
      if(!unit)return;
      if(st==='1')startS1(unit);else if(st==='2')startS2(unit);else startS3(unit);
    });
  });
}

/* ═══ МОВА ═══ */
function setLang(l){
  if(!LANGS[l])return;
  lang=l;
  try{localStorage.setItem('dB1_lang',l);}catch(e){}
  document.querySelectorAll('.lang-option').forEach(function(el){el.classList.toggle('active',el.getAttribute('data-lang')===l);});
  closeLangDD();renderApp();renderCookieTexts();
}
function toggleLangDD(){$('lang-dd').classList.toggle('open');}
function closeLangDD(){$('lang-dd').classList.remove('open');}
$('lang-btn').addEventListener('click',toggleLangDD);
document.querySelectorAll('.lang-option').forEach(function(el){el.addEventListener('click',function(){setLang(el.getAttribute('data-lang'));});});
document.addEventListener('click',function(e){if(!e.target.closest('#lang-btn')&&!e.target.closest('#lang-dd'))closeLangDD();});

/* ═══ ОВЕРЛЕЙ ЕТАПУ ═══ */
var mode=null; // 's1' | 's2' | 's3' | null
function openStage(bg){var s=$('stage');s.className='on';s.style.background=bg||'var(--bg)';}
function closeStage(){mode=null;$('stage').className='';renderApp();}
function buildHeader(title,sub,dark){
  var tc=dark?'#fff':'var(--t1)',bgBtn=dark?'rgba(255,255,255,.12)':'rgba(0,0,0,.08)',hdr=$('st-hdr');
  hdr.style.background=dark?'rgba(0,0,0,.3)':'rgba(255,255,255,.9)';
  hdr.innerHTML='<button class="st-back-btn" aria-label="'+H(t('toThemes'))+'" style="background:'+bgBtn+';color:'+tc+'"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M11 4L6 9L11 14" stroke="'+tc+'" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>'+
    '<div><div style="font-size:14px;font-weight:700;color:'+tc+'">'+H(title)+'</div>'+
    '<div style="font-size:12px;color:'+(dark?'rgba(255,255,255,.5)':'var(--t3)')+'">'+H(sub)+'</div></div>';
  hdr.querySelector('.st-back-btn').addEventListener('click',closeStage);
}
function setProgress(pct,color){var f=$('st-prog-fill');f.style.width=pct+'%';f.style.background=color||'#34C759';}
function showDone(emoji,title,sub,color,repLabel,repFn,dark){
  var body=$('st-body'),tc=dark?'#fff':'var(--t1)',stc=dark?'rgba(255,255,255,.5)':'var(--t3)';
  var div=document.createElement('div');div.className='stage-done';
  div.innerHTML='<div class="sd-emoji">'+emoji+'</div><div class="sd-title" style="color:'+tc+'">'+H(title)+'</div><div class="sd-sub" style="color:'+stc+'">'+H(sub)+'</div>';
  var closeBtn=document.createElement('button');closeBtn.className='sd-btn';
  closeBtn.style.cssText='background:'+color+';color:#fff;margin-bottom:10px';
  closeBtn.textContent=t('toThemes');closeBtn.addEventListener('click',closeStage);div.appendChild(closeBtn);
  if(repLabel&&repFn){
    var rb=document.createElement('button');rb.className='sd-btn';
    rb.style.cssText='background:'+(dark?'rgba(255,255,255,.1)':'rgba(0,0,0,.06)')+';color:'+(dark?'rgba(255,255,255,.7)':'var(--t2)');
    rb.textContent=repLabel;rb.addEventListener('click',repFn);div.appendChild(rb);
  }
  body.innerHTML='';body.appendChild(div);
}
function cnf(){
  var c=['#FF3B30','#FF9500','#34C759','#007AFF','#AF52DE','#FFD60A'];
  for(var i=0;i<24;i++){(function(i){
    var el=document.createElement('div');el.className='cf';
    el.style.left=Math.random()*100+'vw';el.style.width=(7+Math.random()*7)+'px';el.style.height=(7+Math.random()*7)+'px';
    el.style.background=c[i%c.length];el.style.borderRadius=Math.random()>.5?'50%':'3px';
    el.style.animationDelay=Math.random()*.7+'s';el.style.animationDuration=(1.5+Math.random())+'s';
    document.body.appendChild(el);setTimeout(function(){if(el.parentNode)el.parentNode.removeChild(el);},2900);
  })(i);}
}

/* ═══ ЕТАП 1: КАРТКИ ═══ */
var S1={unit:null,cur:null,flipped:false,busy:false};
function startS1(unit){
  S1={unit:unit,cur:null,flipped:false,busy:false};
  mode='s1';openStage('#1C1C1E');buildHeader(unitTitle(unit),t('cardsLabel'),true);renderS1();
}
function s1Queue(){
  var u=S1.unit,un=[];
  u.words.forEach(function(w){if(!K.has(w.id)&&G.a.indexOf(w.id)<0)un.push(w.id);});
  if(un.length)return un;
  return G.a.filter(function(id){return u._ids.has(id);});
}
function renderS1(){
  var u=S1.unit,q=s1Queue(),total=u.words.length,known=knownIn(u);
  setProgress(Math.round(known/total*100),'#34C759');
  S1.busy=false;
  if(!q.length){
    S1.cur=null;
    showDone('🎉',t('allLearned'),known+' / '+total,'#34C759',t('repeatBtn'),function(){
      u.words.forEach(function(w){K.delete(w.id);});
      G.a=G.a.filter(function(id){return !u._ids.has(id);});save();renderS1();
    },true);
    cnf();return;
  }
  S1.flipped=false;S1.cur=q[0];
  var w=WORD[q[0]];
  var area=document.createElement('div');area.className='fc-area';
  var wrap=document.createElement('div');wrap.className='fc-wrap';
  var card=document.createElement('div');card.className='fc-card';card.id='fcc';
  card.tabIndex=0;card.setAttribute('role','button');card.setAttribute('aria-label',w.de);
  var fr=document.createElement('div');fr.className='fc-face fc-front';
  var de=document.createElement('div');de.className='fc-de';de.textContent=w.de;fr.appendChild(de);
  if(w.exDe){var ex=document.createElement('div');ex.className='fc-ex';ex.textContent=w.exDe;fr.appendChild(ex);}
  var bk=document.createElement('div');bk.className='fc-face fc-back';
  var ua=document.createElement('div');ua.className='fc-ua';ua.textContent=tr(w);bk.appendChild(ua);
  var e2=exTr(w);if(e2){var ex2=document.createElement('div');ex2.className='fc-ex-ua';ex2.textContent=e2;bk.appendChild(ex2);}
  card.appendChild(fr);card.appendChild(bk);wrap.appendChild(card);
  var cnt=document.createElement('div');cnt.className='fc-cnt-label';
  cnt.textContent=known+'/'+total+' • '+t('remaining')+': '+q.length;
  var act=document.createElement('div');act.className='fc-actions';
  var bAg=document.createElement('button');bAg.className='fc-btn fc-btn-ag';bAg.textContent=t('again');bAg.setAttribute('aria-label',t('again'));
  var bKn=document.createElement('button');bKn.className='fc-btn fc-btn-kn';bKn.textContent=t('know');bKn.setAttribute('aria-label',t('know'));
  bAg.addEventListener('click',function(){s1Rate(false);});
  bKn.addEventListener('click',function(){s1Rate(true);});
  act.appendChild(bAg);act.appendChild(bKn);
  area.appendChild(wrap);area.appendChild(cnt);area.appendChild(act);
  var body=$('st-body');body.innerHTML='';body.appendChild(area);
  bindS1Pointer(area);
}
function s1Flip(){
  if(S1.busy||!S1.cur)return;
  S1.flipped=!S1.flipped;
  var c=$('fcc');if(c){c.style.transition='transform .45s cubic-bezier(.4,0,.2,1)';c.style.transform='';c.classList.toggle('flipped',S1.flipped);}
}
function s1Fly(know){
  var c=$('fcc');if(!c)return;
  var pre=S1.flipped?'rotateY(180deg) ':'',dir=(know?1:-1)*(S1.flipped?-1:1);
  c.style.transition='transform .3s,opacity .2s';
  c.style.transform=pre+' translateX('+(dir*140)+'%) rotate('+(dir*18)+'deg)';
  c.style.opacity='0';
}
function s1Rate(know){
  if(S1.busy||!S1.cur)return;
  S1.busy=true;s1Fly(know);
  var id=S1.cur;
  setTimeout(function(){
    G.a=G.a.filter(function(x){return x!==id;});
    if(know)K.add(id);else{G.a.push(id);K.delete(id);}  // «ще раз» — в кінець черги
    save();renderS1();
  },270);
}
/* Pointer Events: працюють і для миші, і для дотику */
function bindS1Pointer(area){
  var st='idle',sx=0,sy=0,dx=0,pid=null;
  function card(){return $('fcc');}
  function reset(){var c=card();if(c){c.style.transition='transform .2s';c.style.transform=S1.flipped?'rotateY(180deg)':'';}}
  area.addEventListener('pointerdown',function(e){
    if(S1.busy||!S1.cur)return;
    if(e.pointerType==='mouse'&&e.button!==0)return;
    if(e.target.closest('.fc-actions'))return;
    st='deciding';sx=e.clientX;sy=e.clientY;dx=0;pid=e.pointerId;
    try{area.setPointerCapture(pid);}catch(_){}
  });
  area.addEventListener('pointermove',function(e){
    if(e.pointerId!==pid||st==='idle'||st==='cancelled')return;
    var ddx=e.clientX-sx,ddy=e.clientY-sy;
    if(st==='deciding'){
      if(Math.abs(ddx)>8&&Math.abs(ddx)>Math.abs(ddy))st='swiping';
      else if(Math.abs(ddy)>8||Math.abs(ddx)>8){st='cancelled';return;}
      else return;
    }
    dx=ddx;var c=card(),v=S1.flipped?-dx:dx;
    if(c){c.style.transition='none';c.style.transform=(S1.flipped?'rotateY(180deg) ':'')+' translateX('+v+'px) rotate('+(v*.04)+'deg)';}
  });
  area.addEventListener('pointerup',function(e){
    if(e.pointerId!==pid)return;
    var prev=st;st='idle';pid=null;
    if(prev==='deciding'){s1Flip();return;}
    if(prev==='cancelled'){reset();return;}
    if(prev!=='swiping')return;
    if(dx>75)s1Rate(true);else if(dx<-75)s1Rate(false);else reset();
  });
  area.addEventListener('pointercancel',function(){if(st!=='idle'){st='idle';pid=null;reset();}});
}
/* Клавіатура: Space/Enter/↑/↓ — перевернути, → знаю, ← ще раз */
document.addEventListener('keydown',function(e){
  if(mode!=='s1'||S1.busy||!S1.cur)return;
  if(e.target&&(e.target.tagName==='INPUT'))return;
  var k=e.key,onBtn=e.target&&e.target.tagName==='BUTTON';
  if(k==='ArrowRight'){e.preventDefault();s1Rate(true);}
  else if(k==='ArrowLeft'){e.preventDefault();s1Rate(false);}
  else if(k==='ArrowUp'||k==='ArrowDown'||((k===' '||k==='Enter')&&!onBtn)){e.preventDefault();s1Flip();}
});

/* ═══ ЕТАП 2: ПАРИ ═══ */
var P2={unit:null,cur:[],matched:[],selDE:null,selUA:null,grid:null};
function startS2(unit){
  P2={unit:unit,cur:[],matched:[],selDE:null,selUA:null,grid:null};
  mode='s2';openStage('var(--bg)');buildHeader(unitTitle(unit),t('pairs'),false);nextS2Round();
}
function nextS2Round(){
  var u=P2.unit,rem=u.words.filter(function(w){return !S2.has(w.id);}).map(function(w){return w.id;});
  var done=u.words.length-rem.length;
  if(!rem.length){setProgress(100,'#AF52DE');showDone('🏅',t('allLearned'),u.words.length+' / '+u.words.length,'#AF52DE',null,null,false);cnf();return;}
  P2.cur=shuffle(rem.slice(0,12));P2.matched=[];P2.selDE=null;P2.selUA=null;
  setProgress(Math.round(done/u.words.length*100),'#AF52DE');
  renderS2();
}
function renderS2(){
  var cur=P2.cur,uaOrder=shuffle(cur);
  var wrap=document.createElement('div');wrap.className='m2-body';
  var title=document.createElement('div');title.className='m2-title';title.textContent=t('matchTitle');
  var grid=document.createElement('div');grid.className='m2-grid';P2.grid=grid;
  cur.forEach(function(id,pos){
    var deT=document.createElement('div');deT.className='m2-tile m2-de-tile';deT.setAttribute('data-id',id);deT.textContent=WORD[id].de;
    deT.addEventListener('click',function(){
      if(deT.classList.contains('ok'))return;
      P2.selDE=id;grid.querySelectorAll('.m2-de-tile:not(.ok)').forEach(function(x){x.classList.remove('sel');});
      deT.classList.add('sel');tryS2Match();
    });
    grid.appendChild(deT);
    var uid=uaOrder[pos];
    var uaT=document.createElement('div');uaT.className='m2-tile m2-ua-tile';uaT.setAttribute('data-id',uid);uaT.textContent=tr(WORD[uid]);
    uaT.addEventListener('click',function(){
      if(uaT.classList.contains('ok'))return;
      P2.selUA=uid;grid.querySelectorAll('.m2-ua-tile:not(.ok)').forEach(function(x){x.classList.remove('sel');});
      uaT.classList.add('sel');tryS2Match();
    });
    grid.appendChild(uaT);
  });
  wrap.appendChild(title);wrap.appendChild(grid);
  var body=$('st-body');body.innerHTML='';body.appendChild(wrap);
}
function tryS2Match(){
  if(P2.selDE===null||P2.selUA===null)return;
  var de=P2.selDE,ua=P2.selUA;P2.selDE=null;P2.selUA=null;
  var g=P2.grid;
  // збіг за id; або однаковий переклад у двох різних слів (щоб не карати за синоніми)
  if(de===ua||tr(WORD[de])===tr(WORD[ua])){
    P2.matched.push(de);S2.add(de);save();
    var a=g.querySelector('.m2-de-tile[data-id="'+de+'"]'),b=g.querySelector('.m2-ua-tile[data-id="'+ua+'"]');
    if(a)a.className='m2-tile m2-de-tile ok';if(b)b.className='m2-tile m2-ua-tile ok';
    if(P2.matched.length===P2.cur.length)setTimeout(function(){if(mode==='s2')nextS2Round();},350);
  }else{
    g.querySelectorAll('.m2-de-tile.sel,.m2-ua-tile.sel').forEach(function(x){
      x.classList.remove('sel');x.classList.add('wrong');setTimeout(function(){x.classList.remove('wrong');},350);
    });
  }
}

/* ═══ ЕТАП 3: ПИСЬМО ═══ */
var P3={unit:null,queue:[],idx:0,correct:0,total:0};
var ARTS=['der','die','das','ein','eine','sich','(sich)'];
function norm(s){return String(s).toLowerCase().replace(/…|\.{2,}/g,' ').replace(/[.!?,;:]+/g,' ').replace(/\s+/g,' ').trim();}
function matchOne(val,ans){
  var c=norm(ans);if(!c)return false;
  var main=c.split(' ').filter(function(x){return ARTS.indexOf(x)<0;}).join(' ');
  return val===c||val===main||(main.length>3&&val.length>=main.length-2&&main.indexOf(val)===0);
}
/* «...» і кінцева пунктуація не обов'язкові; для «der Arzt / die Ärztin» годиться будь-який варіант */
function isCorrect(input,de){
  var val=norm(input);if(!val)return false;
  var alts=[de].concat(de.indexOf('/')>=0?de.split(/\s*\/\s*/):[]);
  return alts.some(function(a){return matchOne(val,a);});
}
function startS3(unit){
  var sv=G.s3[unit.id],q,idx=0;
  if(sv&&sv.q&&sv.i<sv.q.length&&sv.q.every(function(id){return unit._ids.has(id);})){q=sv.q;idx=sv.i;}
  else q=shuffle(unit.words.map(function(w){return w.id;}));
  P3={unit:unit,queue:q,idx:idx,correct:0,total:0};
  mode='s3';openStage('var(--bg)');buildHeader(unitTitle(unit),t('write'),false);renderS3();
}
function saveS3(){G.s3[P3.unit.id]={q:P3.queue,i:P3.idx};save();}
function renderS3(){
  var q=P3.queue,unit=P3.unit;
  if(P3.idx>=q.length){
    var pct=P3.total>0?Math.round(P3.correct/P3.total*100):0;
    delete G.s3[unit.id];save();
    showDone('🏆',t('result'),P3.correct+' / '+P3.total+' ('+pct+'%)','#FF9500',null,null,false);cnf();return;
  }
  setProgress(Math.round(P3.idx/q.length*100),'#FF9500');
  var w=WORD[q[P3.idx]];
  var div=document.createElement('div');div.className='w3-body';
  var wordEl=document.createElement('div');wordEl.className='w3-word';wordEl.textContent=tr(w);div.appendChild(wordEl);
  var e2=exTr(w);if(e2){var ex=document.createElement('div');ex.className='w3-ex';ex.textContent=e2;div.appendChild(ex);}
  var inp=document.createElement('input');inp.type='text';inp.className='w3-input';inp.placeholder=t('writePrompt');
  inp.setAttribute('lang','de');inp.setAttribute('autocomplete','off');inp.setAttribute('autocorrect','off');inp.setAttribute('autocapitalize','off');inp.setAttribute('spellcheck','false');
  var btn=document.createElement('button');btn.className='w3-btn w3-btn-check';btn.textContent=t('checkBtn');btn.disabled=true;
  inp.addEventListener('input',function(){btn.disabled=inp.value.trim()==='';});
  var checked=false;
  function doCheck(){
    if(checked)return;checked=true;
    var ok=isCorrect(inp.value,w.de);
    P3.total++;if(ok)P3.correct++;
    inp.className='w3-input '+(ok?'ok':'wrong');inp.readOnly=true;btn.style.display='none';skip.style.display='none';
    var fb=document.createElement('div');fb.className='w3-feedback '+(ok?'ok':'wrong');
    fb.textContent=ok?t('correct'):'✗ '+w.de;div.appendChild(fb);
    var nb=document.createElement('button');nb.className='w3-btn w3-btn-next';nb.textContent=t('nextBtn');
    nb.addEventListener('click',function(){P3.idx++;saveS3();renderS3();});div.appendChild(nb);
    setTimeout(function(){inp.blur();nb.focus();},50);
  }
  inp.addEventListener('keydown',function(e){if(e.key==='Enter'&&!btn.disabled)doCheck();});
  btn.addEventListener('click',doCheck);
  var skip=document.createElement('button');skip.className='w3-btn w3-btn-skip';skip.textContent=t('skipBtn');
  skip.addEventListener('click',function(){P3.idx++;saveS3();renderS3();});
  div.appendChild(inp);div.appendChild(btn);div.appendChild(skip);
  var body=$('st-body');body.innerHTML='';body.appendChild(div);
  setTimeout(function(){inp.focus();},150);
}

/* ═══ COOKIE-ЗГОДА + GOOGLE ANALYTICS (вантажиться лише після «Дозволити») ═══ */
var GA_ID='G-HL59BBJHGK',CK='dB1_consent';
function getConsent(){try{return localStorage.getItem(CK);}catch(e){return null;}}
function setConsent(v){try{localStorage.setItem(CK,v);}catch(e){}}
function loadGA(){
  if(window.__gaLoaded)return;window.__gaLoaded=true;
  window['ga-disable-'+GA_ID]=false;
  window.dataLayer=window.dataLayer||[];
  window.gtag=function(){window.dataLayer.push(arguments);};
  window.gtag('js',new Date());window.gtag('config',GA_ID,{anonymize_ip:true});
  var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID;document.head.appendChild(s);
}
function stopGA(){
  window['ga-disable-'+GA_ID]=true;
  try{document.cookie.split(';').forEach(function(c){
    var n=c.split('=')[0].trim();
    if(n==='_ga'||n.indexOf('_ga_')===0){
      document.cookie=n+'=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/';
      document.cookie=n+'=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;domain='+location.hostname;
    }
  });}catch(e){}
}
function renderCookieTexts(){
  $('cookie-text').textContent=t('cookieText');
  $('cookie-yes').textContent=t('cookieYes');$('cookie-no').textContent=t('cookieNo');
}
function showCookie(){renderCookieTexts();$('cookie').classList.add('on');}
function hideCookie(){$('cookie').classList.remove('on');}
$('cookie-yes').addEventListener('click',function(){setConsent('yes');hideCookie();loadGA();});
$('cookie-no').addEventListener('click',function(){setConsent('no');hideCookie();stopGA();});
$('cookie-link').addEventListener('click',showCookie);
if(getConsent()==='yes')loadGA();
else if(getConsent()!=='no')showCookie();

/* ═══ СТАРТ ═══ */
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeLangDD();});
setLang(lang);
})();
