const CACHE='ljfc-v1-test-shell-v11';
const STATIC=['./index.html','./style.css','./app.js','./config.js','./firebase-public.js','./push.js','./manifest.webmanifest','./logo.webp','./stadium.webp','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(STATIC))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('ljfc-v1-test-shell-')&&k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==self.location.origin||u.search||!STATIC.some(s=>new URL(s,self.location.href).href===u.href))return;
 // Only public app shell; never cache OAuth responses, API requests or receipt files.
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}return r;}).catch(()=>caches.match(e.request)));
});

// FCM notification payloads display automatically in the background.
// Load only the public config; never load user sessions or secrets into the worker.
try {
 importScripts('./firebase-public.js');
 const c=self.LJFC_FIREBASE;
 if(c && c.firebaseConfig?.projectId==='ljfc-v1-push-ujian' && !Object.values(c.firebaseConfig).some(v=>String(v).startsWith('PASTE'))){
  importScripts('https://www.gstatic.com/firebasejs/13.0.0/firebase-app-compat.js');
  importScripts('https://www.gstatic.com/firebasejs/13.0.0/firebase-messaging-compat.js');
  firebase.initializeApp(c.firebaseConfig);
  firebase.messaging();
 }
} catch(_){ /* Keep PWA shell working if FCM SDK is unavailable. */ }
