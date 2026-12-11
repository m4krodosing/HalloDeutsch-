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
  uk:{flag:'🇺🇦',code:'UA',learned:'засвоєно',totalWords:'всього слів',progress:'прогрес',cards:'Картки',pairs:'Пари',write:'Письмо',
    vocab:'Словник',levelNames:['Старт','Розгін','Впевнено','Майже все','Весь словник'],writePrompt:'Напиши по-німецьки...',checkBtn:'Перевірити',nextBtn:'Далі →',
    correct:'Вірно!',almost:'Майже вірно. Правильно: ',needArt:'Майже! Додай артикль: ',wrongArt:'Майже! Інший артикль: ',skipBtn:'Пропустити',result:'Результат',toThemes:'До тем',repeatBtn:'Повторити',
    matchTitle:'зістав слово з перекладом',allLearned:'Всі слова засвоєно!',cardsLabel:'Картки',wordsLearned:'слів засвоєно',remaining:'залишилось',again:'Ще раз',know:'Знаю',
    sessionDone:'Сесію завершено!',allReviewed:'На сьогодні все повторено',nextReview:'наступне повторення',moreNew:'Ще {n} нових слів',practice:'Тренування (всі слова)',moreRound:'Ще раунд',moreWords:'Ще слова',
    dueToday:'Сьогодні до повторення',dueNone:'Усе повторено — можна вчити нове',hIn:'за {n} год',dIn:'за {n} дн.',soon:'зовсім скоро',review:'Повторити · {n}',moreModes:'Інші режими',themeAuto:'Тема: авто',themeLight:'Тема: світла',themeDark:'Тема: темна',
    cookieText:'Ми використовуємо Google Analytics для анонімної статистики відвідувань. Дозволити?',cookieYes:'Дозволити',cookieNo:'Відхилити',cookieLink:'Налаштування cookie'},
  en:{flag:'🇬🇧',code:'EN',learned:'mastered',totalWords:'total words',progress:'progress',cards:'Cards',pairs:'Pairs',write:'Write',
    vocab:'Vocabulary',levelNames:['Start','Warming up','Confident','Almost there','Full vocabulary'],writePrompt:'Write in German...',checkBtn:'Check',nextBtn:'Next →',
    correct:'Correct!',almost:'Almost. Correct: ',needArt:'Almost! Add the article: ',wrongArt:'Almost! Different article: ',skipBtn:'Skip',result:'Result',toThemes:'Back',repeatBtn:'Repeat',
    matchTitle:'match word with translation',allLearned:'All words mastered!',cardsLabel:'Cards',wordsLearned:'words mastered',remaining:'remaining',again:'Again',know:'I know it',
    sessionDone:'Session complete!',allReviewed:'All reviewed for today',nextReview:'next review',moreNew:'{n} more new words',practice:'Practice (all words)',moreRound:'Another round',moreWords:'More words',
    dueToday:'Due for review today',dueNone:'All reviewed — time for something new',hIn:'in {n} h',dIn:'in {n} d',soon:'very soon',review:'Review · {n}',moreModes:'More modes',themeAuto:'Theme: auto',themeLight:'Theme: light',themeDark:'Theme: dark',
    cookieText:'We use Google Analytics for anonymous visit statistics. Allow?',cookieYes:'Allow',cookieNo:'Decline',cookieLink:'Cookie settings'}
};
var lang='uk';
try{var sl=localStorage.getItem('dB1_lang');if(sl&&LANGS[sl])lang=sl;}catch(e){}
function t(k){return(LANGS[lang]||LANGS.uk)[k]||k;}
function unitTitle(u){return u.title[lang]||u.title.uk;}
function tr(w){return lang==='en'&&w.en?w.en:w.uk;}
function exTr(w){return lang==='en'?(w.exEn||''):(w.exUk||'');}
/* ═══ ІКОНКИ, ТЕМА, ВИГЛЯД ТЕМ ═══ */
var ICONS=window.B1_ICONS||{};
function icon(name){return '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(ICONS[name]||'')+'</svg>';}
var UNIT_LOOK={
  u1:['hand','#C8483A'],u2:['bus-front','#3F6FC4'],u3:['house','#D68A0B'],u4:['utensils','#B94C8C'],u5:['briefcase','#1F8A9A'],
  u6:['heart-pulse','#C8483A'],u7:['landmark','#7C5BBF'],u8:['trees','#2E8B6A'],u9:['book-open','#D68A0B'],u10:['target','#3F6FC4'],
  n1:['clock','#7C8F2A'],n2:['palette','#B94C8C'],n3:['users','#1F8A9A'],n4:['dumbbell','#C8483A'],n5:['store','#D68A0B'],
  n6:['siren','#C8483A'],n7:['monitor-smartphone','#3F6FC4'],n8:['chef-hat','#2E8B6A']
};
function unitLook(u){var l=UNIT_LOOK[u.id];return{icon:l?l[0]:'book-open',color:l?l[1]:(u.color||'#888')};}
var themePref='auto';
try{var tp=localStorage.getItem('dB1_theme');if(tp==='light'||tp==='dark')themePref=tp;}catch(e){}
function applyTheme(){
  var root=document.documentElement,eff=themePref;
  if(themePref==='auto'){
    var tg=window.Telegram&&window.Telegram.WebApp&&window.Telegram.WebApp.colorScheme;
    if(tg==='dark'||tg==='light'){root.setAttribute('data-theme',tg);eff=tg;}
    else{root.removeAttribute('data-theme');eff=window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}
  }else root.setAttribute('data-theme',themePref);
  var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',eff==='dark'?'#1D1A15':'#1D1913');
  var b=document.getElementById('theme-btn');
  if(b){
    var lbl=themePref==='auto'?t('themeAuto'):themePref==='light'?t('themeLight'):t('themeDark');
    b.innerHTML=icon(themePref==='auto'?'sun-moon':themePref==='light'?'sun':'moon');b.setAttribute('aria-label',lbl);b.title=lbl;
  }
}
function cycleTheme(){
  themePref=themePref==='auto'?'light':themePref==='light'?'dark':'auto';
  try{if(themePref==='auto')localStorage.removeItem('dB1_theme');else localStorage.setItem('dB1_theme',themePref);}catch(e){}
  applyTheme();
}

/* ═══ ПРОГРЕС: інтервальне повторення (Leitner) ═══
   Кожне слово: box 0 = нове, 1..6 = ящики; due = час наступного повторення.
   Картки, Пари й Письмо — усі змінюють box. «Засвоєно» = box ≥ 3 (інтервал ≥ 7 днів). */
var SK='dB1v16',SK15='dB1v15',SK14='dB1v14';
var DAY=86400000,INT={1:1,2:3,3:7,4:14,5:30,6:60},MAXBOX=6,LEARNED=3;
var NEW_PER_SESSION=15,PAIR_SESSION=36,WRITE_SESSION=20;
var W={}; // id -> {b:box,d:due}
function box(id){return W[id]?W[id].b:0;}
function setBox(id,b,d){W[id]={b:b,d:d};}
function isDue(id,now){var s=W[id];return !!s&&s.b>=1&&s.d<=now;}
function isMastered(id){return box(id)>=LEARNED;}
function gradeUp(id){var b=box(id),nb=b===0?2:Math.min(MAXBOX,b+1);setBox(id,nb,Date.now()+INT[nb]*DAY);}
function lapse(id){setBox(id,1,Date.now());}
function relearned(id){setBox(id,1,Date.now()+DAY);}
function neutral(id){var b=box(id);if(b===0)setBox(id,1,Date.now()+DAY);else setBox(id,b,Date.now()+INT[b]*DAY);}
function seenOnce(id){if(box(id)===0)setBox(id,1,Date.now());}
function pairUp(id){ // розпізнавання в «Парах» — слабший сигнал, ящик не вище 3
  var b=box(id),now=Date.now();
  if(b===0)setBox(id,1,now);
  else if(isDue(id,now)&&b<LEARNED)setBox(id,b+1,now+INT[b+1]*DAY);
}
function save(){
  var o={};Object.keys(W).forEach(function(id){o[id]=[W[id].b,W[id].d];});
  try{localStorage.setItem(SK,JSON.stringify({v:16,w:o}));}catch(e){}
}
function getLS(k){try{return localStorage.getItem(k);}catch(e){return null;}}
function load(){
  var raw=getLS(SK);
  if(raw){
    try{var d=JSON.parse(raw);Object.keys(d.w||{}).forEach(function(id){if(WORD[id])W[id]={b:d.w[id][0],d:d.w[id][1]};});}catch(e){}
    return;
  }
  var known=[],again=[],r15=getLS(SK15);
  try{
    if(r15){var d15=JSON.parse(r15);known=d15.k||[];again=d15.a||[];}
    else{
      var old=JSON.parse(getLS(SK14)||'null');
      if(old&&old.deck)Object.keys(old.deck).forEach(function(uid){
        var map=D.legacy&&D.legacy[uid];if(!map)return;var d=old.deck[uid]||{};
        (d.known||[]).forEach(function(i){if(map[i])known.push(map[i]);});
        (d.again||[]).forEach(function(i){if(map[i])again.push(map[i]);});
      });
    }
  }catch(e){}
  var now=Date.now();
  again.forEach(function(id){if(WORD[id])setBox(id,1,now);});
  known.forEach(function(id){if(WORD[id])setBox(id,LEARNED,now+3*DAY);}); // раніше «знаю» → перше повторення через 3 дні
  if(known.length||again.length)save();
}
load();
function masteredIn(u){var n=0;u.words.forEach(function(w){if(isMastered(w.id))n++;});return n;}
function masteredAll(){var n=0;UNITS.forEach(function(u){n+=masteredIn(u);});return n;}
function dueIn(u,now){var n=0;u.words.forEach(function(w){if(isDue(w.id,now))n++;});return n;}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var x=a[i];a[i]=a[j];a[j]=x;}return a;}
function fmtIn(ms){
  var h=Math.ceil(ms/3600000);
  if(h<=1)return t('soon');
  if(h<24)return t('hIn').replace('{n}',h);
  return t('dIn').replace('{n}',Math.ceil(h/24));
}
function nextDueText(u){
  var now=Date.now(),m=Infinity;
  u.words.forEach(function(w){var s=W[w.id];if(s&&s.b>=1&&s.d>now&&s.d<m)m=s.d;});
  return m===Infinity?'':t('nextReview')+': '+fmtIn(m-now);
}
/* Пріоритет добору слів для Пар і Письма: прострочені → нові → решта за ящиком */
function ranked(u,newFirst){
  var now=Date.now();
  return shuffle(u.words.map(function(w){return w.id;})).map(function(id){
    var b=box(id),g;
    if(isDue(id,now))g=0;else if(b===0)g=newFirst?1:9;else g=2+b;
    return{id:id,g:g,d:W[id]?W[id].d:0};
  }).sort(function(x,y){return x.g-y.g||(x.g===0?x.d-y.d:0);}).map(function(x){return x.id;});
}

/* ═══ ГОЛОВНИЙ ЕКРАН ═══ */
function renderApp(){
  var now=Date.now(),tk=masteredAll(),tw=TOTAL,pct=tw>0?Math.round(tk/tw*100):0;
  var lvls=t('levelNames'),totalDue=0;
  var thr=[Math.round(tw*.1),Math.round(tw*.3),Math.round(tw*.6),Math.round(tw*.85),tw];
  var lv=lvls[0];for(var i=0;i<thr.length;i++){if(tk<=thr[i]){lv=lvls[i];break;}}
  $('hdr-fill').style.width=pct+'%';
  $('hdr-sub').textContent=tk+' / '+tw+' '+t('wordsLearned');
  $('hdr-l').textContent=pct+'%';
  $('hdr-r').textContent=t('vocab')+': '+lv;
  $('sv1').textContent=tk;$('sv2').textContent=tw;$('sv3').textContent=pct+'%';
  $('sl1').textContent=t('learned');$('sl2').textContent=t('totalWords');$('sl3').textContent=t('progress');
  $('cookie-link').textContent=t('cookieLink');
  var html='';
  UNITS.forEach(function(u){
    var known=masteredIn(u),wt=u.words.length,p=wt>0?Math.round(known/wt*100):0,du=dueIn(u,now),lk=unitLook(u);totalDue+=du;
    html+='<div class="unit" data-uid="'+u.id+'" style="--c:'+lk.color+'">'+
      '<div class="unit-hdr"><div class="unit-icon">'+icon(lk.icon)+'</div>'+
      '<div class="unit-info"><div class="unit-title"><span>'+H(unitTitle(u))+'</span>'+(du?'<span class="unit-due">'+icon('bell')+du+'</span>':'')+'</div>'+
      '<div class="unit-bar-row"><div class="unit-bar"><div class="unit-bar-fill" style="width:'+p+'%"></div></div>'+
      '<div class="unit-pct">'+known+'/'+wt+'</div></div></div></div>'+
      '<div class="unit-actions">'+
      '<button class="ubtn ubtn-main'+(du?' is-due':'')+'" data-uid="'+u.id+'" data-stage="1">'+icon(du?'rotate-ccw':'layers')+'<span>'+(du?t('review').replace('{n}',du):t('cards'))+'</span></button>'+
      '<button class="ubtn-more" type="button" aria-expanded="false" aria-label="'+H(t('moreModes'))+'" title="'+H(t('moreModes'))+'">'+icon('chevron-down')+'</button></div>'+
      '<div class="unit-more">'+
      '<button class="ubtn ubtn-alt" data-uid="'+u.id+'" data-stage="2">'+icon('puzzle')+'<span>'+t('pairs')+'</span></button>'+
      '<button class="ubtn ubtn-alt" data-uid="'+u.id+'" data-stage="3">'+icon('pen-line')+'<span>'+t('write')+'</span></button>'+
      '</div></div>';
  });
  var dl=$('due-line');
  dl.innerHTML=totalDue>0?icon('bell')+'<span>'+t('dueToday')+': '+totalDue+'</span>':icon('circle-check')+'<span>'+t('dueNone')+'</span>';
  var el=$('unit-list');el.innerHTML=html;
  el.querySelectorAll('.ubtn').forEach(function(btn){
    btn.addEventListener('click',function(){
      var uid=btn.getAttribute('data-uid'),st=btn.getAttribute('data-stage'),unit=null;
      for(var i=0;i<UNITS.length;i++){if(UNITS[i].id===uid){unit=UNITS[i];break;}}
      if(!unit)return;
      if(st==='1')startS1(unit);else if(st==='2')startS2(unit);else startS3(unit);
    });
  });
  el.querySelectorAll('.ubtn-more').forEach(function(b){
    b.addEventListener('click',function(){
      var card=b.closest('.unit'),open=!card.classList.contains('open');
      el.querySelectorAll('.unit.open').forEach(function(c){c.classList.remove('open');c.querySelector('.ubtn-more').setAttribute('aria-expanded','false');});
      if(open){card.classList.add('open');b.setAttribute('aria-expanded','true');}
    });
  });
}

/* ═══ МОВА (сегментований перемикач UA | EN) ═══ */
function setLang(l){
  if(!LANGS[l])return;
  lang=l;
  try{localStorage.setItem('dB1_lang',l);}catch(e){}
  document.documentElement.setAttribute('lang',l);
  document.querySelectorAll('.seg button').forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-lang')===l?'true':'false');});
  renderApp();renderCookieTexts();applyTheme();
}
document.querySelectorAll('.seg button').forEach(function(b){b.addEventListener('click',function(){setLang(b.getAttribute('data-lang'));});});
$('theme-btn').addEventListener('click',cycleTheme);
try{if(window.matchMedia)matchMedia('(prefers-color-scheme: dark)').addEventListener('change',function(){if(themePref==='auto')applyTheme();});}catch(e){}

/* ═══ ОВЕРЛЕЙ ЕТАПУ ═══ */
var mode=null; // 's1' | 's2' | 's3' | null
var closeTimer=null;
function openStage(variant){
  clearTimeout(closeTimer);
  var s=$('stage');s.setAttribute('data-v',variant||'plain');s.className='on';
}
function closeStage(){
  mode=null;
  var s=$('stage');s.className='out';renderApp();
  clearTimeout(closeTimer);closeTimer=setTimeout(function(){s.className='';},190);
}
function buildHeader(title,sub){
  var hdr=$('st-hdr');
  hdr.innerHTML='<button class="st-back-btn" aria-label="'+H(t('toThemes'))+'">'+icon('arrow-left')+'</button>'+
    '<div><div class="st-title">'+H(title)+'</div><div class="st-subtitle">'+H(sub)+'</div></div>';
  hdr.querySelector('.st-back-btn').addEventListener('click',closeStage);
}
function setProgress(pct,color){var f=$('st-prog-fill');f.style.width=pct+'%';f.style.background=color||'var(--gr)';}
function showDone(iconName,title,sub,color,repLabel,repFn){
  var body=$('st-body');
  var div=document.createElement('div');div.className='stage-done';
  div.innerHTML='<div class="sd-ic" style="--dc:'+color+'">'+icon(iconName)+'</div><div class="sd-title">'+H(title)+'</div><div class="sd-sub">'+H(sub)+'</div>';
  if(repLabel&&repFn){
    var rb=document.createElement('button');rb.className='sd-btn sd-btn-main';rb.textContent=repLabel;rb.addEventListener('click',repFn);div.appendChild(rb);
  }
  var closeBtn=document.createElement('button');closeBtn.className='sd-btn '+(repLabel&&repFn?'sd-btn-sec':'sd-btn-main');
  closeBtn.textContent=t('toThemes');closeBtn.addEventListener('click',closeStage);div.appendChild(closeBtn);
  body.innerHTML='';body.appendChild(div);
}
function cnf(){
  var c=['#C8483A','#E3A41B','#2E8B6A','#3F6FC4','#7C5BBF','#F2C14E'];
  for(var i=0;i<24;i++){(function(i){
    var el=document.createElement('div');el.className='cf';
    el.style.left=Math.random()*100+'vw';el.style.width=(7+Math.random()*7)+'px';el.style.height=(7+Math.random()*7)+'px';
    el.style.background=c[i%c.length];el.style.borderRadius=Math.random()>.5?'50%':'3px';
    el.style.animationDelay=Math.random()*.7+'s';el.style.animationDuration=(1.5+Math.random())+'s';
    document.body.appendChild(el);setTimeout(function(){if(el.parentNode)el.parentNode.removeChild(el);},2900);
  })(i);}
}

/* ═══ ЕТАП 1: КАРТКИ ═══ */
var S1={unit:null,q:[],total:0,done:0,cram:false,failed:new Set(),cur:null,flipped:false,busy:false};
function startS1(unit,cram){
  var now=Date.now(),q;
  if(cram)q=shuffle(unit.words.map(function(w){return w.id;}));
  else{
    var due=unit.words.filter(function(w){return isDue(w.id,now);}).sort(function(a,b){return W[a.id].d-W[b.id].d;}).map(function(w){return w.id;});
    var fresh=unit.words.filter(function(w){return box(w.id)===0;}).slice(0,NEW_PER_SESSION).map(function(w){return w.id;});
    q=due.concat(fresh);
  }
  S1={unit:unit,q:q,total:q.length,done:0,cram:!!cram,failed:new Set(),cur:null,flipped:false,busy:false};
  mode='s1';openStage('dark');buildHeader(unitTitle(unit),t('cardsLabel'));renderS1();
}
function finishS1(){
  var u=S1.unit,m=masteredIn(u),fresh=u.words.filter(function(w){return box(w.id)===0;}).length;
  var title,sub,repLabel=null,repFn=null;
  if(S1.total===0){title=t('allReviewed');sub=nextDueText(u);}
  else{title=m===u.words.length?t('allLearned'):t('sessionDone');sub=t('learned')+': '+m+' / '+u.words.length;}
  if(!S1.cram&&fresh>0){repLabel=t('moreNew').replace('{n}',Math.min(NEW_PER_SESSION,fresh));repFn=function(){startS1(u);};}
  else{repLabel=t('practice');repFn=function(){startS1(u,true);};}
  showDone(S1.total===0?'circle-check':'party-popper',title,sub,'#2E8B6A',repLabel,repFn);
  if(S1.total>0)cnf();
}
function renderS1(){
  var u=S1.unit,q=S1.q;S1.busy=false;
  setProgress(S1.total?Math.round(S1.done/S1.total*100):100,'var(--gr)');
  if(!q.length){S1.cur=null;finishS1();return;}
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
  cnt.textContent=t('learned')+' '+masteredIn(u)+'/'+u.words.length+' • '+t('remaining')+': '+q.length;
  var act=document.createElement('div');act.className='fc-actions';
  var bAg=document.createElement('button');bAg.className='fc-btn fc-btn-ag';bAg.innerHTML=icon('rotate-ccw')+'<span>'+H(t('again'))+'</span>';bAg.setAttribute('aria-label',t('again'));
  var bKn=document.createElement('button');bKn.className='fc-btn fc-btn-kn';bKn.innerHTML=icon('check')+'<span>'+H(t('know'))+'</span>';bKn.setAttribute('aria-label',t('know'));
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
    S1.q.shift();
    if(know){
      S1.done++;
      if(!S1.cram){if(S1.failed.has(id))relearned(id);else gradeUp(id);}
    }else{
      lapse(id);S1.failed.add(id);
      S1.q.splice(Math.min(4,S1.q.length),0,id); // повернеться за кілька карток, не одразу
    }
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

/* ═══ ЕТАП 2: ПАРИ ═══
   Сесія: до 36 слів, яких найбільше потребує повторення (прострочені → нові → найнижчий ящик). */
var P2={unit:null,queue:[],pos:0,done:0,missed:new Set(),cur:[],matched:[],selDE:null,selUA:null,grid:null};
function startS2(unit){
  var q=ranked(unit,true).slice(0,PAIR_SESSION);
  P2={unit:unit,queue:q,pos:0,done:0,missed:new Set(),cur:[],matched:[],selDE:null,selUA:null,grid:null};
  mode='s2';openStage('plain');buildHeader(unitTitle(unit),t('pairs'));nextS2Round();
}
function nextS2Round(){
  var left=P2.queue.length-P2.pos;
  if(left<=0){
    setProgress(100,'var(--pu)');
    showDone('award',t('sessionDone'),t('learned')+': '+masteredIn(P2.unit)+' / '+P2.unit.words.length,'#7C5BBF',t('moreRound'),function(){startS2(P2.unit);});
    cnf();return;
  }
  var n=Math.min(12,left);if(left-n<4&&left<=15)n=left; // не залишаємо «хвіст» з 1–3 слів
  P2.cur=shuffle(P2.queue.slice(P2.pos,P2.pos+n));P2.pos+=n;
  P2.matched=[];P2.selDE=null;P2.selUA=null;
  setProgress(Math.round(P2.done/P2.queue.length*100),'var(--pu)');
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
    P2.matched.push(de);P2.done++;
    if(P2.missed.has(de))lapse(de);else pairUp(de);   // з першої спроби — плюс, з помилкою — мінус
    save();
    var a=g.querySelector('.m2-de-tile[data-id="'+de+'"]'),b=g.querySelector('.m2-ua-tile[data-id="'+ua+'"]');
    if(a)a.className='m2-tile m2-de-tile ok';if(b)b.className='m2-tile m2-ua-tile ok';
    setProgress(Math.round(P2.done/P2.queue.length*100),'var(--pu)');
    if(P2.matched.length===P2.cur.length)setTimeout(function(){if(mode==='s2')nextS2Round();},350);
  }else{
    P2.missed.add(de);
    g.querySelectorAll('.m2-de-tile.sel,.m2-ua-tile.sel').forEach(function(x){
      x.classList.remove('sel');x.classList.add('wrong');setTimeout(function(){x.classList.remove('wrong');},350);
    });
  }
}

/* ═══ ЕТАП 3: ПИСЬМО ═══ */
var P3={unit:null,queue:[],idx:0,correct:0,total:0};
var UMLAUT={'ä':'ae','ö':'oe','ü':'ue','ß':'ss'};
function fold(s){return s.replace(/[äöüß]/g,function(c){return UMLAUT[c];});}
function norm(s){return String(s).toLowerCase().replace(/…|\.{2,}/g,' ').replace(/[.!?,;:"„“]+/g,' ').replace(/\s+/g,' ').trim();}
function lev(a,b){
  if(a===b)return 0;if(!a.length)return b.length;if(!b.length)return a.length;
  var prev=[],i,j;for(j=0;j<=b.length;j++)prev[j]=j;
  for(i=1;i<=a.length;i++){
    var cur=[i];
    for(j=1;j<=b.length;j++)cur[j]=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));
    prev=cur;
  }
  return prev[b.length];
}
/* розбір: артикль окремо від решти; «sich» і початкове «ein/eine» не обов'язкові */
function parseAns(s){
  var tk=norm(s).split(' ').filter(function(x){return x&&x!=='sich'&&x!=='(sich)';});
  if(tk[0]==='ein'||tk[0]==='eine')tk.shift();
  var art=null;
  if(tk.length&&(tk[0]==='der'||tk[0]==='die'||tk[0]==='das'))art=tk.shift();
  return{art:art,body:tk.join(' ')};
}
/* результат: ok | near (опечатка / ae-oe-ue-ss) | noart | wrongart | wrong */
function cmpAns(A,U){
  var ub=U.body,ab=A.body;
  if(A.art===null&&U.art)ub=U.art+' '+ub;           // артикля у відповіді нема — не відкидаємо його в користувача
  if(!ub)return'wrong';
  var exact=ub===ab,fold_=fold(ub)===fold(ab);
  var tol=ab.length>=11?2:(ab.length>=5?1:0);
  var typo=!exact&&!fold_&&lev(fold(ub),fold(ab))<=tol;
  if(!exact&&!fold_&&!typo)return'wrong';
  if(A.art!==null){if(!U.art)return'noart';if(U.art!==A.art)return'wrongart';}
  return exact?'ok':'near';
}
var RANK={ok:0,near:1,noart:2,wrongart:3,wrong:4};
function grade(input,de){
  var alts=[de];if(de.indexOf('/')>=0)alts=alts.concat(de.split(/\s*\/\s*/));  // «der Arzt / die Ärztin» — підходить будь-який варіант
  var U=parseAns(input),best='wrong';
  alts.forEach(function(a){var r=cmpAns(parseAns(a),{art:U.art,body:U.body});if(RANK[r]<RANK[best])best=r;});
  return best;
}
function startS3(unit){
  var q=ranked(unit,false).slice(0,WRITE_SESSION);   // спершу слова, які вже бачили й пора повторити
  P3={unit:unit,queue:shuffle(q),idx:0,correct:0,total:0};
  mode='s3';openStage('plain');buildHeader(unitTitle(unit),t('write'));renderS3();
}
function renderS3(){
  var q=P3.queue,unit=P3.unit;
  if(P3.idx>=q.length){
    var pct=P3.total>0?Math.round(P3.correct/P3.total*100):0;
    showDone('trophy',t('result'),P3.correct+' / '+P3.total+' ('+pct+'%)','#D68A0B',t('moreWords'),function(){startS3(unit);});cnf();return;
  }
  setProgress(Math.round(P3.idx/q.length*100),'var(--or)');
  var w=WORD[q[P3.idx]];
  var div=document.createElement('div');div.className='w3-body';
  var wordEl=document.createElement('div');wordEl.className='w3-word';wordEl.textContent=tr(w);div.appendChild(wordEl);
  var e2=exTr(w);if(e2){var ex=document.createElement('div');ex.className='w3-ex';ex.textContent=e2;div.appendChild(ex);}
  var inp=document.createElement('input');inp.type='text';inp.className='w3-input';inp.placeholder=t('writePrompt');
  inp.setAttribute('lang','de');inp.setAttribute('autocomplete','off');inp.setAttribute('autocorrect','off');inp.setAttribute('autocapitalize','off');inp.setAttribute('spellcheck','false');
  var chars=document.createElement('div');chars.className='w3-chars';
  ['ä','ö','ü','ß'].forEach(function(ch){
    var b=document.createElement('button');b.type='button';b.className='w3-char';b.textContent=ch;b.setAttribute('aria-label',ch);
    b.addEventListener('pointerdown',function(e){e.preventDefault();});   // не забирати фокус із поля
    b.addEventListener('click',function(){
      if(inp.readOnly)return;
      var a=inp.selectionStart==null?inp.value.length:inp.selectionStart,z=inp.selectionEnd==null?a:inp.selectionEnd;
      inp.value=inp.value.slice(0,a)+ch+inp.value.slice(z);inp.focus();
      try{inp.setSelectionRange(a+1,a+1);}catch(_){}
      inp.dispatchEvent(new Event('input'));
    });
    chars.appendChild(b);
  });
  var btn=document.createElement('button');btn.className='w3-btn w3-btn-check';btn.textContent=t('checkBtn');btn.disabled=true;
  inp.addEventListener('input',function(){btn.disabled=inp.value.trim()==='';});
  var checked=false;
  function doCheck(){
    if(checked)return;checked=true;
    var r=grade(inp.value,w.de),good=(r==='ok'||r==='near');
    P3.total++;if(good)P3.correct++;
    // SRS: вірно → ящик вище; майже (опечатка) → без підвищення; інакше → знову на повторення
    if(r==='ok')gradeUp(w.id);else if(r==='near')neutral(w.id);else lapse(w.id);
    save();
    inp.className='w3-input '+(r==='ok'?'ok':(r==='wrong'?'wrong':'near'));inp.readOnly=true;btn.style.display='none';skip.style.display='none';
    var fb=document.createElement('div');fb.className='w3-feedback '+(r==='ok'?'ok':(r==='wrong'?'wrong':'near'));
    var msg=r==='ok'?t('correct'):r==='near'?t('almost')+w.de:r==='noart'?t('needArt')+w.de:r==='wrongart'?t('wrongArt')+w.de:w.de;
    fb.innerHTML=icon(r==='ok'?'circle-check':(r==='wrong'?'circle-x':'circle-alert'))+'<span></span>';fb.querySelector('span').textContent=msg;
    div.appendChild(fb);
    var nb=document.createElement('button');nb.className='w3-btn w3-btn-next';nb.textContent=t('nextBtn');
    nb.addEventListener('click',function(){P3.idx++;renderS3();});div.appendChild(nb);
    setTimeout(function(){inp.blur();nb.focus();},50);
  }
  inp.addEventListener('keydown',function(e){if(e.key==='Enter'&&!btn.disabled)doCheck();});
  btn.addEventListener('click',doCheck);
  var skip=document.createElement('button');skip.className='w3-btn w3-btn-skip';skip.textContent=t('skipBtn');
  skip.addEventListener('click',function(){P3.idx++;renderS3();});
  div.appendChild(inp);div.appendChild(chars);div.appendChild(btn);div.appendChild(skip);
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
document.addEventListener('keydown',function(e){if(e.key==='Escape'){if($('cookie').classList.contains('on')&&getConsent()===null)return;if(mode)closeStage();}});
setLang(lang);
})();
