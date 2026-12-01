// MEMO CARS iPhone: the app works offline; data always goes to Google (never cached here)
var C='mc-ios-202612011908';
var SHELL=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(SHELL);}).then(function(){return self.skipWaiting();}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C;}).map(function(x){return caches.delete(x);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){
  var r=e.request,u=new URL(r.url);
  if(r.method!=='GET')return;
  if(u.origin===location.origin){
    if(r.mode==='navigate'||/\/(index\.html)?$/.test(u.pathname)){
      e.respondWith(fetch(r).then(function(res){var cp=res.clone();caches.open(C).then(function(c){c.put('index.html',cp);});return res;})
        .catch(function(){return caches.match('index.html');}));return;}
    e.respondWith(caches.match(r).then(function(m){return m||fetch(r);}));return;}
  if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    e.respondWith(caches.open(C).then(function(c){return c.match(r).then(function(m){
      var f=fetch(r).then(function(res){c.put(r,res.clone());return res;}).catch(function(){return m;});return m||f;});}));}
});
