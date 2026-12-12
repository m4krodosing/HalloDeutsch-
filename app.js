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
var ALL=[];UNITS.forEach(function(u){u.words.forEach(function(w){ALL.push(w);});});

/* ═══ ЛОКАЛІЗАЦІЯ (uk / en) ═══ */
var LANGS={
  uk:{flag:'🇺🇦',code:'UA',learned:'засвоєно',totalWords:'всього слів',progress:'прогрес',cards:'Картки',pairs:'Пари',write:'Письмо',
    vocab:'Словник',levelNames:['Старт','Розгін','Впевнено','Майже все','Весь словник'],writePrompt:'Напиши по-німецьки...',checkBtn:'Перевірити',nextBtn:'Далі →',
    correct:'Вірно!',almost:'Майже вірно. Правильно: ',needArt:'Майже! Додай артикль: ',wrongArt:'Майже! Інший артикль: ',skipBtn:'Пропустити',result:'Результат',toThemes:'До тем',repeatBtn:'Повторити',
    matchTitle:'зістав слово з перекладом',allLearned:'Всі слова засвоєно!',cardsLabel:'Картки',wordsLearned:'слів засвоєно',remaining:'залишилось',again:'Ще раз',know:'Знаю',
    sessionDone:'Сесію завершено!',allReviewed:'На сьогодні все повторено',nextReview:'наступне повторення',moreNew:'Ще {n} нових слів',practice:'Тренування (всі слова)',moreRound:'Ще раунд',moreWords:'Ще слова',
    dueToday:'Сьогодні до повторення',dueNone:'Усе повторено — можна вчити нове',hIn:'за {n} год',dIn:'за {n} дн.',soon:'зовсім скоро',review:'Повторити · {n}',moreModes:'Інші режими',themeAuto:'Тема: авто',themeLight:'Тема: світла',themeDark:'Тема: темна',
    continueLearning:'Продовжити навчання',startLearning:'Почати навчання',streakLabel:'серія днів',goalLabel:'Ціль на сьогодні',goalDone:'Ціль виконано!',goalReached:'Денну ціль виконано!',
    wod:'Слово дня',showTr:'Показати переклад',hideTr:'Сховати переклад',infoTitle:'Статистика й налаштування',
    secActivity:'Активність',bestStreak:'найкраща',totalAnswers:'відповідей',last7:'Останні 7 днів',
    secWeak:'Слабкі місця',weakWordsH:'Найчастіші помилки',weakUnitsH:'Слабкі теми',noWeak:'Поки що помилок немає. Вчіться, і тут з’явиться статистика.',trainWeak:'Тренувати слабкі слова',weakTitle:'Слабкі слова',errRate:'помилок',
    secSettings:'Налаштування',dailyGoal:'Щоденна ціль (відповідей)',themeLabel:'Тема',themeAutoS:'Авто',themeLightS:'Світла',themeDarkS:'Темна',
    reminder:'Нагадування',reminderHint:'Застосунок у браузері не може сам надсилати сповіщення, тому нагадування додається в календар телефона й повторюється щодня.',addToCal:'Додати в календар',remTime:'Час нагадування',
    calSummary:'Deutsch B1: час повторити слова',calDesc:'Відкрийте Deutsch B1 і виконайте денну ціль.',
    backup:'Резервна копія',backupHint:'Прогрес зберігається лише в цьому браузері. Збережіть копію, щоб не втратити його (очищення даних, новий телефон).',exportBtn:'Зберегти файл',copyBtn:'Скопіювати',importBtn:'Завантажити з файлу',resetBtn:'Скинути прогрес',
    copied:'Скопійовано',exported:'Файл збережено',imported:'Імпортовано слів: {n}',importErr:'Не вдалося прочитати файл',resetDone:'Прогрес скинуто',
    leaveTitle:'Вийти із сесії?',leaveText:'Прогрес окремих слів уже збережено, але результат цієї сесії буде втрачено.',stay:'Залишитись',leave:'Вийти',
    resetTitle:'Скинути весь прогрес?',resetText:'Усі вивчені слова, серія й статистика будуть видалені. Це не можна скасувати.',cancel:'Скасувати',resetOk:'Скинути',
    importTitle:'Замінити прогрес?',importText:'Поточний прогрес буде замінено даними з файлу.',replace:'Замінити',
    installH:'Встановлення',installBtn:'Встановити застосунок',iosHint:'На iPhone: «Поділитись» → «На початковий екран».',cookieH:'Cookie й аналітика',
    copyWord:'Скопіювати слово',flipHint:'натисніть, щоб перевернути',trLabel:'Переклад',wrongAns:'Невірно',rightAns:'Вірно',close:'Закрити',
    cookieText:'Ми використовуємо Google Analytics для анонімної статистики відвідувань. Дозволити?',cookieYes:'Дозволити',cookieNo:'Відхилити',cookieLink:'Налаштування cookie'},
  en:{flag:'🇬🇧',code:'EN',learned:'mastered',totalWords:'total words',progress:'progress',cards:'Cards',pairs:'Pairs',write:'Write',
    vocab:'Vocabulary',levelNames:['Start','Warming up','Confident','Almost there','Full vocabulary'],writePrompt:'Write in German...',checkBtn:'Check',nextBtn:'Next →',
    correct:'Correct!',almost:'Almost. Correct: ',needArt:'Almost! Add the article: ',wrongArt:'Almost! Different article: ',skipBtn:'Skip',result:'Result',toThemes:'Back',repeatBtn:'Repeat',
    matchTitle:'match word with translation',allLearned:'All words mastered!',cardsLabel:'Cards',wordsLearned:'words mastered',remaining:'remaining',again:'Again',know:'I know it',
    sessionDone:'Session complete!',allReviewed:'All reviewed for today',nextReview:'next review',moreNew:'{n} more new words',practice:'Practice (all words)',moreRound:'Another round',moreWords:'More words',
    dueToday:'Due for review today',dueNone:'All reviewed — time for something new',hIn:'in {n} h',dIn:'in {n} d',soon:'very soon',review:'Review · {n}',moreModes:'More modes',themeAuto:'Theme: auto',themeLight:'Theme: light',themeDark:'Theme: dark',
    continueLearning:'Continue learning',startLearning:'Start learning',streakLabel:'day streak',goalLabel:'Today’s goal',goalDone:'Goal reached!',goalReached:'Daily goal reached!',
    wod:'Word of the day',showTr:'Show translation',hideTr:'Hide translation',infoTitle:'Stats & settings',
    secActivity:'Activity',bestStreak:'best',totalAnswers:'answers',last7:'Last 7 days',
    secWeak:'Weak spots',weakWordsH:'Most missed words',weakUnitsH:'Weakest topics',noWeak:'No mistakes recorded yet. Keep learning and stats will appear here.',trainWeak:'Practice weak words',weakTitle:'Weak words',errRate:'errors',
    secSettings:'Settings',dailyGoal:'Daily goal (answers)',themeLabel:'Theme',themeAutoS:'Auto',themeLightS:'Light',themeDarkS:'Dark',
    reminder:'Reminder',reminderHint:'A browser app cannot send notifications by itself, so the reminder is added to your phone calendar and repeats daily.',addToCal:'Add to calendar',remTime:'Reminder time',
    calSummary:'Deutsch B1: time to review words',calDesc:'Open Deutsch B1 and reach your daily goal.',
    backup:'Backup',backupHint:'Progress is stored only in this browser. Save a backup so you do not lose it (cleared data, new phone).',exportBtn:'Save file',copyBtn:'Copy',importBtn:'Import from file',resetBtn:'Reset progress',
    copied:'Copied',exported:'File saved',imported:'Words imported: {n}',importErr:'Could not read the file',resetDone:'Progress reset',
    leaveTitle:'Leave this session?',leaveText:'Progress on individual words is already saved, but this session’s result will be lost.',stay:'Stay',leave:'Leave',
    resetTitle:'Reset all progress?',resetText:'All learned words, your streak and statistics will be deleted. This cannot be undone.',cancel:'Cancel',resetOk:'Reset',
    importTitle:'Replace progress?',importText:'Your current progress will be replaced with the file data.',replace:'Replace',
    installH:'Install',installBtn:'Install app',iosHint:'On iPhone: Share → Add to Home Screen.',cookieH:'Cookies & analytics',
    copyWord:'Copy word',flipHint:'press to flip',trLabel:'Translation',wrongAns:'Wrong',rightAns:'Correct',close:'Close',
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
}
function setTheme(pref){
  themePref=pref;
  try{if(pref==='auto')localStorage.removeItem('dB1_theme');else localStorage.setItem('dB1_theme',pref);}catch(e){}
  applyTheme();
}

/* ═══ ПРОГРЕС: інтервальне повторення (Leitner) ═══
   Кожне слово: box 0 = нове, 1..6 = ящики; d = час наступного повторення; m = помилок, n = відповідей.
   Картки, Пари й Письмо — усі змінюють box. «Засвоєно» = box ≥ 3 (інтервал ≥ 7 днів).
   META: активність за днями, дні з виконаною ціллю (для серії), ціль, остання тема, час нагадування. */
var SK='dB1v16',SK15='dB1v15',SK14='dB1v14';
var DAY=86400000,INT={1:1,2:3,3:7,4:14,5:30,6:60},MAXBOX=6,LEARNED=3;
var NEW_PER_SESSION=15,PAIR_SESSION=36,WRITE_SESSION=20,GOALS=[10,20,40,60];
var W={};
function defMeta(){return{days:{},goalDays:[],goal:20,last:null,rem:'19:00'};}
var META=defMeta();
function pad(n){return n<10?'0'+n:''+n;}
function dateKey(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());}
function box(id){return W[id]?W[id].b:0;}
function setBox(id,b,d){var s=W[id];W[id]={b:b,d:d,m:s?s.m:0,n:s?s.n:0};}
function isDue(id,now){var s=W[id];return !!s&&s.b>=1&&s.d<=now;}
function isMastered(id){return box(id)>=LEARNED;}
function gradeUp(id){var b=box(id),nb=b===0?2:Math.min(MAXBOX,b+1);setBox(id,nb,Date.now()+INT[nb]*DAY);}
function lapse(id){setBox(id,1,Date.now());}
function relearned(id){setBox(id,1,Date.now()+DAY);}
function neutral(id){var b=box(id);if(b===0)setBox(id,1,Date.now()+DAY);else setBox(id,b,Date.now()+INT[b]*DAY);}
function pairUp(id){ // розпізнавання в «Парах» — слабший сигнал, ящик не вище 3
  var b=box(id),now=Date.now();
  if(b===0)setBox(id,1,now);
  else if(isDue(id,now)&&b<LEARNED)setBox(id,b+1,now+INT[b+1]*DAY);
}
/* облік відповіді: статистика помилок + щоденна ціль + серія */
function track(id,ok){
  var s=W[id];if(!s)s=W[id]={b:0,d:0,m:0,n:0};
  s.n++;if(!ok)s.m++;
  var k=dateKey(new Date());META.days[k]=(META.days[k]||0)+1;
  if(META.days[k]>=META.goal&&META.goalDays.indexOf(k)<0){
    META.goalDays.push(k);
    setTimeout(function(){toast(t('goalReached'));cnf();},400);
  }
}
function todayCount(){return META.days[dateKey(new Date())]||0;}
function streakNow(){
  var set={};META.goalDays.forEach(function(k){set[k]=1;});
  var d=new Date(),n=0;if(!set[dateKey(d)])d.setDate(d.getDate()-1);
  while(set[dateKey(d)]){n++;d.setDate(d.getDate()-1);}
  return n;
}
function streakBest(){
  var ks=META.goalDays.slice().sort(),best=0,cur=0,prev=null;
  ks.forEach(function(k){var dt=new Date(k+'T12:00:00');if(prev&&Math.round((dt-prev)/DAY)===1)cur++;else cur=1;if(cur>best)best=cur;prev=dt;});
  return best;
}
function stateObj(){
  var o={};Object.keys(W).forEach(function(id){var s=W[id];o[id]=[s.b,s.d,s.m||0,s.n||0];});
  var cut=dateKey(new Date(Date.now()-120*DAY));   // зберігаємо лише останні 120 днів активності
  Object.keys(META.days).forEach(function(k){if(k<cut)delete META.days[k];});
  return{app:'deutsch-b1',v:16,w:o,meta:META};
}
function save(){try{localStorage.setItem(SK,JSON.stringify(stateObj()));}catch(e){}}
function applyState(d){
  W={};
  Object.keys(d.w||{}).forEach(function(id){
    var a=d.w[id];
    if(WORD[id]&&Array.isArray(a)&&typeof a[0]==='number')W[id]={b:a[0],d:+a[1]||0,m:+a[2]||0,n:+a[3]||0};
  });
  var m=d.meta||{};
  META=defMeta();
  if(m.days&&typeof m.days==='object')META.days=m.days;
  if(Array.isArray(m.goalDays))META.goalDays=m.goalDays;
  if(GOALS.indexOf(m.goal)>=0)META.goal=m.goal;
  if(m.last&&typeof m.last==='object')META.last=m.last;
  if(typeof m.rem==='string'&&/^\d\d:\d\d$/.test(m.rem))META.rem=m.rem;
}
function getLS(k){try{return localStorage.getItem(k);}catch(e){return null;}}
function load(){
  var raw=getLS(SK);
  if(raw){try{applyState(JSON.parse(raw));}catch(e){}return;}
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
function weakWords(limit){
  return Object.keys(W).filter(function(id){return WORD[id]&&W[id].m>0;}).sort(function(a,b){
    return W[b].m-W[a].m||(W[b].m/W[b].n)-(W[a].m/W[a].n);
  }).slice(0,limit);
}
function weakUnits(){
  return UNITS.map(function(u){
    var m=0,n=0;u.words.forEach(function(w){var s=W[w.id];if(s){m+=s.m;n+=s.n;}});
    return{u:u,m:m,n:n,rate:n?m/n:0};
  }).filter(function(x){return x.n>=10&&x.m>0;}).sort(function(a,b){return b.rate-a.rate;}).slice(0,5);
}

/* ═══ ГОЛОВНИЙ ЕКРАН ═══ */
function stageName(n){return n===2?t('pairs'):n===3?t('write'):t('cards');}
function launch(unit,stage){if(stage===2)startS2(unit);else if(stage===3)startS3(unit);else startS1(unit);}
function renderToday(totalDue,bu,bd){
  var n=todayCount(),g=META.goal,pct=Math.min(100,Math.round(n/g*100)),done=n>=g,tgt;
  if(bu&&bd>0)tgt={unit:bu,stage:1,due:true,title:t('continueLearning'),sub:t('review').replace('{n}',bd)+' · '+unitTitle(bu)};
  else{
    var lu=null;if(META.last)for(var i=0;i<UNITS.length;i++){if(UNITS[i].id===META.last.uid)lu=UNITS[i];}
    if(lu)tgt={unit:lu,stage:META.last.stage,due:false,title:t('continueLearning'),sub:unitTitle(lu)+' · '+stageName(META.last.stage)};
    else tgt={unit:UNITS[0],stage:1,due:false,title:t('startLearning'),sub:unitTitle(UNITS[0])+' · '+t('cards')};
  }
  $('today').innerHTML=
    '<div class="today-top"><div class="streak">'+icon('flame')+'<div><b>'+streakNow()+'</b><small>'+H(t('streakLabel'))+'</small></div></div>'+
    '<div class="goal'+(done?' done':'')+'"><div class="goal-lbl"><span>'+H(done?t('goalDone'):t('goalLabel'))+'</span><span>'+n+' / '+g+'</span></div>'+
    '<div class="goal-bar" role="progressbar" aria-label="'+H(t('goalLabel'))+'" aria-valuemin="0" aria-valuemax="'+g+'" aria-valuenow="'+Math.min(n,g)+'"><div class="goal-fill" style="width:'+pct+'%"></div></div></div></div>'+
    '<button class="continue'+(tgt.due?' is-due':'')+'" id="continue-btn" type="button">'+icon('play')+'<span><b>'+H(tgt.title)+'</b><small>'+H(tgt.sub)+'</small></span></button>';
  $('continue-btn').addEventListener('click',function(){launch(tgt.unit,tgt.stage);});
}
var WODOPEN=false;
function wodWord(){var k=dateKey(new Date()),h=7;for(var i=0;i<k.length;i++)h=(h*31+k.charCodeAt(i))>>>0;return ALL[h%ALL.length];}
function renderWod(refocus){
  var w=wodWord(),el=$('wod'),ex=exTr(w);
  el.innerHTML='<div class="wod-lbl">'+icon('sparkles')+'<span>'+H(t('wod'))+'</span></div>'+
    '<div class="wod-de" lang="de">'+H(w.de)+'</div>'+(w.exDe?'<div class="wod-ex" lang="de">'+H(w.exDe)+'</div>':'')+
    (WODOPEN?'<div class="wod-tr"><b>'+H(tr(w))+'</b>'+(ex?'<span>'+H(ex)+'</span>':'')+'</div>':'')+
    '<button class="wod-btn" type="button" aria-expanded="'+WODOPEN+'">'+icon('eye')+'<span>'+H(WODOPEN?t('hideTr'):t('showTr'))+'</span></button>';
  var b=el.querySelector('.wod-btn');
  b.addEventListener('click',function(){WODOPEN=!WODOPEN;renderWod(true);});
  if(refocus)b.focus();
}
function renderApp(){
  var now=Date.now(),tk=masteredAll(),tw=TOTAL,pct=tw>0?Math.round(tk/tw*100):0;
  var lvls=t('levelNames'),totalDue=0,bu=null,bd=0;
  var thr=[Math.round(tw*.1),Math.round(tw*.3),Math.round(tw*.6),Math.round(tw*.85),tw];
  var lv=lvls[0];for(var i=0;i<thr.length;i++){if(tk<=thr[i]){lv=lvls[i];break;}}
  $('hdr-fill').style.width=pct+'%';$('hdr-bar').setAttribute('aria-valuenow',pct);$('hdr-bar').setAttribute('aria-label',t('progress'));
  $('hdr-sub').textContent=tk+' / '+tw+' '+t('wordsLearned');
  $('hdr-l').textContent=pct+'%';
  $('hdr-r').textContent=t('vocab')+': '+lv;
  $('sv1').textContent=tk;$('sv2').textContent=tw;$('sv3').textContent=pct+'%';
  $('sl1').textContent=t('learned');$('sl2').textContent=t('totalWords');$('sl3').textContent=t('progress');
  $('cookie-link').textContent=t('cookieLink');
  var ib=$('info-btn');ib.innerHTML=icon('chart-column');ib.setAttribute('aria-label',t('infoTitle'));ib.title=t('infoTitle');
  var html='';
  UNITS.forEach(function(u){
    var known=masteredIn(u),wt=u.words.length,p=wt>0?Math.round(known/wt*100):0,du=dueIn(u,now),lk=unitLook(u);totalDue+=du;
    if(du>bd){bd=du;bu=u;}
    html+='<section class="unit" data-uid="'+u.id+'" style="--c:'+lk.color+'" aria-label="'+H(unitTitle(u))+'">'+
      '<div class="unit-hdr"><div class="unit-icon">'+icon(lk.icon)+'</div>'+
      '<div class="unit-info"><div class="unit-title"><span>'+H(unitTitle(u))+'</span>'+(du?'<span class="unit-due" aria-label="'+H(t('review').replace('{n}',du))+'">'+icon('bell')+du+'</span>':'')+'</div>'+
      '<div class="unit-bar-row"><div class="unit-bar" role="progressbar" aria-label="'+H(unitTitle(u)+': '+t('progress'))+'" aria-valuemin="0" aria-valuemax="'+wt+'" aria-valuenow="'+known+'"><div class="unit-bar-fill" style="width:'+p+'%"></div></div>'+
      '<div class="unit-pct">'+known+'/'+wt+'</div></div></div></div>'+
      '<div class="unit-actions">'+
      '<button class="ubtn ubtn-main'+(du?' is-due':'')+'" data-uid="'+u.id+'" data-stage="1">'+icon(du?'rotate-ccw':'layers')+'<span>'+(du?t('review').replace('{n}',du):t('cards'))+'</span></button>'+
      '<button class="ubtn-more" type="button" aria-expanded="false" aria-label="'+H(t('moreModes'))+'" title="'+H(t('moreModes'))+'">'+icon('chevron-down')+'</button></div>'+
      '<div class="unit-more">'+
      '<button class="ubtn ubtn-alt" data-uid="'+u.id+'" data-stage="2">'+icon('puzzle')+'<span>'+t('pairs')+'</span></button>'+
      '<button class="ubtn ubtn-alt" data-uid="'+u.id+'" data-stage="3">'+icon('pen-line')+'<span>'+t('write')+'</span></button>'+
      '</div></section>';
  });
  renderToday(totalDue,bu,bd);renderWod();
  var el=$('unit-list');el.innerHTML=html;
  el.querySelectorAll('.ubtn').forEach(function(btn){
    btn.addEventListener('click',function(){
      var uid=btn.getAttribute('data-uid'),st=btn.getAttribute('data-stage'),unit=null;
      for(var i=0;i<UNITS.length;i++){if(UNITS[i].id===uid){unit=UNITS[i];break;}}
      if(unit)launch(unit,+st);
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
  if(mode==='info')renderInfo();
}
document.querySelectorAll('.seg button').forEach(function(b){b.addEventListener('click',function(){setLang(b.getAttribute('data-lang'));});});
$('info-btn').addEventListener('click',function(){openInfo();});
try{if(window.matchMedia)matchMedia('(prefers-color-scheme: dark)').addEventListener('change',function(){if(themePref==='auto')applyTheme();});}catch(e){}

/* ═══ ДОПОМІЖНІ: оголошення для скрінрідерів, тост, діалог ═══ */
function announce(msg){var e=$('sr');e.textContent='';setTimeout(function(){e.textContent=msg;},30);}
var toastT=null;
function toast(msg){var e=$('toast');e.textContent=msg;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(function(){e.classList.remove('on');},2600);}
var lastFocus=null;
function modalOpen(){return !!$('modal').firstChild;}
function closeModal(){
  $('modal').innerHTML='';
  if(lastFocus&&lastFocus.focus){try{lastFocus.focus();}catch(e){}}
  lastFocus=null;
}
function dialog(o){
  lastFocus=document.activeElement;
  var m=$('modal');
  m.innerHTML='<div class="modal-back"><div class="modal" role="alertdialog" aria-modal="true" aria-labelledby="md-t" aria-describedby="md-p">'+
    '<h2 id="md-t"></h2><p id="md-p"></p><div class="modal-btns"><button type="button" id="md-c"></button><button type="button" id="md-o"></button></div></div></div>';
  $('md-t').textContent=o.title;$('md-p').textContent=o.text;
  $('md-c').textContent=o.cancel||t('cancel');
  var ok=$('md-o');ok.textContent=o.ok;ok.className=o.danger?'danger':'ok';
  $('md-c').addEventListener('click',closeModal);
  ok.addEventListener('click',function(){closeModal();if(o.onOk)o.onOk();});
  m.querySelector('.modal-back').addEventListener('click',function(e){if(e.target===e.currentTarget)closeModal();});
  m.querySelector('.modal').addEventListener('keydown',function(e){   // Tab не виходить за межі діалогу
    if(e.key!=='Tab')return;
    var a=$('md-c'),b=$('md-o');
    if(e.shiftKey&&document.activeElement===a){e.preventDefault();b.focus();}
    else if(!e.shiftKey&&document.activeElement===b){e.preventDefault();a.focus();}
  });
  $('md-c').focus();
}
function copyText(txt,done){
  function fallback(){
    var ta=document.createElement('textarea');ta.value=txt;ta.setAttribute('readonly','');ta.style.cssText='position:fixed;opacity:0;top:0';
    document.body.appendChild(ta);ta.select();var ok=false;try{ok=document.execCommand('copy');}catch(e){}
    document.body.removeChild(ta);if(ok&&done)done();
  }
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(function(){if(done)done();},fallback);
  else fallback();
}
function download(name,text,type){
  var b=new Blob([text],{type:type}),a=document.createElement('a');
  a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();
  setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},1500);
}

/* ═══ ОВЕРЛЕЙ ЕТАПУ (з підтвердженням виходу і системною кнопкою «назад») ═══ */
var mode=null; // 's1' | 's2' | 's3' | 'info' | null
var closeTimer=null,histPushed=false;
function openStage(variant){
  clearTimeout(closeTimer);
  var s=$('stage');s.setAttribute('data-v',variant||'plain');s.className='on';s.setAttribute('tabindex','-1');try{s.focus({preventScroll:true});}catch(e){}
  $('st-prog-bar').style.visibility='visible';
  if(!histPushed){try{history.pushState({st:1},'');histPushed=true;}catch(e){}}
}
function closeStage(){
  mode=null;
  if(histPushed){histPushed=false;try{history.back();}catch(e){}}
  var s=$('stage');s.className='out';renderApp();
  clearTimeout(closeTimer);closeTimer=setTimeout(function(){s.className='';},190);
}
function needsConfirm(){return(mode==='s2'&&P2.done>0&&!P2.finished)||(mode==='s3'&&(P3.idx>0||P3.total>0)&&!P3.finished);}
function requestClose(fromPop){
  if(needsConfirm()){
    if(fromPop&&!histPushed){try{history.pushState({st:1},'');histPushed=true;}catch(e){}}
    dialog({title:t('leaveTitle'),text:t('leaveText'),ok:t('leave'),cancel:t('stay'),onOk:closeStage});
  }else closeStage();
}
window.addEventListener('popstate',function(){
  if(!histPushed)return;
  histPushed=false;
  if(modalOpen()){closeModal();try{history.pushState({st:1},'');histPushed=true;}catch(e){}return;}
  if(mode)requestClose(true);
});
function buildHeader(title,sub){
  var hdr=$('st-hdr');
  hdr.innerHTML='<button class="st-back-btn" aria-label="'+H(t('toThemes'))+'">'+icon('arrow-left')+'</button>'+
    '<div><h2 class="st-title">'+H(title)+'</h2><div class="st-subtitle">'+H(sub)+'</div></div>';
  hdr.querySelector('.st-back-btn').addEventListener('click',function(){requestClose(false);});
}
function setProgress(pct,color){
  var f=$('st-prog-fill');f.style.width=pct+'%';f.style.background=color||'var(--gr)';
  $('st-prog-bar').setAttribute('aria-valuenow',pct);
}
function showDone(iconName,title,sub,color,repLabel,repFn){
  var body=$('st-body');
  var div=document.createElement('div');div.className='stage-done';
  div.innerHTML='<div class="sd-ic" style="--dc:'+color+'">'+icon(iconName)+'</div><div class="sd-title" role="status">'+H(title)+'</div><div class="sd-sub">'+H(sub)+'</div>';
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
    var el=document.createElement('div');el.className='cf';el.setAttribute('aria-hidden','true');
    el.style.left=Math.random()*100+'vw';el.style.width=(7+Math.random()*7)+'px';el.style.height=(7+Math.random()*7)+'px';
    el.style.background=c[i%c.length];el.style.borderRadius=Math.random()>.5?'50%':'3px';
    el.style.animationDelay=Math.random()*.7+'s';el.style.animationDuration=(1.5+Math.random())+'s';
    document.body.appendChild(el);setTimeout(function(){if(el.parentNode)el.parentNode.removeChild(el);},2900);
  })(i);}
}

/* ═══ ЕТАП 1: КАРТКИ ═══ */
var S1={unit:null,q:[],total:0,done:0,cram:false,failed:new Set(),cur:null,flipped:false,busy:false};
function setLast(unit,stage){if(unit&&unit.id!=='weak'){META.last={uid:unit.id,stage:stage};save();}}
function startS1(unit,cram){
  var now=Date.now(),q;
  if(cram)q=shuffle(unit.words.map(function(w){return w.id;}));
  else{
    var due=unit.words.filter(function(w){return isDue(w.id,now);}).sort(function(a,b){return W[a.id].d-W[b.id].d;}).map(function(w){return w.id;});
    var fresh=unit.words.filter(function(w){return box(w.id)===0;}).slice(0,NEW_PER_SESSION).map(function(w){return w.id;});
    q=due.concat(fresh);
  }
  S1={unit:unit,q:q,total:q.length,done:0,cram:!!cram,failed:new Set(),cur:null,flipped:false,busy:false};
  setLast(unit,1);mode='s1';openStage('dark');buildHeader(unitTitle(unit),t('cardsLabel'));renderS1();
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
  card.tabIndex=0;card.setAttribute('role','button');card.setAttribute('aria-label',w.de+' — '+t('flipHint'));
  var fr=document.createElement('div');fr.className='fc-face fc-front';fr.setAttribute('lang','de');
  var de=document.createElement('div');de.className='fc-de';de.textContent=w.de;fr.appendChild(de);
  if(w.exDe){var ex=document.createElement('div');ex.className='fc-ex';ex.textContent=w.exDe;fr.appendChild(ex);}
  var bk=document.createElement('div');bk.className='fc-face fc-back';
  var ua=document.createElement('div');ua.className='fc-ua';ua.textContent=tr(w);bk.appendChild(ua);
  var e2=exTr(w);if(e2){var ex2=document.createElement('div');ex2.className='fc-ex-ua';ex2.textContent=e2;bk.appendChild(ex2);}
  card.appendChild(fr);card.appendChild(bk);wrap.appendChild(card);
  var tools=document.createElement('div');tools.className='fc-tools';
  var cnt=document.createElement('div');cnt.className='fc-cnt-label';
  cnt.textContent=t('learned')+' '+masteredIn(u)+'/'+u.words.length+' • '+t('remaining')+': '+q.length;
  var act=document.createElement('div');act.className='fc-actions';
  var bAg=document.createElement('button');bAg.className='fc-btn fc-btn-ag';bAg.innerHTML=icon('rotate-ccw')+'<span>'+H(t('again'))+'</span>';bAg.setAttribute('aria-label',t('again'));
  var bKn=document.createElement('button');bKn.className='fc-btn fc-btn-kn';bKn.innerHTML=icon('check')+'<span>'+H(t('know'))+'</span>';bKn.setAttribute('aria-label',t('know'));
  bAg.addEventListener('click',function(){s1Rate(false);});
  bKn.addEventListener('click',function(){s1Rate(true);});
  act.appendChild(bAg);act.appendChild(bKn);
  var cp=document.createElement('button');cp.type='button';cp.className='fc-copy';cp.innerHTML=icon('copy');cp.setAttribute('aria-label',t('copyWord')+': '+w.de);cp.title=t('copyWord');
  cp.addEventListener('click',function(){copyText(w.de+(w.exDe?'\n'+w.exDe:''),function(){toast(t('copied'));});});
  tools.appendChild(cnt);tools.appendChild(cp);
  area.appendChild(wrap);area.appendChild(tools);area.appendChild(act);
  var body=$('st-body');body.innerHTML='';body.appendChild(area);
  bindS1Pointer(area);
}
function s1Flip(){
  if(S1.busy||!S1.cur)return;
  S1.flipped=!S1.flipped;
  var c=$('fcc');if(c){c.style.transition='transform .45s cubic-bezier(.4,0,.2,1)';c.style.transform='';c.classList.toggle('flipped',S1.flipped);}
  var w=WORD[S1.cur],e2=exTr(w);
  announce(S1.flipped?t('trLabel')+': '+tr(w)+(e2?'. '+e2:''):w.de);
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
  var id=S1.cur;track(id,know);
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
    if(e.target.closest('.fc-actions,.fc-tools'))return;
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
  if(mode!=='s1'||S1.busy||!S1.cur||modalOpen())return;
  if(e.target&&(e.target.tagName==='INPUT'))return;
  var k=e.key,onBtn=e.target&&e.target.tagName==='BUTTON';
  if(k==='ArrowRight'){e.preventDefault();s1Rate(true);}
  else if(k==='ArrowLeft'){e.preventDefault();s1Rate(false);}
  else if(k==='ArrowUp'||k==='ArrowDown'||((k===' '||k==='Enter')&&!onBtn)){e.preventDefault();s1Flip();}
});

/* ═══ ЕТАП 2: ПАРИ ═══
   Сесія: до 36 слів, яких найбільше потребує повторення (прострочені → нові → найнижчий ящик). */
var P2={unit:null,queue:[],pos:0,done:0,missed:new Set(),cur:[],matched:[],selDE:null,selUA:null,grid:null,finished:false};
function startS2(unit){
  var q=ranked(unit,true).slice(0,PAIR_SESSION);
  P2={unit:unit,queue:q,pos:0,done:0,missed:new Set(),cur:[],matched:[],selDE:null,selUA:null,grid:null,finished:false};
  setLast(unit,2);mode='s2';openStage('plain');buildHeader(unitTitle(unit),t('pairs'));nextS2Round();
}
function nextS2Round(){
  var left=P2.queue.length-P2.pos;
  if(left<=0){
    setProgress(100,'var(--pu)');P2.finished=true;
    showDone('award',t('sessionDone'),t('learned')+': '+masteredIn(P2.unit)+' / '+P2.unit.words.length,'#7C5BBF',t('moreRound'),function(){startS2(P2.unit);});
    cnf();return;
  }
  var n=Math.min(12,left);if(left-n<4&&left<=15)n=left; // не залишаємо «хвіст» з 1–3 слів
  P2.cur=shuffle(P2.queue.slice(P2.pos,P2.pos+n));P2.pos+=n;
  P2.matched=[];P2.selDE=null;P2.selUA=null;
  setProgress(Math.round(P2.done/P2.queue.length*100),'var(--pu)');
  renderS2();
}
function tileClick(btn,cls,key,id){
  btn.addEventListener('click',function(){
    if(btn.disabled)return;
    P2[key]=id;
    P2.grid.querySelectorAll('.'+cls+':not(.ok)').forEach(function(x){x.classList.remove('sel');x.setAttribute('aria-pressed','false');});
    btn.classList.add('sel');btn.setAttribute('aria-pressed','true');tryS2Match();
  });
}
function renderS2(){
  var cur=P2.cur,uaOrder=shuffle(cur);
  var wrap=document.createElement('div');wrap.className='m2-body';
  var title=document.createElement('div');title.className='m2-title';title.textContent=t('matchTitle');
  var grid=document.createElement('div');grid.className='m2-grid';P2.grid=grid;
  cur.forEach(function(id,pos){
    var deT=document.createElement('button');deT.type='button';deT.className='m2-tile m2-de-tile';deT.setAttribute('data-id',id);deT.setAttribute('lang','de');deT.setAttribute('aria-pressed','false');deT.textContent=WORD[id].de;
    tileClick(deT,'m2-de-tile','selDE',id);grid.appendChild(deT);
    var uid=uaOrder[pos];
    var uaT=document.createElement('button');uaT.type='button';uaT.className='m2-tile m2-ua-tile';uaT.setAttribute('data-id',uid);uaT.setAttribute('aria-pressed','false');uaT.textContent=tr(WORD[uid]);
    tileClick(uaT,'m2-ua-tile','selUA',uid);grid.appendChild(uaT);
  });
  wrap.appendChild(title);wrap.appendChild(grid);
  var body=$('st-body');body.innerHTML='';body.appendChild(wrap);
}
function markOk(el,txt){   // правильна пара — не лише колір: галочка і disabled
  el.className=el.className.replace(/\bsel\b/,'').trim()+' ok';el.disabled=true;el.setAttribute('aria-pressed','false');
  el.innerHTML='<span>'+H(txt)+'</span>'+icon('check');
}
function tryS2Match(){
  if(P2.selDE===null||P2.selUA===null)return;
  var de=P2.selDE,ua=P2.selUA;P2.selDE=null;P2.selUA=null;
  var g=P2.grid;
  // збіг за id; або однаковий переклад у двох різних слів (щоб не карати за синоніми)
  if(de===ua||tr(WORD[de])===tr(WORD[ua])){
    P2.matched.push(de);P2.done++;
    var first=!P2.missed.has(de);
    track(de,first);
    if(first)pairUp(de);else lapse(de);   // з першої спроби — плюс, з помилкою — мінус
    save();
    var a=g.querySelector('.m2-de-tile[data-id="'+de+'"]'),b=g.querySelector('.m2-ua-tile[data-id="'+ua+'"]');
    if(a)markOk(a,WORD[de].de);if(b)markOk(b,tr(WORD[ua]));
    announce(t('rightAns')+': '+WORD[de].de+' — '+tr(WORD[de]));
    setProgress(Math.round(P2.done/P2.queue.length*100),'var(--pu)');
    if(P2.matched.length===P2.cur.length)setTimeout(function(){if(mode==='s2')nextS2Round();},350);
  }else{
    P2.missed.add(de);
    announce(t('wrongAns'));
    g.querySelectorAll('.m2-de-tile.sel,.m2-ua-tile.sel').forEach(function(x){
      x.classList.remove('sel');x.setAttribute('aria-pressed','false');x.classList.add('wrong');setTimeout(function(){x.classList.remove('wrong');},350);
    });
  }
}

/* ═══ ЕТАП 3: ПИСЬМО ═══ */
var P3={unit:null,queue:[],idx:0,correct:0,total:0,finished:false};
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
  P3={unit:unit,queue:shuffle(q),idx:0,correct:0,total:0,finished:false};
  setLast(unit,3);mode='s3';openStage('plain');buildHeader(unitTitle(unit),t('write'));renderS3();
}
function renderS3(){
  var q=P3.queue,unit=P3.unit;
  if(P3.idx>=q.length){
    var pct=P3.total>0?Math.round(P3.correct/P3.total*100):0;P3.finished=true;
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
    P3.total++;if(good)P3.correct++;track(w.id,good);
    // SRS: вірно → ящик вище; майже (опечатка) → без підвищення; інакше → знову на повторення
    if(r==='ok')gradeUp(w.id);else if(r==='near')neutral(w.id);else lapse(w.id);
    save();
    inp.className='w3-input '+(r==='ok'?'ok':(r==='wrong'?'wrong':'near'));inp.readOnly=true;btn.style.display='none';skip.style.display='none';
    var fb=document.createElement('div');fb.className='w3-feedback '+(r==='ok'?'ok':(r==='wrong'?'wrong':'near'));fb.setAttribute('role','status');
    var pre=r==='ok'?t('correct'):r==='near'?t('almost'):r==='noart'?t('needArt'):r==='wrongart'?t('wrongArt'):t('wrongAns')+': ';
    fb.innerHTML=icon(r==='ok'?'circle-check':(r==='wrong'?'circle-x':'circle-alert'))+'<span></span>';
    var sp=fb.querySelector('span');sp.appendChild(document.createTextNode(pre));
    if(r!=='ok'){var de2=document.createElement('span');de2.setAttribute('lang','de');de2.style.display='inline';de2.style.fontWeight='800';de2.textContent=w.de;sp.appendChild(de2);}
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

/* ═══ СТАТИСТИКА Й НАЛАШТУВАННЯ ═══ */
function openInfo(){
  mode='info';openStage('plain');
  $('st-prog-bar').style.visibility='hidden';
  renderInfo();
}
function startWeak(){
  var ids=weakWords(30);if(!ids.length)return;
  var pseudo={id:'weak',title:{uk:LANGS.uk.weakTitle,en:LANGS.en.weakTitle},words:ids.map(function(id){return WORD[id];})};
  startS1(pseudo,true);
}
function totalAnswers(){var n=0;Object.keys(W).forEach(function(id){n+=W[id].n||0;});return n;}
function segHtml(id,items,cur){
  return '<div class="seg2" id="'+id+'" role="group">'+items.map(function(i){
    return '<button type="button" data-v="'+i[0]+'" aria-pressed="'+(String(i[0])===String(cur))+'">'+H(i[1])+'</button>';}).join('')+'</div>';
}
function renderInfo(){
  var body=$('st-body'),keep=body.firstChild&&body.firstChild.scrollTop||0;
  buildHeader(t('infoTitle'),'');
  var h='<div class="info-body">';
  // активність
  var days=[],mx=META.goal;
  for(var i=6;i>=0;i--){var d=new Date();d.setDate(d.getDate()-i);var c=META.days[dateKey(d)]||0;if(c>mx)mx=c;days.push({d:d,c:c});}
  h+='<section class="info-sec"><h2>'+H(t('secActivity'))+'</h2><div class="kpis">'+
    '<div class="kpi"><b>'+streakNow()+'</b><span>'+H(t('streakLabel'))+'</span></div>'+
    '<div class="kpi"><b>'+streakBest()+'</b><span>'+H(t('bestStreak'))+'</span></div>'+
    '<div class="kpi"><b>'+totalAnswers()+'</b><span>'+H(t('totalAnswers'))+'</span></div></div>'+
    '<h3>'+H(t('last7'))+'</h3><div class="wk" role="img" aria-label="'+H(t('last7')+': '+days.map(function(x){return x.c;}).join(', '))+'">'+
    days.map(function(x){
      var hgt=x.c?Math.max(6,Math.round(x.c/mx*76)):4,hit=x.c>=META.goal;
      return '<div class="wk-col"><span class="wk-v">'+(x.c||'')+'</span><div class="wk-bar'+(hit?' hit':(x.c?' on':''))+'" style="height:'+hgt+'px"></div><span class="wk-d">'+
        H(x.d.toLocaleDateString(lang==='en'?'en':'uk',{weekday:'short'}))+'</span></div>';}).join('')+'</div></section>';
  // слабкі місця
  var ww=weakWords(10),wu=weakUnits();
  h+='<section class="info-sec"><h2>'+H(t('secWeak'))+'</h2>';
  if(!ww.length)h+='<p class="empty">'+H(t('noWeak'))+'</p>';
  else{
    h+='<h3>'+H(t('weakWordsH'))+'</h3>'+ww.map(function(id){
      var w=WORD[id],s=W[id];
      return '<div class="rowi"><div class="l"><b lang="de">'+H(w.de)+'</b><span>'+H(tr(w))+'</span></div><div class="r">'+s.m+' / '+s.n+'</div></div>';}).join('');
    if(wu.length)h+='<h3>'+H(t('weakUnitsH'))+'</h3>'+wu.map(function(x){
      var pc=Math.round(x.rate*100);
      return '<div class="rowi"><div class="l" style="flex:1"><b>'+H(unitTitle(x.u))+'</b><div class="mini-bar"><i style="width:'+pc+'%"></i></div></div><div class="r">'+pc+'% '+H(t('errRate'))+'</div></div>';}).join('');
    h+='<div class="btn-row"><button type="button" class="btn2 primary" id="i-weak">'+icon('rotate-ccw')+'<span>'+H(t('trainWeak'))+'</span></button></div>';
  }
  h+='</section>';
  // налаштування
  h+='<section class="info-sec"><h2>'+H(t('secSettings'))+'</h2>'+
    '<h3>'+H(t('dailyGoal'))+'</h3>'+segHtml('i-goal',GOALS.map(function(g){return[g,g];}),META.goal)+
    '<h3>'+H(t('themeLabel'))+'</h3>'+segHtml('i-theme',[['auto',t('themeAutoS')],['light',t('themeLightS')],['dark',t('themeDarkS')]],themePref)+
    '<h3>'+H(t('reminder'))+'</h3><p>'+H(t('reminderHint'))+'</p>'+
    '<div class="field"><label for="i-time">'+H(t('remTime'))+'</label><input class="inp" id="i-time" type="time" value="'+META.rem+'"></div>'+
    '<div class="btn-row"><button type="button" class="btn2" id="i-ics">'+icon('calendar-plus')+'<span>'+H(t('addToCal'))+'</span></button></div></section>';
  // резервна копія
  h+='<section class="info-sec"><h2>'+H(t('backup'))+'</h2><p>'+H(t('backupHint'))+'</p><div class="btn-row">'+
    '<button type="button" class="btn2 primary" id="i-exp">'+icon('download')+'<span>'+H(t('exportBtn'))+'</span></button>'+
    '<button type="button" class="btn2" id="i-copy">'+icon('copy')+'<span>'+H(t('copyBtn'))+'</span></button>'+
    '<button type="button" class="btn2" id="i-imp">'+icon('upload')+'<span>'+H(t('importBtn'))+'</span></button>'+
    '<button type="button" class="btn2 danger" id="i-reset">'+icon('trash-2')+'<span>'+H(t('resetBtn'))+'</span></button></div>'+
    '<input type="file" id="i-file" accept=".json,application/json" hidden></section>';
  // встановлення + cookie
  var ios=/iphone|ipad|ipod/i.test(navigator.userAgent)&&!window.navigator.standalone;
  h+='<section class="info-sec"><h2>'+H(t('installH'))+'</h2>'+
    (deferredInstall?'<div class="btn-row"><button type="button" class="btn2 primary" id="i-inst">'+icon('smartphone')+'<span>'+H(t('installBtn'))+'</span></button></div>':(ios?'<p>'+H(t('iosHint'))+'</p>':''))+
    '<div class="btn-row"><button type="button" class="btn2" id="i-ck">'+icon('settings')+'<span>'+H(t('cookieH'))+'</span></button></div></section></div>';
  body.innerHTML=h;
  var ib=body.firstChild;ib.scrollTop=keep;
  function on(id,fn){var e=$(id);if(e)e.addEventListener('click',fn);}
  on('i-weak',startWeak);
  $('i-goal').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;META.goal=+b.getAttribute('data-v');save();renderInfo();renderApp();});
  $('i-theme').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;setTheme(b.getAttribute('data-v'));renderInfo();});
  $('i-time').addEventListener('change',function(){if(/^\d\d:\d\d$/.test(this.value)){META.rem=this.value;save();}});
  on('i-ics',makeICS);
  on('i-exp',function(){download('deutsch-b1-progress-'+dateKey(new Date())+'.json',JSON.stringify(stateObj()),'application/json');toast(t('exported'));});
  on('i-copy',function(){copyText(JSON.stringify(stateObj()),function(){toast(t('copied'));});});
  on('i-imp',function(){$('i-file').click();});
  $('i-file').addEventListener('change',function(){
    var f=this.files&&this.files[0];this.value='';if(!f)return;
    var r=new FileReader();
    r.onload=function(){
      var d=null;try{d=JSON.parse(r.result);}catch(e){}
      if(!d||d.app!=='deutsch-b1'||!d.w||typeof d.w!=='object'){toast(t('importErr'));return;}
      var n=Object.keys(d.w).filter(function(id){return WORD[id];}).length;
      if(!n){toast(t('importErr'));return;}
      dialog({title:t('importTitle'),text:t('importText'),ok:t('replace'),onOk:function(){applyState(d);save();renderInfo();renderApp();toast(t('imported').replace('{n}',n));}});
    };
    r.onerror=function(){toast(t('importErr'));};
    r.readAsText(f);
  });
  on('i-reset',function(){
    dialog({title:t('resetTitle'),text:t('resetText'),ok:t('resetOk'),danger:true,onOk:function(){W={};META=defMeta();save();renderInfo();renderApp();toast(t('resetDone'));}});
  });
  on('i-inst',function(){
    if(!deferredInstall)return;
    deferredInstall.prompt();deferredInstall=null;renderInfo();
  });
  on('i-ck',function(){closeStage();showCookie();});
}
/* нагадування: браузерний застосунок не може сам надсилати сповіщення → щоденна подія календаря (.ics) */
function icsEsc(x){return String(x).replace(/\\/g,'\\\\').replace(/;/g,'\;').replace(/,/g,'\\,').replace(/\n/g,'\\n');}
function makeICS(){
  var hm=META.rem.split(':'),d=new Date();d.setHours(+hm[0],+hm[1],0,0);
  if(d<new Date())d.setDate(d.getDate()+1);
  var st=d.getFullYear()+pad(d.getMonth()+1)+pad(d.getDate())+'T'+pad(d.getHours())+pad(d.getMinutes())+'00';
  var n=new Date(),stamp=n.getUTCFullYear()+pad(n.getUTCMonth()+1)+pad(n.getUTCDate())+'T'+pad(n.getUTCHours())+pad(n.getUTCMinutes())+pad(n.getUTCSeconds())+'Z';
  var L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Deutsch B1//EN','CALSCALE:GREGORIAN','BEGIN:VEVENT','UID:deutsch-b1-daily@deutsch-b1',
    'DTSTAMP:'+stamp,'DTSTART:'+st,'DURATION:PT10M','RRULE:FREQ=DAILY','SUMMARY:'+icsEsc(t('calSummary')),'DESCRIPTION:'+icsEsc(t('calDesc')),
    'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+icsEsc(t('calSummary')),'TRIGGER:PT0M','END:VALARM','END:VEVENT','END:VCALENDAR'];
  download('deutsch-b1-reminder.ics',L.join('\r\n')+'\r\n','text/calendar');
}

/* ═══ PWA: встановлення, офлайн, стійке сховище ═══ */
var deferredInstall=null;
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferredInstall=e;if(mode==='info')renderInfo();});
window.addEventListener('appinstalled',function(){deferredInstall=null;if(mode==='info')renderInfo();});
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();}catch(e){}
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol)){
  window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){});});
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
document.addEventListener('keydown',function(e){
  if(e.key!=='Escape')return;
  if(modalOpen()){closeModal();return;}
  if($('cookie').classList.contains('on')&&getConsent()===null)return;
  if(mode)requestClose(false);
});
setLang(lang);
})();
