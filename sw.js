/* Service worker: застосунок працює офлайн.
   Стратегія: кеш одразу + оновлення у фоні (stale-while-revalidate).
   Щоб примусово оновити всім, змініть версію CACHE нижче. */
var CACHE='deutsch-b1-v2';
var ASSETS=['./','index.html','styles.css','app.js','words.js','icons.js','manifest.webmanifest',
  'icon-192.png','icon-512.png','apple-touch-icon.png',
  'manrope-cyrillic-wght-normal.woff2','manrope-latin-wght-normal.woff2','manrope-latin-ext-wght-normal.woff2'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(ASSETS);}).then(function(){return self.skipWaiting();}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){return k!==CACHE;}).map(function(k){return caches.delete(k);}));
  }).then(function(){return self.clients.claim();}));
});
self.addEventListener('fetch',function(e){
  var req=e.request;
  if(req.method!=='GET')return;
  var url=new URL(req.url);
  if(url.origin!==location.origin)return;               // Google Analytics тощо — напряму з мережі
  e.respondWith(caches.match(req,{ignoreSearch:true}).then(function(cached){
    var net=fetch(req).then(function(res){
      if(res&&res.ok){var copy=res.clone();caches.open(CACHE).then(function(c){c.put(req,copy);});}
      return res;
    }).catch(function(){
      return cached||(req.mode==='navigate'?caches.match('index.html'):undefined);
    });
    return cached||net;
  }));
});
