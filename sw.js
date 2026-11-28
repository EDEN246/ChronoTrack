var V="chronotrack-v0.8.0",FONTS="chronotrack-fonts";
var CORE=["./","index.html","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","icons/apple-touch-icon.png","icons/favicon-32.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(CORE)}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==V&&n!==FONTS}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){
  var r=e.request,u=new URL(r.url);
  if(r.method!=="GET")return;
  if(u.hostname==="fonts.googleapis.com"||u.hostname==="fonts.gstatic.com"){
    e.respondWith(caches.open(FONTS).then(function(c){return c.match(r).then(function(m){
      var f=fetch(r).then(function(n){c.put(r,n.clone());return n}).catch(function(){return m});
      return m||f})}));return}
  if(u.origin!==location.origin)return;
  e.respondWith(fetch(r).then(function(n){var cp=n.clone();caches.open(V).then(function(c){c.put(r,cp)});return n}).catch(function(){return caches.match(r).then(function(m){return m||(r.mode==="navigate"?caches.match("index.html"):undefined)})}));
});
