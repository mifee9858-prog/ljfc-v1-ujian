'use strict';
const $=s=>document.querySelector(s), app=$('#app'), config=window.LJFC_CONFIG;
const CONSENT_VERSION='LJFC-UJIAN-1.0';
const cats=['U8','U10','U12','U14','U16'], sizes=['XS','S','M','L','XL','2XL','3XL'];
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>'RM '+Number(n).toFixed(2);
// UAT-only: QR encodes plain test text, never a payment payload.
const UAT_BANK=Object.freeze({name:'BANK UJIAN',holder:'LESTARI JUNIOR FC',account:'0000 0000 0000',qr:'data:image/png;base64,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'});
const msMonths=['Januari','Februari','Mac','April','Mei','Jun','Julai','Ogos','September','Oktober','November','Disember'];
const paymentPeriod=p=>esc(p.type)+' · '+esc(msMonths[Number(p.month)-1]||p.month)+' '+esc(p.year);
const paymentIcon=(kind)=>kind==='wallet'?'<span class="payment-icon" aria-hidden="true">▣</span>':'<span class="payment-icon" aria-hidden="true">↓</span>';
const statuses={Paid:'Lunas',Pending:'Menunggu',Rejected:'Ditolak',Unpaid:'Belum bayar'};
const fmtPeriod=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kuala_Lumpur',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
let token='', data=null, tab='overview', busy=false, demoRole='', installPrompt=null;
let profileEpoch=0,profileUrls=[];
function clearProfilePhotos(){profileEpoch++;profileUrls.forEach(url=>URL.revokeObjectURL(url));profileUrls=[];}
function toast(s){$('#toast').textContent=s;$('#toast').className='visible';clearTimeout(toast.t);toast.t=setTimeout(()=>$('#toast').className='',6000);}
function options(arr){return arr.map(x=>'<option>'+esc(x)+'</option>').join('');}
function demoSeed(){
 const now=new Date(), y=now.getFullYear(), m=now.getMonth()+1;
 const players=[{id:'d1',ref:'LJFC-000001',jersey:'07',name:'UJIAN Amir',category:'U10',size:'S',status:'Aktif',owner:'parent'},{id:'d2',ref:'LJFC-000002',jersey:'07',name:'UJIAN Hana',category:'U12',size:'M',status:'Aktif',owner:'other'},{id:'d3',ref:'LJFC-000003',jersey:'09',name:'UJIAN Faris',category:'U14',size:'L',status:'Aktif',owner:'parent'}];
 const payments=players.flatMap((p,i)=>[{id:p.id+'-reg',playerId:p.id,name:p.name,ref:p.ref,jersey:p.jersey,type:'Pendaftaran',month:m,year:y,amount:100,status:'Paid',method:'Tunai'},{id:p.id+'-month',playerId:p.id,name:p.name,ref:p.ref,jersey:p.jersey,type:'Bulanan',month:m,year:y,amount:50,status:['Unpaid','Pending','Paid'][i],method:i===1?'DuitNow QR':'',receipt:i===1?{id:'sample',status:'Pending'}:null}]);
 return {players,payments,users:[{email:'admin@example.invalid',role:'Admin',status:'Aktif'},{email:'coach@example.invalid',role:'Coach',status:'Aktif'},{email:'parent@example.invalid',role:'Parent',status:'Aktif'}]};
}
let demo=demoSeed();
async function api(action,payload={}){
 if(config.mode==='demo')return demoApi(action,payload);
 if(!config.api.startsWith('https://script.google.com/macros/s/')||!config.api.endsWith('/exec'))throw Error('Tetapkan URL /exec Apps Script dalam config.js.');
 const r=await fetch(config.api,{method:'POST',body:JSON.stringify({action,token,...payload}),headers:{'Content-Type':'text/plain;charset=UTF-8'},credentials:'omit',redirect:'follow',cache:'no-store',referrerPolicy:'no-referrer'});
 if(!r.ok)throw Error('Backend gagal disambungkan.');
 const result=await r.json();if(!result.ok)throw Error(result.error||'Permintaan gagal.');return result.data;
}
function demoApi(a,b){
 const role=demoRole, permitted=()=>demo.players.filter(p=>role!=='Parent'||p.owner==='parent'), own=p=>role==='Admin'||role==='Parent'&&permitted().some(x=>x.id===p.playerId), pay=()=>demo.payments.find(p=>p.id===b.paymentId);
 if(a==='logout')return {};
 if(a==='dashboard')return {user:{role,email:role.toLowerCase()+'@example.invalid'},players:permitted().map(({photo,...p})=>({...p,hasPhoto:role!=='Coach'&&Boolean(photo)})),payments:role==='Coach'?[]:demo.payments.filter(p=>permitted().some(x=>x.id===p.playerId)).map(p=>({...p,jersey:demo.players.find(x=>x.id===p.playerId).jersey,hasPhoto:Boolean(demo.players.find(x=>x.id===p.playerId).photo)})),users:role==='Admin'?demo.users:[],period:fmtPeriod().slice(0,7),due:true,mode:'demo'};
 if(a==='register'){
  const f=b.player;
  if(f.consent!==true||f.consentVersion!==CONSENT_VERSION||!f.photo)throw Error('Sila lengkapkan gambar dan persetujuan ujian.');
  const p={id:crypto.randomUUID(),ref:'LJFC-'+String(demo.players.length+1).padStart(6,'0'),jersey:'',name:f.name,category:f.category,size:f.size,status:'Aktif',owner:'parent',photo:f.photo};
  demo.players.push(p);for(const [type,amount] of [['Pendaftaran',100],['Bulanan',50]])demo.payments.push({id:crypto.randomUUID(),playerId:p.id,name:p.name,ref:p.ref,jersey:p.jersey,type,amount,status:'Unpaid',month:new Date().getMonth()+1,year:new Date().getFullYear()});return {ref:p.ref};
 }
 if(a==='receipt'&&pay()&&own(pay())&&['Unpaid','Rejected'].includes(pay().status)){Object.assign(pay(),{status:'Pending',method:b.method,receipt:{id:'demo-receipt',status:'Pending'}});return {};}
 if(a==='review'&&role==='Admin'&&pay()?.status==='Pending'){pay().status=b.status;pay().receipt.status=b.status==='Paid'?'Approved':'Rejected';return {};}
 if(a==='cash'&&role==='Admin'&&['Unpaid','Rejected'].includes(pay()?.status)){Object.assign(pay(),{status:'Paid',method:'Tunai'});return {};}
 if(a==='role'&&role==='Admin'){const u=demo.users.find(x=>x.email===b.email&&x.role!=='Admin');if(u)u.role=b.role;return {};}
 if(a==='jersey'&&role==='Admin'){
  const p=demo.players.find(x=>x.id===b.playerId);
  if(!p||typeof b.jersey!=='string'||!/^\d{0,2}$/.test(b.jersey))throw Error('No. jersi tidak sah.');
  const j=b.jersey===''?'':String(+b.jersey).padStart(2,'0');
  if(j!==''&&demo.players.some(x=>x.id!==p.id&&x.category===p.category&&String(x.jersey??'')!==''&&Number(x.jersey)===Number(j)))throw Error('Nombor jersi sudah digunakan dalam kategori ini.');
  p.jersey=j;return {jersey:j};
 }
 if(a==='photoView'&&['Admin','Parent'].includes(role)){const p=permitted().find(x=>x.id===b.playerId);if(!p?.photo)throw Error('Gambar tidak tersedia.');return p.photo;}
 if(a==='receiptView')throw Error('Demo: tiada fail resit sebenar disimpan.');
 throw Error('Akses ditolak.');
}
const randomString=()=>Array.from(crypto.getRandomValues(new Uint8Array(32)),x=>x.toString(16).padStart(2,'0')).join('');
const base64url=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
async function googleLogin(){
 if(!config.clientId||!config.redirectUri)throw Error('Tetapkan OAuth Client ID dan Redirect URI.');
 const state=randomString(),verifier=randomString(),challenge=base64url(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(verifier)));
 sessionStorage.setItem('ljfc-oauth',JSON.stringify({state,verifier,at:Date.now()}));
 const query=new URLSearchParams({client_id:config.clientId,redirect_uri:config.redirectUri,response_type:'code',scope:'openid email',state,code_challenge:challenge,code_challenge_method:'S256',prompt:'select_account'});
 location.assign('https://accounts.google.com/o/oauth2/v2/auth?'+query);
}
async function callback(){
 const q=new URLSearchParams(location.search);if(!q.has('code')&&!q.has('error'))return false;
 const saved=JSON.parse(sessionStorage.getItem('ljfc-oauth')||'null');sessionStorage.removeItem('ljfc-oauth');history.replaceState(null,'',location.pathname);
 if(config.mode!=='pilot'||!saved||saved.state!==q.get('state')||Date.now()-saved.at>600000||q.has('error'))throw Error('Log masuk dibatalkan atau sesi tidak sah.');
 const r=await api('login',{code:q.get('code'),verifier:saved.verifier});token=r.token;await refresh();return true;
}
function login(){
 clearProfilePhotos();data=null;$('#logout').hidden=true;
 app.innerHTML='<section class="login"><div class="hero"><span class="tag">VERSI UJIAN</span><h1>Selamat datang ke LJFC</h1><p>Daftar pemain, semak yuran dan urus pasukan dalam satu aplikasi.</p></div><div class="panel"><h2>'+ (config.mode==='demo'?'Pilih peranan demo':'Log masuk')+'</h2>'+ (config.mode==='demo'?'<p class="muted">Data rekaan dalam memori. Jangan masukkan data sebenar.</p>'+['Admin','Coach','Parent'].map(r=>'<button data-demo="'+r+'">Demo '+r+'</button>').join(''):'<p>Gunakan akaun Google sendiri. Semasa sesi UAT dibuka, akaun Parent ujian dicipta automatik. Email log masuk direkodkan untuk ujian; jangan masukkan gambar, resit atau maklumat pemain sebenar.</p><button id="google">Log masuk dengan Google</button>')+'<button id="install" class="secondary" '+(installPrompt?'':'hidden')+'>Pasang aplikasi</button></div></section>';
 app.querySelectorAll('[data-demo]').forEach(b=>b.onclick=()=>run(async()=>{demoRole=b.dataset.demo;await refresh();}));
 if($('#google'))$('#google').onclick=()=>run(googleLogin);wireInstall();
}
async function refresh(){data=await api('dashboard');$('#logout').hidden=false;render();}
function navs(){const role=data.user.role;return [['overview','Ringkasan'],...(role==='Parent'?[['profile','Profil Pemain']]:[['players','Senarai pemain']]),['register','Daftar pemain'],...(role!=='Coach'?[['payments','Yuran & resit']]:[]),...(role==='Admin'?[['users','Pengguna']]:[])];}
function render(){
 clearProfilePhotos();
 const {user,players,payments,period,due}=data;const role=user.role;const current=payments.filter(p=>p.type==='Bulanan'&&String(p.year)+'-'+String(p.month).padStart(2,'0')===period);
 const outstanding=payments.filter(p=>['Unpaid','Rejected'].includes(p.status));
 const nav=navs();if(!nav.some(n=>n[0]===tab))tab='overview';
 app.innerHTML='<div class="hero"><span class="tag">'+(config.mode==='demo'?'V1.0 UJIAN • DEMO':'V1.0 • AKAUN UJIAN')+'</span><h1>Dashboard '+esc(role)+'</h1><p>Selamat datang ke Lestari Junior FC. <span class="period">'+esc(period)+'</span></p></div><nav>'+nav.map(([id,label])=>'<button data-tab="'+id+'" class="'+(id===tab?'active':'')+'">'+label+'</button>').join('')+'<button id="install" '+(installPrompt?'':'hidden')+'>Pasang app</button></nav><div id="content"></div>';
 const c=$('#content');
 if(tab==='overview'){
 const stats=[...(role==='Parent'?[]:[['Pemain',players.length],['Pemain aktif',players.filter(p=>p.status==='Aktif').length]]),...(role==='Coach'?[]:[[role==='Admin'?'Kutipan bulanan':'Yuran lunas bulan ini',money(current.filter(p=>p.status==='Paid').reduce((s,p)=>s+p.amount,0))],['Resit menunggu',payments.filter(p=>p.status==='Pending').length],['Baki belum bayar',money(outstanding.reduce((s,p)=>s+p.amount,0))]])];
 c.innerHTML='<div class="grid'+(role==='Parent'?' parent-stats':'')+'">'+stats.map(([k,v])=>'<div class="stat"><small>'+k+'</small><strong>'+esc(v)+'</strong></div>').join('')+'</div>'+(role==='Parent'?'':'<div class="panel"><h2>Kategori pemain</h2><div class="grid">'+cats.map(k=>'<div class="stat"><small>'+k+'</small><strong>'+players.filter(p=>p.category===k).length+'</strong></div>').join('')+'</div></div>')+(role!=='Coach'&&due&&current.some(p=>['Unpaid','Rejected'].includes(p.status))?'<div class="notice"><strong>Peringatan 7hb</strong><p>Masih ada yuran bulan ini belum dijelaskan. Semak bahagian Yuran & resit.</p></div>':'');
 }
 if(tab==='profile')showProfile();
 if(tab==='players')c.innerHTML='<div class="panel"><h2>Senarai pemain</h2><label>Carian nama<input id="search" placeholder="Cari pemain"></label><label>Kategori<select id="cat"><option>Semua</option>'+options(cats)+'</select></label><div id="playerTable"></div></div>';
 if(tab==='register')c.innerHTML='<div class="panel"><h2>Pendaftaran pemain</h2><p class="muted">ID pemain dijana automatik. Gambar dan persetujuan wajib. Gunakan data rekaan sahaja. Yuran RM100 pendaftaran + RM50 bulan semasa.</p><form id="reg" class="registration-form"><div class="photo-field"><label for="photo">Gambar pemain (wajib)</label><div class="photo-preview" id="photoPreview">Gambar ujian</div><input name="photo" id="photo" type="file" accept="image/png,image/jpeg" required><small class="muted">JPG/PNG, maks. 5 MB sebelum pemampatan (maks. 25 MP). Pilih gambar rekaan — jangan gunakan foto anak sebenar.</small></div><div class="form-grid">'+
 field('name','Nama pemain','text','UJIAN Pemain')+field('ic','No. IC/MyKid dummy','text','000000000099','pattern="000000[0-9]{6}" maxlength="12" inputmode="numeric"')+field('dob','Tarikh lahir','date','','max="'+new Date().toISOString().slice(0,10)+'"')+
 field('address','Alamat rumah','text','UJIAN Alamat')+field('school','Nama sekolah','text','UJIAN Sekolah')+'<label>Kategori umur<select name="category" required>'+options(cats)+'</select></label><label>Saiz baju<select name="size" required>'+options(sizes)+'</select></label>'+field('guardian','Nama ayah/ibu/penjaga','text','UJIAN Penjaga')+field('phone','No. telefon WhatsApp dummy','tel','0000000099','pattern="000[0-9]{7}" maxlength="10"')+(role!=='Parent'?field('guardianEmail','Email Google penjaga ujian','email','parent@example.invalid'):'')+'</div><div class="consent"><h3>Persetujuan penjaga</h3><p class="muted">Notis ujian '+CONSENT_VERSION+': maklumat dan gambar rekaan digunakan untuk menguji pendaftaran, pengurusan kelab, kategori umur, yuran dan komunikasi. Gambar bukan untuk penerbitan awam.</p><label class="check"><input type="checkbox" name="consent" required><span>'+ (role==='Parent'?'Saya mengesahkan persetujuan penjaga bagi pendaftaran ujian dan penyimpanan gambar rekaan.':'Saya mengesahkan telah memperoleh persetujuan penjaga untuk pendaftaran ujian ini; rekod ini ialah pengesahan staf, bukan tandatangan penjaga.')+'</span></label></div><button class="red" type="submit">Daftar pemain</button></form></div>';
 if(tab==='payments')c.innerHTML='<div class="panel"><h2>Yuran & resit</h2><p class="muted">Pendaftaran RM100 · Bulanan RM50 · Resit kelab PDF tersedia selepas bayaran disahkan Admin.</p><label>Status<select id="payFilter"><option value="">Semua</option>'+Object.keys(statuses).map(k=>'<option value="'+k+'">'+statuses[k]+'</option>').join('')+'</select></label><div id="paymentTable"></div></div>';
 if(tab==='users')c.innerHTML='<div class="panel"><h2>Urus akses pengguna</h2><p class="muted">Hanya akaun yang pernah log masuk akan muncul. Admin utama dikunci.</p><div class="table-wrap"><table><thead><tr><th>Emel</th><th>Peranan</th><th>Tindakan</th></tr></thead><tbody>'+data.users.map(u=>'<tr><td>'+esc(u.email)+'</td><td>'+esc(u.role)+'</td><td>'+(u.role==='Admin'?'—':'<button data-role="'+esc(u.email)+'" data-next="'+(u.role==='Coach'?'Parent':'Coach')+'">Tukar ke '+(u.role==='Coach'?'Parent':'Coach')+'</button>')+'</td></tr>').join('')+'</tbody></table></div></div>';
 app.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;render();});
 if(tab==='players'){showPlayers();$('#search').oninput=showPlayers;$('#cat').onchange=showPlayers;}
 if(tab==='payments'){showPayments();$('#payFilter').onchange=showPayments;}
 if(tab==='register'){
  $('#photo').onchange=async()=>{const file=$('#photo').files[0],box=$('#photoPreview');if(!file){box.textContent='Gambar ujian';return;}try{const image=await preparePhoto(file);const img=document.createElement('img');img.src='data:'+image.mime+';base64,'+image.base64;img.alt='Pratonton gambar ujian';box.replaceChildren(img);}catch(err){box.textContent=err.message;$('#photo').value='';}};
  $('#reg').onsubmit=e=>{e.preventDefault();run(async()=>{const fd=new FormData(e.target),player=Object.fromEntries(fd);if(!['name','address','school','guardian'].every(k=>/^UJIAN\b/i.test(player[k])))throw Error('Mulakan data rekaan dengan UJIAN.');player.consent=fd.get('consent')==='on';player.consentVersion=CONSENT_VERSION;player.photo=await preparePhoto(fd.get('photo'));const result=await api('register',{player});toast('Pemain ujian didaftarkan: '+(result.ref||''));tab=role==='Parent'?'overview':'players';await refresh();});};
 }

 app.querySelectorAll('[data-role]').forEach(b=>b.onclick=()=>run(async()=>{await api('role',{email:b.dataset.role,role:b.dataset.next});await refresh();toast('Peranan dikemaskini.');}));wireInstall();window.LJFCPush?.wire();
}
function field(name,label,type,placeholder,attrs=''){return '<label>'+label+'<input name="'+name+'" type="'+type+'" placeholder="'+placeholder+'" required '+attrs+'></label>';}
function showProfile(){
 const c=$('#content');
 if(data.user.role!=='Parent'){c.textContent='Akses ditolak.';return;}
 const players=data.players||[];
 if(!players.length){c.innerHTML='<div class="panel"><h2>Profil Pemain</h2><p>Belum ada pemain dipautkan kepada akaun ini.</p><button id="profile-register">Daftar pemain</button></div>';$('#profile-register').onclick=()=>{tab='register';render();};return;}
 c.innerHTML='<section class="panel"><div class="profile-heading"><h2>Profil Pemain</h2><button id="profile-register" class="secondary">+ Daftar pemain</button></div><div class="profile-grid">'+players.map(p=>'<article class="player-profile"><div class="profile-top"><div class="profile-photo" '+(p.hasPhoto?'data-profile-photo="'+esc(p.id)+'"':'')+'><span>'+ (p.hasPhoto?'Memuatkan gambar…':'Tiada gambar')+'</span></div><div class="profile-heading-info"><span class="muted">'+esc(p.ref||'ID belum tersedia')+'</span><h3>'+esc(p.name)+'</h3><span class="profile-status">'+esc(p.status||'')+'</span></div><div class="jersey-badge"><small>JERSI</small><strong>'+esc(p.jersey||'—')+'</strong></div></div><dl class="profile-facts"><div><dt>Kategori umur</dt><dd>'+esc(p.category)+'</dd></div><div><dt>Saiz baju</dt><dd>'+esc(p.size)+'</dd></div></dl>'+(p.hasPhoto?'<div class="actions"><button class="secondary" data-photo="'+esc(p.id)+'">Lihat gambar</button></div>':'')+'</article>').join('')+'</div></section>';
 $('#profile-register').onclick=()=>{tab='register';render();};
 wirePhoto();loadProfilePhotos(profileEpoch);
}
async function loadProfilePhotos(epoch){
 // Only images for the parent's filtered data; authenticated API checks ownership again.
 // Fetch one at a time, keep object URLs only while this tab is displayed.
 for(const box of app.querySelectorAll('[data-profile-photo]')){
  if(epoch!==profileEpoch||!box.isConnected)return;
  try{
   const r=await api('photoView',{playerId:box.dataset.profilePhoto});
   if(epoch!==profileEpoch||!box.isConnected)return;
   if(!['image/jpeg','image/png'].includes(r.mime)||typeof r.base64!=='string'||r.base64.length>1398104)throw Error('Gambar tidak sah.');
   const blob=new Blob([Uint8Array.from(atob(r.base64),c=>c.charCodeAt(0))],{type:r.mime});
   const url=URL.createObjectURL(blob);profileUrls.push(url);
   const img=document.createElement('img');img.alt='Gambar pemain';img.src=url;img.decoding='async';
   img.onerror=()=>{if(box.isConnected)box.textContent='Gambar tidak tersedia';};
   box.replaceChildren(img);
  }catch(_){if(epoch===profileEpoch&&box.isConnected)box.textContent='Gambar tidak tersedia';}
 }
}
function showPlayers(){
 const q=$('#search').value.toLowerCase(),cat=$('#cat').value,admin=data.user.role==='Admin';
 const p=data.players.filter(p=>(p.name.toLowerCase().includes(q)||String(p.ref||'').toLowerCase().includes(q))&&(cat==='Semua'||p.category===cat));
 $('#playerTable').innerHTML='<div class="table-wrap"><table><thead><tr><th>ID / Nama pemain</th><th>Kategori</th><th>Saiz</th><th>No. Jersi</th><th>Status</th></tr></thead><tbody>'+p.map(x=>'<tr><td><strong>'+esc(x.name)+'</strong><br><span class="muted">'+esc(x.ref||'–')+'</span>'+(x.hasPhoto&&admin?'<div class="actions"><button class="secondary" data-photo="'+esc(x.id)+'">Lihat gambar</button></div>':'')+'</td><td>'+esc(x.category)+'</td><td>'+esc(x.size)+'</td><td>'+esc(x.jersey||'–')+(admin?'<div class="actions"><button data-jersey="'+esc(x.id)+'" class="secondary">Ubah</button></div>':'')+'</td><td>'+esc(x.status)+'</td></tr>').join('')+'</tbody></table></div>'+(!p.length?'<p>Tiada pemain sepadan.</p>':'');
 app.querySelectorAll('[data-jersey]').forEach(b=>b.onclick=()=>run(async()=>{const p=data.players.find(x=>x.id===b.dataset.jersey);const v=prompt('No. jersi 00–99 (kosong = belum ditetapkan)',p.jersey||'');if(v===null)return;await api('jersey',{playerId:p.id,jersey:v.trim()});await refresh();toast('No. jersi dikemaskini.');}));
 wirePhoto();
}
function wirePhoto(){app.querySelectorAll('[data-photo]').forEach(b=>b.onclick=()=>run(async()=>{const r=await api('photoView',{playerId:b.dataset.photo});if(!['image/png','image/jpeg'].includes(r.mime))throw Error('Gambar tidak sah.');const blob=new Blob([Uint8Array.from(atob(r.base64),c=>c.charCodeAt(0))],{type:r.mime});const url=URL.createObjectURL(blob),d=document.createElement('dialog'),im=document.createElement('img'),close=document.createElement('button');im.alt='Gambar pemain ujian';im.src=url;im.style.cssText='display:block;max-width:100%;max-height:60vh;object-fit:contain;margin:auto';close.textContent='Tutup';close.onclick=()=>d.close();d.append(im,close);document.body.append(d);d.onclose=()=>{URL.revokeObjectURL(url);d.remove();};d.showModal();}));}
async function preparePhoto(file){
 if(!file||!['image/png','image/jpeg'].includes(file.type)||file.size<1||file.size>5*1048576)throw Error('Gambar JPG/PNG wajib, maksimum 5 MB sebelum pemampatan.');
 const url=URL.createObjectURL(file),img=new Image();
 try{img.src=url;await img.decode();if(!img.naturalWidth||!img.naturalHeight||img.naturalWidth*img.naturalHeight>25000000)throw Error('Saiz dimensi gambar terlalu besar.');
 const scale=Math.min(1,1200/Math.max(img.naturalWidth,img.naturalHeight)),canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
 const data=canvas.toDataURL('image/jpeg',0.8),base64=data.split(',')[1];if(!base64||base64.length>1398104)throw Error('Gambar selepas pemprosesan terlalu besar.');return {mime:'image/jpeg',base64};
 }finally{URL.revokeObjectURL(url);}
}
function parentPaymentCard(p){
 const proof=p.receipt&&['Pending','Paid','Rejected'].includes(p.status)?'<button class="secondary" data-view="'+esc(p.receipt.id)+'">Lihat bukti pembayaran</button>':'';
 const primary=p.status==='Unpaid'?'<button data-pay="'+esc(p.id)+'">'+paymentIcon('wallet')+'Bayar sekarang</button>':p.status==='Rejected'?'<button data-pay="'+esc(p.id)+'">Upload semula resit</button>':p.status==='Paid'&&config.mode!=='demo'?'<button class="receipt-download" data-club-receipt="'+esc(p.id)+'">'+paymentIcon('download')+'Muat turun resit</button>':'';
 const label=p.status==='Pending'?'Menunggu pengesahan':p.status==='Rejected'?'Resit ditolak':statuses[p.status]||p.status;
 return '<article class="payment-card"><div class="payment-info"><h3>'+esc(p.name)+'</h3><p class="muted">'+paymentPeriod(p)+'</p><strong class="payment-amount">'+money(p.amount)+'</strong><span class="pill '+esc(p.status)+'">'+esc(label)+'</span></div><div class="payment-actions">'+primary+proof+'</div></article>';
}
function showPayments(){
 const role=data.user.role,status=$('#payFilter').value;
 const filtered=data.payments.filter(p=>!status||p.status===status);
 if(role==='Parent')$('#paymentTable').innerHTML='<div class="payment-list">'+(filtered.length?filtered.map(parentPaymentCard).join(''):'<p class="muted payment-empty">Tiada rekod yuran bagi status ini.</p>')+'</div>';
 else $('#paymentTable').innerHTML='<div class="table-wrap"><table><thead><tr><th>Pemain / Yuran</th><th>Jumlah</th><th>Status</th><th>Tindakan</th></tr></thead><tbody>'+data.payments.filter(p=>!status||p.status===status).map(p=>'<tr><td><strong>'+esc(p.name)+'</strong><br><span class="muted">'+esc(p.ref||'–')+' · Jersi '+esc(p.jersey||'–')+'</span><br><span class="muted">'+esc(p.type)+' '+p.month+'/'+p.year+'</span></td><td>'+money(p.amount)+'</td><td><span class="pill '+esc(p.status)+'">'+esc(statuses[p.status])+'</span></td><td><div class="actions">'+(['Unpaid','Rejected'].includes(p.status)?'<button data-upload="'+esc(p.id)+'">Upload resit</button>'+(role==='Admin'?'<button class="secondary" data-cash="'+esc(p.id)+'">Tunai</button>':''):'')+(p.status==='Paid' && config.mode!=='demo'?'<button data-club-receipt="'+esc(p.id)+'">Download resit kelab (PDF)</button>':'')+(p.receipt?'<button class="secondary" data-view="'+esc(p.receipt.id)+'">Bukti bayaran</button>':'')+(role==='Admin'&&p.status==='Pending'?'<button data-review="'+esc(p.id)+'" data-status="Paid">Lulus</button><button class="red" data-review="'+esc(p.id)+'" data-status="Rejected">Tolak</button>':'')+(p.hasPhoto?'<button class="secondary" data-photo="'+esc(p.playerId)+'">Lihat gambar</button>':'')+'</div></td></tr>').join('')+'</tbody></table></div>';
 wirePhoto();
 app.querySelectorAll('[data-pay]').forEach(b=>b.onclick=()=>paymentDialog(b.dataset.pay));
 app.querySelectorAll('[data-upload]').forEach(b=>b.onclick=()=>uploadDialog(b.dataset.upload));
 app.querySelectorAll('[data-cash]').forEach(b=>b.onclick=()=>run(async()=>{if(confirm('Sahkan rekod tunai ujian?')){await api('cash',{paymentId:b.dataset.cash});await refresh();}}));
 app.querySelectorAll('[data-review]').forEach(b=>b.onclick=()=>run(async()=>{if(confirm('Sahkan status resit ujian?')){await api('review',{paymentId:b.dataset.review,status:b.dataset.status});await refresh();}}));
 app.querySelectorAll('[data-club-receipt]').forEach(b=>b.onclick=()=>run(async()=>{const r=await api('clubReceipt',{paymentId:b.dataset.clubReceipt});if(r.mime!=='application/pdf'||typeof r.base64!=='string'||!/^LJFC-\d{5}-\d{5}\.pdf$/.test(r.filename))throw Error('Resit kelab tidak sah.');const bytes=Uint8Array.from(atob(r.base64),c=>c.charCodeAt(0));if(bytes[0]!==37||bytes[1]!==80||bytes[2]!==68||bytes[3]!==70)throw Error('Resit kelab tidak sah.');const blob=new Blob([bytes],{type:'application/pdf'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=r.filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);toast('Resit kelab sedia dimuat turun.');}));
 app.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>run(async()=>{const r=await api('receiptView',{receiptId:b.dataset.view});const blob=new Blob([Uint8Array.from(atob(r.base64),c=>c.charCodeAt(0))],{type:r.mime});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='resit-ujian.'+({'image/png':'png','image/jpeg':'jpg','application/pdf':'pdf'}[r.mime]||'bin');a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}));
}
function paymentDialog(id){
 const p=data?.payments.find(x=>x.id===id);
 if(data?.user.role!=='Parent'||!p||!['Unpaid','Rejected'].includes(p.status))return toast('Bayaran tidak tersedia.');
 const d=document.createElement('dialog');
 d.className='payment-dialog';
 d.innerHTML='<section><div class="payment-dialog-head"><h2>Maklumat pembayaran</h2><button type="button" class="secondary" data-close aria-label="Tutup">Tutup</button></div><div class="payment-summary"><small>'+paymentPeriod(p)+'</small><strong>'+money(p.amount)+'</strong><span>'+esc(p.name)+'</span></div><div class="uat-payment-note">UJIAN / UAT — BUKAN PEMBAYARAN SEBENAR</div><div class="qr-panel"><h3>DuitNow QR (dummy)</h3><img src="'+UAT_BANK.qr+'" alt="QR ujian; tiada fungsi pembayaran"><a class="payment-link" href="'+UAT_BANK.qr+'" download="LJFC-QR-UJIAN.png">↓ Simpan QR ujian</a></div><div class="payment-or">ATAU TRANSFER BANK</div><div class="bank-panel"><dl><dt>Nama bank</dt><dd>'+UAT_BANK.name+'</dd><dt>Nama pemegang akaun</dt><dd>'+UAT_BANK.holder+'</dd><dt>Nombor akaun dummy</dt><dd class="bank-copy"><strong>'+UAT_BANK.account+'</strong><button type="button" class="secondary" data-copy>Salin</button></dd></dl></div><p class="muted">Simulasikan bayaran sahaja. Jangan pindahkan wang sebenar. Selepas itu, upload bukti pembayaran rekaan untuk pengesahan Admin.</p><button class="payment-continue" type="button" data-continue>Upload resit pembayaran</button></section>';
 document.body.append(d);
 d.querySelector('[data-close]').onclick=()=>d.close();
 d.querySelector('[data-copy]').onclick=async()=>{try{await navigator.clipboard.writeText(UAT_BANK.account.replace(/ /g,''));d.querySelector('[data-copy]').textContent='Disalin';}catch(_){d.querySelector('[data-copy]').textContent='Salin manual';}};
 d.querySelector('[data-continue]').onclick=()=>{d.close();uploadDialog(id);};
 d.onclose=()=>d.remove();d.showModal();
}
function uploadDialog(id){
 const p=data?.payments.find(x=>x.id===id);
 if(!p||!['Unpaid','Rejected'].includes(p.status)||!['Admin','Parent'].includes(data?.user.role))return toast('Bayaran tidak tersedia.');
 const d=document.createElement('dialog');d.innerHTML='<form id="upload"><h2>Upload resit ujian</h2><div class="upload-summary"><strong>'+esc(p.name)+'</strong><span>'+paymentPeriod(p)+' · '+money(p.amount)+'</span></div><p class="muted">Jangan buat pindahan sebenar. Gunakan fail contoh tanpa butiran bank.</p><label>Kaedah<select name="method"><option>Transfer Bank</option><option>DuitNow QR</option></select></label><p class="muted">'+UAT_BANK.name+' · '+UAT_BANK.account+'</p><label>Fail resit (maksimum 2 MB)<input name="receipt" type="file" accept="image/png,image/jpeg,application/pdf" required></label><div class="actions"><button type="submit">Hantar</button><button type="button" class="secondary" id="cancel">Batal</button></div></form>';document.body.append(d);d.showModal();d.querySelector('#cancel').onclick=()=>d.close();d.onclose=()=>d.remove();d.querySelector('form').onsubmit=e=>{e.preventDefault();run(async()=>{const f=new FormData(e.target),file=f.get('receipt');if(file.size>2097152||!['image/png','image/jpeg','application/pdf'].includes(file.type))throw Error('Fail tidak sah.');const bytes=new Uint8Array(await file.arrayBuffer());let s='';for(let i=0;i<bytes.length;i+=32768)s+=String.fromCharCode(...bytes.subarray(i,i+32768));await api('receipt',{paymentId:id,method:f.get('method'),mime:file.type,base64:btoa(s)});d.close();await refresh();toast('Resit ujian dihantar.');});};
}
async function run(fn){if(busy)return;busy=true;try{await fn();}catch(e){toast(e.message||'Ralat. Cuba semula.');}finally{busy=false;}}
function wireInstall(){const b=$('#install');if(b)b.onclick=async()=>{if(installPrompt){await installPrompt.prompt();installPrompt=null;b.hidden=true;}};}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;if($('#install'))$('#install').hidden=false;});
$('#logout').onclick=()=>run(async()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());try{await window.LJFCPush?.beforeLogout();await api('logout');}finally{token='';demoRole='';tab='overview';login();}});
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
login();run(callback);
