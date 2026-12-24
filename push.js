/* Opt-in FCM pilot. Uses the existing service worker, not a second scope. */
window.LJFCPush=(()=>{
 const KEY='ljfc-v1-project-push-device', SDK='https://www.gstatic.com/firebasejs/13.0.0/';
 let messaging, mod, foregroundUnsub, sdkPromise;
 const getRecord=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'null');}catch(_){return null;}};
 const saveRecord=r=>localStorage.setItem(KEY,JSON.stringify(r));
 const deactivate=r=>saveRecord({...r,active:false});
 const deviceKey=()=>Array.from(crypto.getRandomValues(new Uint8Array(32)),x=>x.toString(16).padStart(2,'0')).join('');
 const settings=()=>globalThis.LJFC_FIREBASE;
 const valid=()=>{const c=settings();return c&&typeof c.vapidKey==='string'&&!c.vapidKey.startsWith('PASTE')&&c.firebaseConfig?.projectId==='ljfc-v1-push-ujian'&&!Object.values(c.firebaseConfig).some(v=>String(v).startsWith('PASTE'));};
 async function init(){
  if(!valid())throw Error('Tetapan Firebase belum lengkap.');
  if(!('Notification'in window)||!('serviceWorker'in navigator)||!window.isSecureContext)throw Error('Notifikasi tidak disokong. Pada iPhone, pasang app ke Home Screen dahulu.');
  if(!sdkPromise)sdkPromise=(async()=>{
   const [appSdk,messagingSdk]=await Promise.all([import(SDK+'firebase-app.js'),import(SDK+'firebase-messaging.js')]);
   if(!await messagingSdk.isSupported())throw Error('Browser ini belum menyokong FCM.');
   mod=messagingSdk;messaging=mod.getMessaging(appSdk.initializeApp(settings().firebaseConfig));
   foregroundUnsub=mod.onMessage(messaging,()=>toast('LJFC: anda menerima notifikasi ujian. Semak aplikasi.'));
  })().catch(e=>{sdkPromise=null;throw e;});
  return sdkPromise;
 }
 async function registerFid(){
  const sw=await navigator.serviceWorker.ready;
  // Force browser to check the updated service worker on a user request.
  await sw.update().catch(()=>{});
  return new Promise((resolve,reject)=>{
   let off=()=>{},done=false;
   const finish=(fn,val)=>{if(done)return;done=true;clearTimeout(timer);off();fn(val);};
   const timer=setTimeout(()=>finish(reject,Error('Pendaftaran notifikasi belum selesai. Cuba semula selepas refresh.')),25000);
   off=mod.onRegistered(messaging,fid=>finish(resolve,fid));
   mod.register(messaging,{vapidKey:settings().vapidKey,serviceWorkerRegistration:sw}).catch(e=>finish(reject,e));
  });
 }
 async function enable(){
  if(!valid())throw Error('Tetapan Firebase belum lengkap.');
  if(!('Notification'in window))throw Error('Notifikasi tidak disokong pada browser ini.');
  // Must be invoked directly by a user gesture, especially on iOS.
  const permission=await Notification.requestPermission();
  if(permission!=='granted')throw Error('Kebenaran notifikasi tidak diberikan.');
  await init();
  const old=getRecord(),fid=await registerFid(),key=old?.key||deviceKey();
  await api('pushRegister',{fid,deviceKey:key});
  saveRecord({fid,key,active:true});
  toast('Notifikasi ujian diaktifkan untuk peranti ini.');
  await refresh();
 }
 async function disable(){
  const r=getRecord();if(!r?.active){toast('Tiada pendaftaran aktif pada peranti ini.');return;}
  await api('pushRemove',{fid:r.fid,deviceKey:r.key});
  deactivate(r);toast('Notifikasi LJFC dimatikan pada peranti ini.');
  await refresh();
 }
 async function test(){
  const r=getRecord();if(!r?.active)throw Error('Aktifkan notifikasi dahulu.');
  await init();
  await api('pushTest',{fid:r.fid,deviceKey:r.key});
  toast('FCM menerima permintaan ujian. Semak notifikasi telefon.');
 }
 // Explicit sign-out removes the account-device association; simply closing the app does not.
 async function beforeLogout(){
  const r=getRecord();if(!r?.active||config.mode!=='pilot')return;
  try{await api('pushRemove',{fid:r.fid,deviceKey:r.key});deactivate(r);}
  catch(_){toast('Log keluar; notifikasi mungkin masih aktif. Matikan melalui tetapan browser jika perlu.');}
 }
 function wire(){
  if(config.mode!=='pilot'||!data||!['Admin','Parent'].includes(data.user.role)||tab!=='overview')return;
  const panel=document.createElement('section');panel.className='panel';
  panel.innerHTML='<h2>Notifikasi telefon (ujian)</h2><p class="muted">Ujian penghantaran hanya untuk akaun ujian berdaftar selepas sesi UAT terbuka ditutup. Peringatan 7hb memerlukan ujian jadual diaktifkan. Tiada butiran pemain dalam notifikasi.</p><div class="actions"><button id="push-enable">Aktifkan / kemaskini</button><button class="secondary" id="push-test">Hantar ujian</button><button class="secondary" id="push-disable">Matikan</button></div>';
  $('#content').append(panel);
  $('#push-enable').onclick=()=>run(enable);$('#push-test').onclick=()=>run(test);$('#push-disable').onclick=()=>run(disable);
 }
 return {wire,beforeLogout};
})();
