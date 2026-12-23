// Offline support. The cache name and file list below are filled in by build-site.cjs (the name changes whenever any file changes).
const CACHE = 'pakipaki-5fe6f0d83c';
const FILES = ["./","cards/chukichi-1.png","cards/chukichi-2.png","cards/daikichi-1.png","cards/daikichi-2.png","cards/kichi-1.png","cards/kichi-2.png","cards/renewal.png","cards/shokichi-1.png","cards/shokichi-2.png","cards/suekichi-1.png","cards/suekichi-2.png","fonts/OFL.txt","fonts/darumadrop-101.woff2","fonts/darumadrop-102.woff2","fonts/darumadrop-105.woff2","fonts/darumadrop-106.woff2","fonts/darumadrop-107.woff2","fonts/darumadrop-108.woff2","fonts/darumadrop-110.woff2","fonts/darumadrop-111.woff2","fonts/darumadrop-113.woff2","fonts/darumadrop-114.woff2","fonts/darumadrop-115.woff2","fonts/darumadrop-116.woff2","fonts/darumadrop-117.woff2","fonts/darumadrop-118.woff2","fonts/darumadrop-119.woff2","fonts/darumadrop-3.woff2","fonts/darumadrop-54.woff2","fonts/darumadrop-55.woff2","fonts/darumadrop-57.woff2","fonts/darumadrop-58.woff2","fonts/darumadrop-59.woff2","fonts/darumadrop-60.woff2","fonts/darumadrop-61.woff2","fonts/darumadrop-62.woff2","fonts/darumadrop-63.woff2","fonts/darumadrop-65.woff2","fonts/darumadrop-66.woff2","fonts/darumadrop-69.woff2","fonts/darumadrop-70.woff2","fonts/darumadrop-71.woff2","fonts/darumadrop-73.woff2","fonts/darumadrop-74.woff2","fonts/darumadrop-76.woff2","fonts/darumadrop-77.woff2","fonts/darumadrop-79.woff2","fonts/darumadrop-80.woff2","fonts/darumadrop-81.woff2","fonts/darumadrop-82.woff2","fonts/darumadrop-83.woff2","fonts/darumadrop-84.woff2","fonts/darumadrop-85.woff2","fonts/darumadrop-86.woff2","fonts/darumadrop-87.woff2","fonts/darumadrop-88.woff2","fonts/darumadrop-89.woff2","fonts/darumadrop-91.woff2","fonts/darumadrop-93.woff2","fonts/darumadrop-94.woff2","fonts/darumadrop-95.woff2","fonts/darumadrop-97.woff2","fonts/darumadrop-98.woff2","fonts/darumadrop-99.woff2","fonts/darumadrop-latin-ext.woff2","fonts/darumadrop-latin.woff2","fonts/darumadrop.css","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","manifest.webmanifest","ogp.png","play3d.js","privacy.html","share/chukichi-1.html","share/chukichi-2.html","share/daikichi-1.html","share/daikichi-2.html","share/kichi-1.html","share/kichi-2.html","share/shokichi-1.html","share/shokichi-2.html","share/suekichi-1.html","share/suekichi-2.html","sq/bg.webp","sq/il_blueberry.png","sq/il_bread.png","sq/il_choco.png","sq/il_macaron.png","sq/il_melonpan.png","sq/il_milk.png","sq/il_nikuman.png","sq/il_pancake.png","sq/il_popsicle.png","sq/il_waffle.png","sq/il_wholecake.png"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => /^pakipaki-[0-9a-f]{10}$/.test(k) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return; // ads and analytics go straight to the network
  if(!req.url.startsWith(self.registration.scope))return;
  if(req.mode==='navigate'){
    const url=new URL(req.url);url.search='';url.hash='';
    const key=url.href===new URL('index.html',self.registration.scope).href?self.registration.scope:url.href;
    e.respondWith(fetch(req).catch(async()=> (await caches.match(key)) || caches.match(self.registration.scope)));
    return;
  }
  if(new URL(req.url).pathname.endsWith('/play3d.js')){
    e.respondWith(fetch(req).catch(()=>caches.match(req,{ignoreSearch:true})));return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
