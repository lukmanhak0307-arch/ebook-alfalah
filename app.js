const $=id=>document.getElementById(id), msg=t=>$('msg').textContent=t||'';
// Capture browser print before the report-signature wrappers are installed.
const afLetterNativePrint6g4j=window.print.bind(window);
// WS.05C.12C.14K.7C — capture recovery before Supabase consumes the URL.
const ws14k7cRecovery=(()=>{
 const key='alfalah.14k7c.recovery';
 const u=new URL(location.href),h=new URLSearchParams(u.hash.slice(1));
 const incoming=h.get('type')==='recovery'||u.searchParams.get('type')==='recovery';
 const fault=h.has('error_code')||h.has('error_description')||u.searchParams.has('error_code')||u.searchParams.has('error_description');
 let bound=null,active=incoming||fault,finished=false;
 // Store only the UI gate and non-secret session identifiers. Never store tokens/passwords here.
 try{const x=JSON.parse(sessionStorage.getItem(key)||'null');if(x?.active&&!incoming&&!fault){active=true;bound=x.bound||null;}}catch(_){}
 function persist(){try{if(active)sessionStorage.setItem(key,JSON.stringify({active:true,bound}));else sessionStorage.removeItem(key);}catch(_){}}
 function lock(){document.documentElement.classList.toggle('ws14k7c-lock',active);}
 function binding(s){
   try{
     const p=s.access_token.split('.')[1].replace(/-/g,'+').replace(/_/g,'/');
     const id=JSON.parse(atob(p)).session_id;
     return typeof id==='string'&&id&&s.user?.id?{user:s.user.id,id}:null;
   }catch(_){return null;}
 }
 function valid(s){const b=binding(s);return active&&!!bound&&!!b&&b.user===bound.user&&b.id===bound.id;}
 function accept(s){bound=binding(s);active=true;finished=false;persist();lock();}
 function clear(){active=false;bound=null;finished=true;persist();lock();}
 function invalidate(){bound=null;persist();}
 lock();persist();
 return {incoming,fault,get active(){return active;},get finished(){return finished;},get bound(){return bound;},accept,valid,clear,invalidate};
})();

const db=window.supabase.createClient('https://etsxvzyazrinfnbjkaez.supabase.co','sb_publishable_PqHKlN0yBBERIYOST82cVQ_Ba7jZU0-');
let profile; const el=(tag,text)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;return e};
const staff=['admin','pengajar'],ops=['admin','pengajar','bendahara'];
const menus=[['Data Santri','santri',ops],['Data Kelas','kelas',ops],['Jadwal','jadwal_pembelajaran',['admin','pengajar','wali_santri']],['Absensi','laporan_absensi_harian',staff,'lihat_absensi_wali'],['Kartu Prestasi','laporan_kartu_prestasi',staff,'lihat_prestasi_wali'],['Nilai & Rapor','laporan_nilai_rapor',staff,'lihat_nilai_rapor_wali'],['Syahriyah','status_syahriyah',ops,'lihat_syahriyah_wali'],['Pembayaran Kegiatan','status_tagihan_kegiatan',ops,'lihat_tagihan_kegiatan_wali'],['Buku Kas','transaksi_kas',ops],['Ringkasan Kas','ringkasan_kas',ops],['Stok Kitab','laporan_stok_kitab',['admin']],['Penjualan Kitab','penjualan_kitab',['admin']],['Kas Kitab','ringkasan_kas_kitab',['admin']],['Informasi','papan_informasi',['*']],['Komunikasi','@lihat_pesan_pribadi',['*']],['Kelola Akun','profiles',['admin']]];
async function query(q){const {data,error}=await q;if(error)throw Error(error.message);return data}
/* WS.05C.12C.14C.1 — pemuatan lengkap, hanya SELECT/RPC baca terverifikasi. */
const ws14cTableKeys=Object.freeze({"absensi_santri":["id"],"daftar_surat":["nomor"],"evaluasi_berkala":["id"],"inventaris_kitab":["id"],"jadwal_pembelajaran":["id"],"kategori_kas":["id"],"kelas":["id"],"kitab":["id"],"mata_pelajaran":["id"],"mata_pelajaran_kelas":["id"],"nilai_evaluasi":["id"],"papan_informasi":["id"],"pembayaran_kegiatan":["id"],"pembayaran_pendaftaran":["id"],"pembayaran_syahriyah":["id"],"pembelian_kitab":["id"],"pendaftaran_santri":["id"],"penerbitan_rapor":["id"],"penerimaan_kitab_psb":["id"],"pengaturan_biaya_pendaftaran":["id"],"pengaturan_nilai":["semester_id"],"penjualan_kitab":["id"],"penyerahan_kitab_psb":["id"],"perkembangan_pembelajaran":["id"],"profiles":["id"],"program_tagihan":["id"],"rincian_biaya_pendaftaran":["id"],"rincian_pembayaran_pendaftaran":["id"],"riwayat_kelas_santri":["id"],"riwayat_koreksi_keuangan":["id"],"santri":["id"],"semester":["id"],"stok_awal_kitab":["kitab_id"],"surat_keluar":["id"],"surat_masuk":["id"],"tagihan_kegiatan":["id"],"tagihan_syahriyah":["id"],"tahun_ajaran":["id"],"template_surat":["id"],"transaksi_kas":["id"],"wali_santri":["id"],"laporan_absensi_harian":["absensi_id"],"laporan_inventaris_kitab":["id"],"laporan_kartu_prestasi":["prestasi_id"],"laporan_nilai_rapor":["nilai_id"],"laporan_kas_bulanan":["periode"],"laporan_kas_kitab_bulanan":["periode"],"laporan_pembayaran_pendaftaran":["pendaftaran_id"],"laporan_stok_kitab":["kitab_id"],"rekap_kas_bulanan":["tahun","bulan"],"rekap_kategori_kas_bulanan":["periode","jenis","kategori_id"],"riwayat_pembayaran_kegiatan":["pembayaran_id"],"status_syahriyah":["tagihan_id"],"status_tagihan_kegiatan":["tagihan_id"],"ringkasan_kas":[],"ringkasan_kas_kitab":[]});
const ws14cRpcOrder=Object.freeze({"daftar_kontak_komunikasi":["nama_kontak","kontak_id","santri_id","jabatan","nama_santri"],"daftar_petugas_4f":["nama_lengkap","id"],"daftar_wali_kelas_4f":["kelas_id","nama_wali_kelas"],"grafik_capaian_bacaan_9d":["periode","jumlah_hari","jumlah_catatan","jumlah_ayat","total_huruf","total_bobot","akumulasi_ayat","akumulasi_huruf","akumulasi_bobot"],"laporan_prestasi_4j":["tanggal","prestasi_id","santri_id","nama_santri","nama_kelas","semester_id","nama_semester","materi","halaman","keterangan","nomor_surat","ayat_awal","ayat_akhir","nama_pengajar","format_baru"],"lihat_absensi_bersama":["nama_kelas","tanggal","status","jumlah"],"lihat_absensi_wali":["tanggal","santri_id","semester_id","nama_santri","nama_kelas","status","keterangan"],"lihat_anak_wali":["nama_santri","santri_id","nis","kelas_id","nama_kelas","status","hubungan"],"lihat_etalase_kitab":["kode","kitab_id","nama","harga_jual","stok_tersedia","kategori","status_stok"],"lihat_grafik_kehadiran":["tanggal","semester_id","santri_id","status"],"lihat_grafik_prestasi":["tanggal","mata_pelajaran_id","nama_evaluasi","santri_id","semester_id","nama_pelajaran","nilai"],"lihat_nilai_rapor_wali":["santri_id","semester_id","mata_pelajaran_id","nama_santri","nama_kelas","jumlah_evaluasi","rh","smt","na","catatan"],"lihat_pesan_pribadi":["waktu_pesan","pesan_id","pengirim_id","nama_pengirim","penerima_id","nama_penerima","santri_id","nama_santri","isi_pesan","sudah_dibaca"],"lihat_prestasi_wali":["tanggal","santri_id","semester_id","mata_pelajaran_id","nama_santri","nama_kelas","materi","halaman","hasil","catatan"],"lihat_rapor_4k":["santri_id","semester_id","mata_pelajaran_id","riwayat_kelas_id","nis","nama_santri","nama_kelas","semester","tahun_pelajaran","wali_kelas","pelajaran","jumlah_evaluasi","rh","smt","na","catatan","status_rapor","tanggal_terbit"],"lihat_syahriyah_wali":["santri_id","tahun","bulan","nama_santri","tagihan","dibayar","sisa_tagihan","status"],"lihat_tagihan_kegiatan_wali":["tagihan_id","santri_id","nama_santri","nama_kegiatan","semester_id","tagihan","dibayar","sisa_tagihan","status"],"rekap_semester_bacaan_9d":["tanggal_mulai","semester_id","nama_semester","tanggal_selesai","jumlah_bulan","jumlah_hari","jumlah_catatan","jumlah_ayat","total_huruf","total_bobot","rata_rata_bobot_harian"]});
const ws14cRpcKeys=Object.freeze({"laporan_prestasi_4j":["prestasi_id"],"lihat_pesan_pribadi":["pesan_id"],"lihat_etalase_kitab":["kitab_id"],"lihat_tagihan_kegiatan_wali":["tagihan_id"],"daftar_petugas_4f":["id"],"daftar_wali_kelas_4f":["kelas_id"],"grafik_capaian_bacaan_9d":["periode"],"rekap_semester_bacaan_9d":["semester_id"]});
const ws14cOwn=(obj,k)=>Object.prototype.hasOwnProperty.call(obj,k);
const ws14cPageSize=500,ws14cMaximum=100000;
// WS.13F.5A.6F.2 — impose a deadline ONLY on these verified read pages.
// Never time out or automatically repeat a write, payment or password change.
async function ws6fReadPage(q,label){
  const controller=new AbortController();let timer;
  try{
    const request=typeof q.abortSignal==='function'?q.abortSignal(controller.signal):q;
    const deadline=new Promise((_,reject)=>{timer=setTimeout(()=>{
      reject(Error('Pemuatan '+label+' melebihi 25 detik. Periksa koneksi, lalu buka kembali menu.'));
      controller.abort();
    },25000);});
    return await Promise.race([Promise.resolve(request),deadline]);
  }finally{clearTimeout(timer);}
}
async function ws14cPages(factory,orders,keys,label,singleton=false,guard=()=>true){
  const owner=profile,rows=[],seen=new Set();
  let expected=null,offset=0;
  for(;;){
    if(profile!==owner||!guard())throw Error('Sesi berubah. Muat ulang.');
    let q=factory();
    for(const [col,ascending] of orders)q=q.order(col,{ascending});
    const {data,error,count}=await ws6fReadPage(q.range(offset,offset+ws14cPageSize-1),label);
    if(profile!==owner||!guard())throw Error('Sesi berubah. Muat ulang.');
    if(error)throw Error(error.message||'Gagal memuat '+label);
    if(!Array.isArray(data)||!Number.isSafeInteger(count)||count<0)
      throw Error('Jumlah data '+label+' belum dapat diverifikasi. Muat ulang.');
    if(expected===null){
      expected=count;
      if(expected>ws14cMaximum)throw Error('Data '+label+' terlalu banyak untuk satu daftar. Hubungi admin untuk filter periode.');
      if(singleton&&expected>1)throw Error('Ringkasan '+label+' tidak tunggal.');
    }else if(expected!==count)throw Error('Data '+label+' berubah saat dimuat. Muat ulang.');
    if(data.length>ws14cPageSize||offset+data.length>expected||(!data.length&&offset<expected))
      throw Error('Halaman '+label+' tidak lengkap. Muat ulang.');
    if(keys.length){
      for(const row of data){
        if(keys.some(k=>row[k]==null))throw Error('Kunci data '+label+' tidak tersedia.');
        const key=JSON.stringify(keys.map(k=>row[k]));
        if(seen.has(key))throw Error('Baris '+label+' berulang. Muat ulang.');
        seen.add(key);
      }
    }
    rows.push(...data);offset+=data.length;
    if(offset===expected)return rows;
  }
}
async function readRowsWS14C(n,columns='*',filter=q=>q,order=[],guard=()=>true){
  if(!ws14cOwn(ws14cTableKeys,n))throw Error('Sumber daftar belum diverifikasi: '+n);
  const keys=ws14cTableKeys[n],singleton=!keys.length;
  const requested=columns==='*'?null:columns.split(',').map(k=>k.trim());
  const added=requested?keys.filter(k=>!requested.includes(k)):[];
  const projection=requested?[...requested,...added].join(','):'*';
  const orders=[...order];
  for(const k of (singleton?['saldo_awal']:keys))if(!orders.some(o=>o[0]===k))orders.push([k,true]);
  const rows=await ws14cPages(()=>filter(db.from(n).select(projection,{count:'exact'})),orders,keys,n,singleton,guard);
  if(added.length)for(const r of rows)for(const k of added)delete r[k];
  return rows;
}
async function readInWS14C(n,columns,field,values,filter=q=>q,order=[]){
  const rows=[],ids=[...new Set(values.map(String))];
  for(let i=0;i<ids.length;i+=100){
    rows.push(...await readRowsWS14C(n,columns,q=>filter(q.in(field,ids.slice(i,i+100))),order));
    if(rows.length>ws14cMaximum)throw Error('Data terlalu banyak untuk satu daftar. Hubungi admin.');
  }
  // The only explicit cross-batch sort currently requested is numeric id descending.
  if(order.length===1&&order[0][0]==='id')rows.sort((a,b)=>(BigInt(a.id)<BigInt(b.id)?-1:BigInt(a.id)>BigInt(b.id)?1:0)*(order[0][1]?1:-1));
  return rows;
}
const read=n=>readRowsWS14C(n,'*',q=>q,n==='kitab'?[['kode',true]]:[]);
function rpc(n,v){
  // Nama selain daftar baca tetap dipanggil satu kali; tidak ada retry transaksi.
  if(!ws14cOwn(ws14cRpcOrder,n))return query(db.rpc(n,v));
  const orders=ws14cRpcOrder[n].map(k=>[k,!(n==='lihat_pesan_pribadi'&&['waktu_pesan','pesan_id'].includes(k))]);
  return ws14cPages(()=>db.rpc(n,v??{},{count:'exact'}),orders,ws14cRpcKeys[n]||[],n);
}

/* WS.05C.12C.11 — cegah tumpang tindih pemuatan menu dan aksi. */
const wsNav11=(()=>{
  let depth=0,rendering=false,timer=null,slowTimer=null,status=null;
  function indicator(){
    if(!status){
      status=el('div','Sedang memuat atau memproses. Mohon tunggu…');
      status.id='wsNav11Status';status.className='noprint';status.hidden=true;
      status.setAttribute('role','status');status.setAttribute('aria-live','polite');
      document.body.append(status);
    }
    return status;
  }
  function begin(){
    depth++;
    if(depth===1){
      $('app').setAttribute('aria-busy','true');
      timer=setTimeout(()=>{if(depth){const node=indicator();node.textContent='Sedang memuat atau memproses. Mohon tunggu…';node.hidden=false;}},180);
      slowTimer=setTimeout(()=>{if(depth){const node=indicator();node.textContent='Proses masih berjalan. Mohon tunggu; jangan ulangi penyimpanan.';node.hidden=false;}},8000);
    }
    let ended=false;
    return ()=>{
      if(ended)return;ended=true;depth--;
      if(!depth){
        clearTimeout(timer);timer=null;clearTimeout(slowTimer);slowTimer=null;
        $('app').removeAttribute('aria-busy');
        if(status)status.hidden=true;
        const waiting=$('content')?.querySelector('[data-af6f-loading]');
        if(waiting){waiting.removeAttribute('data-af6f-loading');waiting.textContent='Halaman belum dapat ditampilkan. Kembali ke Menu dan coba buka lagi.';}
      }
    };
  }
  async function run(fn){
    const end=begin();
    try{return await fn();}finally{end();}
  }
  async function render(fn){
    // Seluruh rantai show/start harus selesai sebelum render lain dimulai.
    // Jangan antrekan klik lama atau membuka menu lain di tengah transaksi.
    if(rendering)return;
    rendering=true;
    try{return await run(fn);}finally{rendering=false;}
  }
  function block(e){
    // Dialog konfirmasi resmi dan unduhan di luar #app tetap bisa digunakan.
    if(!depth||!e.target?.closest?.('#app,#login'))return;
    e.preventDefault();e.stopImmediatePropagation();
  }
  document.addEventListener('click',block,true);
  document.addEventListener('submit',block,true);
  document.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')block(e);},true);
  const css=el('style',`
    #wsNav11Status{position:fixed;z-index:1000;top:12px;left:50%;transform:translateX(-50%);max-width:calc(100vw - 24px);box-sizing:border-box;background:#124f38;color:#fff;border:1px solid #d7e6d9;border-radius:10px;padding:9px 14px;font-size:13px;font-weight:600;box-shadow:0 4px 14px #0002;pointer-events:none;text-align:center}
    #wsNav11Status[hidden]{display:none!important}
    #app[aria-busy="true"] :is(#menu,#ws03nav,#tools,#afBack052) button,#app[aria-busy="true"] #afBack052{cursor:wait}
    @media print{#wsNav11Status{display:none!important}}
  `);
  document.head.append(css);
  return {begin,run,render,busy:()=>depth>0};
})();
function btn(t,fn,p=$('tools')){const b=el('button',t);b.type='button';b.onclick=async()=>{if(wsNav11.busy())return;const end=wsNav11.begin();b.disabled=true;msg('');try{await fn()}catch(e){msg(e.message)}finally{b.disabled=false;end();}};p.append(b);return b}
async function start(){const {data:{session}}=await db.auth.getSession();$('login').hidden=!!session;$('app').hidden=!session;if(!session){profile=null;return;}profile=await query(db.from('profiles').select('id,nama_lengkap,role,disetujui,pemilik_aplikasi').eq('id',session.user.id).single());if(profile?.disetujui!==true){$('app').hidden=true;$('login').hidden=false;profile=null;return;}profile.keuangan=false;profile.kepala=false;if(profile.disetujui){const a=await Promise.allSettled([rpc('akses_pengelola_keuangan',{}),rpc('akses_kepala_tpq',{})]);profile.keuangan=a[0].status==='fulfilled'&&a[0].value===true;profile.kepala=a[1].status==='fulfilled'&&a[1].value===true;} $('who').textContent=profile.nama_lengkap+' • '+profile.role+(profile.disetujui?'':' • Menunggu persetujuan');$('menu').replaceChildren();$('tools').replaceChildren();$('content').replaceChildren();$('heading').textContent='Beranda';for(const m of menus){if(['status_syahriyah','status_tagihan_kegiatan','transaksi_kas','ringkasan_kas'].includes(m[1])&&!profile.keuangan&&!(profile.role==='wali_santri'&&m[3]))continue;if(!profile.disetujui&&m[1]!=='jadwal_pembelajaran')continue;if(m[2].includes('*')||m[2].includes(profile.role)||(profile.role==='wali_santri'&&m[3]))btn(m[0],()=>show(m),$('menu'))}}
$('loginform').onsubmit=async e=>{e.preventDefault();if(wsNav11.busy())return;const end=wsNav11.begin();try{const id=$('identity').value.trim(),password=$('password').value;await query(db.auth.signInWithPassword(id.includes('@')?{email:id,password}:{phone:id.replace(/^0/,'+62'),password}));$('password').value='';msg('');await start()}catch(e){msg(e.message)}finally{end();}};
$('logout').onclick=async()=>{if(wsNav11.busy())return;const end=wsNav11.begin();try{await query(db.auth.signOut());profile=null;await start()}catch(e){msg(e.message)}finally{end();}};
function table(rows){$('content').replaceChildren();if(!rows?.length){$('content').textContent='Belum ada data.';return}const keys=Object.keys(rows[0]).filter(k=>!['request_id','created_at','foto_url'].includes(k)),t=el('table'),h=el('tr');keys.forEach(k=>h.append(el('th',k.replaceAll('_',' '))));t.append(h);for(const r of rows){const tr=el('tr');keys.forEach(k=>tr.append(el('td',r[k]==null?'—':typeof r[k]==='object'?JSON.stringify(r[k]):String(r[k]))));t.append(tr)}$('content').append(t)}
const today=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Jakarta'});
const opts=(rows,label)=>rows.map(r=>[String(r.id),label(r)]);
const choices=async(n,label)=>opts(await read(n),label);
let santri=()=>choices('santri',r=>r.nama_lengkap+' | '+r.nis),kelas=()=>choices('kelas',r=>'Kelas '+r.nama_kelas),semester=()=>choices('semester',r=>r.nama+' | '+tanggal4b(r.tanggal_mulai)),pelajaran=async()=>opts(await pelajaranAktifWS(),r=>r.nama);
async function pelajaranAktifWS(){return readRowsWS14C('mata_pelajaran','*',q=>q.eq('aktif',true),[['urutan',true],['id',true]]);}
async function riwayat(){const [r,s,k,t]=await Promise.all(['riwayat_kelas_santri','santri','kelas','semester'].map(read));return opts(r,a=>(s.find(x=>x.id===a.santri_id)?.nama_lengkap||a.santri_id)+' | Kelas '+(k.find(x=>x.id===a.kelas_id)?.nama_kelas||a.kelas_id)+' | '+(t.find(x=>x.id===a.semester_id)?.nama||a.semester_id)+' '+(t.find(x=>x.id===a.semester_id)?.tanggal_mulai||''))}
function form(m,title,fields,save,next=false){$('content').replaceChildren(el('h3',title));const f=el('form');for(const [key,label,type,initial,optional] of fields){const l=el('label',label);let i;if(Array.isArray(type)){i=el('select');const o=el('option','-- Pilih --');o.value='';i.append(o);for(const a of type){const p=el('option',Array.isArray(a)?a[1]:a);p.value=Array.isArray(a)?a[0]:a;i.append(p)}}else{i=el(type==='textarea'?'textarea':'input');if(type!=='textarea')i.type=type||'text';if(type==='number')i.step='any'}i.name=key;i.required=!optional;if(initial!=null)i.value=initial;l.append(i);f.append(l)}const b=el('button',next?'Lanjut':'Simpan');f.append(b);f.onsubmit=async e=>{e.preventDefault();if(b.disabled||wsNav11.busy())return;const end=wsNav11.begin();b.disabled=true;try{const v=Object.fromEntries(new FormData(f));for(const [k,l,t] of fields){if(v[k]==='')v[k]=null;else if(t==='number')v[k]=Number(v[k])}await save(v);if(!next){await show(m);msg('Berhasil disimpan.')}}catch(e){msg(e.message)}finally{b.disabled=false;end();}};$('content').append(f);btn('Batal',()=>show(m),$('content'));f.scrollIntoView({block:'start'})}
const action=(m,title,n,fields,extra={})=>form(m,title,fields,v=>rpc(n,{...v,...extra}));
function biodata(r={}){return [['nis','NIS','text',r.nis],['nama_lengkap','Nama lengkap','text',r.nama_lengkap],['tempat_lahir','Tempat lahir','text',r.tempat_lahir,true],['tanggal_lahir','Tanggal lahir','date',r.tanggal_lahir,true],['nama_ayah','Nama ayah','text',r.nama_ayah,true],['nama_ibu','Nama ibu','text',r.nama_ibu,true],['alamat','Alamat','textarea',r.alamat,true],['no_hp_wali','Nomor HP wali','tel',r.no_hp_wali,true],['tahun_masuk','Tahun masuk','number',r.tahun_masuk,true]]}
async function show(m){msg('');$('heading').textContent=m[0];$('tools').replaceChildren();$('content').textContent='Memuat...';const source=profile.role==='wali_santri'&&m[3]?'@'+m[3]:m[1];try{const rows=await(source.startsWith('@')?rpc(source.slice(1)):read(source));if(source==='jadwal_pembelajaran'){
 const sem=await read('semester');
 const aktif=sem.filter(x=>x.aktif===true);
 if(aktif.length!==1){$('content').textContent='Semester aktif belum ditentukan secara unik. Gunakan Pilih jadwal kelas.';}
 else {
 const namaKelas=r=>kamus3.kelas_id?.[String(r.kelas_id)]??String(r.kelas_id);
 const daftar=rows.filter(r=>String(r.semester_id)===String(aktif[0].id)).sort((a,b)=>String(namaKelas(a)).localeCompare(String(namaKelas(b)),'id',{numeric:true})||Number(a.hari)-Number(b.hari)||Number(a.jam_ke)-Number(b.jam_ke));
 table(daftar.map(r=>({Kelas:namaKelas(r),Hari:hari4D[Number(r.hari)]||String(r.hari),Jam:'Ke-'+r.jam_ke,Pelajaran:kamus3.mata_pelajaran_id?.[String(r.mata_pelajaran_id)]??String(r.mata_pelajaran_id)})));
 const t=$('content').querySelector('table');if(t)t.classList.add('ws03-jadwal');
 }
 }else table(rows);btn('Muat ulang',()=>show(m));btn('Cetak / Simpan PDF',()=>window.print());const admin=profile.role==='admin'&&profile.disetujui,guru=staff.includes(profile.role)&&profile.disetujui;
if(source==='santri'&&admin){btn('Tambah santri',()=>biodataWS05C(m));btn('Edit biodata',async()=>form(m,'Pilih santri',[['id','Nama santri',await santri()]],async v=>{const r=await query(db.from('santri').select('*').eq('id',v.id).single());await biodataWS05C(m,r)},true));btn('Status santri',async()=>action(m,'Status santri','atur_status_santri',[['p_santri_id','Santri',await santri()],['p_status','Status',['aktif','alumni','dropout']]]));btn('Hubungkan wali',async()=>action(m,'Hubungkan wali','hubungkan_wali_santri',[['p_santri_id','Santri',await santri()],['p_wali_id','Wali',opts((await read('profiles')).filter(r=>r.role==='wali_santri'&&r.disetujui),r=>r.nama_lengkap)],['p_hubungan','Hubungan','text','Orang Tua']]));}
if(source==='kelas'&&admin){btn('Penempatan kelas',async()=>action(m,'Penempatan kelas','atur_kelas_santri',[['p_santri_id','Santri',await santri()],['p_kelas_id','Kelas',await kelas()],['p_semester_id','Semester',await semester()]]));btn('Kenaikan kelas massal',async()=>{const k=await kelas(),s=await semester();form(m,'Kenaikan kelas massal',[['p_kelas_asal','Kelas asal',k],['p_kelas_tujuan','Kelas tujuan',k],['p_semester_asal','Semester asal',s],['p_semester_tujuan','Semester tujuan',s]],v=>{if(!confirm('Pindahkan seluruh santri aktif yang memenuhi syarat?'))throw Error('Dibatalkan');return rpc('pindah_kelas_massal',v)})});btn('Atur wali kelas',async()=>action(m,'Wali kelas','atur_wali_kelas',[['p_kelas_id','Kelas',await kelas()],['p_pengajar_id','Pengajar (kosong untuk melepas)',opts((await read('profiles')).filter(r=>r.role==='pengajar'&&r.disetujui),r=>r.nama_lengkap),null,true]]));}
if(source==='jadwal_pembelajaran')btn('Pilih jadwal kelas',async()=>form(m,'Pilih jadwal',[['kelas','Kelas',await kelas()],['semester','Semester',await semester()]],async v=>{const p=await pelajaran();table(rows.filter(r=>String(r.kelas_id)===v.kelas&&String(r.semester_id)===v.semester).map(r=>({Hari:r.hari,Jam:r.jam_ke,Pelajaran:p.find(x=>x[0]===String(r.mata_pelajaran_id))?.[1]||r.mata_pelajaran_id})))},true));
if(source==='laporan_absensi_harian'&&guru)btn('Input absensi',async()=>action(m,'Absensi','simpan_absensi_santri',[['p_riwayat_kelas_id','Santri dan kelas',await riwayat()],['p_tanggal','Tanggal','date',today()],['p_status','Kehadiran',[['H','Hadir'],['S','Sakit'],['I','Izin'],['A','Alfa']]],['p_keterangan','Keterangan','textarea',null,true]]));
if(source==='laporan_kartu_prestasi'&&guru){btn('Input prestasi',async()=>action(m,'Kartu prestasi','simpan_perkembangan_santri',[['p_riwayat_kelas_id','Santri dan kelas',await riwayat()],['p_mata_pelajaran_id','Pelajaran',await pelajaran()],['p_tanggal','Tanggal','date',today()],['p_materi','Materi'],['p_halaman','Halaman','number',null,true],['p_hasil','Hasil',['Lancar','Kurang Lancar','Mengulang']],['p_catatan','Catatan','textarea',null,true]],{p_request_id:crypto.randomUUID()}));btn('Koreksi prestasi',()=>form(m,'Pilih prestasi',[['id','Prestasi',rows.map(r=>[String(r.prestasi_id),r.nama_santri+' | '+r.tanggal+' | '+r.materi])]],v=>{const r=rows.find(x=>String(x.prestasi_id)===v.id);action(m,'Koreksi prestasi','koreksi_perkembangan_santri',[['p_materi','Materi','text',r.materi],['p_halaman','Halaman','number',r.halaman,true],['p_hasil','Hasil',['Lancar','Kurang Lancar','Mengulang'],r.hasil],['p_catatan','Catatan','textarea',r.catatan,true]],{p_id:r.prestasi_id})},true));}
if(source==='laporan_nilai_rapor'&&guru){const nilai=async()=>[['p_riwayat_kelas_id','Santri dan kelas',await riwayat()],['p_mata_pelajaran_id','Pelajaran',await pelajaran()],['p_nilai','Nilai','number'],['p_catatan','Catatan','textarea',null,true]];btn('Input nilai semester',async()=>action(m,'Nilai SMT','simpan_nilai_semester',await nilai()));btn('Input nilai harian',async()=>action(m,'Nilai evaluasi','simpan_nilai_evaluasi',[['p_evaluasi_id','Program evaluasi',await choices('evaluasi_berkala',r=>r.nama_evaluasi+' | '+tanggal4b(r.tanggal_mulai))],...await nilai()]));if(admin){btn('Buat program evaluasi',async()=>action(m,'Program evaluasi','buat_program_evaluasi',[['p_semester_id','Semester',await semester()],['p_nama_evaluasi','Nama evaluasi'],['p_tanggal_mulai','Mulai','date'],['p_tanggal_selesai','Selesai','date'],['p_keterangan','Keterangan','textarea',null,true]]));for(const [label,n] of [['Terbitkan rapor','terbitkan_rapor'],['Buka kembali rapor','buka_kembali_rapor']])btn(label,async()=>action(m,label,n,[['p_riwayat_kelas_id','Santri dan kelas',await riwayat()]]));}btn('Rapor per santri',async()=>{const p=await riwayat();form(m,'Pilih rapor',[['id','Santri dan kelas',p]],async v=>{const mp=await pelajaran();const rr=await readRowsWS14C(source,'*',q=>q.eq('riwayat_kelas_id',v.id));$('heading').textContent='Rapor - '+p.find(x=>x[0]===v.id)[1];table(rr.map(r=>({Pelajaran:mp.find(x=>x[0]===String(r.mata_pelajaran_id))?.[1]||r.mata_pelajaran_id,RH:r.rh,SMT:r.smt,NA:r.na,Catatan:r.catatan})))},true)});}
if(source==='papan_informasi'&&admin)btn('Buat pengumuman',()=>action(m,'Pengumuman','simpan_informasi',[['p_judul','Judul'],['p_isi','Isi','textarea'],['p_kategori','Kategori',['Umum','Kegiatan','Ujian','Libur','Pembayaran','Penting']],['p_tujuan','Tujuan',['semua','pengajar','wali_santri']]]));
if(source==='@lihat_pesan_pribadi'){btn('Kirim pesan',async()=>{const c=await rpc('daftar_kontak_komunikasi');if(!c.length)throw Error('Belum ada kontak terhubung');const request=crypto.randomUUID();form(m,'Kirim pesan',[['contact','Kontak',c.map((r,i)=>[String(i),r.nama_kontak+' | '+r.nama_santri])],['isi','Pesan','textarea']],v=>rpc('kirim_pesan',{p_penerima_id:c[Number(v.contact)].kontak_id,p_santri_id:c[Number(v.contact)].santri_id,p_isi_pesan:v.isi,p_request_id:request}))});for(const r of rows.filter(r=>r.penerima_id===profile.id&&!r.sudah_dibaca))btn('Tandai pesan '+r.pesan_id+' dibaca',async()=>{await rpc('tandai_pesan_dibaca',{p_pesan_id:r.pesan_id});await show(m)})}
}catch(e){$('content').textContent='Data gagal dimuat.';msg(e.message)}}
// Inisialisasi dipanggil setelah seluruh modul dimuat.

// Paket 2: transaksi melalui RPC yang sudah tersedia.
const showAkademik=show;
const rupiah=n=>'Rp '+Number(n||0).toLocaleString('id-ID');
const uang=(k='p_nominal',awal)=>[k,'Nominal (Rp)','number',awal];
const tanggal=()=>['p_tanggal','Tanggal','date',today()];
const jumlah=()=>['p_jumlah','Jumlah kitab','number',1];
const buku=()=>choices('kitab',r=>r.nama+' | '+rupiah(r.harga_jual));
const aktifSantri=async()=>opts((await read('santri')).filter(r=>r.status==='aktif'),r=>r.nama_lengkap+' | '+r.nis);
function transaksi(m,title,n,fields,receipt=false){
 const request=crypto.randomUUID();
 form(m,title,fields,async v=>{
 for(const [k,l,t] of fields){if(t==='number'&&v[k]!=null&&(!Number.isSafeInteger(v[k])||v[k]<=0))throw Error(l+' harus bilangan bulat positif.');}
 if(!await alfalahConfirm(n==='serahkan_inventaris_kitab'?'Simpan penyerahan inventaris ini? Periksa kitab, kelas dan jumlah terlebih dahulu.':'Simpan transaksi ini? Periksa nominal dan pilihan terlebih dahulu.'))throw Error('Dibatalkan.');
 const id=await rpc(n,{...v,p_request_id:request});
 if(receipt&&['bayar_kegiatan','bayar_syahriyah'].includes(n)){
   // WS.05C.12A: kedua jenis pembayaran memakai renderer kuitansi resmi.
   // Pembayaran telah tersimpan; kegagalan memuat kuitansi bukan kegagalan bayar.
   try{
     const syah=n==='bayar_syahriyah';
     const payment=await query(db.from(syah?'pembayaran_syahriyah':'pembayaran_kegiatan').select('transaksi_id').eq('request_id',request).single());
     const row=await query(db.from('transaksi_kas').select('*').eq('id',payment.transaksi_id).single());
     await cetakKwitansi4H(m,row,syah?'syahriyah':true);
     msg('Pembayaran berhasil disimpan.');
   }catch(e){
     $('heading').textContent='Pembayaran tersimpan';$('tools').replaceChildren();
     $('content').replaceChildren(el('p','Pembayaran berhasil disimpan, tetapi kuitansi belum dapat dimuat. Jangan bayar ulang.'),el('p',e.message));
     btn('Cetak ulang kwitansi',()=>pilihKwitansi4H(m));btn('Kembali',()=>show(m));
   }
   return;
 }
 if(receipt){
 $('tools').replaceChildren();$('heading').textContent='Kwitansi pembayaran';
 $('content').replaceChildren(el('p','Nomor transaksi: '+id),el('p','Tanggal: '+v.p_tanggal),el('p','Jenis: '+title),el('p','Jumlah diterima: '+rupiah(v.p_nominal)),el('p','Petugas: '+profile.nama_lengkap));
 for(const [k,l,t] of fields){if(k==='p_tagihan_id'&&Array.isArray(t))$('content').append(el('p','Tagihan: '+(t.find(x=>String(x[0])===String(v[k]))?.[1]||v[k])));}
 btn('Cetak / Simpan PDF',()=>window.print());btn('Kembali',()=>show(m));msg('Pembayaran berhasil disimpan.');
 }else{await show(m);msg('Transaksi berhasil disimpan.');}
 },true);
}
show=async function(m){
 await showAkademik(m);
 if(!profile?.disetujui||$('content').textContent==='Data gagal dimuat.')return;
 const admin=profile.role==='admin',operasional=profile.keuangan===true,s=m[1];
 if(s==='status_syahriyah'&&operasional){
 btn('Buat tagihan',async()=>action(m,'Tagihan syahriyah','buat_tagihan_syahriyah',[
 ['p_santri_id','Santri',await aktifSantri()],['p_bulan','Bulan',Array.from({length:12},(_,i)=>[String(i+1),new Date(2026,i,1).toLocaleDateString('id-ID',{month:'long'})])],['p_tahun','Tahun','number',Number(today().slice(0,4))],uang('p_nominal',20000)]));
 btn('Bayar syahriyah',async()=>{const [r,a]=await Promise.all([read('status_syahriyah'),read('tagihan_syahriyah')]);const names=await santri();const p=r.filter(x=>Number(x.sisa_tagihan)>0).map(x=>{const t=a.find(y=>String(y.santri_id)===String(x.santri_id)&&String(y.bulan)===String(x.bulan)&&String(y.tahun)===String(x.tahun));return [String(t?.id||x.tagihan_id||''),(x.nama_santri||names.find(y=>y[0]===String(x.santri_id))?.[1]||x.santri_id)+' | '+x.bulan+'/'+x.tahun+' | Sisa '+rupiah(x.sisa_tagihan)];}).filter(x=>x[0]);if(!p.length)throw Error('Tidak ada tagihan belum lunas yang ditemukan.');transaksi(m,'Syahriyah','bayar_syahriyah',[['p_tagihan_id','Tagihan',p],uang(),tanggal()],true)});
 }
 if(s==='status_tagihan_kegiatan'&&operasional){
 if(admin){btn('Buat program kegiatan',async()=>action(m,'Program kegiatan','buat_program_tagihan',[['p_kategori_id','Kategori',opts((await read('kategori_kas')).filter(r=>[2,6,7,8].includes(Number(r.id))),r=>r.nama)],['p_semester_id','Semester',await semester()],['p_nama','Nama kegiatan'],uang()]));
 const program=()=>choices('program_tagihan',r=>r.nama+' | '+rupiah(r.nominal_default));
 btn('Tagihan per santri',async()=>action(m,'Tagihan kegiatan','buat_tagihan_kegiatan',[['p_program_id','Program',await program()],['p_santri_id','Santri',await aktifSantri()],['p_nominal','Nominal khusus (kosong = standar)','number',null,true]]));
 btn('Tagihan massal',async()=>form(m,'Tagihan seluruh santri aktif',[['p_program_id','Program',await program()]],v=>{if(!confirm('Buat tagihan untuk seluruh santri aktif?'))throw Error('Dibatalkan.');return rpc('buat_tagihan_kegiatan_massal',v)}));}
 btn('Bayar kegiatan',async()=>{const p=(await read('status_tagihan_kegiatan')).filter(r=>Number(r.sisa_tagihan)>0).map(r=>[String(r.tagihan_id),r.nama_santri+' | '+r.nama_kegiatan+' | Sisa '+rupiah(r.sisa_tagihan)]);if(!p.length)throw Error('Tidak ada tagihan belum lunas.');transaksi(m,'Pembayaran kegiatan','bayar_kegiatan',[['p_tagihan_id','Tagihan',p],uang(),tanggal()],true)});
 }
 if(s==='transaksi_kas'&&operasional){btn('Catat pemasukan / pengeluaran',async()=>transaksi(m,'Transaksi kas','catat_transaksi_kas',[tanggal(),['p_kategori_id','Kategori',opts((await read('kategori_kas')).filter(kategoriKasManualWS12C),r=>r.jenis+' | '+r.nama)],['p_keterangan','Keterangan','textarea'],uang()]));
 btn('Cetak bukti transaksi',async()=>{const r=await read('transaksi_kas');form(m,'Pilih transaksi',[['id','Transaksi',opts(r,x=>x.tanggal+' | '+x.keterangan+' | '+rupiah(x.nominal))]],async v=>{const x=r.find(y=>String(y.id)===v.id);if(!x)throw Error('Transaksi tidak ditemukan.');const resmi=await query(db.from('transaksi_kas').select('*').eq('id',x.id).single());if(resmi.jenis==='pengeluaran')return cetakBuktiKeluarWS(resmi,m);const nomor=nomorBuktiResmiWS12C(resmi);validasiNominalBuktiWS12C13(resmi);const waktu=waktuBuktiWS12C13(resmi);$('heading').textContent='Bukti Transaksi Kas';$('tools').replaceChildren();table([{Nomor:nomor,Tanggal:tanggal4b(resmi.tanggal),Waktu:waktu,Jenis:resmi.jenis,Keterangan:resmi.keterangan,Nominal:rupiah(resmi.nominal)}]);btn('Cetak / Simpan PDF',()=>window.print());btn('Kembali',()=>show(m));},true)});btn('Cetak Bukti Keluar',()=>pilihBuktiKeluarWS(m));}
 if(s==='ringkasan_kas'&&operasional)btn('Laporan kas bulanan',()=>bukaLaporanWS12C(m));
 if(s==='laporan_stok_kitab'&&admin){btn('Pembelian kitab',async()=>transaksi(m,'Pembelian kitab','beli_kitab',[['p_kitab_id','Kitab',opts((await read('kitab')).filter(r=>r.aktif),r=>r.nama+' | Modal '+rupiah(r.harga_beli))],jumlah(),tanggal(),['p_pemasok','Pemasok']]));btn('Inventaris kelas',async()=>transaksi(m,'Inventaris kelas','serahkan_inventaris_kitab',[['p_kitab_id','Kitab',await buku()],['p_kelas_id','Kelas',await kelas()],jumlah(),tanggal(),['p_keterangan','Keterangan']]));btn('Laporan inventaris',async()=>{$('heading').textContent='Inventaris kitab';table(await read('laporan_inventaris_kitab'))});}
 if(s==='penjualan_kitab'&&admin)btn('Jual kitab',async()=>transaksi(m,'Penjualan kitab','jual_kitab',[['p_kitab_id','Kitab',await buku()],['p_santri_id','Santri',await aktifSantri()],jumlah(),tanggal()]));
 if(s==='ringkasan_kas_kitab'&&admin){btn('Atur saldo awal',()=>form(m,'Saldo awal kas kitab',[uang('p_nominal',0),tanggal()],v=>{if(!confirm('Ubah saldo awal kas kitab?'))throw Error('Dibatalkan.');return rpc('atur_saldo_awal_kitab',v)}));btn('Atur stok awal',async()=>form(m,'Stok awal kitab',[['p_kitab_id','Kitab',await buku()],['p_jumlah','Jumlah awal','number',0],uang('p_harga_modal',7000)],v=>{if(!confirm('Ubah stok awal kitab?'))throw Error('Dibatalkan.');return rpc('atur_stok_awal_kitab',v)}));}
};

// Paket 3: tampilan, pengelolaan akun dan laporan individual.
const style3=el('style',`#menu button{min-width:0;font-weight:600} #panel{min-width:0} #content{max-width:100%;overflow-x:auto} #tools{display:flex;flex-wrap:wrap;gap:4px} #msg{color:#175b32;overflow-wrap:anywhere} td{min-width:80px} .p3filter{margin:8px 0} @media print{.p3filter{display:none!important} #content{overflow:visible} td,th{min-width:0;overflow-wrap:anywhere} table{width:100%} }`);document.head.append(style3);
const tableDasar=table;
let kamus3={};
const label3={santri_id:'Nama santri',kelas_id:'Kelas',semester_id:'Semester',mata_pelajaran_id:'Pelajaran',kitab_id:'Kitab',kategori_id:'Kategori',wali_kelas:'Wali kelas',pengajar_id:'Pengajar',petugas_id:'Petugas',role:'Hak akses',disetujui:'Persetujuan',permintaan_peran_14k7:'Permohonan jabatan'};
const uang3=/^(nominal|tagihan|dibayar|sisa_tagihan|saldo.*|harga.*|omzet.*|laba.*|total_biaya|total_dibayar|total_penjualan|total_pembelian|total_pemasukan|total_pengeluaran)$/i;
function tampilan3(rows){return rows.map(r=>{const out={};for(const [k,v] of Object.entries(r)){if(['request_id','created_at','foto_url','id','riwayat_kelas_id','nilai_id','prestasi_id','absensi_id','tagihan_id'].includes(k))continue;if(k==='santri_id'&&r.nama_santri)continue;if(k==='kelas_id'&&r.nama_kelas)continue;let value=v;if(v!=null&&kamus3[k])value=kamus3[k][String(v)]??v;if(v!=null&&uang3.test(k)&&Number.isFinite(Number(v)))value=rupiah(v);if(typeof v==='boolean')value=v?'Ya':'Tidak';if(k==='permintaan_peran_14k7')value=v==='pengajar'?'Pengajar':v==='wali_santri'?'Wali santri':null;out[label3[k]||k.replaceAll('_',' ')]=value;}return out;});}
table=function(rows){tableDasar(tampilan3(rows||[]));if(!rows?.length)return;const t=$('content').querySelector('table');if(!t)return;const search=el('input');search.className='p3filter';search.placeholder='Cari dalam daftar…';search.setAttribute('aria-label','Cari dalam daftar');search.oninput=()=>{for(const tr of Array.from(t.rows).slice(1))tr.hidden=!tr.textContent.toLowerCase().includes(search.value.toLowerCase())};$('content').prepend(search);};
const show2=show;
show=async function(m){
 kamus3={};const p=profile;if(!p)return;
 const sources=[['kelas','kelas_id','nama_kelas'],['semester','semester_id','nama'],['mata_pelajaran','mata_pelajaran_id','nama']];
 if(p.disetujui&&ops.includes(p.role))sources.push(['santri','santri_id','nama_lengkap'],['kategori_kas','kategori_id','nama']);
 if(p.disetujui&&p.role==='admin')sources.push(['kitab','kitab_id','nama'],['profiles','pengajar_id','nama_lengkap']);
 await Promise.all(sources.map(async ([t,k,n])=>{try{kamus3[k]=Object.fromEntries((await read(t)).map(r=>[String(r.id),r[n]]));}catch(e){/* akses tetap mengikuti RLS */}}));
 if(profile!==p)return;kamus3.wali_kelas=kamus3.pengajar_id;kamus3.petugas_id=kamus3.pengajar_id;
 await show2(m);if(profile!==p||!p.disetujui||$('content').textContent==='Data gagal dimuat.')return;
 const admin=p.role==='admin',s=m[1];
 if(admin&&s==='profiles'){
 const akun=async()=>opts((await read('profiles')).filter(r=>r.role!=='admin'),r=>r.nama_lengkap+' | '+r.role+' | '+(r.disetujui?'Aktif':'Menunggu')+(r.permintaan_peran_14k7?' | Permohonan: '+(r.permintaan_peran_14k7==='pengajar'?'Pengajar':'Wali santri'):''));
 btn('Persetujuan akun',async()=>form(m,'Persetujuan akun',[['p_user_id','Akun',await akun()],['izin','Izin',[['ya','Setujui'],['tidak','Cabut persetujuan']]]],v=>{if(!confirm('Ubah persetujuan akun?'))throw Error('Dibatalkan');return rpc('atur_izin_akun',{p_user_id:v.p_user_id,p_disetujui:v.izin==='ya'})}));
 btn('Atur jabatan',async()=>form(m,'Jabatan akun',[['p_user_id','Akun',await akun()],['p_role','Jabatan',['pengajar','bendahara','petugas_kitab','pengawas','wali_santri']]],v=>{if(!confirm('Ubah jabatan? Akun perlu disetujui kembali.'))throw Error('Dibatalkan');return rpc('atur_jabatan_akun',v)}));}
 if(admin&&s==='santri')btn('Lepas hubungan wali',async()=>{const r=await read('wali_santri');const a=await read('profiles');form(m,'Lepas hubungan wali',[['p_hubungan_id','Hubungan',opts(r,x=>(kamus3.santri_id?.[x.santri_id]||x.santri_id)+' | '+(a.find(y=>y.id===x.wali_id)?.nama_lengkap||x.wali_id))]],v=>{if(!confirm('Lepas akses wali terhadap santri ini?'))throw Error('Dibatalkan');return rpc('putuskan_hubungan_wali',v)})});
 if(admin&&s==='papan_informasi')btn('Atur status pengumuman',async()=>form(m,'Status pengumuman',[['p_id','Pengumuman',await choices('papan_informasi',r=>r.judul)],['aktif','Status',[['ya','Aktif'],['tidak','Nonaktif']]]],v=>rpc('atur_status_informasi',{p_id:v.p_id,p_aktif:v.aktif==='ya'})));
 if(admin&&s==='laporan_nilai_rapor')btn('Atur bobot RH',async()=>action(m,'Bobot evaluasi (%)','atur_bobot_nilai',[['p_semester_id','Semester',await semester()],['p_bobot_evaluasi','Bobot RH (%)','number',40]]));
 if(s==='laporan_kartu_prestasi'||s==='laporan_nilai_rapor')btn(s==='laporan_kartu_prestasi'?'Kartu prestasi per santri':'Cetak rapor per santri',async()=>{
 const wali=p.role==='wali_santri';const rows=await(wali?rpc(m[3]):read(s));const list=new Map();for(const r of rows){const id=String(r.santri_id??r.riwayat_kelas_id)+'|'+r.semester_id;const nama=r.nama_santri||kamus3.santri_id?.[r.santri_id];if(nama)list.set(id,nama+' | '+(kamus3.semester_id?.[r.semester_id]||r.semester_id));}
 if(!list.size)throw Error('Belum ada data individual. Gunakan Rapor per santri untuk data akademik pengajar.');
 form(m,'Pilih laporan',[['id','Santri dan semester',Array.from(list)]],v=>{const rr=rows.filter(r=>String(r.santri_id??r.riwayat_kelas_id)+'|'+r.semester_id===v.id);$('heading').textContent=(s==='laporan_kartu_prestasi'?'Kartu prestasi':'Rapor')+' — '+list.get(v.id);table(rr.map(r=>s==='laporan_kartu_prestasi'?{Tanggal:r.tanggal,Pelajaran:kamus3.mata_pelajaran_id?.[r.mata_pelajaran_id]||r.mata_pelajaran_id,Materi:r.materi,Halaman:r.halaman,Hasil:r.hasil,Catatan:r.catatan}:{Pelajaran:kamus3.mata_pelajaran_id?.[r.mata_pelajaran_id]||r.mata_pelajaran_id,RH:r.rh,SMT:r.smt,NA:r.na,Catatan:r.catatan}));},true);});
 $('panel').scrollIntoView({block:'start'});
};
const start2=start;start=async function(){await start2();if(profile&&!$('app').hidden){const p=$('actions').querySelector('p');if(p)p.textContent='EBOOK ALFALAH • Paket 3';}};
// Perbarui label beranda juga pada sesi yang sudah berjalan.
const p3=$('actions').querySelector('p');if(p3)p3.textContent='EBOOK ALFALAH • Paket 3';

// PAKET 4B - BIODATA DAN FOTO SANTRI

const fields4b = [
['nis','NIS','text'],
['nik','NIK','text'],
['nama_lengkap','Nama lengkap','text'],
['jenis_kelamin','Jenis kelamin','text'],
['tempat_lahir','Tempat lahir','text'],
['tanggal_lahir','Tanggal lahir','date'],
['alamat','Alamat santri','text'],
['dukuh','Dukuh','text'],
['desa','Desa','text'],
['kecamatan','Kecamatan','text'],
['kabupaten','Kabupaten','text'],
['anak_ke','Anak ke','number'],
['status_dalam_keluarga','Status dalam keluarga','text'],
['kelas_saat_masuk','Kelas saat masuk','text'],
['tanggal_masuk','Tanggal masuk TPQ','date'],
['tahun_masuk','Tahun masuk','number'],
['asal_tpq','Asal TPQ','text'],
['nama_ayah','Nama ayah','text'],
['pekerjaan_ayah','Pekerjaan ayah','text'],
['nama_ibu','Nama ibu','text'],
['pekerjaan_ibu','Pekerjaan ibu','text'],
['alamat_orang_tua','Alamat orang tua','text'],
['dukuh_orang_tua','Dukuh orang tua','text'],
['desa_orang_tua','Desa orang tua','text'],
['kecamatan_orang_tua','Kecamatan orang tua','text'],
['kabupaten_orang_tua','Kabupaten orang tua','text'],
['nama_wali','Nama wali','text'],
['pekerjaan_wali','Pekerjaan wali','text'],
['alamat_wali','Alamat wali','text'],
['dukuh_wali','Dukuh wali','text'],
['desa_wali','Desa wali','text'],
['kecamatan_wali','Kecamatan wali','text'],
['kabupaten_wali','Kabupaten wali','text'],
['no_hp_wali','Nomor HP wali','tel']
];

biodata=function(r={}){
return fields4b.map(([k,l,t])=>[
k,l,t,r[k]??'',!['nis','nama_lengkap'].includes(k)
]);
};

function tanggal4b(v){
if(!v)return '-';
return new Date(v+'T00:00:00')
.toLocaleDateString('id-ID',{
day:'numeric',month:'long',year:'numeric'
});
}

async function pilihSantri4b(m,j,fn){
const daftar=await santri();
form(m,j,[['id','Pilih santri',daftar]],
async v=>{
const r=await query(db.from('santri')
.select('*').eq('id',v.id).single());
await fn(r);
},true);
}

async function detail4b(m,r){
$('heading').textContent='Keterangan Diri Santri';
$('tools').replaceChildren();
$('content').replaceChildren();

let fotoCetak=null;
if(r.foto_url&&profile.role==='admin'){
const {data,error}=await db.storage
.from('foto-santri')
.createSignedUrl(r.foto_url,300);

if(!error&&data){
const img=el('img');
img.src=data.signedUrl;
fotoCetak=data.signedUrl;
img.alt='Pasfoto santri';
img.style.cssText=
'width:113px;height:151px;object-fit:cover;display:block;margin:12px auto';
$('content').append(img);
}
}

const t=el('table');
for(const [k,l,ti] of fields4b){
const tr=el('tr');
tr.append(el('td',l),
el('td',ti==='date'?tanggal4b(r[k]):r[k]??'-'));
t.append(tr);
}
$('content').append(t);

const tr=el('tr');
tr.append(el('td','Status santri'),
el('td',r.status||'-'));
t.append(tr);

btn('Cetak / Simpan PDF',()=>cetakBiodata6H5(r,fotoCetak));
btn('Kembali',()=>show(m));
}

async function foto4b(m,r){
$('heading').textContent='Upload Foto Santri';
$('tools').replaceChildren();
$('content').replaceChildren();

$('content').append(el('h3',r.nama_lengkap));
$('content').append(el('p',
'Format JPG, JPEG atau PNG. Maksimal 200 KB.'));

const f=el('input');
f.type='file';
f.accept='image/jpeg,image/png';
$('content').append(f);

function validasi(){
const file=f.files[0];
if(!file)throw Error('Pilih foto terlebih dahulu.');
if(file.size>200000)
throw Error('Upload ditolak! Foto melebihi 200 KB.');
if(!['image/jpeg','image/png'].includes(file.type))
throw Error('Format foto tidak didukung.');
return file;
}

f.onchange=()=>{
try{
validasi();
msg('Ukuran foto memenuhi ketentuan.');
}catch(e){
f.value='';
msg(e.message);
}
};

btn('Simpan foto',async()=>{
const file=validasi();
const ext=file.type==='image/png'?'png':'jpg';
const path=r.id+'/'+crypto.randomUUID()+'.'+ext;
const bucket=db.storage.from('foto-santri');

await query(bucket.upload(path,file,{
contentType:file.type,
upsert:false
}));

try{
await query(db.from('santri')
.update({foto_url:path})
.eq('id',r.id).select('id').single());
}catch(e){
await bucket.remove([path]);
throw e;
}

if(r.foto_url&&r.foto_url.startsWith(r.id+'/')){
const {error}=await bucket.remove([r.foto_url]);
if(error){
msg('Foto baru tersimpan, tetapi foto lama belum terhapus.');
return;
}
}

await show(m);
msg('Foto santri berhasil disimpan.');
});

btn('Kembali',()=>show(m));
}

const show4bLama=show;

show=async function(m){
await show4bLama(m);

if(!profile||!profile.disetujui||m[1]!=='santri')
return;

const rows=await read('santri');

const ringkas=rows.map(r=>({
NIS:r.nis,
'Nama lengkap':r.nama_lengkap,
Kelas:kamus3.kelas_id?.[r.kelas_id]||'-',
Status:r.status
}));

table(ringkas);

btn('Detail biodata',()=>pilihSantri4b(
m,'Detail biodata',r=>detail4b(m,r)));

btn('Cetak biodata santri',()=>pilihSantri4b(
m,'Cetak biodata',r=>detail4b(m,r)));

if(profile.role==='admin'){
btn('Upload / Ganti foto',()=>pilihSantri4b(
m,'Pilih santri',r=>foto4b(m,r)));
}

for(const b of $('tools').querySelectorAll('button')){
if(b.textContent.trim()==='Cetak / Simpan PDF'){
b.textContent='Cetak daftar santri';
b.onclick=()=>window.print();
}
}
};

const label4b=$('actions').querySelector('p');
if(label4b)label4b.textContent=
'EBOOK ALFALAH • Paket 4B';

// PAKET 4C - JADWAL DAN KURIKULUM

const hari4c=[
['1','Senin'],
['2','Selasa'],
['3','Rabu'],
['4','Kamis'],
['5','Jumat'],
['6','Sabtu']
];

async function kelas4c(){
const rows=await read('kelas');
rows.sort((a,b)=>a.nama_kelas.localeCompare(
b.nama_kelas,'id',{numeric:true}));
return opts(rows,r=>r.nama_kelas);
}

async function tambahPelajaran4c(m){
form(m,'Tambah mata pelajaran',[
['p_kode','Kode pelajaran','text'],
['p_nama','Nama mata pelajaran','text']
],async v=>{
await rpc('tambah_pelajaran_4c',v);
});
}

async function simpanJadwal4c(m,r={}){
form(m,r.id?'Edit jadwal':'Tambah jadwal',[
['p_kelas_id','Kelas',await kelas4c(),r.kelas_id],
['p_semester_id','Semester',await semester(),r.semester_id],
['p_mata_pelajaran_id','Mata pelajaran',
await pelajaran(),r.mata_pelajaran_id],
['p_hari','Hari',hari4c,r.hari],
['p_jam_ke','Jam pelajaran ke','number',r.jam_ke||1]
],async v=>{
if(!Number.isInteger(Number(v.p_jam_ke))
||Number(v.p_jam_ke)<1){
throw Error('Jam pelajaran harus bilangan bulat positif.');
}

await rpc('simpan_jadwal_4c',{
p_kelas_id:Number(v.p_kelas_id),
p_semester_id:Number(v.p_semester_id),
p_mata_pelajaran_id:Number(v.p_mata_pelajaran_id),
p_hari:Number(v.p_hari),
p_jam_ke:Number(v.p_jam_ke),
p_id:r.id||null
});
});
}

async function pilihJadwal4c(m,hapus=false){
form(m,'Pilih kelas dan semester',[
['kelas_id','Kelas',await kelas4c()],
['semester_id','Semester',await semester()]
],async v=>{

const rows=await query(
db.from('jadwal_pembelajaran')
.select('*')
.eq('kelas_id',v.kelas_id)
.eq('semester_id',v.semester_id)
.order('hari')
.order('jam_ke')
);

if(!rows.length)
throw Error('Belum ada jadwal pada kelas ini.');

const mp=await read('mata_pelajaran');
const nama=Object.fromEntries(
mp.map(r=>[r.id,r.nama]));

const pilihan=rows.map(r=>[
String(r.id),
(hari4c.find(h=>Number(h[0])===Number(r.hari))?.[1]||r.hari)
+' - Jam '+r.jam_ke+' - '
+(nama[r.mata_pelajaran_id]||'-')
]);

form(m,hapus?'Hapus jadwal':'Edit jadwal',[
['id','Pilih jadwal',pilihan]
],async x=>{
const r=rows.find(a=>String(a.id)===String(x.id));

if(!r)throw Error('Jadwal tidak ditemukan.');

if(hapus){
if(!confirm('Hapus jadwal ini? Riwayat nilai santri tetap tersimpan.'))
return;

await rpc('hapus_jadwal_4c',{
p_id:Number(r.id)
});

await show(m);
msg('Jadwal berhasil dihapus.');
}else{
await simpanJadwal4c(m,r);
}
},true);
},true);
}

function menuTambah4c(m){
$('heading').textContent='Pengelolaan Jadwal';
$('tools').replaceChildren();
$('content').replaceChildren();

$('content').append(el('p',
'Pilih pengaturan jadwal dan mata pelajaran.'));

btn('Tambah mata pelajaran',
()=>tambahPelajaran4c(m));

btn('Tambah jadwal pelajaran',
()=>simpanJadwal4c(m));

btn('Edit jadwal pelajaran',
()=>pilihJadwal4c(m,false));

btn('Hapus jadwal pelajaran',
()=>pilihJadwal4c(m,true));

btn('Kembali',()=>show(m));
}

const show4cLama=show;

show=async function(m){
await show4cLama(m);

if(profile&&profile.disetujui
&&profile.role==='admin'
&&m[1]==='jadwal_pembelajaran'){
btn('+ Tambah',()=>menuTambah4c(m));
}
};

const label4c=$('actions').querySelector('p');
if(label4c)label4c.textContent=
'EBOOK ALFALAH • Paket 4C';
/* PAKET 4D - TAMPILAN JADWAL */

const hari4D = [
  "", "Senin", "Selasa", "Rabu",
  "Kamis", "Jumat", "Sabtu"
];

const kelasLama4D = kelas;

kelas = async function () {
  const data = await kelasLama4D();
  return data.sort((a,b) =>
    String(a[1]).localeCompare(
      String(b[1]), "id", {numeric:true}
    )
  );
};

const tableLama4D = table;

table = function(rows) {
  if (rows && rows.length) {
    const keys = Object.keys(rows[0]);

    if (
      !keys.includes("Kelas") &&
      keys.includes("Hari") &&
      keys.includes("Jam") &&
      keys.includes("Pelajaran")
    ) {
      const jadwal = {};

      rows.forEach(r => {
        const h = hari4D[Number(r.Hari)]
          || r.Hari;

        if (!jadwal[h]) {
          jadwal[h] = {Hari:h};
        }

        jadwal[h]["Jam ke-" + r.Jam] =
          r.Pelajaran;
      });

      const jam = [...new Set(
        rows.map(r => Number(r.Jam))
      )].sort((a,b)=>a-b);

      const hasil = hari4D.slice(1)
        .filter(h => jadwal[h])
        .map(h => {
          const r = {Hari:h};

          jam.forEach(j => {
            r["Jam ke-"+j] =
              jadwal[h]["Jam ke-"+j] || "-";
          });

          return r;
        });

      return tableLama4D(hasil);
    }
  }

  return tableLama4D(rows);
};

const style4D = document.createElement("style");

style4D.textContent = `
@media print {
  #content table {
    width:100% !important;
    font-size:12pt;
    border-collapse:collapse;
  }

  #content th,
  #content td {
    padding:7px;
    border:1px solid #999;
  }

  #content tr {
    break-inside:avoid;
  }
}
`;

document.head.appendChild(style4D);

/* AKHIR PAKET 4D */
/* PAKET 4E - IDENTITAS DAN PENGESAHAN JADWAL */

async function pengaturan4E(){
  return await query(
    db.from('pengaturan_tpq')
    .select('*').eq('id',1).single()
  );
}

async function editPengaturan4E(m){
  const r=await pengaturan4E();

  form(m,'Pengaturan Kepala TPQ',[
    ['nama_kepala_tpq','Nama lengkap Kepala TPQ',
    'text',r.nama_kepala_tpq,true]
  ],async v=>{
    await query(
      db.from('pengaturan_tpq')
      .update({
        nama_kepala_tpq:v.nama_kepala_tpq||''
      })
      .eq('id',1).select('id').single()
    );
  });
}

async function jadwal4E(m){
  form(m,'Pilih jadwal kelas',[
    ['kelas','Kelas',await kelas()],
    ['semester','Semester',await semester()]
  ],async v=>{

    const [k,s,p,j,identitas]=await Promise.all([
      query(db.from('kelas').select('*')
        .eq('id',v.kelas).single()),

      query(db.from('semester').select('*')
        .eq('id',v.semester).single()),

      read('mata_pelajaran'),

      readRowsWS14C('jadwal_pembelajaran','*',q=>q.eq('kelas_id',v.kelas).eq('semester_id',v.semester),[['hari',true],['jam_ke',true]]),

      pengaturan4E()
    ]);

    let wali='Belum ditentukan';

    if(k.wali_kelas){
      wali=kamus3.pengajar_id?.[k.wali_kelas]
        ||'Nama belum tersedia';

      try{
        const r=await query(
          db.from('profiles')
          .select('nama_lengkap')
          .eq('id',k.wali_kelas).maybeSingle()
        );

        if(r)wali=r.nama_lengkap;
      }catch(e){}
    }

    const tahun=Number(
      String(s.tanggal_mulai).slice(0,4)
    );

    const awal=s.nama.toLowerCase()
      .includes('genap')?tahun-1:tahun;

    $('heading').textContent='JADWAL PELAJARAN';

    table(j.map(r=>({
      Hari:r.hari,
      Jam:r.jam_ke,
      Pelajaran:p.find(x=>
        String(x.id)===
        String(r.mata_pelajaran_id)
      )?.nama||'-'
    })));

    const info=el('div');
    info.className='identitas4E';

    info.append(
      el('p','Tahun Pelajaran : '+awal+'/'+(awal+1)),
      el('p','Kelas : '+k.nama_kelas),
      el('p','Semester : '+s.nama),
      el('p','Wali Kelas : '+wali)
    );

    $('content').prepend(info);

    const tanda=el('div');
    tanda.className='pengesahan4E';

    tanda.append(
      el('div','Mengetahui,'),
      el('div','Kepala TPQ MNU Alfalah')
    );

    const ruang=el('div');
    ruang.style.height='75px';
    tanda.append(ruang);

    const nama=el('strong',
      identitas.nama_kepala_tpq
      ||'Ustadz ...........................'
    );

    nama.style.textDecoration='none';
    tanda.append(nama);

    $('content').append(tanda);

    $('tools').replaceChildren();

    btn('Cetak / Simpan PDF',
      ()=>window.print());

    btn('Kembali',()=>show(m));

  },true);
}

const showLama4E=show;

show=async function(m){
  await showLama4E(m);

  if(m[1]==='jadwal_pembelajaran'){
    for(const b of $('tools')
      .querySelectorAll('button')){

      if(b.textContent.trim()
        ==='Pilih jadwal kelas'){

        b.onclick=async()=>{
          if(wsNav11.busy())return;
          const end=wsNav11.begin();
          try{
            await jadwal4E(m);
          }catch(e){
            msg(e.message);
          }finally{end();}
        };
      }
    }
  }

  if(profile?.role==='admin'
    &&profile.disetujui
    &&m[1]==='profiles'){

    btn('Pengaturan Kepala TPQ',
      ()=>editPengaturan4E(m));
  }
};

const style4E=el('style',`
.identitas4E{
  margin:12px 0 18px;
  font-size:14px;
}
.identitas4E p{
  margin:4px 0;
}
.pengesahan4E{
  width:250px;
  max-width:100%;
  margin:30px 0 20px auto;
  text-align:center;
  line-height:1.6;
  break-inside:avoid;
}
@media print{
  .identitas4E{
    font-size:12pt;
  }
  .pengesahan4E{
    font-size:12pt;
  }
}
`);

document.head.append(style4E);

const startLama4E=start;

start=async function(){
  await startLama4E();
  labelPaket4E();
};

function labelPaket4E(){
  const p=$('actions').querySelector('p');
  if(p)p.textContent='EBOOK ALFALAH • Paket 4E';
}

labelPaket4E();

/* AKHIR PAKET 4E */
/* PENYEMPURNAAN JAM PELAJARAN 4E */

const tableJam4E=table;

table=function(rows){
  const hasil=tableJam4E(rows);

  $('content').querySelectorAll('th')
  .forEach(th=>{
    const judul=th.textContent.trim();

    const waktu={
      'Jam ke-1':'15:30 - 16:15 WIB',
      'Jam ke-2':'16:30 - 17:00 WIB'
    }[judul];

    if(waktu){
      const jam=el('div',waktu);
      jam.style.fontSize='0.85em';
      jam.style.fontWeight='normal';
      jam.style.marginTop='4px';
      th.append(jam);
    }
  });

  return hasil;
};

/* AKHIR PENYEMPURNAAN JAM 4E */
/* PERBAIKAN TAMPILAN WAKTU 4E */

const styleJam4E=document.createElement('style');

styleJam4E.textContent=`
#content:has(.identitas4E) th:nth-child(2)::after{
  content:"15:30 - 16:15 WIB";
  display:block;
  font-size:10px;
  font-weight:normal;
  margin-top:4px;
}

#content:has(.identitas4E) th:nth-child(3)::after{
  content:"16:30 - 17:00 WIB";
  display:block;
  font-size:10px;
  font-weight:normal;
  margin-top:4px;
}
`;

document.head.appendChild(styleJam4E);

/* AKHIR PERBAIKAN WAKTU 4E */
styleJam4E.remove();
/* PAKET 4F - PROFIL DAN IDENTITAS PETUGAS */

async function editProfil4F(m){
  const pengguna=await read('profiles');

  form(m,'Pilih pengguna',[
    ['id','Pengguna',opts(pengguna,r=>
      r.nama_lengkap+' | '+r.role)]
  ],async v=>{

    const r=pengguna.find(x=>
      String(x.id)===String(v.id));

    form(m,'Edit profil pengguna',[
      ['nama','Nama lengkap',
        'text',r.nama_lengkap],
      ['hp','Nomor HP',
        'tel',r.no_hp||'',true]
    ],async x=>{

      await rpc('edit_profil_4f',{
        p_user_id:r.id,
        p_nama_lengkap:x.nama,
        p_no_hp:x.hp||null
      });

    });

  },true);
}

let namaPetugas4F={};
let namaWaliKelas4F={};

async function muatNama4F(){
  namaPetugas4F={};namaWaliKelas4F={};
  const owner=profile;if(!owner)return;
  const bolehPetugas=owner.disetujui&&['admin','pengajar','bendahara'].includes(owner.role);
  const [wali,petugas]=await Promise.allSettled([
    rpc('daftar_wali_kelas_4f',{}),
    bolehPetugas?rpc('daftar_petugas_4f',{}):Promise.resolve([])
  ]);
  if(profile!==owner)return;
  if(wali.status==='fulfilled')for(const r of wali.value)namaWaliKelas4F[String(r.kelas_id)]=r.nama_wali_kelas;
  if(petugas.status==='fulfilled')for(const r of petugas.value)namaPetugas4F[r.id]=r.nama_lengkap;
  if(wali.status==='rejected')throw wali.reason;
  if(petugas.status==='rejected')throw petugas.reason;
}

const tableLama4F=table;

table=function(rows){

  if(!Array.isArray(rows))
    return tableLama4F(rows);

  const hasil=rows.map(r=>{

    const x={...r};

    for(const k of [
      'petugas_id',
      'pengajar_id',
      'wali_kelas',
      'dibuat_oleh',
      'Petugas',
      'Pengajar'
    ]){

      if(x[k]!=null){

        const nama=namaPetugas4F[x[k]];

        if(nama)x[k]=nama;

        else if(/^[0-9a-f]{8}-[0-9a-f]{4}-/i
          .test(String(x[k]))){

          x[k]='Nama belum tersedia';
        }
      }
    }

    if('sudah_dibaca' in x){

      x['Status pesan']=
        x.sudah_dibaca
        ?'Sudah Dibaca'
        :'Belum Dibaca';

      delete x.sudah_dibaca;
    }

    return x;
  });

  return tableLama4F(hasil);
};

function rapikanIdentitas4F(){

  const content=$('content');

  if(!content)return;

  const info=content.querySelector(
    '.identitas4E');

  if(info){

    const baris=[...info.querySelectorAll('p')];

    const kelasBaris=baris.find(p=>
      p.textContent.startsWith('Kelas :'));

    const waliBaris=baris.find(p=>
      p.textContent.startsWith('Wali Kelas :'));

    if(kelasBaris && waliBaris){

      const namaKelas=kelasBaris.textContent
        .split(':').slice(1).join(':').trim();

      const data=kamus3.kelas_id||{};

      const id=Object.keys(data).find(k=>
        String(data[k])
        .replace(/^Kelas\s+/i,'').trim()
        ===namaKelas);

      if(id && namaWaliKelas4F[id]){

        const teks='Wali Kelas : '
          +namaWaliKelas4F[id];

        if(waliBaris.textContent!==teks)
          waliBaris.textContent=teks;
      }
    }
  }

  content.querySelectorAll('td,p')
  .forEach(e=>{

    const teks=e.textContent;

    if(e.children.length)return;

    const baru=teks.replace(
      /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi,
      id=>namaPetugas4F[id]||id
    );

    if(baru!==teks)e.textContent=baru;
  });
}

const observer4F=new MutationObserver(
  rapikanIdentitas4F
);

observer4F.observe($('content'),{
  childList:true,
  subtree:true
});

window.addEventListener(
  'beforeprint',rapikanIdentitas4F
);

const showLama4F=show;

show=async function(m){

  try{
    await muatNama4F();
  }catch(e){
    console.warn('Identitas 4F:',e.message);
  }

  await showLama4F(m);

  if(profile?.role==='admin'
    &&profile.disetujui
    &&m[1]==='profiles'){

    btn('Edit profil pengguna',
      ()=>editProfil4F(m));
  }

  rapikanIdentitas4F();
};

function labelPaket4F(){

  const p=$('actions').querySelector('p');

  if(p)p.textContent=
    'EBOOK ALFALAH • Paket 4F';
}

const startLama4F=start;

start=async function(){
  await startLama4F();
  labelPaket4F();
};

labelPaket4F();

/* AKHIR PAKET 4F */
/* PERBAIKAN SIMPAN PROFIL 4F */

editProfil4F=async function(m){

  const pengguna=await read('profiles');

  form(m,'Pilih pengguna',[
    ['id','Pengguna',opts(pengguna,r=>
      r.nama_lengkap+' | '+r.role)]
  ],async v=>{

    const r=pengguna.find(x=>
      String(x.id)===String(v.id));

    if(!r)throw new Error(
      'Pengguna tidak ditemukan');

    setTimeout(()=>{

      form(m,'Edit profil pengguna',[
        ['nama','Nama lengkap',
          'text',r.nama_lengkap],
        ['hp','Nomor HP',
          'tel',r.no_hp||'',true]
      ],async x=>{

        const nama=String(x.nama||'').trim();
        const hp=String(x.hp||'').trim();

        if(!nama)throw new Error(
          'Nama wajib diisi');

        await rpc('edit_profil_4f',{
          p_user_id:r.id,
          p_nama_lengkap:nama,
          p_no_hp:hp||null
        });

        const cek=await query(
          db.from('profiles')
          .select('nama_lengkap,no_hp')
          .eq('id',r.id).single()
        );

        if(cek.nama_lengkap!==nama ||
          (cek.no_hp||'')!==hp){

          throw new Error(
            'Perubahan profil belum tersimpan');
        }

      });

    },100);

  },true);
};

/* AKHIR PERBAIKAN PROFIL 4F */
/* FORMULIR LANGSUNG PROFIL 4F */

editProfil4F=async function(m){

  const pengguna=await read('profiles');

  $('heading').textContent='Edit Profil Pengguna';
  $('tools').replaceChildren();
  $('content').replaceChildren();

  const pilih=el('select');
  const nama=el('input');
  const hp=el('input');

  nama.type='text';
  nama.placeholder='Nama lengkap';

  hp.type='tel';
  hp.placeholder='Nomor HP';

  pilih.append(
    new Option('-- Pilih pengguna --','')
  );

  pengguna.forEach(r=>{
    pilih.append(new Option(
      r.nama_lengkap+' | '+r.role,r.id
    ));
  });

  pilih.onchange=()=>{
    const r=pengguna.find(
      x=>String(x.id)===pilih.value
    );

    nama.value=r?.nama_lengkap||'';
    hp.value=r?.no_hp||'';
  };

  const content=$('content');

  content.append(
    el('p','Pengguna'),
    pilih,
    el('p','Nama lengkap'),
    nama,
    el('p','Nomor HP'),
    hp
  );

  const tombol=el('div');
  tombol.style.marginTop='16px';

  content.append(tombol);

  btn('Simpan',async()=>{

    const id=pilih.value;
    const namaBaru=nama.value.trim();
    const hpBaru=hp.value.trim();

    if(!id)throw new Error(
      'Pilih pengguna terlebih dahulu');

    if(!namaBaru)throw new Error(
      'Nama lengkap wajib diisi');

    await rpc('edit_profil_4f',{
      p_user_id:id,
      p_nama_lengkap:namaBaru,
      p_no_hp:hpBaru||null
    });

    const cek=await query(
      db.from('profiles')
      .select('nama_lengkap,no_hp')
      .eq('id',id).single()
    );

    if(cek.nama_lengkap!==namaBaru ||
      (cek.no_hp||'')!==hpBaru){

      throw new Error(
        'Profil belum berhasil diperbarui');
    }

    await show(m);

    msg('Profil berhasil disimpan: '+namaBaru);

  },tombol);

  btn('Batal',()=>show(m),tombol);

  content.scrollIntoView({
    behavior:'smooth'
  });
};

const label4F3=$('actions').querySelector('p');

if(label4F3)label4F3.textContent=
  'EBOOK ALFALAH • Paket 4F3';

/* AKHIR FORMULIR LANGSUNG PROFIL 4F */
/* PAKET 4G - PENYEMPURNAAN TAMPILAN */

(()=>{
const bulan4g=[
'','Januari','Februari','Maret',
'April','Mei','Juni','Juli',
'Agustus','September','Oktober',
'November','Desember'
];

const normal4g=s=>s.trim().toLowerCase()
.replace(/_/g,' ').replace(/\s+/g,' ');

function rapikan4g(){

const content=document.getElementById('content');
if(!content)return;

content.querySelectorAll('table').forEach(t=>{

const headers=[...t.querySelectorAll('thead th')];
const hs=headers.length?headers:
[...t.querySelectorAll('tr:first-child th')];

const komunikasi=hs.some(h=>
normal4g(h.textContent)==='isi pesan');

hs.forEach((h,i)=>{

const nama=normal4g(h.textContent);

const cells=[...t.querySelectorAll('tr')]
.map(r=>r.children[i])
.filter(c=>c&&c.tagName==='TD');

if(komunikasi&&[
'pesan id','pengirim id','penerima id'
].includes(nama)){
h.style.display='none';
cells.forEach(c=>c.style.display='none');
}

if(komunikasi&&nama==='isi pesan'){
h.style.minWidth='220px';
cells.forEach(c=>{
c.style.minWidth='220px';
c.style.whiteSpace='pre-wrap';
c.style.overflowWrap='anywhere';
});
}

cells.forEach(c=>{

const v=c.textContent.trim();

if(/^\d{4}-\d{2}-\d{2}$/.test(v)){
const [y,m,d]=v.split('-');
c.textContent=d+'/'+m+'/'+y;
}

else if(/^\d{4}-\d{2}-\d{2}T/.test(v)){
const dt=new Date(v);
if(!isNaN(dt.getTime())){
c.textContent=dt.toLocaleDateString(
'id-ID',{
timeZone:'Asia/Jakarta',
day:'2-digit',
month:'2-digit',
year:'numeric'
})+' '+dt.toLocaleTimeString(
'id-ID',{
timeZone:'Asia/Jakarta',
hour:'2-digit',
minute:'2-digit',
hour12:false
})+' WIB';
}
}

else if(nama==='bulan'&&
/^\d{1,2}$/.test(v)&&bulan4g[Number(v)]){
c.textContent=bulan4g[Number(v)];
}

else if(/^(nominal|tagihan|dibayar|sisa tagihan|harga modal|harga beli|harga jual|nilai inventaris|saldo.*|total pemasukan|total pengeluaran|total pembelian|harga pokok terjual|omzet.*|laba.*|pemasukan|pengeluaran)$/.test(nama)
&&/^-?\d+(\.\d+)?$/.test(v)){
c.textContent='Rp '+Number(v)
.toLocaleString('id-ID');
}

if(nama==='status pesan'||
nama==='sudah dibaca'){
if(/^(ya|true|sudah)$/i.test(v))
c.textContent='Sudah Dibaca';
if(/^(tidak|false|belum)$/i.test(v))
c.textContent='Belum Dibaca';
}

});

});

});

}

const style=document.createElement('style');

style.textContent=`
#content{
max-width:100%;
min-width:0;
overflow-x:auto;
}
#content table td{
vertical-align:middle;
}
#content table th{
vertical-align:middle;
}
#content input,
#content select,
#content textarea{
max-width:100%;
box-sizing:border-box;
}
@media print{
#content{
overflow:visible!important;
}
#content table{
width:100%!important;
}
#content table td,
#content table th{
min-width:0!important;
overflow-wrap:anywhere;
}
}
`;

document.head.appendChild(style);

const target=document.getElementById('content');

if(target){
let timer;
const observer=new MutationObserver(()=>{
clearTimeout(timer);
timer=setTimeout(()=>{
observer.disconnect();
try{
rapikan4g();
}finally{
observer.observe(target,{
childList:true,
subtree:true,
characterData:true
});
}
},80);
});

observer.observe(target,{
childList:true,
subtree:true,
characterData:true
});

rapikan4g();
}

const label=document.querySelector('#actions p');
if(label)label.textContent=
'EBOOK ALFALAH • Paket 4G';

})();

/* AKHIR PAKET 4G */
/* PAKET 4H - ADMINISTRASI KEUANGAN */

function tanggal4H(v){
  if(!v)return '-';

  const d=new Date(v+'T00:00:00+07:00');

  if(isNaN(d.getTime()))return v;

  return d.toLocaleDateString('id-ID',{
    day:'numeric',
    month:'long',
    year:'numeric',
    timeZone:'Asia/Jakarta'
  });
}

/* WS.05C.12C.13 — keutuhan tampilan cetak dan identitas bukti. */
function waktuBuktiWS12C13(r){
  if(!r?.created_at||Number.isNaN(new Date(r.created_at).getTime()))throw Error('Waktu transaksi belum tersedia.');
  return new Date(r.created_at).toLocaleTimeString('id-ID',{timeZone:'Asia/Jakarta',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false})+' WIB';
}
function barisBuktiWS12C13(label,value){
  const baris=el('div');baris.className='baris4H';
  const titik=el('span',':');titik.className='ws12c13-colon';titik.setAttribute('aria-hidden','true');
  baris.append(el('span',label),titik,el('strong',value));
  return baris;
}
function petugasBuktiWS12C13(r,actor,label){
  const petugas=el('div');petugas.className='ttd4H';
  const ruang=el('div');ruang.className='ws12c13-sign-space';
  petugas.append(el('div',label),ruang,el('strong',
    namaPetugas4F[r.petugas_id]||(String(actor.id)===String(r.petugas_id)?actor.nama_lengkap:null)||'Nama belum tersedia'));
  return petugas;
}
function aktorBuktiWS12C13(actor){
  return !!actor&&profile===actor&&actor.disetujui===true&&actor.keuangan===true;
}
function tampilBuktiWS12C13(isi,actor,m,judul,r){
  isi.ws14hMeta=ws14hMeta(judul==='BUKTI KELUAR'?'BUKTI_KELUAR':'KUITANSI',r,['id','nomor_kwitansi','jenis','nominal','tanggal','kategori_id','keterangan','petugas_id']);
  if(!aktorBuktiWS12C13(actor))throw Error('Akses ditolak.');
  $('heading').textContent=judul;$('tools').replaceChildren();$('content').replaceChildren(isi);
  btn('Cetak / Simpan PDF',()=>{
    if(!aktorBuktiWS12C13(actor)||!isi.isConnected||$('heading').textContent!==judul)throw Error('Bukti sudah tidak aktif. Buka kembali transaksi.');
    return window.print();
  });
  btn('Kembali',()=>show(m));
}
function validasiNominalBuktiWS12C13(r){
  if(r.nominal==null||!Number.isSafeInteger(Number(r.nominal))||Number(r.nominal)<=0)throw Error('Nominal transaksi tidak valid.');
  if(typeof r.tanggal!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(r.tanggal)||Number.isNaN(new Date(r.tanggal+'T00:00:00+07:00').getTime()))throw Error('Tanggal transaksi belum valid.');
}
/* Bukti Keluar memakai kop resmi dan sumber transaksi yang sama. */
async function cetakBuktiKeluarWS(r,m){
  const actor=profile;
  if(!aktorBuktiWS12C13(actor))throw Error('Akses ditolak.');
  if(r?.jenis!=='pengeluaran'||!/^BK[0-9]{4,}$/.test(String(r.nomor_kwitansi||'')))throw Error('Nomor Bukti Keluar resmi belum tersedia atau tidak sesuai.');
  validasiNominalBuktiWS12C13(r);
  const waktu=waktuBuktiWS12C13(r);
  const [kategori,audit]=await Promise.all([
    query(db.from('kategori_kas').select('nama,jenis').eq('id',r.kategori_id).single()),
    query(db.from('riwayat_koreksi_keuangan').select('created_at').eq('transaksi_id',r.id).limit(1))
  ]);
  if(!aktorBuktiWS12C13(actor))throw Error('Akses ditolak.');
  if(!kategori?.nama||kategori.jenis!=='pengeluaran')throw Error('Kategori pengeluaran tidak sesuai.');
  const isi=el('div');isi.className='kwitansi4H';
  if(audit.length)isi.append(el('strong','BUKTI KELUAR HASIL KOREKSI — menggantikan cetakan sebelumnya'));
  for(const [label,value] of [
    ['Nomor bukti',r.nomor_kwitansi],['Tanggal',tanggal4H(r.tanggal)],['Waktu transaksi',waktu],
    ['Kategori',kategori.nama],['Keterangan',r.keterangan||'-'],['Jumlah pengeluaran',rupiah(r.nominal)]
  ]){
    isi.append(barisBuktiWS12C13(label,value));
  }
  isi.append(petugasBuktiWS12C13(r,actor,'Petugas Pengeluaran'));
  tampilBuktiWS12C13(isi,actor,m,'BUKTI KELUAR',r);
}
async function pilihBuktiKeluarWS(m){
  if(!profile?.disetujui||profile.keuangan!==true)throw Error('Akses ditolak.');
  const rows=await readRowsWS14C('transaksi_kas','id,nomor_kwitansi,tanggal,keterangan,nominal',q=>q.eq('jenis','pengeluaran').not('nomor_kwitansi','is',null),[['id',false]]);
  if(!rows.length)throw Error('Belum ada Bukti Keluar.');
  form(m,'Pilih Bukti Keluar',[['id','Nomor bukti',opts(rows,r=>r.nomor_kwitansi+' | '+tanggal4H(r.tanggal)+' | '+r.keterangan+' | '+rupiah(r.nominal))]],async v=>{
    const r=await query(db.from('transaksi_kas').select('*').eq('id',v.id).single());await cetakBuktiKeluarWS(r,m);
  },true);
}

// WS.05C.12C.8: nomor bukti resmi adalah teks pada transaksi_kas, bukan ID transaksi.
function nomorBuktiResmiWS12C(r){
 const nomor=r?.nomor_kwitansi;
 if(typeof nomor!=='string'||!nomor.trim())throw Error('Nomor kuitansi resmi belum tersedia. Muat ulang transaksi.');
 return nomor;
}
async function cetakKwitansi4H(m,r,wajibKegiatan=false){
  const actor=profile;
  if(!aktorBuktiWS12C13(actor))throw Error('Akses ditolak.');
  if(r?.jenis==='pengeluaran'){
    if(wajibKegiatan)throw Error('Jenis transaksi pembayaran tidak sesuai.');
    return cetakBuktiKeluarWS(r,m);
  }
  if(r?.jenis!=='pemasukan')throw Error('Jenis transaksi pembayaran tidak sesuai.');
  const nomorResmi=nomorBuktiResmiWS12C(r);
  validasiNominalBuktiWS12C13(r);
  const waktu=waktuBuktiWS12C13(r);
  // Jangan mengganti tampilan sebelum semua data bukti lengkap dan tervalidasi.
  let namaSantri='-';

  if(r.santri_id){
    const s=await query(
      db.from('santri')
      .select('nama_lengkap')
      .eq('id',r.santri_id)
      .maybeSingle()
    );

    namaSantri=s?.nama_lengkap||'-';
  }

  const isi=el('div');
  isi.className='kwitansi4H';

  const data=[
    ['Nomor kwitansi',nomorResmi],
    ['Tanggal',tanggal4H(r.tanggal)],
    ['Waktu transaksi',waktu],
    ['Nama santri',namaSantri],
    ['Pembayaran',r.keterangan||'-'],
    ['Jumlah',rupiah(r.nominal)]
  ];

  // WS.05C.11A: gunakan data kas resmi dan status tagihan terbaru.
  if(!aktorBuktiWS12C13(actor))throw Error('Akses ditolak.');
  // Menu khusus hanya membuka relasi yang sesuai. Dari Buku Kas, lihat kedua
  // relasi resmi, bukan teks keterangan yang dapat berubah ketika dikoreksi.
  const relasi=t=>query(db.from(t).select('tagihan_id').eq('transaksi_id',r.id).maybeSingle());
  let isSyah=wajibKegiatan==='syahriyah',payment;
  if(wajibKegiatan===true||isSyah){
    payment=await relasi(isSyah?'pembayaran_syahriyah':'pembayaran_kegiatan');
    if(!payment)throw Error('Relasi pembayaran '+(isSyah?'Syahriyah':'kegiatan')+' belum tersedia.');
  }else{
    const [syah,kegiatan]=await Promise.all([relasi('pembayaran_syahriyah'),relasi('pembayaran_kegiatan')]);
    if(syah&&kegiatan)throw Error('Relasi pembayaran ganda. Hubungi admin.');
    isSyah=!!syah;payment=syah||kegiatan;
    // Teks bukan dasar pemilihan jenis kuitansi; hanya tolak indikasi relasi hilang.
    if(!payment&&String(r.keterangan||'').trim().toLowerCase()==='pembayaran syahriyah')throw Error('Relasi pembayaran Syahriyah belum tersedia.');
  }
  if(!aktorBuktiWS12C13(actor))throw Error('Akses ditolak.');
  if(payment){
    let status,periode;
    if(isSyah){
      const tagihan=await query(db.from('tagihan_syahriyah').select('santri_id,bulan,tahun,nominal').eq('id',payment.tagihan_id).single());
      if(String(tagihan.santri_id)!==String(r.santri_id))throw Error('Identitas santri pada tagihan tidak sesuai.');
      const bulan=Number(tagihan.bulan),tahun=Number(tagihan.tahun);
      if(!Number.isInteger(bulan)||bulan<1||bulan>12||!Number.isInteger(tahun)||tahun<1||tahun>9999)throw Error('Periode Syahriyah tidak valid.');
      const rekap=await query(db.from('status_syahriyah').select('*').eq('santri_id',tagihan.santri_id).eq('bulan',tagihan.bulan).eq('tahun',tagihan.tahun).single());
      const total=Number(tagihan.nominal),sisa=Number(rekap.sisa_tagihan),dibayar=total-sisa;
      if(tagihan.nominal==null||rekap.sisa_tagihan==null||!Number.isSafeInteger(total)||total<=0||!Number.isSafeInteger(sisa)||sisa<0||sisa>total||(rekap.dibayar!=null&&Number(rekap.dibayar)!==dibayar))throw Error('Ringkasan tagihan Syahriyah belum sesuai. Muat ulang kuitansi.');
      status={tagihan:total,dibayar,sisa_tagihan:sisa,status:sisa===0?'Lunas':dibayar>0?'Cicilan':'Belum Bayar',nama_kegiatan:'Syahriyah'};
      periode=new Intl.DateTimeFormat('id-ID',{month:'long',timeZone:'UTC'}).format(new Date(Date.UTC(2026,bulan-1,1)))+' '+tahun;
    }else{
      const [tagihan,rekap]=await Promise.all([
        query(db.from('tagihan_kegiatan').select('santri_id,nominal').eq('id',payment.tagihan_id).single()),
        query(db.from('status_tagihan_kegiatan').select('tagihan,dibayar,sisa_tagihan,status,nama_kegiatan').eq('tagihan_id',payment.tagihan_id).single())
      ]);
      if(!tagihan||!rekap||String(tagihan.santri_id)!==String(r.santri_id))throw Error('Identitas santri pada tagihan tidak sesuai.');
      const total=Number(tagihan.nominal),dibayar=Number(rekap.dibayar),sisa=Number(rekap.sisa_tagihan);
      if([tagihan.nominal,rekap.tagihan,rekap.dibayar,rekap.sisa_tagihan].some(x=>x==null)||![total,dibayar,sisa].every(Number.isSafeInteger)||total<=0||dibayar<0||sisa<0||dibayar+sisa!==total||Number(rekap.tagihan)!==total)throw Error('Ringkasan tagihan kegiatan belum sesuai. Muat ulang kuitansi.');
      status=rekap;
    }
    if(!aktorBuktiWS12C13(actor))throw Error('Akses ditolak.');
    data[data.length-2]=['Pembayaran',status.nama_kegiatan||r.keterangan||'-'];
    data[data.length-1]=['Jumlah diterima',rupiah(r.nominal)];
    if(isSyah)data.splice(data.length-1,0,['Periode',periode]);
    data.push(['Total tagihan',rupiah(status.tagihan)],['Total dibayar',rupiah(status.dibayar)],['Sisa tagihan',rupiah(status.sisa_tagihan)],['Status tagihan',status.status||'-']);
  }
  data.forEach(([k,v])=>isi.append(barisBuktiWS12C13(k,v)));
  if(payment)isi.append(el('small','Total dibayar, sisa dan status menunjukkan kondisi tagihan saat kuitansi dibuka.'));
  const audit=await query(db.from('riwayat_koreksi_keuangan').select('created_at').eq('transaksi_id',r.id).limit(1));
  if(!aktorBuktiWS12C13(actor))throw Error('Akses ditolak.');
  if(audit.length)isi.prepend(el('strong','KUITANSI HASIL KOREKSI — menggantikan cetakan sebelumnya'));
  isi.append(petugasBuktiWS12C13(r,actor,'Petugas Penerima'));
  tampilBuktiWS12C13(isi,actor,m,'KWITANSI PEMBAYARAN',r);
}

// WS.05C.12C.10: pilihan cetak ulang mengikuti relasi pembayaran, bukan nama kategori.
function modulKwitansiWS12C10(m){
  if(m?.[1]==='status_syahriyah')return {tabel:'pembayaran_syahriyah',nama:'Syahriyah',mode:'syahriyah'};
  if(m?.[1]==='status_tagihan_kegiatan')return {tabel:'pembayaran_kegiatan',nama:'Kegiatan',mode:true};
  return null; // Buku Kas tetap menampilkan seluruh pemasukan.
}
async function daftarKwitansiModulWS12C10(modul,aktif){
  const ids=new Set();
  const pembayaran=await readRowsWS14C(modul.tabel,'transaksi_id',q=>q,[['id',false]],aktif);
  for(const p of pembayaran){
    if(p.transaksi_id==null||ids.has(String(p.transaksi_id)))throw Error('Relasi pembayaran belum lengkap atau ganda.');
    ids.add(String(p.transaksi_id));
  }
  const daftar=[...ids],hasil=[];
  for(let i=0;i<daftar.length;i+=100){
    if(!aktif())throw Error('Akses ditolak.');
    const batch=daftar.slice(i,i+100);
    const rows=await readRowsWS14C('transaksi_kas','id,nomor_kwitansi,keterangan,nominal,jenis',q=>q.in('id',batch).eq('jenis','pemasukan'),[],aktif);
    if(!Array.isArray(rows)||rows.length!==batch.length||
       new Set(rows.map(r=>String(r.id))).size!==batch.length||
       rows.some(r=>!batch.includes(String(r.id))||r.jenis!=='pemasukan'))
      throw Error('Riwayat pembayaran belum sesuai dengan kas. Muat ulang.');
    for(const r of rows)nomorBuktiResmiWS12C(r);
    hasil.push(...rows);
  }
  if(!aktif())throw Error('Akses ditolak.');
  return hasil.sort((a,b)=>b.nomor_kwitansi.localeCompare(a.nomor_kwitansi,'id'));
}
async function pilihKwitansi4H(m){
  const actor=profile;
  const aktif=()=>profile===actor&&actor?.disetujui===true&&actor?.keuangan===true;
  if(!aktif())throw Error('Akses ditolak.');
  const modul=modulKwitansiWS12C10(m);
  const data=modul?await daftarKwitansiModulWS12C10(modul,aktif):await readRowsWS14C('transaksi_kas','*',q=>q.eq('jenis','pemasukan').not('nomor_kwitansi','is',null),[['nomor_kwitansi',false]],aktif);
  if(!aktif())throw Error('Akses ditolak.');
  if(!data.length)throw Error(modul?'Belum ada kuitansi '+modul.nama+'.':'Belum ada kwitansi');
  form(m,'Pilih kwitansi '+(modul?modul.nama:'pembayaran'),[
    ['id','Nomor kwitansi',opts(data,r=>
      nomorBuktiResmiWS12C(r)+' | '+(r.keterangan||'-')+' | '+rupiah(r.nominal))]
  ],async v=>{
    if(!aktif())throw Error('Akses ditolak.');
    const r=data.find(x=>String(x.id)===String(v.id));
    if(!r)throw Error('Kwitansi tidak ditemukan');
    const resmi=await query(db.from('transaksi_kas').select('*').eq('id',r.id).single());
    if(!aktif())throw Error('Akses ditolak.');
    if(resmi?.jenis!=='pemasukan')throw Error('Jenis transaksi pembayaran tidak sesuai.');
    // Renderer memeriksa kembali relasi pembayaran dan status tagihan terbaru.
    await cetakKwitansi4H(m,resmi,modul?modul.mode:false);
  },true);
}

const showLama4H=show;

show=async function(m){

  await showLama4H(m);

  if(profile?.disetujui &&
    profile.keuangan===true &&
    [
      'transaksi_kas',
      'status_syahriyah',
      'status_tagihan_kegiatan'
    ].includes(m[1])){

    btn('Cetak ulang kwitansi',
      ()=>pilihKwitansi4H(m));
  }
};

const style4H=document.createElement('style');

style4H.textContent=`
.kwitansi4H{
  padding:12px;box-sizing:border-box;min-width:0;max-width:100%;
  line-height:1.6;
}
.kwitansi4H > strong{display:block;overflow-wrap:anywhere;margin-bottom:12px}
.kwitansi4H > small{display:block;margin:10px 0;color:#455d4f}
.baris4H{
  display:grid;
  grid-template-columns:minmax(0, min(38%, 160px)) 10px minmax(0,1fr);
  column-gap:6px;align-items:start;
  margin:8px 0;break-inside:avoid;page-break-inside:avoid;
}
.baris4H > *{min-width:0;overflow-wrap:anywhere}
.baris4H .ws12c13-colon{text-align:center}
.ttd4H{
  margin:22px 0 14px auto;
  width:240px;max-width:100%;min-width:0;
  text-align:center;overflow-wrap:anywhere;
  break-inside:avoid;page-break-inside:avoid;
}
.ttd4H strong{display:block}
.ws12c13-sign-space{height:70px}
@media screen and (max-width:480px){
  .kwitansi4H{padding:4px}
  .baris4H{column-gap:4px;margin:7px 0}
  .ttd4H{width:min(100%,220px)}
}
@media print{
  .kwitansi4H{
    font-size:11pt;padding:4px 0;line-height:1.35;
  }
  .baris4H{
    grid-template-columns:minmax(0,42mm) 3mm minmax(0,1fr);
    column-gap:2mm;margin:4px 0;
  }
  .kwitansi4H > small{font-size:9pt;color:#333;margin:6px 0}
  .ttd4H{width:62mm;margin:12px 0 0 auto}
  .ws12c13-sign-space{height:18mm}
  #content table{
    font-size:11pt;
  }
}
`;

document.head.appendChild(style4H);

const label4H=$('actions').querySelector('p');

if(label4H)label4H.textContent=
  'EBOOK ALFALAH • Paket 4H';

/* AKHIR PAKET 4H */
/* PAKET 4I - KOP SURAT RESMI DAN PDF */

(function () {
  const style = document.createElement('style');
  document.head.appendChild(style);

  function kop4I() {
    const kop = document.getElementById('kop');
    if (!kop) return;

    kop.innerHTML = `
      <img src="logo.png" alt="Logo Alfalah">
      <div>
        <b>TAMAN PENDIDIKAN AL-QUR'AN</b><br>
        <b>MUSLIMAT NU ALFALAH</b><br>
        <strong>NSPQ : 411233280902</strong><br>
        Dk Bandung Ds Kendayakan<br>
        Kecamatan Warureja Kabupaten Tegal
      </div>
    `;
  }

  function pdf4I() {
    kop4I();

    const judul = document.getElementById('heading')
      ?.textContent.trim().toLowerCase() || '';

    const landscape = /buku kas|laporan kas|inventaris|penjualan kitab|stok kitab/.test(judul);

    style.textContent = `
      @page {
        size: A4 ${landscape ? 'landscape' : 'portrait'};
        margin: 12mm;
      }

      @media print {
        #kop {
          display: flex !important;
          align-items: center !important;
          justify-content: space-between !important;
          gap: 15px !important;
          width: 100% !important;
          padding: 0 0 10px 0 !important;
          margin-bottom: 18px !important;
          border-bottom: 4px double #075525 !important;
          box-sizing: border-box !important;
        }

        #kop img {
          width: 85px !important;
          height: auto !important;
          flex-shrink: 0 !important;
        }

        #kop div {
          flex: 1 !important;
          text-align: right !important;
          font-size: 11pt !important;
          line-height: 1.4 !important;
          color: #222 !important;
        }

        #kop b {
          font-size: 14pt !important;
          color: #075525 !important;
        }

        #kop strong {
          font-size: 11pt !important;
          color: #075525 !important;
        }

        #heading {
          text-align: center !important;
        }

        #content {
          width: 100% !important;
          overflow: visible !important;
        }

        #content table {
          width: 100% !important;
          table-layout: auto !important;
          border-collapse: collapse !important;
          font-size: 10pt !important;
        }

        #content th,
        #content td {
          padding: 6px !important;
          border: 1px solid #999 !important;
          word-break: normal !important;
          overflow-wrap: break-word !important;
        }

        #content tr {
          break-inside: avoid;
        }

        #content thead {
          display: table-header-group;
        }

        .p3filter {
          display: none !important;
        }

        ${judul === 'buku kas' ? `
          #content td:nth-child(1),
          #content td:nth-child(5),
          #content td:last-child {
            white-space: nowrap !important;
          }
        ` : ''}
      }
    `;
  }

  window.addEventListener('beforeprint', pdf4I);
  pdf4I();
})();

/* AKHIR PAKET 4I */
/* PAKET 4J - KARTU PRESTASI */

(function(){

const showSebelumnya4J = show;

const menuPrestasi4J =
'laporan_kartu_prestasi';

function halaman4J(judul){
  $('heading').textContent = judul;
  $('tools').replaceChildren();
  $('content').replaceChildren();
  msg('');
}

function pilihan4J(data,awal){
  const s=el('select');
  s.append(new Option(
    awal||'-- Pilih --',''
  ));

  data.forEach(([id,nama])=>{
    s.append(new Option(nama,id));
  });

  return s;
}

function kolom4J(induk,nama,input){
  const l=el('label',nama);
  l.className='kolom4J';
  l.append(input);
  induk.append(l);
}

function angka4J(){
  const i=el('input');
  i.type='number';
  i.min='1';
  i.step='1';
  i.required=true;
  return i;
}

function tanggalPrestasi4J(v){
  if(!v)return '-';
  return v.split('-').reverse().join('/');
}

async function input4J(m){

  const [santris,kelasData,riwayats,
    semesters,surats]=await Promise.all([
    read('santri'),
    read('kelas'),
    read('riwayat_kelas_santri'),
    read('semester'),
    read('daftar_surat')
  ]);

  surats.sort((a,b)=>a.nomor-b.nomor);

  const daftar=santris
    .filter(s=>s.status==='aktif')
    .sort((a,b)=>a.nama_lengkap.localeCompare(
      b.nama_lengkap,'id'));

  halaman4J('INPUT KARTU PRESTASI');

  const f=el('form');
  f.className='form4J';

  const pilih=pilihan4J(
    daftar.map(s=>[
      s.id,s.nama_lengkap+' | '+s.nis
    ]),
    '-- Pilih santri --'
  );

  pilih.required=true;

  const tanggal=el('input');
  tanggal.type='date';
  tanggal.value=today();
  tanggal.max=today();
  tanggal.required=true;

  const kelasInfo=el('input');
  kelasInfo.readOnly=true;

  const semesterInfo=el('input');
  semesterInfo.readOnly=true;

  const pengajar=el('input');
  pengajar.value=profile.nama_lengkap;
  pengajar.readOnly=true;

  kolom4J(f,'Nama santri',pilih);
  kolom4J(f,'Tanggal',tanggal);
  kolom4J(f,'Kelas',kelasInfo);
  kolom4J(f,'Semester',semesterInfo);

  const isi=el('div');
  f.append(isi);

  kolom4J(f,
    'Tanda tangan pengajar (otomatis)',
    pengajar
  );

  let riwayatAktif=null;
  let tingkat=0;
  let halaman,hasil;
  let suratAwal,suratAkhir;
  let ayatAwal,ayatAkhir;

  const simpan=el('button','Simpan');
  simpan.type='submit';
  simpan.disabled=true;

  function sesuaikan(){

    isi.replaceChildren();
    riwayatAktif=null;
    simpan.disabled=true;
    kelasInfo.value='';
    semesterInfo.value='';

    if(!pilih.value)return;

    const semesterAktif=semesters.find(s=>
      tanggal.value>=s.tanggal_mulai &&
      tanggal.value<=s.tanggal_selesai
    );

    if(!semesterAktif){
      isi.append(el('p',
        'Semester untuk tanggal ini tidak ditemukan.'));
      return;
    }

    riwayatAktif=riwayats.find(r=>
      String(r.santri_id)===pilih.value &&
      String(r.semester_id)===
      String(semesterAktif.id)
    );

    if(!riwayatAktif){
      isi.append(el('p',
        'Santri belum ditempatkan pada semester ini.'));
      return;
    }

    const k=kelasData.find(x=>
      String(x.id)===
      String(riwayatAktif.kelas_id)
    );

    tingkat=Number(k?.nama_kelas);

    kelasInfo.value=k?.nama_kelas||'-';
    semesterInfo.value=semesterAktif.nama;

    if(tingkat>=1 && tingkat<=4){

      halaman=angka4J();

      hasil=pilihan4J([
        ['Ulang','Ulang'],
        ['Lanjut','Lanjut']
      ]);

      hasil.required=true;

      isi.append(el('h3',
        'Assyifa Jilid '+tingkat));

      kolom4J(isi,'Halaman',halaman);
      kolom4J(isi,'Keterangan',hasil);

    }else if([5,6].includes(tingkat)){

      const daftarSurat=surats.map(s=>[
        s.nomor,s.nomor+'. '+s.nama
      ]);

      suratAwal=pilihan4J(daftarSurat);
      suratAkhir=pilihan4J(daftarSurat);

      suratAwal.required=true;
      suratAkhir.required=true;

      ayatAwal=angka4J();
      ayatAkhir=angka4J();

      ayatAwal.value=1;

      function batasAyat(s,i){
        const r=surats.find(x=>
          String(x.nomor)===s.value);

        i.max=r?.jumlah_ayat||1;
      }

      suratAwal.onchange=()=>{
        suratAkhir.value=suratAwal.value;
        batasAyat(suratAwal,ayatAwal);
        batasAyat(suratAkhir,ayatAkhir);
      };

      suratAkhir.onchange=()=>{
        batasAyat(suratAkhir,ayatAkhir);
      };

      isi.append(el('h3','Bacaan awal'));

      kolom4J(isi,'Surat awal',suratAwal);
      kolom4J(isi,'Ayat awal',ayatAwal);

      isi.append(el('h3','Bacaan akhir'));

      kolom4J(isi,'Surat akhir',suratAkhir);
      kolom4J(isi,'Ayat akhir',ayatAkhir);

    }else{
      isi.append(el('p','Kelas tidak valid.'));
      return;
    }

    simpan.disabled=false;
  }

  pilih.onchange=sesuaikan;
  tanggal.onchange=sesuaikan;

  const request=crypto.randomUUID();
  let tersimpan=false;

  f.onsubmit=async e=>{

    e.preventDefault();

    if(!riwayatAktif||tersimpan)return;

    simpan.disabled=true;

    try{

      const data={
        p_riwayat_kelas_id:riwayatAktif.id,
        p_tanggal:tanggal.value,
        p_request_id:request
      };

      if(tingkat<=4){

        data.p_halaman=Number(halaman.value);
        data.p_hasil=hasil.value;

      }else{

        data.p_surat_awal=Number(suratAwal.value);
        data.p_ayat_awal=Number(ayatAwal.value);
        data.p_surat_akhir=Number(suratAkhir.value);
        data.p_ayat_akhir=Number(ayatAkhir.value);

        if(data.p_surat_akhir<data.p_surat_awal)
          throw Error('Urutan surat tidak valid.');

        if(data.p_surat_awal===data.p_surat_akhir
          &&data.p_ayat_akhir<data.p_ayat_awal)
          throw Error('Urutan ayat tidak valid.');
      }

      const kalender=await rpc('status_kalender_14f',{p_tanggal:data.p_tanggal,p_kelas_id:Number(riwayatAktif.kelas_id)});
      if(typeof kalender?.tutup_prestasi!=='boolean')throw Error('Status kalender belum dapat diverifikasi.');
      if(kalender.tutup_prestasi)throw Error('Tanggal ditutup kalender TPQ: '+(kalender.judul||[]).join(' • '));

      const jumlah=await rpc(
        'simpan_prestasi_4j',data
      );

      tersimpan=true;

      await show(m);

      msg('Prestasi berhasil disimpan: '
        +jumlah+' catatan.');

    }catch(e){
      msg(e.message);
    }finally{
      simpan.disabled=tersimpan;
    }
  };

  f.append(simpan);
  $('content').append(f);

  btn('Kembali',()=>show(m));

  f.scrollIntoView({block:'start'});
}

// WS.FINAL.02A.5D.3F.3E.5A — koreksi kartu prestasi, tanpa INSERT baru.
function bolehKoreksi4J(){return profile?.disetujui===true&&['admin','pengajar'].includes(profile.role);}
function tabel4J(headers,rows,actions=null){
  const t=el('table');t.className='tabel4J'+(headers[0]==='Tgl'?' afPrestasiRingkas':'');
  if(actions)t.classList.add('afPrestasiAksi');
  const head=el('thead'),tr=el('tr');
  headers.forEach(h=>tr.append(el('th',h)));
  if(actions){const th=el('th','Aksi');th.className='afPrestasiNoPrint';tr.append(th);}
  head.append(tr);t.append(head);
  const body=el('tbody');
  rows.forEach((r,i)=>{
    const baris=el('tr');r.forEach(v=>baris.append(el('td',v??'-')));
    if(actions){const td=el('td');td.className='afPrestasiNoPrint';
      const b=btn('✎',actions[i],td);b.className='afPrestasiEdit';b.title='Koreksi';b.setAttribute('aria-label','Koreksi catatan '+(i+1));b.append(el('span',' Koreksi'));baris.append(td);}
    body.append(baris);
  });t.append(body);
  const wadah=el('div');wadah.className='scroll4J';wadah.append(t);$('content').append(wadah);
}
async function koreksiKartu4J(m,x,id,sem){
  if(!bolehKoreksi4J())throw Error('Akses ditolak.');
  const owner=profile;
  const baca=()=>query(db.from('perkembangan_pembelajaran').select('*').eq('id',x.prestasi_id).single());
  const asli=await baca();
  const riw=await query(db.from('riwayat_kelas_santri').select('santri_id,semester_id').eq('id',asli.riwayat_kelas_id).single());
  if(profile!==owner||String(riw.santri_id)!==String(id)||String(riw.semester_id)!==String(sem))throw Error('Catatan tidak sesuai. Muat ulang.');
  const quran=Number(asli.mata_pelajaran_id)===15;
  if(!quran&&![11,12,13,14].includes(Number(asli.mata_pelajaran_id)))throw Error('Catatan bukan program Jilid atau Al-Quran.');
  const surats=quran?(await read('daftar_surat')).filter(r=>Number(r.nomor)>=2&&Number(r.nomor)<=114).sort((a,b)=>a.nomor-b.nomor):[];
  if(profile!==owner)throw Error('Sesi berubah.');
  halaman4J('KOREKSI PRESTASI');
  $('content').append(el('p',x.nama_santri+' | '+tanggalPrestasi4J(asli.tanggal)),el('p','Koreksi catatan lama, bukan input baru. Pengajar asli: '+(asli.nama_pengajar||'-')));
  const f=el('form');f.className='form4J';
  let halaman,hasil,surat,awal,akhir;
  if(quran){
    surat=pilihan4J(surats.map(r=>[r.nomor,r.nama]),'Pilih surat');surat.required=true;surat.value=String(asli.nomor_surat);
    awal=angka4J();akhir=angka4J();awal.value=asli.ayat_awal??'';akhir.value=asli.ayat_akhir??'';
    const batas=()=>{const r=surats.find(r=>String(r.nomor)===surat.value);if(r){awal.max=akhir.max=String(r.jumlah_ayat);}};
    surat.onchange=batas;batas();kolom4J(f,'Surat',surat);kolom4J(f,'Ayat awal',awal);kolom4J(f,'Ayat akhir',akhir);
  }else{
    halaman=angka4J();halaman.value=asli.halaman??'';
    hasil=pilihan4J([['Mengulang','Ulang'],['Lancar','Lanjut'],...(asli.hasil==='Kurang Lancar'?[['Kurang Lancar','Kurang Lancar']]:[])],'Pilih keterangan');hasil.required=true;hasil.value=asli.hasil;
    kolom4J(f,'Halaman',halaman);kolom4J(f,'Keterangan',hasil);
  }
  const simpan=el('button','Simpan Koreksi');simpan.type='submit';f.append(simpan);$('content').append(f);
  btn('Batal',()=>renderKartu4J(m,id,sem));
  f.onsubmit=async e=>{e.preventDefault();if(wsNav11.busy()||simpan.disabled)return;
    const end=wsNav11.begin();simpan.disabled=true;let tersimpan=false;
    try{
      if(profile!==owner||!bolehKoreksi4J())throw Error('Akses ditolak.');
      if(quran&&Number(awal.value)>Number(akhir.value))throw Error('Urutan ayat tidak valid.');
      if(!await alfalahConfirm('Simpan koreksi catatan ini? Riwayat perubahan akan tercatat.'))return;
      if(profile!==owner)throw Error('Sesi berubah.');
      const kini=await baca();if(JSON.stringify(kini)!==JSON.stringify(asli))throw Error('Catatan sudah berubah. Batal dan buka kembali kartu.');
      if(profile!==owner)throw Error('Sesi berubah.');
      if(quran)await rpc('koreksi_prestasi_quran_5d',{p_id:asli.id,p_nomor_surat:Number(surat.value),p_ayat_awal:Number(awal.value),p_ayat_akhir:Number(akhir.value)});
      else await rpc('koreksi_perkembangan_santri',{p_id:asli.id,p_materi:asli.materi,p_hasil:hasil.value,p_halaman:Number(halaman.value),p_catatan:asli.catatan??null});
      tersimpan=true;
      if(profile!==owner)return;
      await renderKartu4J(m,id,sem);msg('Koreksi berhasil disimpan.');
    }catch(e){msg(tersimpan?'Koreksi tersimpan, tetapi kartu gagal dimuat. Buka kembali kartu; jangan simpan ulang.':e.message);}
    finally{simpan.disabled=tersimpan;end();}
  };
}

async function kartu4J(m){

  const rows=await rpc(
    'laporan_prestasi_4j',{}
  );

  const daftar=new Map();

  rows.forEach(r=>{
    const key=r.santri_id+'|'+r.semester_id;
    daftar.set(key,
      r.nama_santri+' | Kelas '+
      r.nama_kelas+' | '+r.nama_semester
    );
  });

  if(!daftar.size)
    throw Error('Belum ada catatan prestasi.');

  halaman4J('PILIH KARTU PRESTASI');

  form(m,'Pilih santri dan semester',[
    ['id','Santri dan semester',
      Array.from(daftar)]
  ],async v=>{

    const [id,sem]=v.id.split('|');

    await renderKartu4J(m,id,sem);
  },true);
}
async function renderKartu4J(m,id,sem){
    const data=await rpc(
      'laporan_prestasi_4j',{
        p_santri_id:Number(id),
        p_semester_id:Number(sem)
      }
    );

    if(!data.length)
      throw Error('Belum ada data prestasi.');

    const r=data[0];
    const quran=Number(r.nama_kelas)>=5;

    halaman4J('KARTU PRESTASI');

    const identitas=el('div');
    identitas.className='identitas4J';

    identitas.append(
      el('p','Nama Santri : '+r.nama_santri),
      el('p','Kelas : '+r.nama_kelas),
      el('p','Semester : '+r.nama_semester),
      el('p','Program : '+(
        quran?'Al-Qur’an':
        'Assyifa Jilid '+r.nama_kelas
      ))
    );

    $('content').append(identitas);

    const baru=data.filter(x=>x.format_baru);
    const lama=data.filter(x=>!x.format_baru);

    if(quran){

      tabel4J(
        ['Tgl','Surat','Ayat','Ttd'],
        baru.map(x=>[
          tanggalPrestasi4J(x.tanggal),
          x.materi,
          x.ayat_awal+' - '+x.ayat_akhir,
          x.nama_pengajar
        ]),bolehKoreksi4J()?baru.map(x=>()=>koreksiKartu4J(m,x,id,sem)):null
      );

    }else{

      tabel4J(
        ['Tgl','Hal','Ket','Ttd'],
        baru.map(x=>[
          tanggalPrestasi4J(x.tanggal),
          x.halaman,
          x.keterangan,
          x.nama_pengajar
        ]),bolehKoreksi4J()?baru.map(x=>()=>koreksiKartu4J(m,x,id,sem)):null
      );
    }

    if(lama.length){

      $('content').append(
        el('h3','Arsip Prestasi Format Lama')
      );

      tabel4J(
        ['Tanggal','Materi','Halaman',
         'Hasil lama','Pengajar'],
        lama.map(x=>[
          tanggalPrestasi4J(x.tanggal),
          x.materi,
          x.halaman,
          x.keterangan,
          x.nama_pengajar
        ])
      );
    }

    btn('Cetak / Simpan PDF',
      ()=>window.print());

    btn('Kembali',()=>show(m));

}

show=async function(m){

  if(m[1]!==menuPrestasi4J){
    return showSebelumnya4J(m);
  }

  if(!profile?.disetujui ||
    !['admin','pengajar','wali_santri']
    .includes(profile.role)){
    throw Error('Akses ditolak.');
  }

  halaman4J('KARTU PRESTASI');

  $('content').append(
    el('h3','Kartu Prestasi Santri'),
    el('p',
      'Assyifa Jilid 1–4 dan Al-Qur’an'),
    el('p',
      'Pilih menu untuk melihat atau mencetak kartu prestasi.')
  );

  if(['admin','pengajar']
    .includes(profile.role)){

    btn('+ Input prestasi',
      ()=>input4J(m));
  }

  btn('Kartu prestasi per santri',
    ()=>kartu4J(m));

  btn('Muat ulang',()=>show(m));

  $('panel').scrollIntoView({
    block:'start'
  });
};

const style4J=el('style',`
.form4J{
  width:100%;
  max-width:560px;
  box-sizing:border-box;
}
.kolom4J{
  display:block;
  margin:10px 0;
}
.kolom4J input,
.kolom4J select{
  display:block;
  width:100%;
  box-sizing:border-box;
}
.identitas4J{
  padding:10px 0;
  line-height:1.5;
}
.identitas4J p{
  margin:4px 0;
}
.scroll4J{
  max-width:100%;
  overflow-x:auto;
}
.tabel4J{
  width:100%;
  border-collapse:collapse;
}
.tabel4J th{
  background:#075525;
  color:white;
}
.tabel4J td,
.tabel4J th{
  border:1px solid #72917a;
  padding:8px;
  text-align:center;
}
@media print{
  .scroll4J{
    overflow:visible!important;
  }
  .tabel4J{
    font-size:11pt!important;
  }
  .tabel4J th{
    color:#075525!important;
    background:#e5efe7!important;
    print-color-adjust:exact;
    -webkit-print-color-adjust:exact;
  }
  .identitas4J{
    font-size:12pt;
  }
}
`);

document.head.append(style4J);

function label4J(){
  const p=$('actions').querySelector('p');
  if(p)p.textContent=
    'EBOOK ALFALAH • Paket 4J';
}

const startSebelumnya4J=start;

start=async function(){
  await startSebelumnya4J();
  label4J();
};

label4J();

})();

/* AKHIR PAKET 4J */
/* ===== PAKET 4K-2 RAPOR ALFALAH ===== */

async function rapor4K(m) {
    const data = await rpc('lihat_rapor_4k', {});

    if (!data || !data.length) {
        msg('Data rapor belum tersedia.');
        return;
    }

    const grup = new Map();

    data.forEach(r => {
        const id = String(r.riwayat_kelas_id);
        if (!grup.has(id)) grup.set(id, []);
        grup.get(id).push(r);
    });

    const pilihan = [...grup.entries()].map(
        ([id, rows]) => [
            id,
            rows[0].nama_santri +
            ' | Kelas ' + rows[0].nama_kelas +
            ' | ' + rows[0].semester +
            ' | ' + rows[0].tahun_pelajaran
        ]
    );

    form(m, 'Pilih Rapor Santri', [
        ['id', 'Nama santri dan semester', pilihan]
    ], async v => {
        const tpq=await pengaturan4E().catch(()=>({}));
        tampilRapor4K(m, grup.get(String(v.id)),tpq.nama_kepala_tpq);
    }, true);
}

function tampilRapor4K(m, rows, kepala) {
    if (!rows || !rows.length) return;

    const r = rows[0];
    $('tools').innerHTML = '';
    $('content').innerHTML = '';

    const root = el('div');
    root.className = 'rapor4k';
    root.ws14hMeta={jenis:'RAPOR',id:String(r.riwayat_kelas_id),allow:r.status_rapor==='Terbit',snapshot:ws14hRaporSnapshot(rows)};
    $('content').appendChild(root);

    const judul = el('h2', 'LAPORAN HASIL BELAJAR SANTRI');
    root.appendChild(judul);

    const identitas = el('div');
    identitas.className = 'identitas4k';

    [
        ['Nama Santri', r.nama_santri],
        ['NIS', r.nis],
        ['Kelas', r.nama_kelas],
        ['Semester', r.semester],
        ['Tahun Pelajaran', r.tahun_pelajaran],
        ['Wali Kelas', r.wali_kelas],
        ['Status Rapor', r.status_rapor]
    ].forEach(([k, v]) => {
        identitas.appendChild(
            el('div', k + ' : ' + (v ?? '-'))
        );
    });

    root.appendChild(identitas);

    const t = el('table');
    const head = el('thead');
    const hr = el('tr');

    ['No', 'Mata Pelajaran', 'RH', 'SMT', 'NA', 'Catatan']
    .forEach(x => hr.appendChild(el('th', x)));

    head.appendChild(hr);
    t.appendChild(head);

    const body = el('tbody');
    let total = 0;
    let jumlah = 0;

    rows.forEach((x, i) => {
        const tr = el('tr');

        [
            i + 1,
            x.pelajaran,
            x.rh ?? '-',
            x.smt ?? '-',
            x.na ?? '-',
            x.catatan || '-'
        ].forEach(v => tr.appendChild(el('td', v)));

        body.appendChild(tr);

        if (x.na !== null && x.na !== undefined) {
            total += Number(x.na);
            jumlah++;
        }
    });

    t.appendChild(body);
    root.appendChild(t);

    root.appendChild(el('p',
        'Jumlah Nilai Akhir : ' +
        (jumlah ? Number(total.toFixed(2)) : '-')
    ));

    root.appendChild(el('p',
        'Rata-rata : ' +
        (jumlah ? (total / jumlah).toFixed(2) : '-')
    ));

    root.appendChild(el('p',
        'Keterangan: RH = Rata-rata Harian, ' +
        'SMT = Nilai Semester, NA = Nilai Akhir.'
    ));

    root.appendChild(el('p',
        'Nilai lengkap: ' + jumlah +
        ' dari ' + rows.length + ' mata pelajaran.'
    ));

    const grafik = el('div');
    grafik.className = 'grafik4k';

    grafik.appendChild(
        el('h3', 'Grafik Nilai Akhir')
    );

    rows.forEach(x => {
        grafik.appendChild(el('div',
            x.pelajaran + ' : ' + (x.na ?? '-')
        ));

        if (x.na == null) return;

        const track = el('div');
        track.className = 'track4k';

        const bar = el('div');
        bar.className = 'bar4k';
        bar.style.width =
            Math.max(0, Math.min(100, Number(x.na))) + '%';

        track.appendChild(bar);
        grafik.appendChild(track);
    });

    root.appendChild(grafik);

    const ttd = el('div');
    ttd.className = 'ttd4k';

    [
        ['Orang Tua / Wali Santri', '(........................)'],
        ['Wali Kelas', r.wali_kelas || '(........................)'],
        ['Mengetahui, Kepala TPQ', kepala || '(........................)']
    ].forEach(([jabatan, nama]) => {
        const d = el('div');
        d.appendChild(el('div', jabatan));

        const ruang = el('div');
        ruang.style.height = '65px';
        d.appendChild(ruang);

        const n = el('b', nama);
        d.appendChild(n);
        ttd.appendChild(d);
    });

    root.appendChild(ttd);

    if (r.status_rapor !== 'Terbit') {
        root.appendChild(el('p',
            'DRAFT — Rapor belum diterbitkan.'
        ));
    }

    btn('Cetak / Simpan PDF', () => window.print());
    btn('Kembali', () => show(m));
}

const style4K = document.createElement('style');

style4K.textContent = `
.rapor4k {
    color: #111;
    background: white;
    padding: 12px;
    font-size: 14px;
}
.rapor4k h2 {
    text-align: center;
    font-size: 18px;
    color: #075525;
}
.identitas4k {
    line-height: 1.8;
    margin-bottom: 15px;
}
.rapor4k table {
    width: 100%;
    border-collapse: collapse;
}
.rapor4k th,
.rapor4k td {
    border: 1px solid #888;
    padding: 7px;
    min-width: 0;
}
.rapor4k th {
    background: #e0eee3;
}
.grafik4k {
    margin: 20px 0;
}
.track4k {
    height: 12px;
    background: #e5e5e5;
    margin: 4px 0 10px;
}
.bar4k {
    height: 100%;
    background: #198754;
}
.ttd4k {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
    text-align: center;
    margin-top: 30px;
    font-size: 12px;
}
@media print {
    .rapor4k {
        padding: 0;
        font-size: 11pt;
        print-color-adjust: exact;
        -webkit-print-color-adjust: exact;
    }
    .rapor4k table {
        width: 100% !important;
    }
    .rapor4k tr,
    .ttd4k {
        break-inside: avoid;
    }
    .grafik4k {
        display: none;
    }
    .rapor4k th,
    .rapor4k td {
        padding: 6px;
    }
}
`;

document.head.appendChild(style4K);

const showSebelum4K = show;

show = async function(m) {
    await showSebelum4K(m);

    if (
        m[1] === 'laporan_nilai_rapor' &&
        profile &&
        profile.disetujui
    ) {
        btn('Rapor Santri 4K', () => rapor4K(m));
    }
};

document.querySelectorAll('#actions p').forEach(p => {
    p.textContent = 'EBOOK ALFALAH • Paket 4K';
});

/* ===== AKHIR PAKET 4K-2 ===== */
/* ===== PAKET 4L ===== */

const tampilLama4L = tampilRapor4K;

tampilRapor4K = function(m, rows) {
    tampilLama4L(m, rows);

    const root = document.querySelector('.rapor4k');
    if (!root || !rows.length) return;

    const r = rows[0];
    const ttd = root.querySelector('.ttd4k');

    document.body.classList.add('cetakRapor4L');

    const tanggal = el('p');
    tanggal.className = 'tanggal4l';

    const formatTanggal = r.tanggal_terbit
        ? new Date(
            r.tanggal_terbit + 'T00:00:00'
          ).toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
          })
        : '........................';

    tanggal.textContent = 'Kendayakan, ' + formatTanggal;

    if (ttd) {
        root.insertBefore(tanggal, ttd);

        const nama = ttd.querySelectorAll('b');

        if (nama[2]) {
            nama[2].textContent = '(........................)';
        }

        rpc('identitas_tpq_4l', {}).then(data => {
            const tpq = data && data[0];

            if (tpq && nama[2]) {
                nama[2].textContent =
                    tpq.nama_kepala_tpq ||
                    '(........................)';
            }
        }).catch(() => {
            msg('Identitas kepala TPQ belum dapat dimuat.');
        });
    }

    const perkembangan = el('div');
    perkembangan.className = 'perkembangan4l';

    perkembangan.appendChild(
        el('h3', 'Perkembangan Nilai Antarsemester')
    );

    const isi = el('div', 'Memuat data...');
    perkembangan.appendChild(isi);

    if (ttd) {
        root.insertBefore(perkembangan, tanggal);
    } else {
        root.appendChild(perkembangan);
    }

    rpc('lihat_rapor_4k', {}).then(data => {
        isi.innerHTML = '';

        const grup = new Map();

        data.filter(x =>
            String(x.santri_id) === String(r.santri_id)
            && x.status_rapor === 'Terbit'
        ).forEach(x => {
            const id = String(x.semester_id);

            if (!grup.has(id)) {
                grup.set(id, {
                    tahun: x.tahun_pelajaran,
                    semester: x.semester,
                    total: 0,
                    jumlah: 0,
                    pelajaran: 0
                });
            }

            const g = grup.get(id);
            g.pelajaran++;

            if (x.na != null) {
                g.total += Number(x.na);
                g.jumlah++;
            }
        });

        const hasil = [...grup.values()]
            .filter(g =>
                g.jumlah > 0 &&
                g.jumlah === g.pelajaran
            )
            .sort((a,b) =>
                a.tahun.localeCompare(b.tahun) ||
                Number(a.semester === 'Genap') -
                Number(b.semester === 'Genap')
            );

        if (hasil.length < 2) {
            isi.appendChild(el('p',
                'Perbandingan tersedia setelah minimal ' +
                'dua semester diterbitkan.'
            ));
        }

        hasil.forEach(g => {
            const rata = g.total / g.jumlah;

            isi.appendChild(el('p',
                g.tahun + ' - ' + g.semester +
                ' : ' + rata.toFixed(2)
            ));

            const track = el('div');
            track.className = 'track4k';

            const bar = el('div');
            bar.className = 'bar4k';
            bar.style.width =
                Math.max(0, Math.min(100, rata)) + '%';

            track.appendChild(bar);
            isi.appendChild(track);
        });

    }).catch(() => {
        isi.textContent =
            'Data perkembangan belum dapat dimuat.';
    });
};

const style4L = document.createElement('style');

style4L.textContent = `
.identitas4k {
    line-height: 1.65;
}
.tanggal4l {
    text-align: right;
    margin-top: 24px;
    font-size: 13px;
}
.ttd4k {
    margin-top: 12px;
    align-items: start;
}
.ttd4k > div {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 125px;
}
.perkembangan4l {
    margin-top: 24px;
    margin-bottom: 20px;
}
@media print {
    body.cetakRapor4L:has(.rapor4k) #panel > h2,
    body.cetakRapor4L:has(.rapor4k) #panel > h3 {
        display: none !important;
    }
    .perkembangan4l,
    .grafik4k {
        display: none !important;
    }
    .tanggal4l {
        font-size: 10pt;
    }
    .ttd4k {
        break-inside: avoid;
    }
}
`;

document.head.appendChild(style4L);

function versi4L() {
    document.querySelectorAll('#actions p')
        .forEach(p => {
            p.textContent =
                'EBOOK ALFALAH • Paket 4L';
        });
}

const showLama4L = show;

show = async function(m) {
    document.body.classList.remove('cetakRapor4L');

    await showLama4L(m);

    versi4L();

    if (m[1] === 'laporan_nilai_rapor') {
        $('tools').querySelectorAll('button')
            .forEach(b => {
                const nama = b.textContent.trim();

                if (
                    nama === 'Cetak rapor per santri' ||
                    nama === 'Rapor per santri' ||
                    nama === 'Cetak / Simpan PDF'
                ) {
                    b.remove();
                }

                if (nama === 'Rapor Santri 4K') {
                    b.textContent = 'Lihat Rapor Santri';
                }
            });
    }
};

const startLama4L = start;

start = async function() {
    await startLama4L();
    versi4L();
};

versi4L();

/* ===== AKHIR PAKET 4L ===== */
/* PAKET 4L-1 */

function perbaikanTandaTangan4L1() {
  const area = document.getElementById("content");
  if (!area) return;

  const walker = document.createTreeWalker(
    area,
    NodeFilter.SHOW_TEXT
  );

  let node;

  while (node = walker.nextNode()) {
    node.nodeValue = node.nodeValue.replace(
      /Kepala TPQ(?! MNU Alfalah| Muslimat)/gi,
      "Kepala TPQ MNU Alfalah"
    );
  }
}

const observer4L1 = new MutationObserver(
  perbaikanTandaTangan4L1
);

observer4L1.observe(document.body, {
  childList: true,
  subtree: true
});

window.addEventListener(
  "beforeprint",
  perbaikanTandaTangan4L1
);

perbaikanTandaTangan4L1();

/* AKHIR PAKET 4L-1 */
/* PAKET 4L-2 */

function ratakanTanggalRapor4L2() {
  const area = document.getElementById("content");
  if (!area) return;

  if (!area.textContent.includes(
    "LAPORAN HASIL BELAJAR SANTRI"
  )) return;

  const tanggal = [...area.querySelectorAll("*")]
    .find(e =>
      e.children.length === 0 &&
      /^Kendayakan,\s*\d/.test(e.textContent.trim())
    );

  if (!tanggal) return;

  tanggal.style.setProperty(
    "width", "33.333%", "important"
  );

  tanggal.style.setProperty(
    "margin-left", "auto", "important"
  );

  tanggal.style.setProperty(
    "margin-right", "0", "important"
  );

  tanggal.style.setProperty(
    "text-align", "center", "important"
  );

  tanggal.style.setProperty(
    "box-sizing", "border-box", "important"
  );
}

const observer4L2 = new MutationObserver(
  ratakanTanggalRapor4L2
);

observer4L2.observe(document.body, {
  childList: true,
  subtree: true
});

window.addEventListener(
  "beforeprint",
  ratakanTanggalRapor4L2
);

ratakanTanggalRapor4L2();

/* AKHIR PAKET 4L-2 */
/* PAKET 4M-1 */

const showLama4M = show;

async function laporanInventaris4M(m) {
  const data = await read("laporan_inventaris_kitab");

  $("heading").textContent = "INVENTARIS KITAB KELAS";
  $("tools").replaceChildren();
  $("content").replaceChildren();

  const area = $("content");
  const filter = document.createElement("select");

  filter.add(new Option("Semua Kelas", ""));

  const daftar = await read("kelas");

  daftar.sort((a,b) =>
    String(a.nama_kelas).localeCompare(
      String(b.nama_kelas), "id", {numeric:true}
    )
  );

  daftar.forEach(k => {
    filter.add(new Option(
      "Kelas " + k.nama_kelas,
      k.nama_kelas
    ));
  });

  area.appendChild(filter);

  const laporan = document.createElement("div");
  area.appendChild(laporan);

  const rp = n => "Rp " +
    Number(n || 0).toLocaleString("id-ID");

  function tampilkan() {
    laporan.replaceChildren();

    const rows = data.filter(r =>
      !filter.value ||
      String(r.nama_kelas) === filter.value
    );

    laporan.appendChild(el("h3",
      filter.value
        ? "INVENTARIS KELAS " + filter.value
        : "REKAP INVENTARIS SELURUH KELAS"
    ));

    const t = document.createElement("table");
    const head = t.createTHead().insertRow();

    [
      "No", "Tanggal", "Kelas",
      "Nama Kitab", "Wali Kelas",
      "Jumlah", "Harga Modal",
      "Nilai Inventaris", "Keterangan"
    ].forEach(s => head.appendChild(el("th",s)));

    const body = t.createTBody();

    rows.forEach((r,i) => {
      const tr = body.insertRow();

      [
        i+1,
        r.tanggal,
        r.nama_kelas,
        r.nama_kitab,
        r.nama_wali_kelas || "-",
        r.jumlah,
        rp(r.harga_modal),
        rp(r.nilai_inventaris),
        r.keterangan || "-"
      ].forEach(v =>
        tr.appendChild(el("td",String(v)))
      );
    });

    laporan.appendChild(t);

    laporan.appendChild(el("p",
      "Total Kitab : " +
      rows.reduce((a,r)=>a+Number(r.jumlah),0)
      + " kitab"
    ));

    laporan.appendChild(el("p",
      "Total Nilai Inventaris : " +
      rp(rows.reduce((a,r)=>
        a+Number(r.nilai_inventaris),0))
    ));
  }

  filter.onchange = tampilkan;

  btn("Cetak / Simpan PDF", async () => {
    area.classList.add("cetakInventaris4M");
    try {
      await window.print();
    } finally {
      area.classList.remove("cetakInventaris4M");
    }
  });

  btn("Kembali", () => show(m));

  tampilkan();
}

show = async function(m) {
  await showLama4M(m);

  if (
    profile &&
    profile.role === "admin" &&
    profile.disetujui &&
    m[1] === "laporan_stok_kitab"
  ) {
    btn("Rekap Inventaris Kelas",
      () => laporanInventaris4M(m)
    );
  }
};

const style4M = document.createElement("style");

style4M.textContent = `
@media print {
  #content.cetakInventaris4M select {
    display:none !important;
  }
  #content.cetakInventaris4M table {
    width:100% !important;
    font-size:9pt !important;
    border-collapse:collapse;
  }
  #content.cetakInventaris4M td,
  #content.cetakInventaris4M th {
    padding:4px !important;
    min-width:0 !important;
    border:1px solid #999;
  }
}
`;

document.head.appendChild(style4M);

/* AKHIR PAKET 4M-1 */
/* PAKET 4M-2 - FINAL INVENTARIS */

(function(){

const menuLama = show;

laporanInventaris4M = async function(m){

  const [data, daftar, tpq] = await Promise.all([
    read('laporan_inventaris_kitab'),
    read('kelas'),
    pengaturan4E()
  ]);

  daftar.sort((a,b)=>
    String(a.nama_kelas).localeCompare(
      String(b.nama_kelas),'id',{numeric:true}
    )
  );

  $('heading').textContent =
    'INVENTARIS KITAB KELAS';

  $('tools').replaceChildren();

  const area = $('content');
  area.replaceChildren();

  const root = el('div');
  root.className = 'inventaris4M2';

  const filter = el('select');
  filter.add(new Option('Semua Kelas',''));

  daftar.forEach(k=>{
    filter.add(new Option(
      'Kelas '+k.nama_kelas,k.nama_kelas
    ));
  });

  root.append(filter);

  const laporan = el('div');
  root.append(laporan);
  area.append(root);

  function tampilkan(){

    laporan.replaceChildren();

    const rows = data.filter(r=>
      !filter.value ||
      String(r.nama_kelas)===filter.value
    ).sort((a,b)=>
      String(a.nama_kelas).localeCompare(
        String(b.nama_kelas),'id',{numeric:true}
      ) || String(a.tanggal).localeCompare(
        String(b.tanggal)
      )
    );

    laporan.append(el('h3',
      filter.value
      ? 'INVENTARIS KELAS '+filter.value
      : 'REKAP INVENTARIS SELURUH KELAS'
    ));

    const t = el('table');
    t.classList.add('af-inventory-58');
    const head = t.createTHead().insertRow();

    [
      'No','Tanggal','Kelas',
      'Nama Kitab','Wali Kelas',
      'Jumlah','Harga Modal',
      'Nilai Inventaris','Keterangan'
    ].forEach(h=>head.append(el('th',h)));

    const body = t.createTBody();

    rows.forEach((r,i)=>{

      const tr = body.insertRow();

      [
        i+1,
        String(r.tanggal).split('-')
          .reverse().join('/'),
        r.nama_kelas,
        r.nama_kitab,
        r.nama_wali_kelas || '-',
        r.jumlah,
        rupiah(r.harga_modal),
        rupiah(r.nilai_inventaris),
        r.keterangan || '-'
      ].forEach(v=>tr.append(el('td',v)));

    });

    const scroll = el('div');
    scroll.className = 'scrollInventaris4M2';
    scroll.append(t);
    laporan.append(scroll);

    if(!rows.length){
      laporan.append(el('p',
        'Belum ada inventaris pada pilihan ini.'
      ));
    }

    laporan.append(
      el('p','Total Kitab : '+
        rows.reduce((a,r)=>
          a+Number(r.jumlah),0
        )+' kitab'),

      el('p','Total Nilai Inventaris : '+
        rupiah(rows.reduce((a,r)=>
          a+Number(r.nilai_inventaris),0
        )))
    );

    const tanda = el('div');
    tanda.className = 'ttdInventaris4M2';

    const kiri = el('div');
    const kanan = el('div');

    const k = daftar.find(x=>
      String(x.nama_kelas)===filter.value
    );

    if(filter.value){

      kiri.append(
        el('div','Wali Kelas '+filter.value),
        el('div',''),
        el('div','')
      );

      const ruang = el('div');
      ruang.style.height='70px';
      kiri.append(ruang);

      kiri.append(el('strong',
        namaWaliKelas4F[String(k?.id)]
        || '(........................)'
      ));

    }else{

      kiri.append(
        el('div','Petugas Inventaris'),
        el('div',''),
        el('div','')
      );

      const ruang = el('div');
      ruang.style.height='70px';
      kiri.append(ruang);

      kiri.append(el('strong',
        profile.nama_lengkap
      ));
    }

    kanan.append(
      el('div','Kendayakan, '+tanggal4H(today())),
      el('div','Mengetahui,'),
      el('div','Kepala TPQ MNU Alfalah')
    );

    const ruang = el('div');
    ruang.style.height='70px';
    kanan.append(ruang);

    kanan.append(el('strong',
      tpq.nama_kepala_tpq
      || '(........................)'
    ));

    tanda.append(kiri,kanan);
    laporan.append(tanda);
  }

  filter.onchange = tampilkan;

  btn('Cetak / Simpan PDF',()=>window.print());

  btn('Kembali',()=>show(m));

  tampilkan();
};

show = async function(m){

  await menuLama(m);

  versi4M2();

  if(m[1]!=='laporan_stok_kitab'
    || profile?.role!=='admin'
    || !profile.disetujui)return;

  $('tools').querySelectorAll('button')
  .forEach(b=>{

    const nama=b.textContent.trim();

    if(nama==='Laporan inventaris'){
      b.remove();
    }

    if(nama==='Inventaris kelas'){

      b.onclick=async()=>{
        if(wsNav11.busy())return;
        const end=wsNav11.begin();
        b.disabled=true;

        try{

          const kitab=(await read('kitab'))
            .filter(r=>r.aktif && /^(tajwid|ghorib|doa[ -]doa)$/i.test(String(r.nama).trim()));

          transaksi(
            m,
            'Inventaris kelas',
            'serahkan_inventaris_kitab',
            [
              ['p_kitab_id','Kitab',
                opts(kitab,r=>
                  r.nama+' | Modal '+
                  rupiah(r.harga_beli)
                )
              ],
              ['p_kelas_id','Kelas',await kelas()],
              jumlah(),
              tanggal(),
              ['p_keterangan','Keterangan']
            ]
          );

        }catch(e){
          msg(e.message);
        }finally{
          b.disabled=false;
          end();
        }
      };
    }
  });
};

const style=el('style',`

.inventaris4M2{
  width:100%;
  box-sizing:border-box;
}

.inventaris4M2 select{
  width:100%;
  margin-bottom:15px;
}

.scrollInventaris4M2{
  max-width:100%;
  overflow-x:auto;
}

.ttdInventaris4M2{
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:20px;
  margin-top:30px;
  text-align:center;
  font-size:13px;
  break-inside:avoid;
}

.ttdInventaris4M2 > div{
  display:grid;
  grid-template-rows:
    minmax(22px,auto)
    minmax(38px,auto)
    70px auto;
}

@media print{

  .inventaris4M2 select{
    display:none!important;
  }

  .scrollInventaris4M2{
    overflow:visible!important;
  }

  #content .inventaris4M2 table{
    width:100%!important;
    font-size:10pt!important;
    border-collapse:collapse;
  }

  #content .inventaris4M2 td,
  #content .inventaris4M2 th{
    padding:5px!important;
    min-width:0!important;
    border:1px solid #999!important;
  }

  .inventaris4M2 td:nth-child(2),
  .inventaris4M2 td:nth-child(7),
  .inventaris4M2 td:nth-child(8){
    white-space:nowrap!important;
  }

  .ttdInventaris4M2{
    font-size:11pt;
    break-inside:avoid;
  }
}

`);

document.head.append(style);

window.addEventListener('beforeprint',()=>{

  if(!document.querySelector('.inventaris4M2'))
    return;

  let halaman=document.getElementById(
    'halamanInventaris4M2'
  );

  if(!halaman){
    halaman=el('style');
    halaman.id='halamanInventaris4M2';
  }

  halaman.textContent=
    '@page{size:A4 landscape;margin:12mm;}';

  document.head.append(halaman);
});

window.addEventListener('afterprint',()=>{
  document.getElementById(
    'halamanInventaris4M2'
  )?.remove();
});

function versi4M2(){
  const p=$('actions').querySelector('p');
  if(p)p.textContent=
    'EBOOK ALFALAH • Paket 4M-2';
}

const startLama=start;

start=async function(){
  await startLama();
  versi4M2();
};

versi4M2();

})();

/* AKHIR PAKET 4M-2 */
/* PAKET 4N - ADMINISTRASI KITAB */

(function(){

const showLama4N=show;

const menuKitab=[
  'laporan_stok_kitab',
  'penjualan_kitab',
  'ringkasan_kas_kitab'
];

const rp=n=>'Rp '+Number(n||0)
  .toLocaleString('id-ID');

function tabel4N(headers,rows){

  const area=$('content');
  area.replaceChildren();

  const wadah=el('div');
  wadah.className='laporan4N';

  const scroll=el('div');
  scroll.className='scroll4N';

  const t=el('table');
  if(headers.includes('Stok Tersedia'))t.classList.add('af-stock-58');
  const head=t.createTHead().insertRow();

  headers.forEach(h=>
    head.append(el('th',h))
  );

  const body=t.createTBody();

  rows.forEach(r=>{
    const tr=body.insertRow();

    r.forEach(v=>
      tr.append(el('td',v??'-'))
    );
  });

  scroll.append(t);
  wadah.append(scroll);
  area.append(wadah);

  if(!rows.length){
    wadah.append(el('p','Belum ada data.'));
  }

  return wadah;
}

async function stok4N(){

  const data=await read('laporan_stok_kitab');

  data.sort((a,b)=>
    String(a.kode).localeCompare(String(b.kode))
  );

  const wadah=tabel4N([
    'No','Nama Kitab','Harga Modal',
    'Harga Jual','Stok Awal',
    'Pembelian','Terjual',
    'Inventaris','Stok Tersedia'
  ],data.map((r,i)=>[
    i+1,
    r.nama,
    rp(r.harga_beli),
    rp(r.harga_jual),
    r.stok_awal,
    r.stok_masuk,
    Number(r.stok_awal||0)
      +Number(r.stok_masuk||0)
      -Number(r.stok_inventaris||0)
      -Number(r.stok_tersedia||0),
    r.stok_inventaris,
    r.stok_tersedia
  ]));

  wadah.append(
    el('p','Total Stok Tersedia : '+
      data.reduce((a,r)=>
        a+Number(r.stok_tersedia||0),0
      )+' kitab'),

    el('p','Total Inventaris : '+
      data.reduce((a,r)=>
        a+Number(r.stok_inventaris||0),0
      )+' kitab')
  );
}

async function penjualan4N(){

  const [data,kitab,santris]=await Promise.all([
    read('penjualan_kitab'),
    read('kitab'),
    read('santri')
  ]);

  data.sort((a,b)=>
    String(b.tanggal).localeCompare(
      String(a.tanggal)
    )
  );

  const namaKitab=Object.fromEntries(
    kitab.map(r=>[r.id,r.nama])
  );

  const namaSantri=Object.fromEntries(
    santris.map(r=>[r.id,r.nama_lengkap])
  );

  const wadah=tabel4N([
    'No','Tanggal','Nama Santri',
    'Nama Kitab','Jumlah',
    'Harga Modal','Harga Jual',
    'Total Penjualan','Laba'
  ],data.map((r,i)=>[
    i+1,
    String(r.tanggal).split('-')
      .reverse().join('/'),
    namaSantri[r.santri_id]||'-',
    namaKitab[r.kitab_id]||'-',
    r.jumlah,
    rp(r.harga_modal),
    rp(r.harga_jual),
    rp(r.total),
    rp(r.laba)
  ]));

  wadah.classList.add('af-sales-53');
  wadah.append(
    el('p','Total Kitab Terjual : '+
      data.reduce((a,r)=>
        a+Number(r.jumlah||0),0
      )+' kitab'),

    el('p','Total Penjualan : '+
      rp(data.reduce((a,r)=>
        a+Number(r.total||0),0
      ))),

    el('p','Total Laba Kotor : '+
      rp(data.reduce((a,r)=>
        a+Number(r.laba||0),0
      )))
  );

  if(data.length>=1000){
    wadah.append(el('p',
      'Rekap dibatasi 1.000 transaksi.'
    ));
  }
}

async function kasKitab4N(){

  const data=await read('ringkasan_kas_kitab');

  const r=data[0]||{};

  const wadah=tabel4N([
    'No','Uraian','Nominal'
  ],[
    [1,'Saldo Awal Kas Kitab',
      rp(r.saldo_awal)],

    [2,'Total Pembelian Kitab',
      rp(r.total_pembelian)],

    [3,'Omzet Penjualan Kitab',
      rp(r.omzet_penjualan)],

    [4,'Harga Pokok Kitab Terjual',
      rp(r.harga_pokok_terjual)],

    [5,'Laba Kotor Penjualan',
      rp(r.laba_kotor)],

    [6,'Saldo Akhir Kas Kitab',
      rp(r.saldo_kas_kitab)]
  ]);

  wadah.append(el('p',
    'Kas kitab dikelola terpisah dari kas utama TPQ.'
  ));

  wadah.append(el('p',
    'Penyerahan inventaris bukan transaksi penjualan.'
  ));

  const tpq=await pengaturan4E();

  const tanda=el('div');
  tanda.className='ttd4N';

  const kiri=el('div');
  const kanan=el('div');

  kiri.append(
    el('div','Petugas Administrasi Kitab'),
    el('div',''),
    el('div','')
  );

  kanan.append(
    el('div','Kendayakan, '+tanggal4H(today())),
    el('div','Mengetahui,'),
      el('div','Kepala TPQ MNU Alfalah')
  );

  [kiri,kanan].forEach(d=>{
    const ruang=el('div');
    ruang.style.height='70px';
    d.append(ruang);
  });

  kiri.append(el('strong',
    profile.nama_lengkap
  ));

  kanan.append(el('strong',
    tpq.nama_kepala_tpq
    ||'(........................)'
  ));

  tanda.append(kiri,kanan);
  wadah.append(tanda);
}

show=async function(m){

  await showLama4N(m);

  versi4N();

  if(!profile?.disetujui ||
    profile.role!=='admin' ||
    !menuKitab.includes(m[1]))return;

  if(m[1]==='laporan_stok_kitab'){
    await stok4N();
  }

  if(m[1]==='penjualan_kitab'){
    await penjualan4N();
  }

  if(m[1]==='ringkasan_kas_kitab'){
    await kasKitab4N();
  }
};

const style=el('style',`

.laporan4N{
  width:100%;
  min-width:0;
}

.scroll4N{
  width:100%;
  overflow-x:auto;
}

.laporan4N table{
  border-collapse:collapse;
  width:100%;
}

.laporan4N th{
  background:#e1eee4;
  color:#075525;
}

.laporan4N td,
.laporan4N th{
  padding:8px;
  border:1px solid #aab8ac;
}

.laporan4N p{
  font-weight:600;
  margin:12px 0;
}

.ttd4N{
  display:grid;
  grid-template-columns:1fr 1fr;
  text-align:center;
  gap:20px;
  margin-top:30px;
  break-inside:avoid;
}

@media print{

  .scroll4N,
  .scrollInventaris4M2{
    overflow:visible!important;
  }

  #content .laporan4N table,
  #content .inventaris4M2 table{
    font-size:11pt!important;
    width:100%!important;
  }

  #content .laporan4N th,
  #content .laporan4N td,
  #content .inventaris4M2 th,
  #content .inventaris4M2 td{
    padding:6px!important;
    min-width:0!important;
    overflow-wrap:normal!important;
  }

  .laporan4N p,
  .inventaris4M2 p{
    font-size:12pt!important;
  }

  .laporan4N thead,
  .inventaris4M2 thead{
    display:table-header-group;
  }

  .ttd4N,
  .ttdInventaris4M2{
    font-size:11pt!important;
    break-inside:avoid;
  }
}

`);

document.head.append(style);

const halaman=el('style');
document.head.append(halaman);

function aturCetak4N(){

  const judul=$('heading')
    .textContent.toLowerCase();

  const landscape=
    /inventaris|stok kitab|penjualan kitab/
    .test(judul);

  if(landscape){

    halaman.textContent=
      '@page { size: A4 landscape; margin: 10mm; }';

    document.head.append(halaman);

  }else if(judul.includes('kas kitab')){

    halaman.textContent=
      '@page { size: A4 portrait; margin: 12mm; }';

    document.head.append(halaman);

  }else{

    halaman.textContent='';
  }
}

const printLama4N=window.print.bind(window);

window.print=function(){

  aturCetak4N();

  printLama4N();
};

window.addEventListener(
  'beforeprint',aturCetak4N
);

window.addEventListener('afterprint',()=>{
  halaman.textContent='';
});

function versi4N(){

  const p=$('actions').querySelector('p');

  if(p)p.textContent=
    'EBOOK ALFALAH • Paket 4N';
}

const startLama4N=start;

start=async function(){

  await startLama4N();

  versi4N();
};

versi4N();

})();

/* AKHIR PAKET 4N */

/* PAKET 5B-4 - PENGATURAN ADMINISTRASI */

(function(){

const menu5B=[
  'Pengaturan Administrasi',
  'pengaturan_tpq',
  ['admin']
];

let tpq5B=null;

async function muat5B(){
  tpq5B=await pengaturan4E();
  return tpq5B;
}

function jam5B(v){
  return String(v||'').slice(0,5);
}

function kop5B(){

  if(!tpq5B)return;

  const kop=$('kop');
  if(!kop)return;

  kop.replaceChildren(...isiKopAlfalah(tpq5B));
}

function isiKopAlfalah(identitas){
  const img=el('img');
  img.src='logo.png';
  img.alt='Logo Alfalah';

  const isi=el('div');

  isi.append(
    el('b',"TAMAN PENDIDIKAN AL-QUR'AN"),
    el('br'),
    el('b',String(identitas.nama_tpq||'')
      .replace(/^TPQ\s+/i,'').toUpperCase()),
    el('br'),
    el('strong','NSPQ : '+(identitas.nspq||'-')),
    el('br'),
    document.createTextNode(identitas.alamat||''),
    el('br'),
    document.createTextNode(
      'Kecamatan '+(identitas.kecamatan||'')+
      ' Kabupaten '+(identitas.kabupaten||'')
    )
  );

  return [img,isi];
}

window.isiKopAlfalah = isiKopAlfalah;

window.addEventListener('beforeprint',kop5B);

const tableLama5B=table;

table=function(rows){

  const hasil=tableLama5B(rows);

  if(!tpq5B)return hasil;

  $('content').querySelectorAll('th')
  .forEach(th=>{

    const judul=th.firstChild?.textContent
      ?.trim();

    const nomor={
      'Jam ke-1':1,
      'Jam ke-2':2
    }[judul];

    if(!nomor)return;

    th.replaceChildren(
      document.createTextNode(judul)
    );

    const waktu=el('div',
      jam5B(tpq5B['jam_'+nomor+'_mulai'])
      +' - '+
      jam5B(tpq5B['jam_'+nomor+'_selesai'])
      +' WIB'
    );

    waktu.style.fontSize='0.85em';
    waktu.style.fontWeight='normal';
    waktu.style.marginTop='4px';

    th.append(waktu);
  });

  return hasil;
};

async function edit5B(m,bagian){

  const r=await muat5B();

  const data={
    p_nama_tpq:r.nama_tpq,
    p_nama_kepala_tpq:r.nama_kepala_tpq,
    p_alamat:r.alamat,
    p_kecamatan:r.kecamatan,
    p_kabupaten:r.kabupaten,
    p_nspq:r.nspq,
    p_nominal_syahriyah:r.nominal_syahriyah,
    p_jam_1_mulai:r.jam_1_mulai,
    p_jam_1_selesai:r.jam_1_selesai,
    p_jam_2_mulai:r.jam_2_mulai,
    p_jam_2_selesai:r.jam_2_selesai
  };

  const identitas=[
    ['p_nama_tpq','Nama TPQ','text'],
    ['p_nama_kepala_tpq','Nama Kepala TPQ','text'],
    ['p_alamat','Alamat TPQ','text'],
    ['p_kecamatan','Kecamatan','text'],
    ['p_kabupaten','Kabupaten','text'],
    ['p_nspq','NSPQ','text']
  ];

  const syahriyah=[
    ['p_nominal_syahriyah',
    'Syahriyah per bulan (Rp)','number']
  ];

  const waktu=[
    ['p_jam_1_mulai','Jam ke-1 mulai','time'],
    ['p_jam_1_selesai','Jam ke-1 selesai','time'],
    ['p_jam_2_mulai','Jam ke-2 mulai','time'],
    ['p_jam_2_selesai','Jam ke-2 selesai','time']
  ];

  const fields={
    'Identitas TPQ':identitas,
    'Pengaturan Syahriyah':syahriyah,
    'Jam Pembelajaran':waktu
  }[bagian];

  $('tools').replaceChildren();

  form(m,bagian,fields.map(([k,l,t])=>[
    k,l,t,t==='time'
      ?jam5B(data[k]):data[k]
  ]),async v=>{

    if(!confirm('Simpan perubahan pengaturan?'))
      throw Error('Dibatalkan.');

    await rpc(
      'simpan_pengaturan_tpq_5b',
      {...data,...v}
    );

    await muat5B();
    kop5B();
  });
}

async function periode5B(m){

  const [s,t]=await Promise.all([
    read('semester'),
    read('tahun_ajaran')
  ]);

  $('tools').replaceChildren();

  form(m,'Aktifkan Semester',[
    ['p_semester_id','Semester dan tahun pelajaran',
      opts(s,r=>
        (t.find(x=>x.id===r.tahun_ajaran_id)
          ?.nama||'-')
        +' | '+r.nama+' | '+tanggal4b(r.tanggal_mulai)+' – '+tanggal4b(r.tanggal_selesai)
        +(r.aktif?' | AKTIF':'')
      ),
      s.find(r=>r.aktif)?.id
    ]
  ],async v=>{

    if(!confirm(
      'Aktifkan semester pilihan? '+
      'Penempatan santri dan jadwal tidak dipindahkan otomatis.'
    ))throw Error('Dibatalkan.');

    await rpc('aktifkan_semester_5b',v);
  });
}

async function bobot5B(m){

  const s=await read('semester');
  const n=await read('pengaturan_nilai');

  $('tools').replaceChildren();

  form(m,'Pengaturan Bobot Nilai',[
    ['id','Semester',opts(s,r=>
      r.nama+' | '+tanggal4b(r.tanggal_mulai))]
  ],async v=>{

    const r=n.find(x=>
      String(x.semester_id)===v.id);

    form(m,'Bobot RH dan SMT',[
      ['p_bobot_evaluasi',
        'Bobot RH (%)','number',
        r?.bobot_evaluasi??40]
    ],async x=>{

      const b=x.p_bobot_evaluasi;

      if(b==null||b<0||b>100)
        throw Error('Bobot harus 0 sampai 100.');

      await rpc('atur_bobot_nilai',{
        p_semester_id:Number(v.id),
        p_bobot_evaluasi:b
      });
    });
  },true);
}

async function pengaturanAdmin5B(m){

  if(profile?.role!=='admin'||
    !profile.disetujui)
    throw Error('Akses ditolak.');

  const [r,s,t,n]=await Promise.all([
    muat5B(),
    read('semester'),
    read('tahun_ajaran'),
    read('pengaturan_nilai')
  ]);

  const sem=s.find(x=>x.aktif);
  const tahun=t.find(x=>x.aktif);
  const bobot=n.find(x=>
    x.semester_id===sem?.id);

  $('heading').textContent=
    'PENGATURAN ADMINISTRASI';

  $('tools').replaceChildren();
  $('content').replaceChildren();

  const root=el('div');
  root.className='pengaturan5B';

  function kartu(judul,isi,tombol,fn){

    const d=el('div');
    d.className='kartu5B';

    d.append(el('h3',judul));

    isi.forEach(v=>d.append(el('p',v)));

    if(fn)btn(tombol,fn,d);

    root.append(d);
  }

  kartu('IDENTITAS TPQ',[
    r.nama_tpq,
    'Kepala TPQ : '+r.nama_kepala_tpq,
    'NSPQ : '+r.nspq,
    r.alamat,
    'Kecamatan '+r.kecamatan+
    ' Kabupaten '+r.kabupaten
  ],'Edit identitas',
    ()=>edit5B(m,'Identitas TPQ'));

  kartu('SYAHRIYAH BULANAN',[
    rupiah(r.nominal_syahriyah)+' / bulan'
  ],'Atur syahriyah',
    ()=>edit5B(m,'Pengaturan Syahriyah'));

  kartu('JAM PEMBELAJARAN',[
    'Jam ke-1 : '+jam5B(r.jam_1_mulai)
    +' - '+jam5B(r.jam_1_selesai)+' WIB',
    'Jam ke-2 : '+jam5B(r.jam_2_mulai)
    +' - '+jam5B(r.jam_2_selesai)+' WIB'
  ],'Atur jam',
    ()=>edit5B(m,'Jam Pembelajaran'));

  kartu('TAHUN PELAJARAN DAN SEMESTER',[
    'Tahun pelajaran : '+(tahun?.nama||'-'),
    'Semester aktif : '+(sem?.nama||'-'),
    sem?('Periode : '+tanggal4b(sem.tanggal_mulai)+' – '+tanggal4b(sem.tanggal_selesai)):'Belum ada semester aktif.'
  ],'Kelola tahun pelajaran dan semester',
    ()=>kelolaPeriode14K4C(m));
  btn('Aktifkan semester',()=>periode5B(m),root.lastElementChild);

  kartu('BOBOT PENILAIAN',[
    'RH : '+(bobot?.bobot_evaluasi??40)+'%',
    'SMT : '+(bobot?.bobot_semester??60)+'%'
  ],'Atur bobot nilai',
    ()=>bobot5B(m));

  kartu('PENOMORAN KWITANSI',[
    'Kode TPQ : '+r.kode_kwitansi,
    'Kode mengikuti empat digit terakhir NSPQ.',
    'Nomor kwitansi lama tetap tersimpan.'
  ]);

  $('content').append(root);

  btn('Muat ulang',()=>show(m));

  $('panel').scrollIntoView({block:'start'});
}

const showLama5B=show;

show=async function(m){

  if(m[1]==='pengaturan_tpq'){
    await pengaturanAdmin5B(m);
    versi5B();
    return;
  }

  try{
    await muat5B();
    kop5B();
  }catch(e){
    tpq5B=null;
    console.warn(e.message);
  }

  await showLama5B(m);

  if(m[1]==='status_syahriyah'
    &&profile?.disetujui
    &&profile.keuangan===true){

    $('tools').querySelectorAll('button')
    .forEach(b=>{

      if(b.textContent.trim()!=='Buat tagihan')
        return;

      b.onclick=async()=>{
        if(wsNav11.busy())return;
        const end=wsNav11.begin();
        b.disabled=true;

        try{

          const r=await muat5B();

          form(m,'Tagihan syahriyah',[
            ['p_santri_id','Santri',
              await aktifSantri()],
            ['p_bulan','Bulan',
              Array.from({length:12},(_,i)=>[
                String(i+1),
                new Date(2026,i,1)
                .toLocaleDateString('id-ID',{
                  month:'long'
                })
              ]),
              Number(today().slice(5,7))
            ],
            ['p_tahun','Tahun','number',
              Number(today().slice(0,4))],
            uang('p_nominal',r.nominal_syahriyah)
          ],async v=>{

            const cek=await muat5B();

            if(Number(v.p_nominal)!==
              Number(cek.nominal_syahriyah))
              throw Error(
                'Nominal harus sesuai pengaturan TPQ.'
              );

            await rpc('buat_tagihan_syahriyah',v);
          });

        }catch(e){
          msg(e.message);
        }finally{
          b.disabled=false;
          end();
        }
      };
    });
  }

  versi5B();
};

function menuAdmin5B(){

  if(profile?.role!=='admin'||
    !profile.disetujui)return;

  const menu=$('menu');

  if([...menu.querySelectorAll('button')]
    .some(b=>b.textContent.includes(
      'Pengaturan Administrasi')))return;

  btn('⚙ Pengaturan Administrasi',
    ()=>show(menu5B),menu);
}

function versi5B(){
  const p=$('actions').querySelector('p');
  if(p)p.textContent=
    'EBOOK ALFALAH • Paket 5B';
}

const startLama5B=start;

start=async function(){

  await startLama5B();

  tpq5B=null;

  if(profile){
    try{
      await muat5B();
      kop5B();
    }catch(e){
      console.warn(e.message);
    }
  }

  menuAdmin5B();
  versi5B();
};

const observer5B=new MutationObserver(()=>{
  menuAdmin5B();
});

observer5B.observe($('menu'),{
  childList:true
});

const style5B=el('style',`
.pengaturan5B{
  display:grid;
  grid-template-columns:
    repeat(auto-fit,minmax(min(100%,260px),1fr));
  gap:12px;
  width:100%;
  box-sizing:border-box;
}
.kartu5B{
  border:1px solid #b7cfbd;
  border-radius:10px;
  padding:15px;
  background:#f3f8f4;
  min-width:0;
  overflow-wrap:anywhere;
}
.kartu5B h3{
  color:#075525;
  font-size:15px;
  margin:0 0 12px;
}
.kartu5B p{
  font-size:14px;
  margin:6px 0;
}
.kartu5B button{
  margin-top:10px;
}
`);

document.head.append(style5B);

menuAdmin5B();
versi5B();

})();

/* AKHIR PAKET 5B-4 */
/* PAKET 5D - PENYEMPURNAAN ADMINISTRASI */

(function(){

  const bandingKelas=(a,b)=>
    String(a??'').localeCompare(
      String(b??''),'id',{numeric:true}
    );

  const kelasLama5D=kelas;

  kelas=async function(){
    const data=await kelasLama5D();
    return data.sort((a,b)=>
      bandingKelas(a[1],b[1])
    );
  };

  const tableLama5D=table;

  table=function(rows){

    if(Array.isArray(rows)&&rows.length){

      const judul=$('heading').textContent.trim();

      if(judul==='Data Kelas'){
        rows=[...rows].sort((a,b)=>
          bandingKelas(a.nama_kelas,b.nama_kelas)
        );
      }

      if(judul==='Data Santri'&&
        'Kelas' in rows[0]){

        rows=[...rows].sort((a,b)=>{

          if(a.Kelas==='-'&&b.Kelas!=='-')
            return 1;

          if(b.Kelas==='-'&&a.Kelas!=='-')
            return -1;

          return bandingKelas(a.Kelas,b.Kelas)
            ||bandingKelas(
              a['Nama lengkap'],
              b['Nama lengkap']
            );
        });
      }
    }

    return tableLama5D(rows);
  };

  const kolomDukuh=[
    'dukuh',
    'dukuh_orang_tua',
    'dukuh_wali'
  ];

  for(let i=fields4b.length-1;i>=0;i--){
    if(kolomDukuh.includes(fields4b[i][0])){
      fields4b.splice(i,1);
    }
  }

  function versi5D(){
    const p=$('actions').querySelector('p');
    if(p)p.textContent=
      'EBOOK ALFALAH • Paket 5D';
  }

  const startLama5D=start;

  start=async function(){
    await startLama5D();
    versi5D();
  };

  const showLama5D=show;

  show=async function(m){
    await showLama5D(m);
    versi5D();
  };

  versi5D();

})();

/* AKHIR PAKET 5D */


/* PAKET 6B - NAVIGASI SURAT DAN PSB */
(function(){
  const daftar = [
    ['Surat Masuk','surat_masuk',['nomor_agenda','nomor_surat','tanggal_diterima','pengirim','perihal','status']],
    ['Surat Keluar','surat_keluar',['nomor_surat','tanggal_surat','tujuan','perihal','status']],
    ['Buat Surat',null,[]],
    ['Template Surat','template_surat',['kode','nama','judul','aktif']],
    ['Arsip Surat','surat_keluar',['nomor_surat','tanggal_surat','tujuan','perihal','status']],
    ['Formulir Pendaftaran',null,[]],
    ['Data Calon Santri','pendaftaran_santri',['nomor_pendaftaran','tanggal_pendaftaran','nama_lengkap','status']],
    ['Pengaturan Biaya','pengaturan_biaya_pendaftaran',['nama','nominal','aktif']],
    ['Pembayaran Pendaftaran','laporan_pembayaran_pendaftaran',['nomor_pendaftaran','nama_lengkap','total_biaya','total_dibayar','sisa_tagihan','status_pembayaran']],
    ['Penyerahan Kitab','penyerahan_kitab_psb',['id','rincian_biaya_id','penjualan_kitab_id','tanggal']],
    ['Aktivasi Santri','pendaftaran_santri',['nomor_pendaftaran','nama_lengkap','status']],
    ['Rekap Pendaftaran','laporan_pembayaran_pendaftaran',['nomor_pendaftaran','nama_lengkap','status_pendaftaran','total_biaya','total_dibayar','sisa_tagihan','status_pembayaran']]
  ];
  const boleh=()=>profile?.role==='admin' && profile.disetujui===true && !$('app').hidden;
  let giliran=0;
  function versi(){const p=$('actions').querySelector('p');if(p)p.textContent='EBOOK ALFALAH • FINAL 1.0';}
  async function buka(item){
    if(!boleh())throw Error('Akses ditolak');
    const token=++giliran;
    const [judul,sumber,kolom]=item;
    $('heading').textContent=judul;
    $('tools').replaceChildren();
    $('content').replaceChildren(el('p','Memuat...'));
    btn('Muat ulang',()=>buka(item));
    btn('Kembali ke menu',()=>{$('actions').scrollIntoView({block:'start'});});
    $('panel').scrollIntoView({block:'start'});
    if(!sumber){$('content').replaceChildren(el('p','Menu tersedia. Formulir dan fungsi simpan akan dipasang pada tahap berikutnya.'));return;}
    try{
      const rows=await readRowsWS14C(sumber,kolom.join(','),q=>{
        if(judul==='Arsip Surat')q=q.eq('status','diarsipkan');
        if(judul==='Aktivasi Santri')q=q.in('status',['pendaftar','diverifikasi']);
        return q;
      },[],()=>token===giliran&&boleh());
      if(token!==giliran||!boleh()||$('heading').textContent!==judul)return;
      const area=$('content');area.replaceChildren(el('p','Daftar data' ));
      if(!rows.length){area.append(el('p','Belum ada data.'));return;}
      const t=el('table'),head=t.createTHead().insertRow();
      kolom.forEach(k=>head.append(el('th',k.replaceAll('_',' '))));
      const body=t.createTBody();
      rows.forEach(r=>{const tr=body.insertRow();kolom.forEach(k=>tr.append(el('td',r[k]==null?'—':uang3.test(k)&&Number.isFinite(Number(r[k]))?rupiah(r[k]):String(r[k]))));});
      area.append(t);
    }catch(e){if(token===giliran&&boleh()&&$('heading').textContent===judul)$('content').replaceChildren(el('p','Gagal memuat: '+e.message));}
  }
  const showLama=show;
  show=async function(m){++giliran;await showLama(m);versi();};
  function pasang(){
    if(!boleh())return;
    const menu=$('menu');
    for(const item of daftar){
      if(!menu.querySelector('[data-menu6b="'+item[0]+'"]')){
        const b=btn(item[0],()=>buka(item),menu);b.dataset.menu6b=item[0];
      }
    }
    versi();
  }
  const startLama=start;
  start=async function(){++giliran;await startLama();pasang();};
  new MutationObserver(pasang).observe($('menu'),{childList:true});
  pasang();versi();
})();
/* AKHIR PAKET 6B */

/* PAKET 6C */
(function(){
const names=['Surat Masuk','Surat Keluar','Buat Surat','Template Surat','Arsip Surat'];
const allowed=()=>profile?.role==='admin'&&profile.disetujui&&!$('app').hidden;
const get=(t,id)=>query(db.from(t).select('*').eq('id',id).single());
const field=(k,l,t='text',v='',optional=true)=>[k,l,t,v??'',optional];
const save=(t,r,v)=>query((r.id?db.from(t).update(v).eq('id',r.id):db.from(t).insert(v)).select('*').single());
let serial=0;
function page(title){if(!allowed())throw Error('Akses ditolak');++serial;$('heading').textContent=title;$('tools').replaceChildren();$('content').replaceChildren();$('panel').scrollIntoView({block:'start'});}
function back(n){btn('Kembali',()=>open(n));}
function editor(title,fields,fn,n){page(title);const f=el('form');for(const [k,l,t,v,opt] of fields){const label=el('label',l);const i=el(Array.isArray(t)?'select':t==='textarea'?'textarea':'input');if(Array.isArray(t)){i.append(new Option('-- Pilih --',''));for(const a of t)i.append(new Option(Array.isArray(a)?a[1]:a,Array.isArray(a)?a[0]:a));}else if(t!=='textarea')i.type=t;else i.rows=8;i.name=k;i.value=v;i.required=!opt;label.append(i);f.append(label);}const b=el('button','Simpan');f.append(b);f.onsubmit=async e=>{e.preventDefault();if(!allowed())return;b.disabled=true;try{const v=Object.fromEntries(new FormData(f));for(const k in v)v[k]=v[k].trim()||null;await fn(v);msg('Berhasil disimpan.');}catch(e){msg(e.message)}finally{b.disabled=false}};$('content').append(f);back(n);}
function status6l4(v){return ({draft:'Draf',diterbitkan:'Diterbitkan',dibatalkan:'Dibatalkan',diarsipkan:'Diarsipkan',diterima:'Diterima',diproses:'Diproses',selesai:'Selesai'})[v]||v||'—';}
function listing(rows,cols,actions){const t=el('table'),h=t.createTHead().insertRow();cols.forEach(([k,l])=>h.append(el('th',l)));h.append(el('th','Tindakan'));const body=t.createTBody();for(const r of rows){const tr=body.insertRow();cols.forEach(([k])=>tr.append(el('td',typeof r[k]==='boolean'?(r[k]?'Ya':'Tidak'):k==='status'?status6l4(r[k]):r[k]??'—')));const td=el('td');td.className='aksi6l4';actions(r,td);tr.append(td);}if(!rows.length)$('content').append(el('p','Belum ada data.'));else $('content').append(t);}
async function incoming(r={}){editor(r.id?'Edit surat masuk':'Catat surat masuk',[field('nomor_surat','Nomor surat','text',r.nomor_surat),field('tanggal_surat','Tanggal surat','date',r.tanggal_surat),field('tanggal_diterima','Tanggal diterima','date',r.tanggal_diterima||today(),false),field('pengirim','Pengirim','text',r.pengirim,false),field('perihal','Perihal','text',r.perihal,false),field('isi_ringkas','Isi ringkas','textarea',r.isi_ringkas),field('disposisi','Disposisi','text',r.disposisi),field('keterangan','Keterangan','textarea',r.keterangan),field('status','Status',['diterima','diproses','selesai','diarsipkan'].map(x=>[x,status6l4(x)]),r.status||'diterima',false)],async v=>{const file=$('content').querySelector('input[type=file]')?.files[0];if(file){const ext=({'image/jpeg':'jpg','image/png':'png','application/pdf':'pdf'})[file.type];if(!ext||file.size>5000000||!file.size)throw Error('Pilih JPG, PNG atau PDF maksimal 5 MB.');const path=crypto.randomUUID()+'.'+ext;await query(db.storage.from('lampiran-surat-masuk').upload(path,file,{contentType:file.type,upsert:false}));v.lampiran_path=path;}await save('surat_masuk',r,v);await open('Surat Masuk')},'Surat Masuk');const f=$('content').querySelector('form');const label=el('label','Lampiran foto / PDF (opsional, maksimal 5 MB)');const file=el('input');file.type='file';file.accept='image/jpeg,image/png,application/pdf';label.append(file);f.insertBefore(label,f.lastElementChild);if(r.lampiran_path){const box=el('div');btn('Buka lampiran',async()=>{const d=await query(db.storage.from('lampiran-surat-masuk').download(r.lampiran_path));unduh6c3(d,'Lampiran-'+r.id+'.'+r.lampiran_path.split('.').pop());},box);f.insertBefore(box,label);}}
const redaksi6c1={"UND": "Assalamu’alaikum Wr. Wb.\n\nDengan hormat, kami mengundang Bapak/Ibu untuk menghadiri kegiatan berikut:\n\nHari: [hari]\nTanggal: [tanggal]\nWaktu: [waktu]\nTempat: [tempat]\nAcara: [acara]\n\nDemikian undangan ini disampaikan. Atas kehadirannya kami ucapkan terima kasih.\n\nWassalamu’alaikum Wr. Wb.", "PEM": "Assalamu’alaikum Wr. Wb.\n\nDengan hormat, kami memberitahukan bahwa [isi pemberitahuan].\n\nDemikian pemberitahuan ini disampaikan. Terima kasih atas perhatian Bapak/Ibu.\n\nWassalamu’alaikum Wr. Wb.", "KET": "Yang bertanda tangan di bawah ini, Kepala TPQ, menerangkan bahwa:\n\nNama: [nama santri]\nNIS: [NIS]\nKelas: [kelas]\n\nKeterangan: [keterangan]\n\nSurat ini dibuat untuk [keperluan].", "AKT": "Yang bertanda tangan di bawah ini, Kepala TPQ, menerangkan bahwa:\n\nNama: [nama santri]\nNIS: [NIS]\nKelas: [kelas]\n\nBerdasarkan data administrasi, santri tersebut aktif mengikuti pembelajaran.\n\nSurat ini dibuat untuk [keperluan].", "LUL": "Yang bertanda tangan di bawah ini, Kepala TPQ, menerangkan bahwa:\n\nNama: [nama santri]\nNIS: [NIS]\nTahun kelulusan: [tahun]\n\nSantri tersebut dinyatakan lulus berdasarkan [dasar kelulusan].\n\nSurat ini dibuat untuk [keperluan].", "UMM": "Assalamu’alaikum Wr. Wb.\n\nDengan hormat, [isi surat].\n\nDemikian surat ini disampaikan. Terima kasih.\n\nWassalamu’alaikum Wr. Wb."};
async function draft(r={},template=null){const [templateResult,studentResult]=await Promise.allSettled([read('template_surat'),read('santri')]);if(templateResult.status==='rejected')throw templateResult.reason;if(studentResult.status==='rejected')throw studentResult.reason;const templates=templateResult.value.filter(x=>x.aktif),students=studentResult.value;editor(r.id?'Edit draf surat':'Buat draf surat',[field('template_id','Template',opts(templates,x=>x.nama),r.template_id||template?.id),field('tanggal_surat','Tanggal surat','date',r.tanggal_surat||today(),false),field('santri_id','Santri (opsional)',opts(students,x=>x.nama_lengkap+' | '+x.nis),r.santri_id),field('tujuan','Tujuan','text',r.tujuan),field('alamat_tujuan','Alamat tujuan','textarea',r.alamat_tujuan),field('lampiran','Lampiran (opsional)','text',r.lampiran),field('perihal','Perihal','text',r.perihal,false),field('judul','Judul surat','text',r.judul||template?.judul,false),field('isi_surat','Isi surat (lengkapi semua bagian sebelum terbit)','textarea',r.id?r.isi_surat:(template?.isi_template?.trim()||redaksi6c1[template?.kode]||''),false)],async v=>{const row=await save('surat_keluar',r,v);await preview(row)},'Surat Keluar');}
/* Paket 6C.5: format rincian kegiatan bersama untuk semua keluaran. */
function isiSurat6c4(text){
 const body=el('div');body.className='isi6c';let group=null;
 for(const line of String(text||'').replace(/\r\n?/g,'\n').split('\n')){
  const m=line.match(/^\s*(Hari|Tanggal|Waktu|Jam|Tempat|Acara|Agenda|Kegiatan|Lokasi)\s*:\s*(.*)$/i);
  if(m){if(!group){group=el('div');group.className='rincian6c4';body.append(group);}const row=el('div');row.className='baris6c4';row.append(el('span',m[1]),el('span',':'),el('span',m[2]));group.append(row);}
  else{group=null;const row=el('div',line);row.className='teks6c4';body.append(row);}
 }return body;
}
/* Paket 6C.3: keluaran A4, raster 300 dpi, tanpa screenshot layar. */
async function halamanSurat6c3(paper,mode='manual',approval=null){
 const W=2480,H=3508,S=300/96,M=180,R=W-M;let pages=[],c,ctx,y;
 function baru(){c=document.createElement('canvas');c.width=W;c.height=H;ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);ctx.fillStyle='#111';y=M;pages.push(c);}
 function font(size,bold=false,family='Georgia, serif'){ctx.font=(bold?'bold ':'')+Math.round(size*S)+'px '+family;}
 function lines(text,width){let out=[];for(const para of String(text).split('\n')){let line='';for(const word of para.split(/\s+/)){if(!word)continue;let trial=line?line+' '+word:word;if(ctx.measureText(trial).width<=width){line=trial;continue;}if(line)out.push(line);line='';for(const ch of word){if(ctx.measureText(line+ch).width>width&&line){out.push(line);line='';}line+=ch;}}out.push(line);}return out;}
 function block(text,{size=16,bold=false,align='left',left=M,right=R,gap=12,family='Georgia, serif',color='#111'}={}){font(size,bold,family);const ls=lines(text,right-left),lh=Math.round(size*S*1.45);for(const [idx,l] of ls.entries()){if(y+lh>H-M){baru();font(size,bold,family);}ctx.fillStyle=color;ctx.textAlign=align==='justify'?'left':align;ctx.textBaseline='top';const words=l.split(' ');if(align==='justify'&&idx<ls.length-1&&words.length>1){const extra=(right-left-words.reduce((sum,w)=>sum+ctx.measureText(w).width,0))/(words.length-1);let x=left;for(const w of words){ctx.fillText(w,x,y);x+=ctx.measureText(w).width+extra;}}else ctx.fillText(l,align==='right'?right:align==='center'?(left+right)/2:left,y);y+=lh;}y+=gap*S;}
 baru();const header=paper.querySelector('.kop6c'),img=header.querySelector('img');const logo=new Image();logo.src=img.src;await logo.decode();const lw=265,lh=lw*logo.naturalHeight/logo.naturalWidth;ctx.drawImage(logo,M,y,lw,lh);const top=y;const info=header.querySelector('div');const parts=info.innerText.split('\n').filter(x=>x.trim());parts.forEach((t,i)=>block(t,{size:i<2?19:14,bold:i<3,align:'right',left:M+lw+60,gap:0,family:'Arial, sans-serif',color:i<3?'#075525':'#222'}));y=Math.max(y,top+lh)+30;ctx.fillStyle='#075525';ctx.fillRect(M,y,R-M,5);ctx.fillRect(M,y+12,R-M,3);y+=65;
 function aligned(group,bold){font(16,bold);const rows=[...group.children].map(row=>[...row.children].map(x=>x.textContent));const labelWidth=Math.max(...rows.map(a=>ctx.measureText(a[0]).width))+18;const colon=M+labelWidth,value=colon+40,lh=Math.round(16*S*1.45);for(const a of rows){font(16,bold);const ls=lines(a[2],R-value);if(y+lh>H-M){baru();font(16,bold);}ctx.fillStyle='#111';ctx.textAlign='left';ctx.textBaseline='top';ctx.fillText(a[0],M,y);ctx.fillText(':',colon,y);for(const l of ls){if(y+lh>H-M){baru();font(16,bold);}ctx.fillStyle='#111';ctx.textAlign='left';ctx.textBaseline='top';ctx.fillText(l,value,y);y+=lh;}}}
 if(paper.classList.contains('form6h1')){
  const start=y, body=paper.querySelector('.body6h1'), rows=[...body.querySelectorAll('.ident6h1 .row6h1')], fees=[...body.querySelectorAll('.fees6h1 .row6h1')];
  const family='Arial, sans-serif', size=12, lh=49, colon=M+760, value=colon+35;
  font(size,false,family);
  const rowHeight=(r,right=R,v=value)=>Math.max(1,lines(r.children[2].textContent,right-v).length)*lh;
  const feeRight=R-390, feeValue=M+740;
  const feeHeight=fees.reduce((a,r)=>a+rowHeight(r,feeRight,feeValue),0);
  const notes=body.querySelector('.note6h1').textContent;
  const height=175+rows.reduce((a,r)=>a+rowHeight(r),0)+70+Math.max(472,feeHeight)+220+lines(notes,R-M).length*lh+55;
  const scale=Math.min(1,(H-M-start)/height);
  if(scale<0.72)throw Error('Isi formulir terlalu panjang untuk satu A4. Periksa panjang data.');
  ctx.save();ctx.translate(M,start);ctx.scale(scale,scale);ctx.translate(-M,-start);
  function txt(t,x,yy,b=false,align='left',sz=size){font(sz,b,family);ctx.fillStyle='#111';ctx.textAlign=align;ctx.textBaseline='top';ctx.fillText(t,x,yy);}
  function drawRow(r,right=R,v=value){const [a,b,d]=[...r.children].map(e=>e.textContent);const bold=r.classList.contains('total6h1');txt(a,M,y,bold);txt(':',v-35,y,bold);font(size,bold,family);const ls=lines(d,right-v);for(const l of ls){txt(l,v,y,bold);y+=lh;}}
  txt('FORMULIR PENDAFTARAN SANTRI BARU',(M+R)/2,y,true,'center',16);y+=65;
  txt(body.querySelector('.year6h1').textContent,(M+R)/2,y,true,'center');y+=55;
  txt(body.querySelector('.reg6h1').children[0].textContent,M,y,true);txt(body.querySelector('.reg6h1').children[1].textContent,R,y,true,'right');y+=55;
  for(const r of rows)drawRow(r);
  y+=20;txt('Rincian Biaya Pendaftaran',M,y,true);y+=50;
  const fy=y;for(const r of fees)drawRow(r,feeRight,feeValue);
  const fw=354,fh=472,fx=R-fw;const im=body.querySelector('.foto6h img');ctx.strokeStyle='#555';ctx.lineWidth=2;ctx.strokeRect(fx,fy,fw,fh);if(im){await im.decode();ctx.drawImage(im,fx,fy,fw,fh);}else txt('Foto 3 × 4',fx+fw/2,fy+fh/2-20,false,'center');
  y=Math.max(y,fy+fh)+25;
  const signs=body.querySelectorAll('.signs6h1 > div');if(mode!=='kosong'){for(let i=0;i<2;i++){const x=M+(R-M)*(i?0.76:0.24);txt(signs[i].children[0].textContent,x,y,true,'center');txt(signs[i].children[1].textContent,x,y+145,false,'center');}y+=205;}
  font(size,false,family);for(const l of lines(notes,R-M)){txt(l,M,y);y+=lh;}txt(body.querySelector('.start6h1').textContent,M,y);ctx.restore();return pages;
 }
 for(const n of paper.children){if(n===header)continue;if(n.matches('.foto6h')){if(y+500>H-M)baru();const im=n.querySelector('img');const fw=354,fh=472,x=R-fw;ctx.strokeStyle='#555';ctx.lineWidth=2;ctx.strokeRect(x,y,fw,fh);if(im){await im.decode();ctx.drawImage(im,x,y,fw,fh);}else{font(14);ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('Foto 3 × 4',x+fw/2,y+fh/2);}y+=fh+25;continue;}if(n.matches('.batal6l4')){block(n.textContent,{bold:true,align:'center',color:'#a00000',size:22});continue;}if(n.matches('.judul6h')){block(n.textContent,{bold:true,align:'center',size:18,gap:8});continue;}if(n.matches('.meta6c5')){aligned(n,false);y+=12*S;}else if(n.matches('.sign6c')){if(mode==='kosong')continue;if(mode==='elektronik'){
  if(!approval)throw Error('QR belum disetujui.');
  // WS.13F.5A.6G.4K.2 — format surat saja; identitas berasal dari surat dan registrasi asli.
  const a=[...n.children].map(x=>x.textContent.trim());
  const jabatan=a[1]||'Kepala TPQ';
  const nama=(a[2]||'').replace(/^Ustad(?=\s+Zaki Apriyanto\s*$)/i,'Ust');
  const qr=ws14hLetterQR6g4k2(approval.token,logo);
  const size=qr.width,center=(W/2+R)/2;
  const foot=[
   'Keterangan verifikasi dokumen',
   'Persetujuan elektronik internal oleh '+approval.nama+' | '+ws14hDate(approval.waktu),
   'Kode: '+approval.token.slice(-8).toUpperCase()+'. Pindai QR untuk memeriksa registrasi.',
   'Nama di atas adalah penandatangan sesuai surat, bukan bukti persetujuan pribadi. Bukan TTE tersertifikasi.'
  ];
  // Ukur tinggi dengan font yang sama sebelum menggambar; sisakan ruang footer pada halaman akhir.
  const footerSize=10,footerLh=Math.round(footerSize*S*1.45);
  const footLines=foot.map((t,i)=>{font(footerSize,i===0,'Arial, sans-serif');return lines(t,R-M);});
  const footH=footLines.reduce((sum,ls)=>sum+ls.length*footerLh,0)+42;
  const footY=H-M-footH;
  font(16);const titleH=lines(jabatan,R-W/2).length*Math.round(16*S*1.45);
  font(16,true);const nameH=lines(nama,R-W/2).length*Math.round(16*S*1.45);
  if(y+titleH+size+nameH+75>footY)baru();
  if(y+titleH+size+nameH+75>footY)throw Error('Bagian pengesahan terlalu panjang.');
  block(jabatan,{align:'center',left:W/2,gap:5});
  ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(qr,Math.round(center-size/2),Math.round(y));ctx.restore();y+=size+15;
  block(nama,{align:'center',left:W/2,bold:true,gap:0});
  // Footer diletakkan setelah isi surat dan QR, bukan di area pengesahan.
  const endY=y;y=footY;ctx.fillStyle='#a8b2aa';ctx.fillRect(M,y,R-M,2);y+=20;
  for(let i=0;i<foot.length;i++)block(foot[i],{size:footerSize,bold:i===0,family:'Arial, sans-serif',gap:0,color:'#414b43'});
  y=endY;continue;
 }const a=[...n.children].map(x=>x.textContent);if(y+420>H-M)baru();block(a[0],{align:'center',left:W/2,gap:0});block(a[1],{align:'center',left:W/2,gap:55});block(a[2],{align:'center',left:W/2,bold:true});}else if(n.matches('.isi6c')){for(const part of n.children){if(part.matches('.rincian6c4'))aligned(part,true);else block(part.textContent,{gap:0,align:'justify'});}y+=22*S;}else block(n.textContent,{gap:12});}
 if(paper.querySelector('.batal6l4'))for(const page of pages){const c=page.getContext('2d');c.save();c.fillStyle='#a00000';c.font='bold 44px Arial';c.textAlign='center';c.textBaseline='bottom';c.fillText('DIBATALKAN',W/2,H-55);c.restore();}
 return pages;
}
function blobJpg6c3(c){return new Promise((ok,no)=>c.toBlob(b=>b?ok(b):no(Error('Gagal membuat JPG')),'image/jpeg',0.94));}
function unduh6c3(blob,name){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);}
async function pdfSurat6c3(pages){const enc=new TextEncoder(),chunks=[],offset=[0];let pos=0;function add(x){const b=typeof x==='string'?enc.encode(x):x;chunks.push(b);pos+=b.length;}function obj(id,body){offset[id]=pos;add(id+' 0 obj\n');add(body);add('\nendobj\n');}add('%PDF-1.4\n');obj(1,'<< /Type /Catalog /Pages 2 0 R >>');obj(2,'<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.map((_,i)=>(3+i*3)+' 0 R').join(' ')+'] >>');for(let i=0;i<pages.length;i++){const id=3+i*3,b=new Uint8Array(await (await blobJpg6c3(pages[i])).arrayBuffer());obj(id,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 '+(id+1)+' 0 R >> >> /Contents '+(id+2)+' 0 R >>');offset[id+1]=pos;add((id+1)+' 0 obj\n<< /Type /XObject /Subtype /Image /Width 2480 /Height 3508 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+b.length+' >>\nstream\n');add(b);add('\nendstream\nendobj\n');const stream='q 595.28 0 0 841.89 0 0 cm /Im0 Do Q\n';obj(id+2,'<< /Length '+stream.length+' >>\nstream\n'+stream+'endstream');}const start=pos;add('xref\n0 '+offset.length+'\n0000000000 65535 f \n');for(let i=1;i<offset.length;i++)add(String(offset[i]).padStart(10,'0')+' 00000 n \n');add('trailer\n<< /Size '+offset.length+' /Root 1 0 R >>\nstartxref\n'+start+'\n%%EOF\n');return new Blob(chunks,{type:'application/pdf'});}
/* WS.13F.5A.6G.4J — prepared A4 print view, no window.open or additional registration. */
async function afLetterPrintPreview6g4j(pages,name,valid){
 if(!pages.length||!valid())throw Error('Dokumen tidak tersedia.');
 if(document.getElementById('afLetterPrint6g4j'))throw Error('Tutup pratinjau cetak sebelumnya.');
 const root=el('div');root.id='afLetterPrint6g4j';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-labelledby','afLetterPrintTitle6g4j');
 const controls=el('div');controls.className='afLetterPrintControls6g4j';
 const title=el('h2','Pratinjau Cetak');title.id='afLetterPrintTitle6g4j';
 const note=el('p','Dokumen siap dicetak • '+pages.length+' halaman A4. Jika perangkat tidak membuka layanan cetak, gunakan Simpan PDF.');
 const actions=el('div');actions.className='afLetterPrintActions6g4j';
 const close=el('button','Kembali'),print=el('button','Cetak Sekarang'),pdf=el('button','Simpan PDF');
 for(const b of [close,print,pdf])b.type='button';actions.append(close,pdf,print);controls.append(title,note,actions);
 const sheets=el('div');sheets.className='afLetterPrintSheets6g4j';
 for(let i=0;i<pages.length;i++){const image=el('img');image.alt='Halaman '+(i+1);image.src=pages[i].toDataURL('image/jpeg',0.94);sheets.append(image);}
 await Promise.all([...sheets.children].map(im=>im.decode()));
 if(!valid())throw Error('Dokumen berubah. Buka kembali.');
 root.append(controls,sheets);
 const previous=document.activeElement,priorInert=new Map();let closed=false,printing=false,saving=false;
 const css=el('style',`
 #afLetterPrint6g4j{position:fixed;inset:0;z-index:2147483000;background:#e8eee5;color:#143d2c;display:flex;flex-direction:column;min-height:0;font:15px/1.4 system-ui,sans-serif}
 #afLetterPrint6g4j .afLetterPrintControls6g4j{flex:0 0 auto;background:#fffdf3;padding:clamp(8px,2vw,18px);border-bottom:2px solid #c6a54d;box-shadow:0 2px 8px #0002}
 #afLetterPrint6g4j h2{margin:0;color:#095735;font-size:clamp(17px,3vw,24px)}
 #afLetterPrint6g4j p{margin:5px 0 8px;font-size:clamp(11px,2.4vw,14px)}
 #afLetterPrint6g4j .afLetterPrintActions6g4j{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
 #afLetterPrint6g4j button{width:100%;min-width:0;min-height:42px;padding:7px 4px;background:#075b36;color:white;border:0;border-radius:9px;font:600 clamp(12px,2.5vw,15px)/1.2 system-ui,sans-serif;white-space:normal}
 #afLetterPrint6g4j button:first-child{background:#e5eee8;color:#095735}
 #afLetterPrint6g4j button:disabled{opacity:.55}
 #afLetterPrint6g4j .afLetterPrintSheets6g4j{flex:1 1 0;min-height:0;overflow:auto;overscroll-behavior:contain;padding:10px;box-sizing:border-box}
 #afLetterPrint6g4j .afLetterPrintSheets6g4j img{display:block;width:min(100%,210mm);height:auto;margin:0 auto 10px;background:white;box-shadow:0 2px 10px #0002}
 @page afLetterPage6g4j{size:A4 portrait;margin:0}
 @media print{
  html:has(body.afLetterPrinting6g4j),body.afLetterPrinting6g4j{display:block!important;position:static!important;overflow:visible!important;height:auto!important;min-height:0!important;max-height:none!important;width:auto!important;min-width:0!important;max-width:none!important;margin:0!important;padding:0!important;background:#fff!important;box-shadow:none!important;border:0!important;}
  body.afLetterPrinting6g4j > :not(#afLetterPrint6g4j){display:none!important}
  body.afLetterPrinting6g4j #afLetterPrint6g4j,body.afLetterPrinting6g4j #afLetterPrint6g4j .afLetterPrintSheets6g4j{display:block!important;position:static!important;inset:auto!important;overflow:visible!important;height:auto!important;min-height:0!important;max-height:none!important;width:auto!important;max-width:none!important;margin:0!important;padding:0!important;border:0!important;background:white!important;box-shadow:none!important;}
  body.afLetterPrinting6g4j #afLetterPrint6g4j{page:afLetterPage6g4j}
  body.afLetterPrinting6g4j #afLetterPrint6g4j .afLetterPrintControls6g4j{display:none!important}
  body.afLetterPrinting6g4j #afLetterPrint6g4j .afLetterPrintSheets6g4j img{display:block!important;position:static!important;box-sizing:border-box!important;width:209.9mm!important;height:296.8mm!important;max-width:none!important;max-height:none!important;margin:0!important;padding:0!important;border:0!important;box-shadow:none!important;break-inside:avoid;page-break-inside:avoid;break-after:page;page-break-after:always;}
  body.afLetterPrinting6g4j #afLetterPrint6g4j .afLetterPrintSheets6g4j img:last-child{break-after:auto;page-break-after:auto}
 }
 `);
 function makeInert(){for(const node of document.body.children){if(node===root||node.matches('script,style,link'))continue;if(!priorInert.has(node))priorInert.set(node,node.inert);node.inert=true;}}
 function dispose(){if(closed)return;closed=true;observer.disconnect();document.removeEventListener('keydown',keys,true);window.removeEventListener('pagehide',dispose);document.body.classList.remove('afLetterPrinting6g4j');root.remove();css.remove();for(const [node,state] of priorInert)node.inert=state;if(previous?.isConnected&&!previous.disabled)previous.focus({preventScroll:true});}
 function keys(e){if(e.key==='Escape'){e.preventDefault();dispose();}else if(e.key==='Tab'){const b=[close,pdf,print].filter(x=>!x.disabled),i=b.indexOf(document.activeElement);if(i<0||(!e.shiftKey&&i===b.length-1)||(e.shiftKey&&i===0)){e.preventDefault();(e.shiftKey?b[b.length-1]:b[0])?.focus();}}}
 const observer=new MutationObserver(()=>{if(!valid()){dispose();return;}makeInert();});
 close.onclick=dispose;
 print.onclick=()=>{if(closed||printing||!valid())return;printing=true;try{afLetterNativePrint6g4j();}catch(e){note.textContent='Layanan cetak tidak dapat dibuka. Gunakan Simpan PDF.';}finally{printing=false;}};
 pdf.onclick=async()=>{if(closed||saving||!valid())return;saving=true;pdf.disabled=true;try{const blob=await pdfSurat6c3(pages);if(!closed&&valid())unduh6c3(blob,name+'.pdf');}catch(e){if(!closed)note.textContent='PDF gagal dibuat. '+e.message;}finally{saving=false;pdf.disabled=false;}};
 document.head.append(css);document.body.append(root);document.body.classList.add('afLetterPrinting6g4j');makeInert();
 observer.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});document.addEventListener('keydown',keys,true);window.addEventListener('pagehide',dispose,{once:true});close.focus();
}

function keluaranSurat6c3(paper,r){
 const name=(r.prefix||'Surat')+'-'+String(r.nomor_surat).replace(/[^a-z0-9-]/gi,'-');
 const meta=(!paper.classList.contains('form6h1')&&r.id&&r.nomor_surat&&['diterbitkan','diarsipkan'].includes(r.status))
 ?ws14hMeta('SURAT',r,['id','nomor_surat','status','isi_surat','tanggal_surat','perihal','tujuan','alamat_tujuan','nama_penandatangan','jabatan_penandatangan']):{allow:false};
 const owner=profile;
 async function choose(){const mode=await ws14hChoose(document,meta);if(mode&&(profile!==owner||!paper.isConnected))throw Error('Dokumen berubah. Buka kembali.');return mode;}
 async function pages(mode){const a=mode==='elektronik'?await ws14hIssue(meta,paper,owner):null;return halamanSurat6c3(paper,mode,a);}
 btn('Cetak kertas',async()=>{
  const mode=await choose();if(!mode)return;
  const rendered=await pages(mode);
  if(profile!==owner||!paper.isConnected)throw Error('Dokumen berubah. Buka kembali.');
  await afLetterPrintPreview6g4j(rendered,name,()=>profile===owner&&paper.isConnected&&!$('app').hidden);
 });
 btn('Simpan PDF',async()=>{const mode=await choose();if(mode)unduh6c3(await pdfSurat6c3(await pages(mode)),name+'.pdf');});
 btn('Unduh JPG',async()=>{const mode=await choose();if(!mode)return;const a=await pages(mode);if(a.length===1){unduh6c3(await blobJpg6c3(a[0]),name+'.jpg');return;}const area=el('div');area.append(el('p','Surat terdiri dari '+a.length+' halaman. Unduh setiap halaman:'));for(let i=0;i<a.length;i++){const b=await blobJpg6c3(a[i]);btn('JPG halaman '+(i+1),()=>unduh6c3(b,name+'-'+(i+1)+'.jpg'),area);} $('content').prepend(area);});
}

window.keluaranDokumen6h=keluaranSurat6c3;
async function preview(r){const [p,s]=await Promise.all([get('pengaturan_tpq',1),get('pengaturan_surat',1)]);page('Pratinjau Surat');const kop=r.identitas_kop||p;const area=$('content');const paper=el('article');paper.className='surat6c af-letter-preview6g3a';const header=el('div');header.className='kop6c';header.append(...window.isiKopAlfalah(kop));const meta=el('div');meta.className='meta6c5';for(const [label,value] of [['Nomor',r.nomor_surat||'Belum diterbitkan'],['Lampiran',r.lampiran||'-'],['Perihal',r.perihal]]){const row=el('div');row.className='baris6c4';row.append(el('span',label),el('span',':'),el('span',value));meta.append(row);}paper.append(header);if(r.status==='dibatalkan'){const mark=el('div','DIBATALKAN');mark.className='batal6l4';paper.append(mark,el('p','Alasan pembatalan: '+(r.alasan_pembatalan||'—')));}paper.append(meta);if(r.tujuan)paper.append(el('p','Kepada Yth. '+r.tujuan));if(r.alamat_tujuan)paper.append(el('p',r.alamat_tujuan));paper.append(isiSurat6c4(r.isi_surat));const sign=el('div');sign.className='sign6c';sign.append(el('div',(r.tempat_terbit||s.tempat_terbit||'')+', '+tanggal4b(r.tanggal_surat)),el('div',r.jabatan_penandatangan||s.jabatan_penandatangan||'Kepala TPQ'),el('div',r.nama_penandatangan||s.nama_penandatangan||p.nama_kepala_tpq||'........................'));paper.append(sign);area.append(paper);if(r.status==='draft'){btn('Edit draf',()=>draft(r));btn('Terbitkan surat',async()=>{if(/\[[^\]\n]+\]/.test(r.isi_surat||'')){msg('Lengkapi bagian dalam tanda kurung siku sebelum menerbitkan surat.');return;}if(!await alfalahConfirm('Apakah Anda yakin ingin menerbitkan surat dan mengambil nomor surat resmi?',{title:'Konfirmasi Penerbitan Surat',detail:'Surat tidak dapat diedit setelah diterbitkan.',ok:'Terbitkan'}))return;await rpc('terbitkan_surat',{p_surat_id:r.id});await preview(await get('surat_keluar',r.id));});}else if(r.status==='diterbitkan'){btn('Arsipkan surat',async()=>{if(!await alfalahConfirm('Apakah Anda yakin ingin mengarsipkan surat ini?',{title:'Konfirmasi Arsip Surat',ok:'Arsipkan'}))return;await rpc('arsipkan_surat_6c',{p_id:r.id});await open('Arsip Surat');});}if(['diterbitkan','diarsipkan'].includes(r.status)&&r.nomor_surat)btn('Batalkan surat',async()=>{const owner=profile;const alasan=await alfalahCancelLetter6g4m(r.nomor_surat);if(alasan===null)return;if(!owner||profile!==owner||owner.role!=='admin'||owner.disetujui!==true||!paper.isConnected||$('app').hidden||ws14k7cRecovery.active)throw Error('Sesi atau surat berubah. Buka kembali surat.');await rpc('batalkan_surat_6l4',{p_id:r.id,p_alasan:alasan});await preview(await get('surat_keluar',r.id));});if(['diterbitkan','diarsipkan','dibatalkan'].includes(r.status)&&r.nomor_surat)keluaranSurat6c3(paper,r);back('Surat Keluar');}
async function settings(){const r=await get('pengaturan_surat',1);editor('Pengaturan nomor surat',[field('kode_lembaga','Kode lembaga','text',r.kode_lembaga,false),field('format_nomor','Format nomor (token nomor, kode, lembaga, bulan, tahun)','text',r.format_nomor,false),field('tempat_terbit','Tempat terbit','text',r.tempat_terbit,false),field('nama_penandatangan','Nama penandatangan','text',r.nama_penandatangan),field('jabatan_penandatangan','Jabatan','text',r.jabatan_penandatangan,false)],async v=>{if(!v.format_nomor.includes('{nomor}')||!v.format_nomor.includes('{tahun}')||/\{(?!nomor\}|kode\}|lembaga\}|bulan\}|tahun\})/.test(v.format_nomor))throw Error('Format wajib memuat {nomor} dan {tahun}, gunakan token yang tersedia.');await save('pengaturan_surat',r,v);await open('Template Surat')},'Template Surat');}
async function open(n){page(n);const token=serial;btn('Kembali ke menu',()=>$('actions').scrollIntoView({block:'start'}));btn('Muat ulang',()=>open(n));const waiting=el('p','Memuat '+n+'…');waiting.setAttribute('role','status');$('content').append(waiting);try{if(n==='Buat Surat'){const rows=(await read('template_surat')).filter(r=>r.aktif);if(token!==serial||$('heading').textContent!==n)return;for(const r of rows)btn(r.nama,()=>draft({},r),$('content'));btn('Surat tanpa template',()=>draft(),$('content'));return;}if(n==='Template Surat'){btn('Pengaturan nomor surat',settings);const rows=await read('template_surat');if(token!==serial||$('heading').textContent!==n)return;listing(rows,[['kode','Kode'],['nama','Nama'],['judul','Judul'],['aktif','Aktif']],(r,p)=>btn('Edit',()=>editor('Edit template',[field('nama','Nama','text',r.nama,false),field('judul','Judul','text',r.judul,false),field('isi_template','Isi template','textarea',r.isi_template),field('aktif','Aktif',[['true','Ya'],['false','Tidak']],String(r.aktif),false)],async v=>{v.aktif=v.aktif==='true';await save('template_surat',r,v);await open(n)},n),p));return;}if(n==='Surat Masuk'){btn('Catat surat masuk',()=>incoming());const rows=await readRowsWS14C('surat_masuk','*',q=>q,[['id',false]]);if(token!==serial||$('heading').textContent!==n)return;listing(rows,[['nomor_agenda','Agenda'],['nomor_surat','Nomor'],['pengirim','Pengirim'],['perihal','Perihal'],['status','Status']],(r,p)=>btn('Detail / Edit',()=>incoming(r),p));return;}if(n==='Surat Keluar')btn('Buat surat',()=>open('Buat Surat'));const rows=await readRowsWS14C('surat_keluar','*',q=>n==='Arsip Surat'?q.in('status',['diarsipkan','dibatalkan']):q,[['id',false]]);if(token!==serial||$('heading').textContent!==n)return;listing(rows,[['nomor_surat','Nomor'],['tanggal_surat','Tanggal'],['tujuan','Tujuan'],['perihal','Perihal'],['status','Status']],(r,p)=>btn('Buka',()=>preview(r),p));if(n==='Arsip Surat'){const masuk=await readRowsWS14C('surat_masuk','*',q=>q.eq('status','diarsipkan'));if(token!==serial||$('heading').textContent!==n)return;$('content').append(el('h3','Arsip surat masuk'));listing(masuk,[['nomor_surat','Nomor'],['pengirim','Pengirim'],['perihal','Perihal']],(r,p)=>btn('Buka',()=>incoming(r),p));}}finally{waiting.remove();}}
$('menu').addEventListener('click',e=>{const b=e.target.closest('button[data-menu6b]');if(!b||!names.includes(b.dataset.menu6b))return;e.preventDefault();e.stopImmediatePropagation();msg('');wsNav11.run(()=>open(b.dataset.menu6b)).catch(e=>msg(e.message));},true);
function version(){const p=$('actions').querySelector('p');if(p&&p.textContent.includes('Paket 6B'))p.textContent='EBOOK ALFALAH • FINAL 1.0';}new MutationObserver(version).observe($('actions'),{childList:true,subtree:true,characterData:true});version();
document.head.append(el('style','.aksi6l4 button{white-space:nowrap;overflow-wrap:normal;word-break:normal;min-width:max-content}.meta6c5 .baris6c4 span:first-child{white-space:nowrap;word-break:normal;overflow-wrap:normal;min-width:5em}.batal6l4{color:#a00000;font-weight:bold;text-align:center;font-size:22px}.surat6c{background:white;color:#111;padding:20px;max-width:794px;margin:auto;font:16px/1.6 Georgia,serif;overflow-wrap:anywhere}.kop6c{display:flex;align-items:center;justify-content:space-between;gap:15px;width:100%;padding:0 0 10px;margin-bottom:18px;border-bottom:4px double #075525;box-sizing:border-box;font-family:system-ui,sans-serif}.kop6c img{width:85px;height:auto;flex-shrink:0}.kop6c div{flex:1;text-align:right;font-size:11pt;line-height:1.4;color:#222}.kop6c b{font-size:14pt;color:#075525}.kop6c strong{font-size:11pt;color:#075525}@media screen and (max-width:600px){.kop6c{gap:8px}.kop6c img{width:55px}.kop6c div,.kop6c strong{font-size:10px}.kop6c b{font-size:12px}}.surat6c h3{text-align:center}.isi6c{white-space:pre-wrap;margin:24px 0}.rincian6c4{display:table;font-weight:bold;max-width:100%;white-space:normal}.baris6c4{display:table-row}.baris6c4 span{display:table-cell;vertical-align:top}.baris6c4 span:first-child{padding-right:8px;white-space:nowrap}.baris6c4 span:nth-child(2){padding-right:8px}.meta6c5{display:table;max-width:100%;line-height:1.45;margin-bottom:12px}.teks6c4{min-height:1.6em;text-align:justify;text-align-last:left;white-space:normal}.sign6c{text-align:center;margin-left:auto;width:250px;max-width:100%}.sign6c div:last-child{margin-top:60px;font-weight:bold}'));
})();

/* PAKET 6D.4 — Penyempurnaan formulir calon santri */
(function(){
 const allowed=()=>profile?.role==='admin'&&profile.disetujui===true&&!$('app').hidden;
 const groups=[['Identitas calon santri',[['nama_lengkap','Nama lengkap'],['nik','NIK'],['tempat_lahir','Tempat lahir'],['tanggal_lahir','Tanggal lahir','date'],['jenis_kelamin','Jenis kelamin',['Laki-laki','Perempuan']],['anak_ke','Anak ke','number'],['status_dalam_keluarga','Status dalam keluarga',['Anak Kandung','Anak Tiri','Anak Angkat','Lainnya']],['alamat','Alamat','textarea'],['desa','Desa'],['kecamatan','Kecamatan'],['kabupaten','Kabupaten'],['asal_tpq','Asal TPQ']]],['Identitas orang tua',[['nama_ayah','Nama ayah'],['pekerjaan_ayah','Pekerjaan ayah'],['nama_ibu','Nama ibu'],['pekerjaan_ibu','Pekerjaan ibu'],['alamat_orang_tua','Alamat orang tua','textarea'],['desa_orang_tua','Desa'],['kecamatan_orang_tua','Kecamatan'],['kabupaten_orang_tua','Kabupaten']]],['Identitas wali',[['nama_wali','Nama wali'],['pekerjaan_wali','Pekerjaan wali'],['no_hp_wali','Nomor HP wali','tel'],['alamat_wali','Alamat wali','textarea'],['desa_wali','Desa'],['kecamatan_wali','Kecamatan'],['kabupaten_wali','Kabupaten']]]];
 function page(title){if(!allowed())throw Error('Akses ditolak');$('heading').textContent=title;$('tools').replaceChildren();$('content').replaceChildren();btn('Kembali ke menu',()=>$('actions').scrollIntoView({block:'start'}));$('panel').scrollIntoView({block:'start'});}
 async function showStoredPhoto(path,img,info,valid=()=>true){
   if(!path)return;
   const {data,error}=await db.storage.from('foto-pendaftar').createSignedUrl(path,300);
   if(error)throw Error('Foto tersimpan tidak dapat dimuat: '+error.message);
   if(!allowed()||!img.isConnected||!valid())return;
   img.onerror=()=>{img.hidden=true;img.style.display='none';info.textContent='Foto gagal ditampilkan. Muat ulang detail.';};
   img.src=data.signedUrl;img.hidden=false;img.style.display='block';
 }
 function tanggal6h4(value){
 if(value==null||value==='')return '';
 const m=String(value).match(/^(\d{4})-(\d{2})-(\d{2})$/);if(!m)return String(value);
 const bulan=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
 return bulan[Number(m[2])-1]?Number(m[3])+' '+bulan[Number(m[2])-1]+' '+m[1]:String(value);
 }
 function terbilang6h4(value){
 const n=Number(value);if(!Number.isSafeInteger(n)||n<0)return '—';
 const kecil=['','satu','dua','tiga','empat','lima','enam','tujuh','delapan','sembilan','sepuluh','sebelas'];
 function baca(x){if(x<12)return kecil[x];if(x<20)return baca(x-10)+' belas';if(x<100)return baca(Math.floor(x/10))+' puluh '+baca(x%10);if(x<200)return 'seratus '+baca(x-100);if(x<1000)return baca(Math.floor(x/100))+' ratus '+baca(x%100);if(x<2000)return 'seribu '+baca(x-1000);for(const [b,l] of [[1e15,'kuadriliun'],[1e12,'triliun'],[1e9,'miliar'],[1e6,'juta'],[1000,'ribu']])if(x>=b)return baca(Math.floor(x/b))+' '+l+' '+baca(x%b);return '';}
 const t=(n===0?'nol':baca(n)).trim().replace(/\s+/g,' ')+' rupiah';return t[0].toUpperCase()+t.slice(1);
 }
 async function dokumen6h(title,number,sections,back,photo=null,blank=false){
 const p=await query(db.from('pengaturan_tpq').select('*').eq('id',1).single());
 if(!allowed())return;let image=null;
 if(photo){const {data,error}=await db.storage.from('foto-pendaftar').createSignedUrl(photo,300);if(error)throw Error(error.message);image=el('img');image.src=data.signedUrl;await image.decode();}
 if(!allowed())return;page('Pratinjau '+title);btn('Kembali',back);const paper=el('article');paper.className='surat6c';const header=el('div');header.className='kop6c';header.append(...window.isiKopAlfalah(p));paper.append(header);const h=el('h3',title.toUpperCase());h.className='judul6h';paper.append(h);
 if(title==='Formulir Pendaftaran'){const box=el('div');box.className='foto6h';if(image){image.style.cssText='width:30mm;height:40mm;object-fit:cover';box.append(image);}else box.append(el('span','Foto 3 × 4'));paper.append(box);}
 for(const [label,fields] of sections){const heading=el('h4',label);heading.className='judul6h';paper.append(heading);const meta=el('div');meta.className='meta6c5';for(const [k,v] of fields){const row=el('div');row.className='baris6c4';row.append(el('span',k),el('span',':'),el('span',v==null||v===''?(blank?'................................':'—'):String(v)));if(['Total','Sisa','Total diterima'].includes(k))row.style.fontWeight='bold';meta.append(row);}paper.append(meta);}
 const sign=el('div');sign.className='sign6c';sign.append(el('div','Kendayakan, '+(blank?'........................':tanggal6h4(today()))),el('div',title==='Formulir Pendaftaran'?'Orang tua / wali':'Petugas Administrasi'),el('div',title==='Formulir Pendaftaran'?'........................':profile.nama_lengkap||'........................'));paper.append(sign);$('content').append(paper);window.keluaranDokumen6h(paper,{prefix:title.replaceAll(' ','-'),nomor_surat:number||'Kosong'});
 }
 async function cetakForm6h(r,years,classes,back){
 const blank=!r,x=r||{},[p,fees,student]=await Promise.all([query(db.from('pengaturan_tpq').select('*').eq('id',1).single()),blank?readRowsWS14C('pengaturan_biaya_pendaftaran','nama,nominal',q=>q.eq('aktif',true),[['urutan',true]]):readRowsWS14C('rincian_biaya_pendaftaran','nama_biaya,jumlah,nominal,total',q=>q.eq('pendaftaran_id',r.id)),x.santri_id?query(db.from('santri').select('nis,tanggal_masuk').eq('id',x.santri_id).single()):Promise.resolve(null)]);
 let image=null;if(x.foto_path){const {data,error}=await db.storage.from('foto-pendaftar').createSignedUrl(x.foto_path,300);if(error)throw Error(error.message);image=el('img');image.src=data.signedUrl;await image.decode();}if(!allowed())return;
 page('Pratinjau Formulir Pendaftaran');btn('Kembali',back);const paper=el('article');paper.className='surat6c form6h1';const header=el('div');header.className='kop6c';header.append(...window.isiKopAlfalah(p));paper.append(header);
 const body=el('div');body.className='body6h1';const title=el('h3','FORMULIR PENDAFTARAN SANTRI BARU');const year=el('div','TAHUN PELAJARAN '+(years.find(y=>String(y.id)===String(x.tahun_ajaran_id))?.nama||'........................'));year.className='year6h1';const reg=el('div');reg.className='reg6h1';reg.append(el('span','No. Pendaftaran : '+(x.nomor_pendaftaran||'................')),el('span','Tanggal : '+(tanggal6h4(x.tanggal_pendaftaran)||'................')));body.append(title,year,reg);
 const ident=el('div');ident.className='ident6h1';const dots='........................................................................';const val=v=>v==null||v===''?(blank?dots:'—'):String(v);const join=(...v)=>v.filter(z=>z!=null&&z!=='').join(', ');const address=(suffix='')=>join(x['alamat'+suffix],x['desa'+suffix],x['kecamatan'+suffix],x['kabupaten'+suffix]);
 function row(parent,label,v,total=false){const d=el('div');d.className='row6h1'+(total?' total6h1':'');d.append(el('span',label),el('span',':'),el('span',val(v)));parent.append(d);}
 const fields=[['Nama lengkap',x.nama_lengkap],['Nomor Induk Santri',student?.nis],['NIK',x.nik],['Jenis kelamin',blank?'Laki-laki / Perempuan':x.jenis_kelamin],['Tempat / tanggal lahir',join(x.tempat_lahir,tanggal6h4(x.tanggal_lahir))],['Alamat santri',address()],['Anak ke',x.anak_ke],['Status dalam keluarga',x.status_dalam_keluarga],['Kelas masuk / rencana',classes.find(y=>String(y.id)===String(x.kelas_id))?.nama_kelas],['Asal TPQ',x.asal_tpq],['Nama ayah',x.nama_ayah],['Nama ibu',x.nama_ibu],['Alamat orang tua',address('_orang_tua')],['Pekerjaan ayah',x.pekerjaan_ayah],['Pekerjaan ibu',x.pekerjaan_ibu],['Nama wali',x.nama_wali],['Alamat wali',address('_wali')],['Pekerjaan wali',x.pekerjaan_wali],['Nomor HP wali',x.no_hp_wali]];fields.forEach(([k,v],i)=>row(ident,(i+1)+'. '+k,v));body.append(ident);
 const bottom=el('div');bottom.className='bottom6h1';const feeBox=el('div');feeBox.append(el('strong','Rincian Biaya Pendaftaran'));const feeRows=el('div');feeRows.className='fees6h1';for(const f of fees)row(feeRows,f.nama_biaya||f.nama,blank?rupiah(f.nominal):rupiah(f.total)+(f.jumlah>1?' ('+f.jumlah+' unit)':''));row(feeRows,blank?'Total tarif awal':'Total biaya',rupiah(fees.reduce((a,f)=>a+Number(blank?f.nominal:f.total),0)),true);feeBox.append(feeRows);const photo=el('div');photo.className='foto6h';if(image)photo.append(image);else photo.append(el('span','Foto 3 × 4'));bottom.append(feeBox,photo);body.append(bottom);
 const signs=el('div');signs.className='signs6h1';for(const label of ['Penerima Pendaftaran','Wali Santri Pendaftar']){const d=el('div');d.append(el('strong',label),el('span','(....................................)'));signs.append(d);}body.append(signs);const note=el('div','Keterangan: '+(x.catatan||'........................................................'));note.className='note6h1';const start=el('div','Mulai masuk tanggal: '+(tanggal6h4(student?.tanggal_masuk)||'................................'));start.className='start6h1';body.append(note,start);paper.append(body);$('content').append(paper);window.keluaranDokumen6h(paper,{prefix:'Formulir-Pendaftaran',nomor_surat:x.nomor_pendaftaran||'Kosong'});
 }
 const sortedClasses=rows=>rows.slice().sort((a,b)=>String(a.nama_kelas).localeCompare(String(b.nama_kelas),'id',{numeric:true}));
 async function form(existing=null){const editing=!!existing;const title=editing?'Edit Calon Santri':'Formulir Pendaftaran';page(title);const area=$('content');area.append(el('p','Memuat pilihan tahun ajaran dan kelas...'));const [years,classes]=await Promise.all([read('tahun_ajaran'),read('kelas')]);if(!allowed()||$('heading').textContent!==title)return;area.replaceChildren();if(!editing)btn('Cetak formulir kosong',()=>{if([...f.elements].some(i=>i.name==='nama_lengkap'&&i.value.trim())&&!confirm('Buka formulir kosong? Isian belum disimpan akan hilang.'))return;return cetakForm6h(null,years,classes,form);});const f=el('form');f.append(el('p',editing?existing.nomor_pendaftaran:'Nomor pendaftaran dibuat otomatis setelah data disimpan.'));
 function add(k,label,type='text',value='',required=false){const l=el('label',label),i=el(Array.isArray(type)?'select':type==='textarea'?'textarea':'input');i.name=k;i.required=required;if(Array.isArray(type)){i.append(new Option('-- Pilih --',''));for(const a of type)i.append(new Option(Array.isArray(a)?a[1]:a,Array.isArray(a)?a[0]:a));}else if(type!=='textarea')i.type=type;if(k==='nik'){i.maxLength=16;i.inputMode='numeric';i.pattern='[0-9]{16}';}if(type==='number'){i.min=1;i.step=1;}if(Array.isArray(type)&&editing&&existing[k]&&!Array.from(i.options).some(o=>o.value===String(existing[k])))i.append(new Option(String(existing[k]),String(existing[k])));i.value=editing?String(existing[k]??''):value;if(editing&&k==='tanggal_pendaftaran')i.disabled=true;l.append(i);f.append(l);}
 add('tanggal_pendaftaran','Tanggal pendaftaran','date',today(),true);add('tahun_ajaran_id','Tahun ajaran',years.map(r=>[String(r.id),r.nama]),String(years.find(r=>r.aktif)?.id||''),true);add('kelas_id','Rencana kelas',sortedClasses(classes).map(r=>[String(r.id),'Kelas '+r.nama_kelas]));let sameParent,sameWali,who;
 function toggle(text){const l=el('label'),c=el('input');c.type='checkbox';c.style.cssText='width:auto;min-height:0;margin-right:8px';l.append(c,document.createTextNode(text));f.append(l);return c;}
 for(const [title,fields] of groups){f.append(el('h3',title));for(const [k,l,t] of fields){if(k==='alamat_orang_tua')sameParent=toggle('Alamat orang tua sama dengan alamat santri');if(k==='nama_wali'){const label=el('label','Wali mengikuti');who=el('select');for(const [v,n] of [['','Isi manual'],['ayah','Ayah'],['ibu','Ibu']])who.append(new Option(n,v));label.append(who);f.append(label);}if(k==='alamat_wali')sameWali=toggle('Alamat wali sama dengan alamat orang tua');add(k,l,t||'text','',k==='nama_lengkap');}}add('catatan','Catatan','textarea');
 const get=k=>f.elements.namedItem(k), addressKeys=['alamat','desa','kecamatan','kabupaten'];
 const copy=(from,to)=>{for(const k of addressKeys)get(k+to).value=get(k+from).value;};
 function syncPSB(){if(sameParent.checked)copy('','_orang_tua');if(who.value){get('nama_wali').value=get('nama_'+who.value).value;get('pekerjaan_wali').value=get('pekerjaan_'+who.value).value;}if(sameWali.checked)copy('_orang_tua','_wali');for(const k of addressKeys){get(k+'_orang_tua').readOnly=sameParent.checked;get(k+'_wali').readOnly=sameWali.checked;}get('nama_wali').readOnly=get('pekerjaan_wali').readOnly=!!who.value;}
 sameParent.checked=!editing;sameWali.checked=!editing;who.onchange=()=>{if(who.value)sameWali.checked=true;syncPSB();};f.addEventListener('input',syncPSB);f.addEventListener('change',syncPSB);syncPSB();

 const photoBox=el('div');photoBox.className='psb-card';photoBox.append(el('h3','Foto calon santri (opsional)'));
 const info=el('p',existing?.foto_path?'Foto tersimpan. Pilih foto baru untuk mengganti atau hapus dari formulir.':'Pilih JPG/PNG. Foto dipotong 3×4 dan dikompresi otomatis maksimal 200 KB.');photoBox.append(info);
 let selectedPhoto=null,uploadedPath=null,processing=false,photoToken=0,photoFailed=false,removePhoto=false;
 const preview=el('img');preview.alt='Pratinjau foto 3×4';preview.hidden=true;preview.style.cssText='width:150px;height:200px;object-fit:contain;display:none;margin:12px auto;border:1px solid #cbd9ce';photoBox.append(preview);
 function clearPreview(){preview.removeAttribute('src');preview.style.display='none';preview.hidden=true;}
 async function processPhoto(file){if(!file.size||(!['image/jpeg','image/png'].includes(file.type)&&!(file.type===''&&/\.(jpe?g|png)$/i.test(file.name))))throw Error('Pilih foto JPG atau PNG.');const url=URL.createObjectURL(file);try{const im=new Image();im.src=url;await im.decode();const w=im.naturalWidth,h=im.naturalHeight;if(!w||!h)throw Error('Foto tidak dapat dibaca.');const cw=Math.min(w,h*3/4),ch=cw*4/3;const c=document.createElement('canvas');for(const width of [600,480,360,240,120]){c.width=width;c.height=width*4/3;const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(im,(w-cw)/2,(h-ch)/2,cw,ch,0,0,c.width,c.height);for(const quality of [.9,.75,.6,.45,.3]){const blob=await new Promise(resolve=>c.toBlob(resolve,'image/jpeg',quality));if(blob&&blob.size>0&&blob.size<=200000)return blob;}}throw Error('Foto tidak dapat dikompresi hingga 200 KB.');}finally{URL.revokeObjectURL(url);}}
 {for(const [label,camera] of [['Ambil foto dari kamera',true],['Pilih foto dari galeri',false]]){const l=el('label',label),i=el('input');i.type='file';i.accept='image/jpeg,image/png';if(camera)i.setAttribute('capture','environment');l.append(i);photoBox.append(l);i.onchange=async()=>{const file=i.files?.[0];if(!file)return;const token=++photoToken;selectedPhoto=null;photoFailed=false;processing=true;clearPreview();info.textContent='Memproses foto...';for(const other of photoBox.querySelectorAll('input'))if(other!==i)other.value='';try{const blob=await processPhoto(file);if(token!==photoToken)return;const data=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(Error('Pratinjau gagal dibaca'));reader.readAsDataURL(blob);});if(token!==photoToken)return;selectedPhoto=blob;removePhoto=false;preview.onerror=null;preview.src=data;preview.hidden=false;preview.style.display='block';info.textContent='Foto siap: '+Math.ceil(blob.size/1000)+' KB • rasio 3×4. Pilih ulang jika perlu.';}catch(err){if(token!==photoToken)return;i.value='';photoFailed=true;info.textContent='Gagal: '+err.message+' Pilih ulang atau batalkan foto.';}finally{if(token===photoToken)processing=false;}};}btn('Batalkan pilihan foto',()=>{photoToken++;processing=false;photoFailed=false;selectedPhoto=null;clearPreview();for(const i of photoBox.querySelectorAll('input'))i.value='';removePhoto=false;preview.onerror=null;info.textContent=existing?.foto_path?'Foto lama tetap digunakan.':'Belum ada foto dipilih.';if(existing?.foto_path)showStoredPhoto(existing.foto_path,preview,info,()=>!selectedPhoto&&!removePhoto&&!processing&&!photoFailed).catch(err=>{info.textContent=err.message;});},photoBox);}
 if(existing?.foto_path){btn('Hapus foto dari data',()=>{if(!confirm('Lepaskan foto dari data calon santri? Berlaku setelah Simpan perubahan.'))return;photoToken++;processing=false;photoFailed=false;selectedPhoto=null;removePhoto=true;clearPreview();for(const i of photoBox.querySelectorAll('input'))i.value='';info.textContent='Foto akan dilepas setelah perubahan disimpan.';},photoBox);}

 f.append(photoBox);const b=el('button',editing?'Simpan perubahan':'Simpan pendaftaran');b.type='submit';f.append(b);area.append(f);if(existing?.foto_path){const token=photoToken;showStoredPhoto(existing.foto_path,preview,info,()=>!selectedPhoto&&!removePhoto&&!processing&&!photoFailed).catch(err=>{if(token===photoToken)info.textContent=err.message;});}let saved=false;f.onsubmit=async e=>{e.preventDefault();if(!allowed()||saved||b.disabled)return;if(processing||photoFailed){info.textContent=processing?'Tunggu pemrosesan foto selesai.':'Pilih ulang atau batalkan foto sebelum menyimpan.';return;}syncPSB();const v=Object.fromEntries(new FormData(f));for(const k in v)v[k]=v[k].trim()||null;for(const k of ['nama_lengkap','tempat_lahir','nama_ayah','nama_ibu','nama_wali','pekerjaan_ayah','pekerjaan_ibu','pekerjaan_wali','asal_tpq',...addressKeys.flatMap(k=>[k,k+'_orang_tua',k+'_wali'])])if(v[k])v[k]=v[k].toLocaleUpperCase('id-ID');if(!v.nama_lengkap){msg('Nama lengkap wajib diisi.');return;}if(!confirm(editing?'Simpan perubahan data calon santri?':'Simpan data calon santri? Nomor pendaftaran akan dibuat otomatis.'))return;b.disabled=true;try{if(removePhoto){v.foto_path=null;v.ukuran_foto=null;}if(selectedPhoto){for(const i of photoBox.querySelectorAll('input,button'))i.disabled=true;if(!uploadedPath){const path='psb/'+crypto.randomUUID()+(selectedPhoto.type==='image/png'?'.png':'.jpg');const {error}=await db.storage.from('foto-pendaftar').upload(path,selectedPhoto,{contentType:selectedPhoto.type,upsert:false});if(error)throw error;uploadedPath=path;}v.foto_path=uploadedPath;v.ukuran_foto=selectedPhoto.size;}const r=await query((editing?db.from('pendaftaran_santri').update(v).eq('id',existing.id).is('santri_id',null).in('status',['pendaftar','diverifikasi']):db.from('pendaftaran_santri').insert(v)).select('id,nomor_pendaftaran,nama_lengkap').single());saved=true;area.replaceChildren(el('h3',editing?'Perubahan tersimpan':'Pendaftaran tersimpan'),el('p',r.nomor_pendaftaran),el('p',r.nama_lengkap));btn('Data calon santri',list,area);btn('Pendaftaran baru',form,area);msg('Berhasil disimpan.');}catch(e){msg(e.message+(uploadedPath?' — Foto sudah diunggah; coba simpan kembali tanpa mengganti foto.':''));}finally{if(!saved){b.disabled=false;if(!uploadedPath)for(const i of photoBox.querySelectorAll('input,button'))i.disabled=false;}}};}
 async function tagihan(id,back=list){
  const title='Rincian Tagihan Pendaftaran';page(title);btn('Kembali',back);btn('Muat ulang',()=>tagihan(id,back));
  const area=$('content'),loading=el('p','Memuat rincian tagihan...');area.append(loading);
  const [summary,rows]=await Promise.all([
   query(db.from('laporan_pembayaran_pendaftaran').select('nomor_pendaftaran,nama_lengkap,total_biaya,total_dibayar,sisa_tagihan,status_pembayaran,status_pendaftaran').eq('pendaftaran_id',id).single()),
   readRowsWS14C('rincian_biaya_pendaftaran','id,nama_biaya,jumlah,nominal,total,kode_biaya,kitab_id',q=>q.eq('pendaftaran_id',id))
  ]);
  if(!allowed()||!loading.isConnected||$('heading').textContent!==title)return;
  area.replaceChildren();btn('Cetak rincian biaya',()=>dokumen6h('Rincian Biaya Pendaftaran',summary.nomor_pendaftaran,[['Identitas',[['Nama',summary.nama_lengkap],['Nomor',summary.nomor_pendaftaran]]],['Komponen biaya',rows.map(r=>[r.nama_biaya,String(r.jumlah)+' × '+rupiah(r.nominal)+' = '+rupiah(r.total)])],['Ringkasan',[['Total',rupiah(summary.total_biaya)],['Dibayar',rupiah(summary.total_dibayar)],['Sisa',rupiah(summary.sisa_tagihan)],['Status',({belum_bayar:'Belum Bayar',cicilan:'Cicilan',lunas:'Lunas',tidak_ada_tagihan:'Tidak Ada Tagihan'})[summary.status_pembayaran]||summary.status_pembayaran]]]],()=>tagihan(id,back)));const identity=el('div');identity.className='psb-card';identity.append(el('h3',summary.nama_lengkap),el('p',summary.nomor_pendaftaran));area.append(identity);
  const details=el('div');details.className='psb-card';details.append(el('h3','Komponen biaya'));
  if(!rows.length)details.append(el('p','Belum ada rincian biaya.'));
  for(const r of rows){const dl=el('dl');dl.className='psb-detail';dl.append(el('dt',r.nama_biaya),el('dd',rupiah(r.total)),el('dt','Jumlah × tarif'),el('dd',String(r.jumlah)+' × '+rupiah(r.nominal)));details.append(dl,el('hr'));}area.append(details);
  const book=rows.find(r=>r.kode_biaya==='KITAB');
  if(book&&['pendaftar','diverifikasi'].includes(summary.status_pendaftaran)){
   const box=el('div');box.className='psb-card';box.append(el('h3','Pilihan kitab'),el('p',book.kitab_id?'Kitab: '+book.nama_biaya:'Jenis kitab belum dipilih.'));
   btn('Pilih / Ubah Kitab',async()=>{
    const [books,paid]=await Promise.all([readRowsWS14C('kitab','id,nama,harga_jual',q=>q.eq('aktif',true).gt('harga_jual',0),[['kode',true]]),query(db.from('rincian_pembayaran_pendaftaran').select('id').eq('rincian_biaya_id',book.id).limit(1))]);
    if(!box.isConnected||!allowed())return;
    if(paid.length){msg('Kitab sudah dibayar dan tidak dapat diubah.');return;}
    if(!books.length){msg('Tidak ada kitab aktif dengan harga valid.');return;}
    box.replaceChildren(el('h3','Pilih / Ubah Kitab'));
    const f=el('form'),sel=el('select'),qty=el('input'),preview=el('p'),save=el('button','Simpan pilihan kitab');
    sel.required=true;sel.append(new Option('Pilih jenis kitab',''));for(const k of books)sel.append(new Option(k.nama+' — '+rupiah(k.harga_jual),String(k.id)));sel.value=book.kitab_id?String(book.kitab_id):'';
    qty.type='number';qty.min='1';qty.max='2147483647';qty.step='1';qty.required=true;qty.inputMode='numeric';qty.value=String(book.jumlah||1);
    const l1=el('label','Jenis kitab'),l2=el('label','Jumlah kitab');l1.append(sel);l2.append(qty);save.type='submit';f.append(l1,l2,preview,save);box.append(f);
    const cancel=btn('Batal',()=>tagihan(id,back),box);
    function calc(){const k=books.find(x=>String(x.id)===sel.value),n=Number(qty.value),total=k?Number(k.harga_jual)*n:0;const valid=!!k&&qty.validity.valid&&Number.isSafeInteger(total)&&Number.isSafeInteger(Number(summary.total_biaya)-Number(book.total)+total);save.disabled=!valid;preview.textContent=valid?'Harga satuan: '+rupiah(k.harga_jual)+' | Biaya kitab: '+rupiah(total)+' | Total tagihan baru: '+rupiah(Number(summary.total_biaya)-Number(book.total)+total):'Pilih kitab dan jumlah yang valid.';return valid;}
    sel.onchange=qty.oninput=calc;calc();
    f.onsubmit=async e=>{e.preventDefault();if(!allowed()||save.disabled||!calc())return;if(!confirm('Simpan pilihan kitab dan perbarui tagihan?'))return;save.disabled=sel.disabled=qty.disabled=cancel.disabled=true;try{await rpc('pilih_kitab_psb',{p_pendaftaran_id:id,p_kitab_id:Number(sel.value),p_jumlah:Number(qty.value)});if(box.isConnected&&allowed()){await tagihan(id,back);msg('Pilihan kitab berhasil disimpan.');}}catch(err){msg(err.message);if(box.isConnected){sel.disabled=qty.disabled=cancel.disabled=false;calc();}}};
   },box);area.append(box);
  }
  // Paket 6G.5C — penyerahan kitab PSB
  if(book){
   const hand=el('div');hand.className='psb-card';area.append(hand);
   hand.append(el('h3','Penyerahan Kitab'),el('p','Memuat status penyerahan...'));
   try{
    const [stocks,paidLines,deliveries]=await Promise.all([
     book.kitab_id?query(db.from('laporan_stok_kitab').select('nama,stok_tersedia').eq('kitab_id',book.kitab_id)):Promise.resolve([]),
     readRowsWS14C('rincian_pembayaran_pendaftaran','id,nominal',q=>q.eq('rincian_biaya_id',book.id)),
     query(db.from('penyerahan_kitab_psb').select('id,tanggal,penjualan_kitab_id').eq('rincian_biaya_id',book.id))
    ]);
    if(!hand.isConnected||!allowed())return;
    const stock=stocks[0],delivery=deliveries[0],paid=paidLines.reduce((a,x)=>a+Number(x.nominal),0),total=Number(book.total),qty=Number(book.jumlah);
    const reasons=[];
    if(summary.status_pendaftaran!=='diterima')reasons.push('Aktifkan calon santri terlebih dahulu.');
    if(!book.kitab_id)reasons.push('Jenis kitab belum dipilih.');
    if(total<=0||paid!==total)reasons.push('Pembayaran kitab belum lunas atau tidak sesuai.');
    if(!stock||Number(stock.stok_tersedia)<qty)reasons.push('Stok kitab tidak mencukupi atau belum tersedia.');
    hand.replaceChildren(el('h3','Penyerahan Kitab'));
    const d=el('dl');d.className='psb-detail';
    for(const [k,v] of [['Kitab',stock?.nama||book.nama_biaya],['Jumlah',String(qty)],['Stok tersedia',stock?String(stock.stok_tersedia):'—'],['Tagihan kitab',rupiah(total)],['Dibayar',rupiah(paid)],['Sisa kitab',rupiah(Math.max(0,total-paid))],['Status pembayaran kitab',total>0&&paid===total?'Lunas':paid>0?'Cicilan':'Belum bayar'],['Status penyerahan',delivery?'Sudah diserahkan':'Belum diserahkan'],...(delivery?[['Tanggal penyerahan',delivery.tanggal],['ID penjualan',String(delivery.penjualan_kitab_id)]]:[])])d.append(el('dt',k),el('dd',v));
    hand.append(d);
    if(!delivery){
     if(reasons.length){for(const reason of reasons)hand.append(el('p',reason));}
     else{
      let request=null,done=false;
      const submit=btn('Serahkan Kitab',async()=>{
       if(done||!allowed()||!hand.isConnected)return;
       if(!request){if(!confirm('Catat penyerahan SUNGGUHAN '+qty+' kitab '+(stock?.nama||book.nama_biaya)+'? Stok akan berkurang.'))return;request=crypto.randomUUID();}
       try{await rpc('serahkan_kitab_psb',{p_pendaftaran_id:id,p_rincian_biaya_id:book.id,p_request_id:request});done=true;submit.remove();if(hand.isConnected&&allowed()){await tagihan(id,back);msg('Kitab berhasil diserahkan.');}}
       catch(err){if(done){msg('Penyerahan tersimpan. Muat ulang rincian tagihan. '+err.message);}else{submit.textContent='Coba ulang penyerahan yang sama';msg('Hasil penyerahan belum dipastikan: '+err.message+'. Periksa status sebelum membuat transaksi baru.');}}
      },hand);
     }
    }
    btn('Muat ulang status kitab',()=>tagihan(id,back),hand);
   }catch(err){if(hand.isConnected)hand.replaceChildren(el('h3','Penyerahan Kitab'),el('p','Status gagal dimuat: '+err.message));}
  }
  const totals=el('div');totals.className='psb-card';totals.append(el('h3','Ringkasan pembayaran'));const dl=el('dl');dl.className='psb-detail';
  const labels={tidak_ada_tagihan:'Tidak ada tagihan',belum_bayar:'Belum bayar',cicilan:'Cicilan',lunas:'Lunas'};
  for(const [k,v] of [['Total tagihan',rupiah(summary.total_biaya)],['Total dibayar',rupiah(summary.total_dibayar)],['Sisa tagihan',rupiah(summary.sisa_tagihan)],['Status pembayaran',labels[summary.status_pembayaran]||summary.status_pembayaran||'—']])dl.append(el('dt',k),el('dd',v));
  totals.append(dl);area.append(totals,el('p','Rincian mengikuti tarif tersimpan. Biaya kitab diperbarui saat pilihan kitab disimpan.'));
  // Paket 6G.3E: riwayat pembayaran, hanya baca.
  const history=el('div');history.className='psb-card';history.append(el('h3','Riwayat Pembayaran'));area.append(history);
  const historyBody=el('div');history.append(historyBody);
  async function loadHistory(){
   historyBody.replaceChildren(el('p','Memuat riwayat pembayaran...'));
   try{
    const payments=await readRowsWS14C('pembayaran_pendaftaran','id,tanggal,nominal,metode_pembayaran,nomor_kwitansi',q=>q.eq('pendaftaran_id',id),[['tanggal',false],['id',false]]);
    const items=await readInWS14C('rincian_pembayaran_pendaftaran','id,pembayaran_id,rincian_biaya_id,nominal','pembayaran_id',payments.map(x=>x.id));
    if(!history.isConnected||!allowed())return;
    historyBody.replaceChildren(el('p',payments.length+' transaksi pembayaran'));
    if(!payments.length)historyBody.append(el('p','Belum ada riwayat pembayaran.'));
    for(const payment of payments){const card=el('div');card.className='psb-card';card.append(el('h3',payment.nomor_kwitansi||'Nomor kuitansi belum tersedia'));const d=el('dl');d.className='psb-detail';const date=String(payment.tanggal||'').split('-').reverse().join('/');for(const [k,v] of [['Tanggal',date],['Metode',({tunai:'Tunai',transfer:'Transfer'})[payment.metode_pembayaran]||payment.metode_pembayaran],['Nominal',rupiah(payment.nominal)]])d.append(el('dt',k),el('dd',v));card.append(d);const lines=items.filter(x=>String(x.pembayaran_id)===String(payment.id));for(const item of lines){const fee=rows.find(x=>String(x.id)===String(item.rincian_biaya_id));card.append(el('p',(fee?.nama_biaya||'Komponen tidak tersedia')+' — '+rupiah(item.nominal)));}if(!lines.length)card.append(el('p','Rincian komponen tidak tersedia.'));if(payment.nomor_kwitansi&&lines.length)btn('Cetak kuitansi',()=>dokumen6h('Kuitansi Pembayaran PSB',payment.nomor_kwitansi,[['Bukti pembayaran',[['Nomor kuitansi',payment.nomor_kwitansi],['Tanggal',tanggal6h4(payment.tanggal)],['Nama',summary.nama_lengkap],['Nomor pendaftaran',summary.nomor_pendaftaran],['Metode',({tunai:'Tunai',transfer:'Transfer'})[payment.metode_pembayaran]||payment.metode_pembayaran]]],['Pembayaran', [...lines.map(item=>[rows.find(x=>String(x.id)===String(item.rincian_biaya_id))?.nama_biaya||'Komponen',rupiah(item.nominal)]),['Total diterima',rupiah(payment.nominal)],['Terbilang',terbilang6h4(payment.nominal)]]]],()=>tagihan(id,back)),card);historyBody.append(card);}
    const total=payments.reduce((a,x)=>a+Number(x.nominal),0);historyBody.append(el('p','Total riwayat: '+rupiah(total)));if(total!==Number(summary.total_dibayar))historyBody.append(el('p','Total riwayat berbeda dari ringkasan. Muat ulang halaman untuk memeriksa data terbaru.'));
   }catch(err){if(history.isConnected&&allowed())historyBody.replaceChildren(el('p','Riwayat gagal dimuat: '+err.message));}
  }
  btn('Muat ulang riwayat',loadHistory,history);await loadHistory();if(!history.isConnected||!allowed())return;
  if(Number(summary.sisa_tagihan)>0&&!['ditolak','mengundurkan_diri'].includes(summary.status_pendaftaran)){
   const payBox=el('div');payBox.className='psb-card';area.append(payBox);
   btn('Bayar Tagihan',async()=>{
    const paid=await readInWS14C('rincian_pembayaran_pendaftaran','rincian_biaya_id,nominal','rincian_biaya_id',rows.map(r=>r.id));
    if(!payBox.isConnected||!allowed())return;
    const options=rows.map(r=>({...r,sisa:Number(r.total)-paid.filter(x=>String(x.rincian_biaya_id)===String(r.id)).reduce((a,x)=>a+Number(x.nominal),0)})).filter(r=>r.sisa>0&&(r.kode_biaya!=='KITAB'||r.kitab_id));
    payBox.replaceChildren(el('h3','Pembayaran PSB'));
    if(!options.length){payBox.append(el('p','Tidak ada komponen yang dapat dibayar. Pilih kitab terlebih dahulu jika diperlukan.'));btn('Kembali',()=>tagihan(id,back),payBox);return;}
    const f=el('form'),sel=el('select'),amount=el('input'),date=el('input'),method=el('select'),info=el('p'),save=el('button','Simpan pembayaran');
    for(const r of options)sel.append(new Option(r.nama_biaya+' — sisa '+rupiah(r.sisa),String(r.id)));
    amount.type='number';amount.min='1';amount.step='1';amount.required=true;amount.inputMode='numeric';date.type='date';date.value=today();date.max=today();date.required=true;method.append(new Option('Tunai','tunai'),new Option('Transfer','transfer'));
    for(const [label,control] of [['Komponen biaya',sel],['Tanggal pembayaran',date],['Metode pembayaran',method],['Nominal (Rp)',amount]]){const l=el('label',label);l.append(control);f.append(l);}
    const selected=()=>options.find(r=>String(r.id)===sel.value);
    function calc(){const r=selected();amount.max=String(r.sisa);info.textContent='Sisa komponen: '+rupiah(r.sisa);}
    sel.onchange=()=>{amount.value='';calc();};calc();
    const full=btn('Lunasi komponen',()=>{amount.value=String(selected().sisa);},f);save.type='submit';f.append(info,save);payBox.append(f);
    const cancel=btn('Batal',()=>tagihan(id,back),payBox);
    let pending=null,busy=false;
    f.onsubmit=async e=>{e.preventDefault();if(busy||!allowed()||!payBox.isConnected)return;
     if(!pending){if(!f.reportValidity())return;const r=selected(),n=Number(amount.value);if(!Number.isSafeInteger(n)||n<1||n>r.sisa)return;
      if(!confirm('Catat pembayaran SUNGGUHAN '+rupiah(n)+' untuk '+r.nama_biaya+'? Pembayaran masuk pembukuan.'))return;
      pending={fn:r.kode_biaya==='KITAB'?'bayar_kitab_psb':'bayar_pendaftaran',args:{p_pendaftaran_id:id,p_rincian_biaya_id:r.id,p_nominal:n,p_tanggal:date.value,p_metode:method.value,p_request_id:crypto.randomUUID()}};
     }
     busy=true;for(const c of [sel,amount,date,method,full,cancel,save])c.disabled=true;
     try{const pid=await rpc(pending.fn,pending.args);const receipt=await query(db.from('pembayaran_pendaftaran').select('nomor_kwitansi').eq('id',pid).single());if(payBox.isConnected&&allowed()){await tagihan(id,back);msg('Pembayaran berhasil. Kuitansi: '+receipt.nomor_kwitansi);}}
     catch(err){msg('Hasil pembayaran belum dipastikan: '+err.message+'. Coba ulang dengan ID yang sama; jangan buat pembayaran baru sebelum memeriksa tagihan.');if(payBox.isConnected){save.textContent='Coba ulang pembayaran yang sama';save.disabled=false;}}
     finally{busy=false;}
    };
   },payBox);
  }

 }
 async function aktivasiPSB(id){
  const title='Aktivasi Santri';page(title);btn('Kembali ke detail',()=>detail(id));const area=$('content');
  const [r,classes,semesters,t]=await Promise.all([query(db.from('pendaftaran_santri').select('*').eq('id',id).single()),read('kelas'),read('semester'),query(db.from('laporan_pembayaran_pendaftaran').select('*').eq('pendaftaran_id',id).single())]);
  if(!allowed()||$('heading').textContent!==title||!area.isConnected)return;
  if(r.santri_id!=null||!['pendaftar','diverifikasi'].includes(r.status)){area.append(el('p','Pendaftar tidak dapat diaktifkan pada status ini.'));return;}
  area.append(el('h3',r.nama_lengkap),el('p',r.nomor_pendaftaran),el('p','Sisa tagihan: Rp'+Number(t.sisa_tagihan).toLocaleString('id-ID')+' — tetap tercatat setelah aktivasi.'));
  const f=el('form');f.className='psb-card';
  const nis=el('input');nis.required=true;nis.autocomplete='off';const nl=el('label','NIS');nl.append(nis);
  const cls=el('select');cls.required=true;cls.append(new Option('-- Pilih kelas --',''));for(const c of sortedClasses(classes))cls.append(new Option('Kelas '+c.nama_kelas,String(c.id)));cls.value=String(r.kelas_id??'');const cl=el('label','Kelas');cl.append(cls);
  const sem=el('select');sem.required=true;sem.append(new Option('-- Pilih semester --',''));const valid=semesters.filter(x=>x.aktif===true&&String(x.tahun_ajaran_id)===String(r.tahun_ajaran_id));for(const x of valid)sem.append(new Option(x.nama+' | '+x.tanggal_mulai+' – '+x.tanggal_selesai,String(x.id)));if(valid.length===1)sem.value=String(valid[0].id);const sl=el('label','Semester aktif');sl.append(sem);
  const save=el('button','Aktifkan Santri');save.type='submit';save.disabled=!valid.length;f.append(nl,cl,sl,el('p','Aktivasi membuat data santri aktif dan riwayat kelas. Tidak dapat dibatalkan melalui formulir ini.'),save);area.append(f);if(!valid.length)area.append(el('p','Tidak ada semester aktif yang sesuai tahun ajaran pendaftaran.'));
  f.onsubmit=async e=>{e.preventDefault();if(!allowed()||save.disabled||!f.reportValidity())return;const n=nis.value.trim();if(!n){msg('NIS wajib diisi');return;}if(!confirm('Aktifkan '+r.nama_lengkap+' dengan NIS '+n+'?'))return;save.disabled=true;nis.disabled=cls.disabled=sem.disabled=true;let done=false;try{await rpc('aktifkan_santri_psb',{p_pendaftaran_id:id,p_nis:n,p_kelas_id:Number(cls.value),p_semester_id:Number(sem.value)});done=true;msg('Santri berhasil diaktifkan.');if(allowed()&&$('heading').textContent===title)await detail(id);}catch(err){msg((done?'Aktivasi tersimpan; muat ulang detail. ':'')+err.message);}finally{if(!done){save.disabled=false;nis.disabled=cls.disabled=sem.disabled=false;}}};
 }
 async function detail(id){page('Detail Calon Santri');btn('Data calon santri',list);btn('Rincian Tagihan',()=>tagihan(id,()=>detail(id)));const [r,years,classes]=await Promise.all([query(db.from('pendaftaran_santri').select('*').eq('id',id).single()),read('tahun_ajaran'),read('kelas')]);if(!allowed()||$('heading').textContent!=='Detail Calon Santri')return;const area=$('content');btn('Cetak formulir',()=>cetakForm6h(r,years,classes,()=>detail(id)));if(['pendaftar','diverifikasi'].includes(r.status)&&r.santri_id==null){btn('Edit',()=>form(r));btn('Aktivasi Santri',()=>aktivasiPSB(id));}else if(r.santri_id!=null){area.append(el('p','Santri sudah diaktifkan • ID santri: '+r.santri_id));}const section=(title,fields)=>{area.append(el('h3',title));const dl=el('dl');dl.className='psb-detail';for(const [label,value] of fields){dl.append(el('dt',label),el('dd',value==null||value===''?'—':String(value)));}area.append(dl);};section('Pendaftaran',[['Nomor',r.nomor_pendaftaran],['Tanggal',r.tanggal_pendaftaran],['Tahun ajaran',years.find(x=>String(x.id)===String(r.tahun_ajaran_id))?.nama],['Rencana kelas',classes.find(x=>String(x.id)===String(r.kelas_id))?.nama_kelas],['Status',r.status]]);for(const [title,fields] of groups)section(title,fields.map(([k,l])=>[l,r[k]]));section('Catatan',[['Catatan',r.catatan]]);const box=el('div');box.className='psb-card';box.append(el('h3','Foto calon santri'));const info=el('p',r.foto_path?'Foto tersimpan • '+Math.ceil((r.ukuran_foto||0)/1000)+' KB':'Belum ada foto.');box.append(info);const img=el('img');img.alt='Foto calon santri';img.hidden=true;img.style.cssText='display:none;width:150px;height:200px;object-fit:contain;margin:12px auto';box.append(img);area.prepend(box);if(r.foto_path){btn('Muat ulang foto',()=>showStoredPhoto(r.foto_path,img,info),box);await showStoredPhoto(r.foto_path,img,info).catch(err=>{info.textContent=err.message;});}}

 async function list(){page('Data Calon Santri');btn('Pendaftaran baru',form);btn('Muat ulang',list);const [rows,years,classes]=await Promise.all([readRowsWS14C('pendaftaran_santri','id,nomor_pendaftaran,tanggal_pendaftaran,nama_lengkap,status,tahun_ajaran_id,kelas_id',q=>q,[['id',false]]),read('tahun_ajaran'),read('kelas')]);if(!allowed()||$('heading').textContent!=='Data Calon Santri')return;const area=$('content'),filters=el('div'),results=el('div');filters.className='psb-filters';function control(label,options){const l=el('label',label),i=el(options?'select':'input');if(options){i.append(new Option('Semua',''));for(const [v,t] of options)i.append(new Option(t,v));}else{i.type='search';i.placeholder='Nama atau nomor pendaftaran';}l.append(i);filters.append(l);return i;}const search=control('Cari calon santri'),year=control('Tahun ajaran',years.map(r=>[r.id,r.nama])),cls=control('Kelas',sortedClasses(classes).map(r=>[r.id,'Kelas '+r.nama_kelas])),status=control('Status',['pendaftar','diverifikasi','diterima','ditolak','mengundurkan_diri'].map(v=>[v,v.replaceAll('_',' ')]));area.append(filters,results);function render(){results.replaceChildren();const q=search.value.trim().toLowerCase();const found=rows.filter(r=>(!q||[r.nama_lengkap,r.nomor_pendaftaran].some(v=>String(v??'').toLowerCase().includes(q)))&&(!year.value||String(r.tahun_ajaran_id)===year.value)&&(!cls.value||String(r.kelas_id)===cls.value)&&(!status.value||r.status===status.value));results.append(el('p',found.length+' calon santri'+(rows.length===1000?' (maksimal 1000 data dimuat)':'')));if(!found.length)results.append(el('p','Tidak ada data yang cocok.'));for(const r of found){const card=el('div');card.className='psb-card';card.append(el('h3',r.nama_lengkap),el('p',r.nomor_pendaftaran+' • '+r.tanggal_pendaftaran),el('p','Status: '+r.status+' | Kelas: '+(classes.find(x=>String(x.id)===String(r.kelas_id))?.nama_kelas??'—')));const actions=el('div');actions.className='psb-buttons';btn('Detail',()=>detail(r.id),actions);btn('Rincian Tagihan',()=>tagihan(r.id),actions);if(['pendaftar','diverifikasi'].includes(r.status))btn('Edit',async()=>{const full=await query(db.from('pendaftaran_santri').select('*').eq('id',r.id).single());if(!['pendaftar','diverifikasi'].includes(full.status))throw Error('Data tidak dapat diedit pada status ini.');await form(full);},actions);card.append(actions);results.append(card);}}search.oninput=render;year.onchange=cls.onchange=status.onchange=render;render();}
 document.head.append(el('style','.psb-card{border:1px solid #cbd9ce;border-radius:12px;padding:12px;margin:12px 0;overflow-wrap:anywhere}.psb-card h3,.psb-card p{margin:6px 0}.psb-buttons{display:flex;flex-wrap:wrap;gap:8px}.psb-filters{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:8px}.psb-detail{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr);gap:8px;overflow-wrap:anywhere}.psb-detail dt{font-weight:bold}.psb-detail dd{margin:0;white-space:pre-wrap}'));
 $('menu').addEventListener('click',e=>{const b=e.target.closest('button[data-menu6b]');if(!b||!['Formulir Pendaftaran','Data Calon Santri'].includes(b.dataset.menu6b))return;e.preventDefault();e.stopImmediatePropagation();msg('');wsNav11.run(()=>b.dataset.menu6b==='Formulir Pendaftaran'?form():list()).catch(e=>msg(e.message));},true);
})();

/* PAKET 6E.2C.1 — Pengaturan tarif PSB */
(function(){
 const allowed=()=>profile?.role==='admin'&&profile.disetujui===true&&!$('app').hidden;
 const title='Pengaturan Biaya', money=n=>'Rp '+Number(n).toLocaleString('id-ID');
 let serial=0;
 async function open(){
  if(!allowed())throw Error('Akses ditolak');const token=++serial;
  $('heading').textContent=title;$('tools').replaceChildren();const area=$('content');area.replaceChildren(el('p','Memuat tarif...'));
  btn('Kembali ke menu',()=>$('actions').scrollIntoView({block:'start'}));btn('Muat ulang',open);$('panel').scrollIntoView({block:'start'});
  const rows=await readRowsWS14C('pengaturan_biaya_pendaftaran','id,kode,nama,nominal,aktif,urutan',q=>q,[['urutan',true]]);
  if(token!==serial||!allowed()||$('heading').textContent!==title)return;
  area.replaceChildren(el('p','Tarif berlaku untuk pendaftaran baru. Rincian biaya pendaftar sebelumnya tidak berubah.'));
  const f=el('form'), fields=[];
  for(const r of rows){const card=el('div');card.className='psb-card';card.append(el('h3',r.nama));const nl=el('label','Nama biaya'),n=el('input');n.value=r.nama;n.required=true;n.maxLength=100;n.readOnly=!r.kode.startsWith('LAIN_');nl.append(n);card.append(nl);const l=el('label','Nominal (Rp)'),i=el('input');i.type='number';i.min='0';i.max='999999999999';i.step='1';i.required=true;i.inputMode='numeric';i.value=String(r.nominal);l.append(i);const sl=el('label','Status'),s=el('select');s.append(new Option('Aktif','true'),new Option('Nonaktif','false'));s.value=String(r.aktif);sl.append(s);card.append(l,sl);f.append(card);fields.push({r,i,s,n});}
  const total=el('h3');function calc(){total.textContent='Total tarif aktif: '+money(fields.reduce((a,x)=>a+(x.s.value==='true'&&x.i.validity.valid?Number(x.i.value):0),0));}f.oninput=calc;f.onchange=calc;calc();f.append(total,el('p','Total ini untuk satu unit setiap komponen aktif; rincian kitab dapat berbeda menurut pilihan dan jumlah.'));
  const save=el('button','Simpan Pengaturan');save.type='submit';f.append(save);area.append(f);
  const add=el('form');add.className='psb-card';add.append(el('h3','Tambah Jenis Biaya'));
  const name=el('input');name.required=true;name.maxLength=100;name.placeholder='Contoh: Seragam';const nameLabel=el('label','Nama biaya');nameLabel.append(name);
  const amount=el('input');amount.type='number';amount.min='0';amount.max='999999999999';amount.step='1';amount.required=true;amount.inputMode='numeric';const amountLabel=el('label','Nominal (Rp)');amountLabel.append(amount);
  const status=el('select');status.append(new Option('Aktif','true'),new Option('Nonaktif','false'));const statusLabel=el('label','Status');statusLabel.append(status);
  const addSave=el('button','Tambah Jenis Biaya');addSave.type='submit';add.append(nameLabel,amountLabel,statusLabel,addSave);area.append(add);
  add.onsubmit=async e=>{e.preventDefault();if(!allowed()||addSave.disabled||save.disabled||!add.reportValidity())return;const nama=name.value.trim();if(!nama){msg('Nama biaya wajib diisi');return;}if(fields.some(x=>x.n.value.trim()!==x.r.nama||Number(x.i.value)!==Number(x.r.nominal)||(x.s.value==='true')!==x.r.aktif)){msg('Simpan perubahan tarif terlebih dahulu.');return;}addSave.disabled=true;save.disabled=true;try{await rpc('tambah_jenis_biaya_psb',{p_nama:nama,p_nominal:Number(amount.value),p_aktif:status.value==='true'});msg('Jenis biaya berhasil ditambahkan.');if(token===serial&&$('heading').textContent===title)await open();}catch(err){msg(err.message);}finally{addSave.disabled=false;save.disabled=false;}};
  f.onsubmit=async e=>{e.preventDefault();if(!allowed()||save.disabled||!f.reportValidity())return;const names=fields.map(x=>x.n.value.trim().toLowerCase());if(names.some(n=>!n)||new Set(names).size!==names.length){msg('Nama biaya wajib diisi dan tidak boleh sama.');return;}const changes=fields.filter(x=>x.n.value.trim()!==x.r.nama||Number(x.i.value)!==Number(x.r.nominal)||(x.s.value==='true')!==x.r.aktif);if(!changes.length){msg('Tidak ada perubahan.');return;}if(!confirm('Simpan tarif untuk pendaftaran baru?'))return;save.disabled=true;for(const x of fields){x.i.disabled=true;x.s.disabled=true;x.n.disabled=true;addSave.disabled=true;}let done=0;try{for(const x of changes){if(!allowed())throw Error('Akses ditolak');const v={nominal:Number(x.i.value),aktif:x.s.value==='true'};if(x.r.kode.startsWith('LAIN_'))v.nama=x.n.value.trim();await query(db.from('pengaturan_biaya_pendaftaran').update(v).eq('id',x.r.id).eq('nama',x.r.nama).eq('nominal',x.r.nominal).eq('aktif',x.r.aktif).select('id').single());Object.assign(x.r,v);done++;}msg('Pengaturan biaya berhasil disimpan.');}catch(err){msg('Tersimpan '+done+' dari '+changes.length+' perubahan. '+err.message+' — muat ulang sebelum mencoba lagi.');}finally{save.disabled=false;for(const x of fields){x.i.disabled=false;x.s.disabled=false;x.n.disabled=false;addSave.disabled=false;}}};
 }
 $('menu').addEventListener('click',e=>{const b=e.target.closest('button[data-menu6b]');if(!b||b.dataset.menu6b!==title)return;e.preventDefault();e.stopImmediatePropagation();msg('');wsNav11.run(()=>open()).catch(e=>msg(e.message));},true);
})();

document.head.append(el('style','.foto6h{margin:10px 0 10px auto;width:30mm;height:40mm;border:1px solid #555;display:flex;align-items:center;justify-content:center}.judul6h{text-align:center}.surat6c .meta6c5 span:first-child{white-space:normal}'));

document.head.append(el('style',`.body6h1{font:12px/1.35 Arial,sans-serif}.body6h1 h3{font-size:16px;margin:8px 0 2px}.year6h1{text-align:center;font-weight:bold;margin-bottom:12px}.reg6h1{display:flex;justify-content:space-between;gap:8px;font-weight:bold;margin-bottom:8px;flex-wrap:wrap}.row6h1{display:grid;grid-template-columns:36% 10px minmax(0,1fr);gap:3px;margin:2px 0;align-items:start}.bottom6h1{display:grid;grid-template-columns:minmax(0,1fr) 30mm;gap:12px;margin-top:12px}.bottom6h1 .foto6h{margin:0;width:30mm;height:40mm;box-sizing:border-box}.bottom6h1 img{width:100%;height:100%;object-fit:cover}.fees6h1 .row6h1{grid-template-columns:56% 10px minmax(0,1fr)}.total6h1{font-weight:bold}.signs6h1{display:grid;grid-template-columns:1fr 1fr;text-align:center;margin:14px 0 8px;gap:8px}.signs6h1 span{display:block;margin-top:42px}.note6h1,.start6h1{margin:3px 0}@media(max-width:480px){.body6h1{font-size:10px}.bottom6h1{grid-template-columns:minmax(0,1fr) 72px}.bottom6h1 .foto6h{width:72px;height:96px}.row6h1{grid-template-columns:40% 7px minmax(0,1fr);gap:2px}}`));

/* 6H5: biodata cetak ringkas, tanpa mengubah data */
async function cetakBiodata6H5(r,foto){
 const w=window.open('','_blank'); if(!w){msg('Izinkan pop-up untuk mencetak.');return;}
 try{
 const p=await pengaturan4E();
 const d=w.document; d.open();d.write('<!doctype html><html lang="id"><head><meta charset="utf-8"><title>Biodata Santri</title><style>@page{size:A4;margin:12mm}*{box-sizing:border-box}body{margin:0;font:10.5pt/1.3 Arial,sans-serif;color:#111}header{display:flex;align-items:center;justify-content:space-between;gap:10mm;border-bottom:4px double #075525;padding-bottom:3mm;text-align:right}header img{width:23mm;height:23mm;object-fit:contain}header b,header strong{color:#075525}h1{text-align:center;font-size:14pt;margin:5mm 0} .baris{display:grid;grid-template-columns:66mm 3mm minmax(0,1fr);gap:1mm;padding:1mm 0;break-inside:avoid}.baris span:last-child{overflow-wrap:anywhere}.bawah{display:grid;grid-template-columns:minmax(0,1fr) 30mm;gap:5mm;align-items:end;break-inside:avoid}.foto{width:30mm;height:40mm;border:1px solid #555;display:flex;align-items:center;justify-content:center}.foto img{width:100%;height:100%;object-fit:cover} @media screen{body{padding:12mm;max-width:210mm;margin:auto}}</style></head><body></body></html>');d.close();
 const h=d.createElement('header');for(const n of isiKopAlfalah(p)){if(n.tagName==='IMG')n.src=new URL('logo.png',location.href).href;h.append(d.importNode(n,true));}d.body.append(h);
 const title=d.createElement('h1');title.textContent='KETERANGAN DIRI SANTRI';d.body.append(title);
 const gabung=(...v)=>v.filter(x=>x!=null&&String(x).trim()).join(', ')||'-';
 const alamat=(suffix='')=>gabung(r['alamat'+suffix],r['dukuh'+suffix],r['desa'+suffix],r['kecamatan'+suffix],r['kabupaten'+suffix]);
 const rows=[['Nomor Induk Santri',r.nis],['NIK',r.nik],['Nama lengkap',r.nama_lengkap],['Jenis kelamin',r.jenis_kelamin],['Tempat / tanggal lahir',gabung(r.tempat_lahir,r.tanggal_lahir?tanggal4b(r.tanggal_lahir):'')],['Alamat santri',alamat()],['Anak ke',r.anak_ke],['Status dalam keluarga',r.status_dalam_keluarga],['Kelas saat masuk',r.kelas_saat_masuk],['Tanggal masuk TPQ',tanggal4b(r.tanggal_masuk)],['Tahun masuk',r.tahun_masuk],['Asal TPQ',r.asal_tpq],['Nama ayah',r.nama_ayah],['Nama ibu',r.nama_ibu],['Alamat orang tua',alamat('_orang_tua')],['Pekerjaan ayah',r.pekerjaan_ayah],['Pekerjaan ibu',r.pekerjaan_ibu],['Nama wali',r.nama_wali],['Alamat wali',alamat('_wali')],['Pekerjaan wali',r.pekerjaan_wali],['Nomor HP wali',r.no_hp_wali],['Status santri',r.status]];
 function row(pair,i){const a=d.createElement('div');a.className='baris';for(const v of [(i+1)+'. '+pair[0],':',pair[1]??'-']){const b=d.createElement('span');b.textContent=String(v).trim()||'-';a.append(b);}return a;}
 rows.slice(0,17).forEach((v,i)=>d.body.append(row(v,i)));const bottom=d.createElement('div');bottom.className='bawah';const left=d.createElement('div');rows.slice(17).forEach((v,i)=>left.append(row(v,i+17)));const box=d.createElement('div');box.className='foto';if(foto){const im=d.createElement('img');im.src=foto;im.alt='Foto santri';box.append(im);}else box.textContent='Foto 3 × 4';bottom.append(left,box);d.body.append(bottom);
 await Promise.all(Array.from(d.images).map(im=>im.decode().catch(()=>{})));const sign=ws14hManualFooter(d,d.body);await ws14hPrint(d,d.body,{allow:false},()=>{w.focus();w.print();},[sign]);
 }catch(e){w.close();msg(e.message);}
}

/* Final 1.0: rekap PSB, hanya baca, tanpa perubahan transaksi. */
(function(){
 const title='Rekap Pendaftaran';
 const labels={pendaftar:'Pendaftar',diverifikasi:'Diverifikasi',diterima:'Diterima',ditolak:'Ditolak',mengundurkan_diri:'Mengundurkan diri',tidak_ada_tagihan:'Tidak ada tagihan',belum_bayar:'Belum bayar',cicilan:'Cicilan',lunas:'Lunas'};
 const allowed=()=>profile?.role==='admin'&&profile.disetujui===true&&!$('app').hidden;
 async function open(){
  if(!allowed())throw Error('Akses ditolak');const owner=profile;
  $('heading').textContent=title;$('tools').replaceChildren();const area=$('content');area.replaceChildren(el('p','Memuat rekap...'));
  btn('Kembali ke menu',()=>$('actions').scrollIntoView({block:'start'}));btn('Muat ulang',open);
  const [rows,registrations,years]=await Promise.all([read('laporan_pembayaran_pendaftaran'),readRowsWS14C('pendaftaran_santri','id,tahun_ajaran_id'),read('tahun_ajaran')]);
  if(!allowed()||profile!==owner||$('heading').textContent!==title)return;
  const byId=new Map(registrations.map(r=>[String(r.id),String(r.tahun_ajaran_id)]));
  const filters=el('div');filters.className='final-filter';
  function select(label,items){const l=el('label',label),s=el('select');s.append(new Option('Semua',''));for(const [v,n] of items)s.append(new Option(n,v));l.append(s);filters.append(l);return s;}
  const year=select('Tahun ajaran',years.map(y=>[String(y.id),y.nama]));
  const reg=select('Status pendaftaran',[...new Set(rows.map(r=>r.status_pendaftaran))].filter(Boolean).map(v=>[v,labels[v]||v]));
  const pay=select('Status pembayaran',[...new Set(rows.map(r=>r.status_pembayaran))].filter(Boolean).map(v=>[v,labels[v]||v]));
  const search=el('input');search.placeholder='Cari nama atau nomor pendaftaran';search.setAttribute('aria-label','Cari nama atau nomor pendaftaran');filters.append(search);
  const report=el('div'),summary=el('p'),t=el('table'),head=t.createTHead().insertRow(),body=t.createTBody();
  const cols=[['nomor_pendaftaran','Nomor pendaftaran'],['nama_lengkap','Nama santri'],['status_pendaftaran','Status pendaftaran'],['total_biaya','Total biaya'],['total_dibayar','Total dibayar'],['sisa_tagihan','Sisa tagihan'],['status_pembayaran','Status pembayaran']];
  cols.forEach(([,n])=>head.append(el('th',n)));report.append(summary,t);area.replaceChildren(filters,report);
  function render(){const q=search.value.trim().toLowerCase();const selected=rows.filter(r=>(!year.value||byId.get(String(r.pendaftaran_id))===year.value)&&(!reg.value||r.status_pendaftaran===reg.value)&&(!pay.value||r.status_pembayaran===pay.value)&&(!q||[r.nama_lengkap,r.nomor_pendaftaran].some(v=>String(v||'').toLowerCase().includes(q))));body.replaceChildren();for(const r of selected){const tr=body.insertRow();for(const [k] of cols){const v=r[k];tr.append(el('td',v==null?'—':['total_biaya','total_dibayar','sisa_tagihan'].includes(k)?rupiah(v):labels[v]||String(v)));}}const sum=k=>rupiah(selected.reduce((a,r)=>a+Number(r[k]||0),0));summary.textContent=selected.length+' pendaftar | Total biaya: '+sum('total_biaya')+' | Dibayar: '+sum('total_dibayar')+' | Sisa: '+sum('sisa_tagihan')+(rows.length>=1000?' | Batas 1.000 data tercapai; rekap mungkin belum lengkap.':'');}
  filters.oninput=render;filters.onchange=render;render();
  btn('Cetak / Simpan PDF',async()=>{if(!allowed()||profile!==owner)return;const w=window.open('','_blank');if(!w)throw Error('Izinkan pop-up untuk mencetak.');try{const p=await pengaturan4E();if(!allowed()||profile!==owner){w.close();return;}const d=w.document;d.open();d.write('<!doctype html><html lang="id"><head><meta charset="utf-8"><title>Rekap Pendaftaran</title><style>@page{size:A4 landscape;margin:12mm}body{font:11pt Arial;color:#111}header{display:flex;align-items:center;justify-content:space-between;text-align:right;border-bottom:4px double #075525;padding-bottom:8px}header img{width:75px;height:75px;object-fit:contain}h2{text-align:center}table{border-collapse:collapse;width:100%}td,th{border:1px solid #777;padding:6px;overflow-wrap:anywhere}tr{break-inside:avoid}thead{display:table-header-group}</style></head><body></body></html>');d.close();const h=d.createElement('header');for(const n of isiKopAlfalah(p)){if(n.tagName==='IMG')n.src=new URL('logo.png',location.href).href;h.append(d.importNode(n,true));}d.body.append(h);const heading=d.createElement('h2');heading.textContent='REKAP PENDAFTARAN SANTRI BARU';d.body.append(heading);const info=d.createElement('p');info.textContent='Tahun ajaran: '+year.selectedOptions[0].text+' | Pendaftaran: '+reg.selectedOptions[0].text+' | Pembayaran: '+pay.selectedOptions[0].text+' | '+tanggal4b(today());d.body.append(info,d.importNode(report,true));await Promise.all(Array.from(d.images).map(i=>i.decode().catch(()=>{})));const sign=ws14hManualFooter(d,d.body);await ws14hPrint(d,d.body,{jenis:'REKAP_PSB'},()=>{w.focus();w.print();},[sign]);}catch(e){w.close();throw e;}});
 }
 $('menu').addEventListener('click',e=>{const b=e.target.closest('button[data-menu6b]');if(b?.dataset.menu6b!==title)return;e.preventDefault();e.stopImmediatePropagation();msg('');wsNav11.run(()=>open()).catch(e=>msg(e.message));},true);
 document.head.append(el('style','.final-filter{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:8px;margin-bottom:12px}.final-filter input,.final-filter select{width:100%;min-width:0;box-sizing:border-box} @media print{.final-filter{display:none!important}}'));
})();

/* V1.0 — integrasi kewenangan dan koreksi keuangan */
(function(){
 const finance=['status_syahriyah','status_tagihan_kegiatan','transaksi_kas','ringkasan_kas'];
 const kitabReports=['laporan_stok_kitab','penjualan_kitab','ringkasan_kas_kitab'];
 const version=()=>{const p=$('actions').querySelector('p');if(p&&p.textContent!=='EBOOK ALFALAH • V1.0')p.textContent='EBOOK ALFALAH • V1.0';};
 new MutationObserver(version).observe($('actions'),{childList:true,subtree:true,characterData:true});
 const previousStart=start;
 start=async function(){await previousStart();if(profile?.kepala&&profile.disetujui){for(const m of menus.filter(m=>kitabReports.includes(m[1]))){if(!Array.from($('menu').querySelectorAll('button')).some(b=>(b.dataset.nama5a||b.textContent.trim())===m[0]))btn(m[0],()=>show(m),$('menu'));}}version();};
 const previousShow=show;
 const choose=async(m,linked)=>{
  const [rows,cats]=await Promise.all([readRowsWS14C('transaksi_kas','*',q=>q,[['id',false]]),read('kategori_kas')]);
  const general=kategoriKasManualWS12C;
  const list=linked?rows:rows.filter(r=>r.santri_id==null&&general(cats.find(c=>String(c.id)===String(r.kategori_id))));
  if(!list.length)throw Error('Belum ada transaksi yang dapat dipilih.');
  form(m,linked?'Pilih pembayaran santri / PSB':'Pilih transaksi umum',[['id','Transaksi',opts(list,r=>tanggal4b(r.tanggal)+' | '+(r.nomor_kwitansi||r.id)+' | '+r.keterangan+' | '+rupiah(r.nominal))]],async v=>{
   const r=await query(db.from('transaksi_kas').select('*').eq('id',v.id).single());
   const fields=linked?[]:[['p_tanggal','Tanggal','date',r.tanggal],['p_kategori_id','Kategori',opts(cats.filter(c=>general(c)&&c.jenis===r.jenis),c=>c.jenis+' | '+c.nama),String(r.kategori_id)],['p_keterangan','Keterangan','textarea',r.keterangan]];
   fields.push(['p_nominal','Nominal baru (Rp)','number',r.nominal],['p_alasan','Alasan koreksi','textarea']);
   form(m,'Koreksi '+(r.nomor_kwitansi||r.id)+' • '+rupiah(r.nominal),fields,async d=>{
    if(!Number.isSafeInteger(d.p_nominal)||d.p_nominal<=0)throw Error('Nominal harus bilangan bulat positif.');
    if(!d.p_alasan?.trim()||d.p_alasan.trim().length>1000)throw Error('Alasan wajib diisi, maksimal 1000 karakter.');
    if(!await alfalahConfirm('Simpan koreksi? Riwayat akan dicatat dan kuitansi lama perlu diganti.'))throw Error('Dibatalkan.');
    await rpc(linked?'koreksi_pembayaran_alfalah':'koreksi_transaksi_kas',{p_transaksi_id:r.id,...d});
   });
  },true);
 };
 async function history(m){
  const [rows,cats]=await Promise.all([readRowsWS14C('riwayat_koreksi_keuangan','*',q=>q,[['created_at',false],['id',false]]),read('kategori_kas')]);const labels={tanggal:'Tanggal',jenis:'Jenis',kategori_id:'Kategori',keterangan:'Keterangan',nominal:'Nominal'};const fmt=(k,v)=>v==null?'—':k==='nominal'?rupiah(v):k==='tanggal'?tanggal4b(v):k==='kategori_id'?(cats.find(c=>String(c.id)===String(v))?.nama||'ID '+v):k==='jenis'?String(v).replace(/^./,x=>x.toUpperCase()):String(v);
  $('heading').textContent='Riwayat Koreksi Keuangan';$('tools').replaceChildren();btn('Kembali',()=>show(m));btn('Cetak / Simpan PDF',()=>window.print());
  const area=$('content');area.replaceChildren();if(!rows.length){area.append(el('p','Belum ada koreksi.'));return;}
  for(const r of rows){const card=el('div');card.className='psb-card';const a=r.data_sebelum,b=r.data_sesudah;card.append(el('h3','Kuitansi '+(b.nomor_kwitansi||r.transaksi_id)),el('p',new Date(r.created_at).toLocaleString('id-ID',{timeZone:'Asia/Jakarta'})+' • '+r.nama_petugas_koreksi),el('p',r.alasan),el('p',rupiah(a.nominal)+' → '+rupiah(b.nominal)));const details=el('details');details.append(el('summary','Data sebelum dan sesudah'));for(const k of ['tanggal','jenis','kategori_id','keterangan','nominal'])details.append(el('p',labels[k]+': '+fmt(k,a[k])+' → '+fmt(k,b[k])));card.append(details);area.append(card);}
 }
 show=async function(m){
  if(finance.includes(m[1])&&!profile?.keuangan&&!(profile?.role==='wali_santri'&&m[3])){msg('Akses ditolak');return;}
  await previousShow(m);version();if(!profile?.disetujui)return;
  if(m[1]==='profiles'&&profile.pemilik_aplikasi){
   for(const b of $('tools').querySelectorAll('button'))if(b.textContent.trim()==='Pengaturan Kepala TPQ')b.remove();
   btn('Tetapkan Kepala TPQ',async()=>{const [p,setting]=await Promise.all([read('profiles'),pengaturan4E()]);action(m,'Tetapkan Kepala TPQ','atur_kepala_tpq',[['p_user_id','Pengajar aktif',opts(p.filter(r=>r.role==='pengajar'&&r.disetujui&&!r.pemilik_aplikasi),r=>r.nama_lengkap),setting.kepala_tpq_id]]);});
   btn('Cabut jabatan Kepala TPQ',async()=>{if(!confirm('Cabut hak akses Kepala TPQ? Nama penandatangan tetap tersimpan.'))return;await rpc('cabut_kepala_tpq',{});await show(m);msg('Jabatan dicabut.');});
  }
  if(m[1]==='transaksi_kas'&&profile.keuangan){btn('Koreksi transaksi umum',()=>choose(m,false));btn('Koreksi pembayaran santri / PSB',()=>choose(m,true));btn('Riwayat koreksi',()=>history(m));}
  if(['status_syahriyah','status_tagihan_kegiatan'].includes(m[1])&&profile.keuangan){btn('Koreksi pembayaran',()=>choose(m,true));btn('Riwayat koreksi',()=>history(m));}
  if(m[1]==='ringkasan_kas'&&profile.keuangan)btn('Riwayat koreksi',()=>history(m));
 };
 document.head.append(el('style','@media screen and (max-width:600px){#content,#panel{min-width:0;max-width:100%}#content form input,#content form select,#content form textarea{max-width:100%;min-width:0;box-sizing:border-box}#tools button{white-space:normal;max-width:100%}}'));
 version();
})();
/* WS.01F — beranda wali, terpisah dari tampilan petugas */
(function(){
 const oldStart=start, oldShow=show;
 let turn=0;
 const allowed=()=>profile?.role==='wali_santri'&&profile.disetujui===true&&!$('app').hidden;
 const icons={'Jadwal':'📅','Kalender Pendidikan':'🗓️','Absensi':'📋','Kartu Prestasi':'📖','Capaian Bacaan Al-Qur’an':'📈','Nilai & Rapor':'🎓','Syahriyah':'💳','Pembayaran Kegiatan':'🧾','Informasi':'📢','Komunikasi':'💬','Etalase Kitab':'📚'};
 function node(tag,cls,text){const n=el(tag,text);n.className=cls;return n;}
 function homeButton(){const b=btn('← Beranda wali',home);b.classList.add('ws-home-button');}
 async function home(){
  if(!allowed())return;
  const token=++turn, owner=profile;
  $('app').classList.add('ws-wali','ws-home');$('heading').textContent='Beranda';$('tools').replaceChildren();$('content').replaceChildren();msg('');
  const area=$('content'), hero=node('div','ws-hero');
  const logo=node('img','ws-logo');logo.src='logo.png';logo.alt='Logo Alfalah';
  hero.append(logo,node('div','ws-kicker','TPQ MUSLIMAT NU ALFALAH'),node('h2','ws-greeting',"Assalamu Alaikum Wr Wb"),node('strong','ws-name',owner.nama_lengkap||'Ayah & Bunda'),node('strong','ws-sub',"Mencetak Generasi Berakhlaq Qur'ani"));area.append(hero);
  const children=node('div','ws-children');children.style.marginTop='14px';children.append(node('div','ws-note','Memuat identitas santri…'));area.append(children);
  const services=node('div','ws-services');area.append(node('h3','ws-title','Layanan TPQ'),services);
  for(const m of menus.filter(m=>Object.hasOwn(icons,m[0])&&(m[2].includes('*')||m[2].includes('wali_santri')||m[3]))){const b=btn('',()=>show(m),services);b.className='ws-service';b.append(node('span','ws-icon',icons[m[0]]),node('span','ws-label',m[0]));}
  const quote=node('div','ws-quote');const arab=node('div','ws-arab','خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ');arab.lang='ar';arab.dir='rtl';quote.append(arab,node('div','ws-note',"Sebaik-baik kalian adalah yang belajar Al-Qur’an dan mengajarkannya. — HR. Bukhari"));area.append(quote);
  try{const rows=await rpc('lihat_anak_wali');if(token!==turn||profile!==owner||!allowed())return;children.replaceChildren();if(!rows.length)children.append(node('div','ws-note','Belum ada anak terhubung. Hubungi admin TPQ.'));for(const r of rows){const c=node('article','ws-child'),avatar=node('div','ws-avatar','📚'),info=node('div','ws-child-info');info.append(node('div','ws-note','NIS: '+(r.nis||'—')),node('div','ws-note','Kelas '+(r.nama_kelas||'—')+' • '+(r.hubungan||'Wali')),node('span','ws-status',r.status==='aktif'?'Santri aktif':String(r.status||'—')));c.append(avatar,info);const group=node('section','ws-child-group');const name=node('h3','ws-title ws-child-name',r.nama_santri);name.style.margin='0 0 6px';name.style.overflowWrap='anywhere';group.append(name,c);children.append(group);}}
  catch(e){if(token!==turn||profile!==owner||!allowed())return;children.replaceChildren(node('div','ws-note','Identitas santri gagal dimuat.'));btn('Coba lagi',home,children);}
 }
 const catalogMenu=['Etalase Kitab','@lihat_etalase_kitab',['admin','pengajar','wali_santri']];
 menus.push(catalogMenu);
 const catalogAllowed=()=>profile?.disetujui===true&&['admin','pengajar','wali_santri'].includes(profile.role)&&!$('app').hidden;
 async function compressCover(file){
  if(!file||!['image/jpeg','image/png'].includes(file.type))throw Error('Pilih foto JPG atau PNG.');
  const url=URL.createObjectURL(file);try{const img=new Image();img.src=url;await img.decode();const c=el('canvas');for(const max of [1000,800,600,450,320]){const scale=Math.min(1,max/Math.max(img.width,img.height));c.width=Math.max(1,Math.round(img.width*scale));c.height=Math.max(1,Math.round(img.height*scale));const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(img,0,0,c.width,c.height);for(const q of [.85,.7,.5,.35]){const blob=await new Promise(resolve=>c.toBlob(resolve,'image/jpeg',q));if(blob&&blob.size<=200000)return blob;}}throw Error('Foto tidak dapat dikompres hingga 200 KB.');}finally{URL.revokeObjectURL(url);}
 }
 async function catalog(){
  if(!catalogAllowed())return;const token=++turn,owner=profile,valid=()=>token===turn&&profile===owner&&catalogAllowed();
  $('app').classList.remove('ws-home');$('heading').textContent='Etalase Kitab';$('tools').replaceChildren();$('content').replaceChildren();msg('');
  if(allowed())homeButton();else btn('Kembali ke menu',()=>$('menu').scrollIntoView({block:'start'}));btn('Muat ulang',catalog);
  const area=node('section','ws-shop');$('content').append(area);const hero=node('div','ws-hero');const symbol=node('div','ws-shop-symbol');const logo=node('img','ws-shop-logo');logo.src='logo.png';logo.alt='Logo TPQ Alfalah';symbol.append(logo);hero.append(symbol,node('h2','ws-greeting','Etalase Kitab'),node('div','ws-kicker','TPQ MUSLIMAT NU ALFALAH'),node('div','ws-kicker','Dk Bandung Ds Kendayakan'),node('strong','ws-sub',"Mencetak Generasi Berakhlaq Qur'ani"));area.append(hero);const loading=node('p','ws-note','Memuat katalog…');area.append(loading);$('panel').scrollIntoView({block:'start'});
  try{const [rows,photos]=await Promise.all([rpc('lihat_etalase_kitab'),rpc('lihat_foto_sampul_kitab')]);if(!valid())return;/* Urutan kode dipertahankan dari RPC lihat_etalase_kitab. */loading.remove();const paths=new Map(photos.map(r=>[String(r.kitab_id),r.foto_sampul_path]));const stats=node('div','ws-shop-stats');for(const [n,t] of [[rows.length,'Jenis Kitab'],[rows.filter(r=>Number(r.stok_tersedia)>0).length,'Tersedia'],[rows.filter(r=>Number(r.stok_tersedia)<=0).length,'Stok Habis']]){const box=node('div','ws-shop-stat');box.append(node('strong','',String(n)),node('div','ws-note',t));stats.append(box);}area.append(stats);
  const search=el('input');search.type='search';search.placeholder='Cari Nama Kitab...';search.setAttribute('aria-label','Cari Nama Kitab');const filter=el('select');filter.setAttribute('aria-label','Kategori Kitab');for(const v of ['Semua','Jilid Assyifa','Assyifa Pra Jilid','Assyifa Jilid 1','Assyifa Jilid 2','Assyifa Jilid 3','Assyifa Jilid 4','Kitab']){const o=el('option',v);o.value=v;filter.append(o);}area.append(search,filter);const grid=node('div','ws-shop-grid');area.append(grid,node('p','ws-shop-note','Pembelian Kitab Dilayani Oleh Petugas Kitab TPQ.'));
  const cards=[];for(const r of rows){const card=node('article','ws-shop-card'),cover=node('div','ws-shop-cover','📖'),path=paths.get(String(r.kitab_id));cover.append(node('small','','Belum Ada Foto'));card.append(cover,node('strong','',r.nama),node('strong','ws-shop-price','Rp'+Number(r.harga_jual).toLocaleString('id-ID')),node('div','ws-shop-status '+(Number(r.stok_tersedia)<=0?'empty':Number(r.stok_tersedia)<=3?'low':'ready'),'● '+r.status_stok),node('div','ws-note','Stok: '+r.stok_tersedia+' Buah'));cards.push([r,card]);grid.append(card);
  if(path){query(db.storage.from('foto-sampul-kitab').createSignedUrl(path,600)).then(x=>{if(!valid())return;const img=el('img');img.alt='Sampul '+r.nama;img.onload=()=>{if(valid())cover.replaceChildren(img)};img.src=x.signedUrl;}).catch(()=>{if(valid())cover.textContent='Foto Tidak Dapat Dimuat';});}
  if(owner.role==='admin'){const input=el('input');input.type='file';input.accept='image/jpeg,image/png';input.hidden=true;const camera=el('input');camera.type='file';camera.accept=input.accept;camera.setAttribute('capture','environment');camera.hidden=true;const upload=async file=>{if(!file||!valid())return;const blob=await compressCover(file);if(!valid())return;const key=String(r.kitab_id)+'/'+crypto.randomUUID()+'.jpg';await query(db.storage.from('foto-sampul-kitab').upload(key,blob,{contentType:'image/jpeg'}));try{await rpc('atur_foto_sampul_kitab',{p_kitab_id:r.kitab_id,p_foto_path:key});}catch(e){throw Error('Foto terunggah tetapi gagal ditautkan: '+e.message);}if(valid())await catalog();};for(const f of [input,camera])f.onchange=async()=>{try{await upload(f.files[0]);}catch(e){if(valid())msg(e.message);}finally{f.value='';}};card.append(input,camera);btn('Kamera',()=>camera.click(),card);btn('Galeri',()=>input.click(),card);if(path)btn('Hapus Foto',async()=>{if(!valid()||!confirm('Lepaskan foto sampul ini dari katalog?'))return;await rpc('atur_foto_sampul_kitab',{p_kitab_id:r.kitab_id,p_foto_path:null});if(valid())await catalog();},card);}
  }const apply=()=>{let count=0;for(const [r,c] of cards){const norm=v=>String(v).toLowerCase().replace(/\bjilid\b/g,'').replace(/\s+/g,' ').trim();const assyifa=/^assyifa\b/i.test(r.nama);const category=filter.value==='Semua'||(filter.value==='Jilid Assyifa'&&assyifa)||(filter.value==='Kitab'&&!assyifa)||r.nama===filter.value;const visible=category&&norm(search.value).split(' ').every(t=>norm(r.nama).includes(t));c.hidden=!visible;if(visible)count++;}empty.hidden=count!==0;};const empty=node('p','ws-note','Tidak Ada Kitab Yang Cocok.');grid.after(empty);search.oninput=apply;filter.onchange=apply;apply();
  }catch(e){if(valid()){loading.textContent='Katalog gagal dimuat: '+e.message;}}
 }
 document.head.append(el('style',` .ws-shop{background:#f7f8f2;color:#174b34;padding:10px;border-radius:16px;min-width:0}.ws-shop-symbol{font-size:34px}.ws-shop-stats,.ws-shop-grid{display:grid;gap:8px;margin:12px 0}.ws-shop-stats{grid-template-columns:repeat(3,minmax(0,1fr))}.ws-shop-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.ws-shop-stat,.ws-shop-card{background:white;border:1px solid #dce8dd;border-radius:14px;padding:10px;min-width:0;overflow-wrap:anywhere}.ws-shop-stat{text-align:center}.ws-shop-stat strong{font-size:24px}.ws-shop-card{display:flex;flex-direction:column;gap:6px}.ws-shop-card[hidden]{display:none!important}.ws-shop-cover{height:140px;background:#e8efe5;border-radius:10px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:32px;overflow:hidden}.ws-shop-cover small{font-size:11px}.ws-shop-cover img{width:100%;height:100%;object-fit:contain}.ws-shop-price{font-size:18px;color:#075b38}.ws-shop-status{font-size:12px;font-weight:bold}.ws-shop-status.empty{color:#b42318}.ws-shop-status.low{color:#946200}.ws-shop-status.ready{color:#15803d}.ws-shop-note{background:#e6efe2;padding:12px;border-radius:10px}.ws-shop input,.ws-shop select{box-sizing:border-box;width:100%;margin:5px 0}.ws-shop input[hidden]{display:none!important}.ws-shop-card button{margin:0;min-width:0;font-size:12px} `));
 start=async function(){++turn;$('app').classList.remove('ws-wali','ws-home');await oldStart();if(allowed())await home();};
 show=async function(m){if(m===catalogMenu||m[0]==='Etalase Kitab')return catalog();++turn;if(allowed()){$('app').classList.remove('ws-home');}await oldShow(m);if(allowed()&&!$('app').classList.contains('ws-home'))homeButton();};
 document.head.append(el('style',`
 @media screen{
 #app.ws-wali #actions{background:#f8faf5;border-color:#dce7db} #app.ws-home #menu{display:none} #app.ws-home #heading{display:none} #app.ws-home #panel{padding:10px;background:#f7f8f2} #app.ws-wali #content{min-width:0;max-width:100%} #app.ws-wali #tools .ws-home-button{background:#075b38;color:white}
 .ws-hero{position:relative;overflow:hidden;background:linear-gradient(135deg,#06452c,#087547);color:white;padding:22px 16px;border-radius:18px;border-bottom:4px solid #d9bb77;text-align:center;isolation:isolate}.ws-hero:before{content:'';position:absolute;inset:0;z-index:-1;opacity:.15;background-image:repeating-linear-gradient(45deg,transparent 0 22px,#d9bb77 23px 24px,transparent 25px 46px),repeating-linear-gradient(-45deg,transparent 0 22px,#d9bb77 23px 24px,transparent 25px 46px)}.ws-logo{width:54px;height:54px;object-fit:contain;background:white;border-radius:50%;padding:4px}.ws-kicker{font-size:11px;letter-spacing:.08em;color:#f5dca0;margin-top:8px}.ws-hero .ws-greeting{color:white;margin:10px 0 4px;font-size:clamp(16px,5vw,24px);line-height:1.3}.ws-name{font-size:17px}.ws-sub{display:block;font-weight:700;font-size:13px;color:#e3f2e8;margin-top:8px}.ws-title{font-size:17px;color:#174b34;margin:18px 0 10px}.ws-children{display:grid;gap:10px}.ws-child{display:flex;align-items:center;gap:12px;padding:14px;background:white;border:1px solid #dce8dd;border-radius:16px}.ws-avatar{flex:none;width:48px;height:48px;border-radius:50%;background:#e5f3e7;display:grid;place-items:center;font-size:25px}.ws-child-info{min-width:0;overflow-wrap:anywhere}.ws-child-name{color:#174b34}.ws-note{font-size:13px;color:#53685b;line-height:1.5}.ws-status{display:inline-block;color:#17643a;background:#e5f3e7;padding:3px 8px;border-radius:12px;font-size:12px;margin-top:5px}.ws-services{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.ws-services .ws-service{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;min-height:94px;min-width:0;margin:0;padding:8px 4px;background:white;color:#174b34;border:1px solid #dce8dd;border-radius:14px;font-size:12px;line-height:1.25}.ws-icon{display:grid;place-items:center;width:38px;height:38px;border-radius:12px;background:#e5f3e7;font-size:22px}.ws-service:nth-child(3n+2) .ws-icon{background:#fff0d8}.ws-service:nth-child(3n) .ws-icon{background:#e5edf9}.ws-quote{margin-top:18px;padding:16px;background:#e9f1e4;border-radius:14px;text-align:center}.ws-arab{font-size:21px;color:#245c39;margin-bottom:8px;line-height:1.7}
 @media(max-width:340px){.ws-services{grid-template-columns:repeat(2,minmax(0,1fr))}}
 } @media print{.ws-home-button{display:none!important}}
 `));
})();
/* WS.02B.4 — pengaturan stok awal kitab */
(function(){
 const previousShow=show;
 const allowed=()=>profile?.role==='admin'&&profile.disetujui;
 async function opening(m){
  if(!allowed())throw Error('Akses ditolak');
  const [books,initial,stock]=await Promise.all([read('kitab'),read('stok_awal_kitab'),read('laporan_stok_kitab')]);
  if(!allowed()||$('heading').textContent!==m[0])return;
  const area=$('content');area.replaceChildren(el('h3','Pengaturan Stok Awal Kitab'),el('p','Persediaan sebelum penggunaan aplikasi. Tidak menambah pembelian atau mengurangi kas kitab.'));
  const f=el('form'),sel=el('select'),qty=el('input'),cost=el('input'),status=el('p'),value=el('p'),save=el('button','Simpan Stok Awal');
  sel.required=true;sel.append(new Option('-- Pilih kitab --',''));
  const list=books.filter(r=>r.aktif).sort((a,b)=>String(a.kode).localeCompare(String(b.kode)));
  for(const k of list)sel.append(new Option(k.nama,String(k.id)));
  for(const i of [qty,cost]){i.type='number';i.min='0';i.step='1';i.required=true;}
  qty.max='2147483647';cost.max=String(Number.MAX_SAFE_INTEGER);
  for(const [label,i] of [['Nama kitab',sel],['Jumlah stok awal',qty],['Harga modal per kitab (Rp)',cost]]){const l=el('label',label);l.append(i);f.append(l);}
  let locked=true,busy=false;
  function refresh(){const valid=!!sel.value&&!locked&&qty.value!==''&&cost.value!==''&&qty.validity.valid&&cost.validity.valid&&Number.isSafeInteger(Number(qty.value))&&Number.isSafeInteger(Number(cost.value))&&Number.isSafeInteger(Number(qty.value)*Number(cost.value));save.disabled=busy||!valid;value.textContent=valid?'Nilai persediaan: '+rupiah(Number(qty.value)*Number(cost.value)):'';}
  function select(){const k=list.find(r=>String(r.id)===sel.value),a=initial.find(r=>String(r.kitab_id)===sel.value),r=stock.find(r=>String(r.kitab_id)===sel.value);locked=!k||!r||[r.stok_masuk,r.stok_keluar,r.stok_inventaris].some(n=>Number(n||0)>0);qty.value=k?String(a?.jumlah??0):'';cost.value=k?String(a?.harga_modal??k.harga_beli):'';qty.disabled=cost.disabled=locked;status.textContent=!k?'Pilih kitab terlebih dahulu.':!r?'Data laporan stok tidak tersedia.':locked?'Terkunci: kitab sudah memiliki transaksi.':'Dapat diatur sebelum transaksi pertama. Penguncian akhir diperiksa database.';refresh();}
  sel.onchange=select;qty.oninput=cost.oninput=refresh;save.type='submit';f.append(status,value,save);area.append(f);btn('Batal',()=>show(m),area);select();
  f.onsubmit=async e=>{e.preventDefault();refresh();if(save.disabled||!allowed())return;if(!confirm('Simpan stok awal '+sel.selectedOptions[0].text+'?'))return;busy=true;sel.disabled=qty.disabled=cost.disabled=true;refresh();try{await rpc('atur_stok_awal_kitab',{p_kitab_id:Number(sel.value),p_jumlah:Number(qty.value),p_harga_modal:Number(cost.value)});await show(m);msg('Stok awal berhasil disimpan.');}catch(e){msg(e.message);}finally{busy=false;sel.disabled=false;qty.disabled=cost.disabled=locked;refresh();}};
  f.scrollIntoView({block:'start'});
 }
 show=async function(m){await previousShow(m);if(!allowed()||$('heading').textContent!==m[0])return;if(m[1]==='laporan_stok_kitab'){const b=btn('Stok Awal Kitab',()=>opening(m));const before=Array.from($('tools').children).find(x=>x.textContent.trim()==='Pembelian kitab');if(before)before.before(b);}if(m[1]==='ringkasan_kas_kitab'){for(const b of $('tools').querySelectorAll('button'))if(b.textContent.trim()==='Atur stok awal')b.remove();}};
})();
// Inisialisasi dipanggil setelah seluruh paket, termasuk WS.04C.9D.6E.

/* WS.03B.1: tampilan daftar jadwal */
document.head.append(el("style",`@media screen and (max-width:600px){#content table.ws03-jadwal{width:100%;font-size:12px}#content table.ws03-jadwal td,#content table.ws03-jadwal th{min-width:0;padding:8px 5px;overflow-wrap:normal}#content table.ws03-jadwal td:nth-child(3){white-space:nowrap}}`));

// WS.03D.4: shared signature rows; presentation only.
{
 const css=el('style');
 css.textContent=`
 .ttd4N,.ttdInventaris4M2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(3,minmax(1em,auto)) 70px auto;column-gap:20px;row-gap:0;text-align:center;break-inside:avoid;font-size:13px;line-height:1;}
 .ttd4N>div,.ttdInventaris4M2>div{display:contents;}
 .ttd4N>div>*,.ttdInventaris4M2>div>*{margin:0!important;padding:0!important;line-height:1!important;align-self:start;min-width:0;}
 .ttd4N>div:first-child>*,.ttdInventaris4M2>div:first-child>*{grid-column:1;}
 .ttd4N>div:nth-child(2)>*,.ttdInventaris4M2>div:nth-child(2)>*{grid-column:2;}
 .ttd4N>div>:nth-child(1),.ttdInventaris4M2>div>:nth-child(1){grid-row:1;}
 .ttd4N>div>:nth-child(2),.ttdInventaris4M2>div>:nth-child(2){grid-row:2;}
 .ttd4N>div>:nth-child(3),.ttdInventaris4M2>div>:nth-child(3){grid-row:3;}
 .ttd4N>div>:nth-child(4),.ttdInventaris4M2>div>:nth-child(4){grid-row:4;}
 .ttd4N>div>:nth-child(5),.ttdInventaris4M2>div>:nth-child(5){grid-row:5;}
 .ttd4N>div>strong,.ttdInventaris4M2>div>strong,.ttd4k>div>b{font-weight:700;text-decoration:none;}
 .ttd4k{align-items:stretch;break-inside:avoid;}
 .ttd4k>div{display:grid;grid-template-rows:1fr 65px auto;align-items:start;line-height:1;}
 .pengesahan4E{line-height:1;}
 @media print{.ttd4N,.ttdInventaris4M2{font-size:11pt!important;grid-template-rows:repeat(3,minmax(1em,auto)) 70px auto;}}
 `;
 document.head.append(css);
}

/* WS.04A.5 — Absensi Bersama, rekap tanpa identitas santri lain */
(function(){
 const prev=show;
 const allowed=()=>profile?.disetujui===true&&['admin','pengajar','wali_santri'].includes(profile.role);
 async function staffSummary(k,d){
  const [sem,students,history]=await Promise.all([read('semester'),readRowsWS14C('santri','id,tanggal_masuk',q=>q.eq('kelas_id',k).eq('status','aktif')),readRowsWS14C('riwayat_kelas_santri','id,santri_id,semester_id',q=>q.eq('kelas_id',k))]);
  const active=sem.filter(x=>x.aktif&&x.tanggal_mulai<=d&&x.tanggal_selesai>=d);if(active.length!==1)return [];
  const ids=new Map(students.filter(x=>!x.tanggal_masuk||x.tanggal_masuk<=d).map(x=>[String(x.id),x]));
  const rr=history.filter(x=>ids.has(String(x.santri_id))&&String(x.semester_id)===String(active[0].id));if(!rr.length)return [];
  const aa=await readInWS14C('absensi_santri','id,riwayat_kelas_id,status','riwayat_kelas_id',rr.map(x=>x.id),q=>q.eq('tanggal',d),[['id',false]]);
  const by=new Map();for(const a of aa)if(!by.has(String(a.riwayat_kelas_id)))by.set(String(a.riwayat_kelas_id),a.status);
  const counts=new Map();for(const r of rr){const st=by.get(String(r.id))||'belum_diabsen';counts.set(st,(counts.get(st)||0)+1);}return [...counts].map(([status,jumlah])=>({status,jumlah}));
 }
 async function open(m){
  if(!allowed())throw Error('Akses ditolak');
  const owner=profile, area=el('section');area.className='ws-attendance';
  $('heading').textContent='Absensi Bersama';$('tools').replaceChildren();$('content').replaceChildren(area);msg('');
  const valid=()=>profile===owner&&allowed()&&area.isConnected;
  btn('Kembali',()=>show(m));
  const hero=el('div');hero.className='ws-hero';const logo=el('img');logo.className='ws-logo';logo.src='logo.png';logo.alt='Logo TPQ Alfalah';
  for(const [tag,cls,text] of [['h2','ws-greeting','ABSENSI BERSAMA'],['div','ws-kicker','TPQ MUSLIMAT NU ALFALAH'],['div','ws-kicker','Dk Bandung Ds Kendayakan'],['strong','ws-sub',"Mencetak Generasi Berakhlaq Qur'ani"]]){const n=el(tag,text);n.className=cls;hero.append(n);}hero.prepend(logo);area.append(hero);
  const note=el('p','Memuat pilihan kelas…');area.append(note);
  const rows=owner.role==='wali_santri'?await rpc('lihat_anak_wali'):await read('kelas');if(!valid())return;
  const classes=new Map();for(const r of rows){const id=owner.role==='wali_santri'?r.kelas_id:r.id;if(id!=null)classes.set(String(id),String(r.nama_kelas||id));}
  if(!classes.size){note.textContent='Belum ada kelas yang tersedia.';return;}note.remove();
  const sel=el('select'),date=el('input');date.type='date';date.max=today();date.value=today();date.required=true;
  for(const [id,name] of [...classes].sort((a,b)=>a[1].localeCompare(b[1],'id',{numeric:true})))sel.append(new Option(/^kelas\s/i.test(name)?name:'Kelas '+name,id));
  for(const [label,input] of [['Kelas',sel],['Tanggal',date]]){const l=el('label',label);l.append(input);area.append(l);}
  const controls=el('div'),result=el('div');area.append(controls,result);let seq=0;
  async function load(){const token=++seq;result.replaceChildren(el('p','Memuat rekap…'));if(!date.value||date.value>today()){result.textContent='Pilih tanggal yang valid.';return;}
   try{const kalender=await rpc('status_kalender_14f',{p_tanggal:date.value,p_kelas_id:Number(sel.value)});if(!valid()||token!==seq)return;
   if(typeof kalender?.tutup_absensi!=='boolean')throw Error('Status kalender belum dapat diverifikasi.');
   if(kalender.tutup_absensi){result.replaceChildren(el('h3','Absensi ditutup menurut kalender TPQ'),el('p',(kalender.judul||[]).join(' • ')),el('p','Hari ini tidak dihitung sebagai Alfa atau Belum Diabsen.'));return;}
   const data=owner.role==='wali_santri'?await rpc('lihat_absensi_bersama',{p_kelas_id:Number(sel.value),p_tanggal:date.value}):await staffSummary(sel.value,date.value);if(!valid()||token!==seq)return;result.replaceChildren();if(!Array.isArray(data)||!data.length){result.textContent='Belum ada data rekap untuk tanggal ini.';return;}
   const groups=[['Hadir',['h','hadir'],'#17643a','#e5f3e7'],['Sakit',['s','sakit'],'#805500','#fff1cf'],['Izin',['i','izin'],'#245b91','#e5edf9'],['Alfa',['a','alfa','alpa'],'#a32626','#fce7e7'],['Belum Diabsen',['belum diabsen','belum_diabsen','belum','b','belum absen','belum_absen'],'#53685b','#eef1ee']];
   const grid=el('div');grid.className='ws-attendance-grid';const seen=new Set();for(const [label,keys,color,bg] of groups){const matches=data.filter(r=>keys.includes(String(r.status??'').trim().toLowerCase()));matches.forEach(r=>seen.add(r));const card=el('div');card.style.cssText='background:'+bg+';color:'+color;card.append(el('strong',String(matches.reduce((n,r)=>n+Number(r.jumlah),0))),el('span',label));grid.append(card);}result.append(grid);for(const r of data.filter(r=>!seen.has(r)))result.append(el('p',String(r.status??'Status belum dikenal')+': '+String(r.jumlah)));result.append(el('p','Rekap kelas • '+tanggal4b(date.value)+'. Rekap berdasarkan daftar santri aktif saat ini.')); 
   }catch(e){if(valid()&&token===seq)result.textContent='Rekap gagal dimuat: '+e.message;}}
  btn('Muat ulang',load,controls);sel.onchange=date.onchange=load;await load();
 }
 show=async function(m){await prev(m);if(allowed()&&m[1]==='laporan_absensi_harian'&&$('heading').textContent===m[0])btn('Absensi Bersama',()=>open(m));};
 document.head.append(el('style',`.ws-attendance{min-width:0}.ws-attendance label{display:block;margin:10px 0}.ws-attendance-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:12px 0}.ws-attendance-grid>div{border-radius:12px;padding:12px;text-align:center;display:grid;gap:4px}.ws-attendance-grid strong{font-size:25px}.ws-attendance-grid span{font-size:13px}.ws-attendance-grid>div:last-child{grid-column:1/-1}`));
})();

/* WS.04A.5.1 + WS.04B — riwayat individual dan grafik */
(function(){
 const previous=show;
 const allowed=()=>profile?.disetujui===true&&['admin','pengajar','wali_santri'].includes(profile.role);
 const labels={H:'Hadir',S:'Sakit',I:'Izin',A:'Alfa'};
 const code=v=>({HADIR:'H',SAKIT:'S',IZIN:'I',ALFA:'A',ALPA:'A'}[String(v).toUpperCase()]||String(v).toUpperCase());
 async function open(m,graph){
  if(!allowed())return;const owner=profile,area=el('section');area.className='ws-attendance ws-individual';
  const title=graph?'Grafik Kehadiran':'Absensi Per Santri';$('heading').textContent=title;$('tools').replaceChildren();$('content').replaceChildren(area);msg('');
  const valid=()=>profile===owner&&allowed()&&area.isConnected;
  btn('Kembali',()=>show(m));
  const hero=el('div');hero.className='ws-hero';const logo=el('img');logo.src='logo.png';logo.alt='Logo TPQ Alfalah';logo.className='ws-logo';hero.append(logo);
  for(const [tag,cls,text] of [['h2','ws-greeting',title.toUpperCase()],['div','ws-kicker','TPQ MUSLIMAT NU ALFALAH'],['div','ws-kicker','Dk Bandung Ds Kendayakan'],['strong','ws-sub',"Mencetak Generasi Berakhlaq Qur'ani"]]){const n=el(tag,text);n.className=cls;hero.append(n);}area.append(hero);
  const note=el('p','Memuat santri…');area.append(note);
  const wali=owner.role==='wali_santri';const students=wali?await rpc('lihat_anak_wali'):await readRowsWS14C('santri','id,nama_lengkap,nis,kelas_id',q=>q,[['nama_lengkap',true]]);if(!valid())return;
  if(!students.length){note.textContent='Belum ada santri yang tersedia.';return;}note.remove();
  const sel=el('select'),from=el('input'),to=el('input');from.type=to.type='date';from.value=today().slice(0,7)+'-01';to.value=to.max=from.max=today();
  for(const r of students)sel.append(new Option((r.nama_santri||r.nama_lengkap)+' | '+(r.nis||'—'),String(wali?r.santri_id:r.id)));
  const filters=el('div');filters.className='ws-att-filter';for(const [t,i] of [['Nama santri',sel],['Dari tanggal',from],['Sampai tanggal',to]]){const l=el('label',t);l.append(i);filters.append(l);}area.append(filters);
  if(graph){
   const mode=el('select'),period=el('select'),month=el('input');month.type='month';month.value=today().slice(0,7);month.max=month.value;
   for(const [v,t] of [['month','Bulanan'],['semester','Semester'],['year','Tahunan (tahun pelajaran)'],['manual','Manual']])mode.append(new Option(t,v));
   const add=(t,i)=>{const l=el('label',t);l.append(i);filters.insertBefore(l,from.parentNode);return l;};
   add('Periode grafik',mode);const ml=add('Bulan dan tahun',month),pl=add('Periode pendidikan',period);
   let sem=[],years=[];try{[sem,years]=await Promise.all([read('semester'),read('tahun_ajaran')]);}catch(e){area.append(el('p','Kalender pendidikan tidak dapat dimuat. Gunakan Bulanan atau Manual.'));}
   if(!valid())return;
   function sync(reset){const v=mode.value;ml.hidden=v!=='month';pl.hidden=!['semester','year'].includes(v);from.parentNode.hidden=to.parentNode.hidden=v!=='manual';
    if(reset){period.replaceChildren();if(v==='semester')for(const r of sem)period.append(new Option((years.find(y=>String(y.id)===String(r.tahun_ajaran_id))?.nama||'')+' • '+r.nama,String(r.id)));if(v==='year')for(const r of years)period.append(new Option(r.nama,String(r.id)));const active=sem.find(r=>r.aktif);if(active)period.value=String(v==='year'?active.tahun_ajaran_id:active.id);}
    if(v==='month'){const [y,m]=month.value.split('-').map(Number);from.value=month.value+'-01';to.value=month.value+'-'+String(new Date(Date.UTC(y,m,0)).getUTCDate()).padStart(2,'0');}
    if(v==='semester'||v==='year'){const list=sem.filter(r=>String(v==='year'?r.tahun_ajaran_id:r.id)===period.value);from.value=list.map(r=>r.tanggal_mulai).sort()[0]||'';to.value=list.map(r=>r.tanggal_selesai).sort().pop()||'';}
    if(v!=='manual'&&to.value>today())to.value=today();
   }
   mode.onchange=()=>{sync(true);load();};period.onchange=month.onchange=()=>{sync(false);load();};sync(true);
  }
  const result=el('div');area.append(result);let seq=0,ready=false;
  const print=btn('Cetak / Simpan PDF',async()=>{if(!ready||!valid())return;const snapshot=result.cloneNode(true),student=students.find(r=>String(wali?r.santri_id:r.id)===sel.value);const w=window.open('','_blank');if(!w)throw Error('Izinkan pop-up untuk mencetak.');try{const [p,classes]=await Promise.all([pengaturan4E(),rpc('daftar_wali_kelas_4f').catch(()=>[])]);if(!valid()){w.close();return;}const d=w.document;d.open();d.write(`<!doctype html><html lang="id"><head><meta charset="utf-8"><title>${title}</title><style>@page{size:A4 portrait;margin:14mm}body{font:11pt Arial,sans-serif;color:#172c23;margin:0}header{display:flex;align-items:center;gap:12px;border-bottom:4px double #075b38;padding-bottom:8px;text-align:center}header img{width:65px;height:65px;object-fit:contain}header div{flex:1}h1{text-align:center;font-size:15pt}h2{font-size:19pt}h3{font-size:12pt}p{margin:8px 0}svg{display:block;width:100%;max-height:105mm}table{width:100%;border-collapse:collapse}td,th{border:1px solid #888;padding:5px}footer{display:grid;grid-template-columns:1fr 1fr;text-align:center;line-height:1;gap:0 12px;margin-top:20px;break-inside:avoid}*{print-color-adjust:exact;-webkit-print-color-adjust:exact}</style></head><body></body></html>`);d.close();const h=d.createElement('header');for(const n of isiKopAlfalah(p)){if(n.tagName==='IMG')n.src=new URL('logo.png',location.href).href;h.append(d.importNode(n,true));}d.body.append(h);const heading=d.createElement('h1');heading.textContent=title.toUpperCase();d.body.append(heading,d.importNode(snapshot,true));const f=d.createElement('footer');for(const text of ['Wali Kelas','Kendayakan, '+tanggal4b(today()),'','Mengetahui,','','Kepala TPQ MNU Alfalah']){const n=d.createElement('div');n.textContent=text||' ';f.append(n);}for(let i=0;i<2;i++){const n=d.createElement('div');n.style.height='65px';f.append(n);}for(const text of [classes.find(r=>String(r.kelas_id)===String(student?.kelas_id))?.nama_wali_kelas||'........................',p.nama_kepala_tpq||'........................']){const n=d.createElement('strong');n.textContent=text;f.append(n);}d.body.append(f);await Promise.all(Array.from(d.images).map(i=>i.decode().catch(()=>{})));await ws14hPrint(d,d.body,{jenis:'LAPORAN_PENDIDIKAN'},()=>{w.focus();w.print();},[f]);}catch(e){w.close();throw e;}});print.disabled=true;
  async function load(){const token=++seq;ready=false;print.disabled=true;result.replaceChildren(el('p','Memuat data…'));const id=sel.value,a=from.value,b=to.value;if(!a||!b||a>b||b>today()){result.textContent='Rentang tanggal tidak valid.';return;}
   try{let rows;if(wali){rows=(await rpc('lihat_absensi_wali')).filter(r=>String(r.santri_id)===id&&r.tanggal>=a&&r.tanggal<=b);}else{const history=await readRowsWS14C('riwayat_kelas_santri','id',q=>q.eq('santri_id',id));rows=history.length?await readInWS14C('absensi_santri','id,tanggal,status,keterangan,riwayat_kelas_id','riwayat_kelas_id',history.map(r=>r.id),q=>q.gte('tanggal',a).lte('tanggal',b),[['id',false]]):[];}
   if(!valid()||token!==seq)return;result.replaceChildren(el('h3',sel.selectedOptions[0].text),el('p',tanggal4b(a)+' – '+tanggal4b(b)));const days=new Map();for(const r of rows){if(!days.has(r.tanggal))days.set(r.tanggal,r);else{result.append(el('p','Ada catatan ganda pada tanggal yang sama. Periksa data absensi sebelum menggunakan grafik.'));return;}}rows=[...days.values()].sort((x,y)=>y.tanggal.localeCompare(x.tanggal));if(!rows.length){result.append(el('p','Belum ada data absensi pada periode ini.'));return;}
   const counts={H:0,S:0,I:0,A:0};let unknown=0;for(const r of rows){const k=code(r.status);if(Object.hasOwn(counts,k))counts[k]++;else unknown++;}
   if(graph){const total=Object.values(counts).reduce((x,y)=>x+y,0);if(unknown){result.append(el('p','Ada status tidak dikenal; grafik tidak dihitung.'));return;}const pct=100*counts.H/total;const headline=el('h2',pct.toLocaleString('id-ID',{maximumFractionDigits:1})+'% Hadir');headline.style.color=pct>=90?'#075b38':pct>50?'#805500':'#a32626';result.append(headline,el('p','Dari '+total+' hari tercatat. Hari tanpa absensi, termasuk libur yang ditetapkan, tidak dihitung.'));const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 340 245');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','Grafik persentase kehadiran');const draw=(tag,attrs,text)=>{const n=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);if(text!=null)n.textContent=text;svg.append(n);};for(const n of [0,25,50,75,100]){const y=190-n*1.6;draw('line',{x1:40,x2:334,y1:y,y2:y,stroke:'#dce4dd'});draw('text',{x:35,y:y+4,'text-anchor':'end','font-size':10,fill:'#34483c'},n+'%');}Object.entries(counts).forEach(([k,c],i)=>{const x=78+i*73,v=100*c/total,y=190-v*1.6;draw('rect',{x:x-20,y,width:40,height:v*1.6,rx:3,fill:{H:'#17643a',S:'#c49a31',I:'#245b91',A:'#a32626'}[k]});draw('text',{x,y:y-7,'text-anchor':'middle','font-size':12,'font-weight':'bold',fill:'#172c23'},v.toLocaleString('id-ID',{maximumFractionDigits:1})+'%');draw('text',{x,y:209,'text-anchor':'middle','font-size':12,fill:'#172c23'},labels[k]);draw('text',{x,y:226,'text-anchor':'middle','font-size':11,fill:'#34483c'},c+' hari');});result.append(svg);result.append(el('p','Warna persentase: hijau ≥90%, kuning >50% hingga <90%, merah ≤50%.'));}
   else{const t=el('table'),head=el('tr');for(const x of ['Tanggal','Status','Keterangan'])head.append(el('th',x));t.append(head);for(const r of rows){const tr=el('tr');tr.append(el('td',tanggal4b(r.tanggal)),el('td',labels[code(r.status)]||r.status),el('td',r.keterangan||'—'));t.append(tr);}result.append(t);}ready=true;print.disabled=false;
   }catch(e){if(valid()&&token===seq)result.textContent='Data gagal dimuat: '+e.message;}}
  btn('Muat ulang',load,filters);sel.onchange=from.onchange=to.onchange=load;await load();
 }
 show=async function(m){await previous(m);if(!allowed()||m[1]!=='laporan_absensi_harian'||$('heading').textContent!==m[0])return;const tools=$('tools');const individual=btn('Absensi Per Santri',()=>open(m,false)),graph=btn('Grafik Kehadiran',()=>open(m,true));const shared=[...tools.children].find(b=>b.textContent==='Absensi Bersama');if(shared){tools.prepend(individual,shared,graph);}if(profile.role==='wali_santri'){for(const b of [...tools.children])if(['Muat ulang','Cetak / Simpan PDF'].includes(b.textContent))b.remove();$('content').replaceChildren(el('p','Pilih Absensi Per Santri, Absensi Bersama atau Grafik Kehadiran.'));}};
 document.head.append(el('style',`.ws-att-filter label[hidden]{display:none!important}.ws-att-bar{margin:12px 0}.ws-att-track{height:14px;background:#e5eae5;border-radius:8px;overflow:hidden}.ws-att-track>div{height:100%;border-radius:8px}.ws-individual table td,.ws-individual table th{min-width:0;overflow-wrap:anywhere}.ws-individual table{font-size:13px;width:100%}@media print{.ws-att-filter{display:none!important}.ws-att-bar{break-inside:avoid}.ws-att-track>div{print-color-adjust:exact;-webkit-print-color-adjust:exact}}`));
})();

/* WS.04C.3C — Grafik Prestasi numerik, tanpa mengubah modul sebelumnya */
(function(){
 const previous=show;
 const allowed=()=>profile?.disetujui===true&&['admin','pengajar','wali_santri'].includes(profile.role);
 const fmt=n=>n.toLocaleString('id-ID',{maximumFractionDigits:2});
 const color=n=>n>=90?'#075b38':n>50?'#c79b30':'#a32626';
 async function open(m){
  if(!allowed())return;
  const owner=profile,wali=owner.role==='wali_santri',area=el('section');area.className='ws-attendance ws-prestasi';
  $('heading').textContent='Grafik Prestasi';$('tools').replaceChildren();$('content').replaceChildren(area);msg('');btn('Kembali',()=>show(m));
  const valid=()=>profile===owner&&allowed()&&area.isConnected;
  const hero=el('div');hero.className='ws-hero';const logo=el('img');logo.src='logo.png';logo.alt='Logo TPQ Alfalah';logo.className='ws-logo';hero.append(logo);
  for(const [tag,cls,text] of [['h2','ws-greeting','GRAFIK PRESTASI'],['div','ws-kicker','TPQ MUSLIMAT NU ALFALAH'],['div','ws-kicker','Dk Bandung Ds Kendayakan'],['strong','ws-sub',"Mencetak Generasi Berakhlaq Qur'ani"]]){const n=el(tag,text);n.className=cls;hero.append(n);}area.append(hero);
  const note=el('p','Memuat pilihan…');area.append(note);
  const [students,subjects]=await Promise.all([wali?rpc('lihat_anak_wali'):readRowsWS14C('santri','id,nama_lengkap,nis,kelas_id',q=>q,[['nama_lengkap',true]]),pelajaranAktifWS()]);
  if(!valid())return;if(!students.length){note.textContent='Belum ada santri yang tersedia.';return;}note.remove();
  const sel=el('select'),subject=el('select'),mode=el('select'),period=el('select'),month=el('input'),from=el('input'),to=el('input');
  for(const r of students)sel.append(new Option((r.nama_santri||r.nama_lengkap)+' | '+(r.nis||'—'),String(wali?r.santri_id:r.id)));
  subject.append(new Option('Semua mata pelajaran',''));for(const r of subjects)subject.append(new Option(r.nama,String(r.id)));
  for(const [v,t] of [['month','Bulanan'],['semester','Semester'],['year','Tahunan (tahun pelajaran)'],['manual','Manual']])mode.append(new Option(t,v));
  month.type='month';month.value=month.max=today().slice(0,7);from.type=to.type='date';from.max=to.max=today();
  const filters=el('div');filters.className='ws-att-filter';area.append(filters);
  function field(t,i){const l=el('label',t);l.append(i);filters.append(l);return l;}
  field('Nama santri',sel);field('Mata pelajaran',subject);field('Periode grafik',mode);const ml=field('Bulan dan tahun',month),pl=field('Periode pendidikan',period),fl=field('Dari tanggal',from),tl=field('Sampai tanggal',to);
  let sem=[],years=[];try{[sem,years]=await Promise.all([read('semester'),read('tahun_ajaran')]);}catch(e){area.append(el('p','Kalender pendidikan tidak dapat dimuat. Gunakan Bulanan atau Manual.'));}if(!valid())return;
  const result=el('div');area.append(result);let seq=0;let ready=false;
  const print=btn('Cetak / Simpan PDF',async()=>{if(!ready||!valid())return;const snapshot=result.cloneNode(true),student=students.find(r=>String(wali?r.santri_id:r.id)===sel.value),token=seq;await cetakGrafikWS5($('heading').textContent,snapshot,student,()=>valid()&&token===seq);},filters);print.disabled=true;
  function sync(reset){const v=mode.value;ml.hidden=v!=='month';pl.hidden=!['semester','year'].includes(v);fl.hidden=tl.hidden=v!=='manual';
   if(reset){period.replaceChildren();if(v==='semester')for(const r of sem)period.append(new Option((years.find(y=>String(y.id)===String(r.tahun_ajaran_id))?.nama||'')+' • '+r.nama,String(r.id)));if(v==='year')for(const r of years)period.append(new Option(r.nama,String(r.id)));const active=sem.find(r=>r.aktif);if(active)period.value=String(v==='year'?active.tahun_ajaran_id:active.id);}
   if(v==='month'){const [y,m]=month.value.split('-').map(Number);from.value=month.value+'-01';to.value=month.value+'-'+String(new Date(Date.UTC(y,m,0)).getUTCDate()).padStart(2,'0');}
   if(v==='semester'||v==='year'){const list=v==='year'?years.filter(r=>String(r.id)===period.value):sem.filter(r=>String(r.id)===period.value);from.value=list[0]?.tanggal_mulai||'';to.value=list[0]?.tanggal_selesai||'';}
   if(v!=='manual'&&to.value>today())to.value=today();
  }
  async function load(){const token=++seq,a=from.value,b=to.value;ready=false;print.disabled=true;result.replaceChildren(el('p','Memuat nilai…'));if(!a||!b||a>b||b>today()){result.textContent='Rentang tanggal tidak valid.';return;}
   try{const rows=await rpc('lihat_grafik_prestasi',{p_santri_id:Number(sel.value),p_tanggal_awal:a,p_tanggal_akhir:b,p_pelajaran_id:subject.value?Number(subject.value):null});if(!valid()||token!==seq)return;
    result.replaceChildren(el('h3',sel.selectedOptions[0].text),el('p',subject.selectedOptions[0].text+' • '+tanggal4b(a)+' – '+tanggal4b(b)));
    if(!rows.length){result.append(el('p',wali?'Belum ada nilai evaluasi yang dapat ditampilkan pada periode ini. Nilai mengikuti penerbitan rapor.':'Belum ada data nilai evaluasi pada periode ini.'));return;}
    const vals=rows.map(r=>Number(r.nilai));if(vals.some(n=>!Number.isFinite(n)||n<0||n>100)){result.append(el('p','Data nilai tidak valid.'));return;}
    const avg=xs=>xs.reduce((s,n)=>s+n,0)/xs.length,groups=new Map();
    for(const r of rows){const key=mode.value==='month'||mode.value==='manual'?r.tanggal:mode.value==='semester'?r.tanggal.slice(0,7):String(r.semester_id);if(!groups.has(key))groups.set(key,[]);groups.get(key).push(Number(r.nilai));}
    const bulanID=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
    const points=[...groups].map(([key,xs])=>({label:mode.value==='year'?(sem.find(s=>String(s.id)===key)?.nama||'Semester '+key):mode.value==='semester'?bulanID[Number(key.slice(5,7))-1]+' '+key.slice(0,4):key.split('-').reverse().join('/'),value:avg(xs),count:xs.length}));
    const grid=el('div');grid.className='ws-prestasi-grid';for(const [label,n] of [['Rata-rata',avg(vals)],['Nilai terakhir (rata-rata tanggal terakhir)',avg(rows.filter(r=>r.tanggal===rows[rows.length-1].tanggal).map(r=>Number(r.nilai)))],['Terendah',Math.min(...vals)],['Tertinggi',Math.max(...vals)]]){const c=el('div'),v=el('strong',fmt(n));v.style.color=color(n);c.append(v,el('span',label));grid.append(c);}result.append(grid,el('p',rows.length+' nilai evaluasi • Rata-rata setiap batang berdasarkan nilai yang tersedia.'));
    const wrap=el('div');wrap.className='ws-prestasi-scroll';const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),w=points.length<=4?340:48+points.length*82;svg.setAttribute('viewBox',`0 0 ${w} 245`);svg.style.width='100%';svg.style.minWidth=points.length<=4?'0':w+'px';svg.style.height='auto';svg.setAttribute('role','img');svg.setAttribute('aria-label','Grafik nilai evaluasi');
    function draw(tag,attrs,text){const n=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);if(text!=null)n.textContent=text;svg.append(n);}
    for(const n of [0,25,50,75,100]){const y=190-n*1.6;draw('line',{x1:35,x2:w-5,y1:y,y2:y,stroke:'#dce4dd'});draw('text',{x:30,y:y+4,'text-anchor':'end','font-size':10,fill:'#34483c'},n);}
    points.forEach((p,i)=>{const x=35+(i+.5)*(w-40)/points.length,y=190-p.value*1.6;draw('rect',{x:x-20,y,width:40,height:p.value*1.6,rx:3,fill:color(p.value)});draw('text',{x,y:y-7,'text-anchor':'middle','font-size':11,'font-weight':'bold',fill:'#172c23'},fmt(p.value));draw('text',{x,y:210,'text-anchor':'middle','font-size':10,fill:'#172c23'},p.label);draw('text',{x,y:226,'text-anchor':'middle','font-size':10,fill:'#34483c'},p.count+' nilai');});svg.dataset.groupCount=points.length;svg.dataset.axisLeft=35;svg.dataset.groupStep=(w-40)/points.length;wrap.append(svg);result.append(wrap,el('p','Hijau 90–100: Sangat baik • Kuning >50 hingga <90: Perlu ditingkatkan • Merah 0–50: Perlu pendampingan.'));
    ready=true;print.disabled=false;
   }catch(e){if(valid()&&token===seq)result.textContent='Data gagal dimuat: '+e.message;}}
  btn('Muat ulang',load,filters);sel.onchange=subject.onchange=from.onchange=to.onchange=load;mode.onchange=()=>{sync(true);load();};period.onchange=month.onchange=()=>{sync(false);load();};sync(true);await load();
 }
 show=async function(m){await previous(m);if(allowed()&&m[1]==='laporan_kartu_prestasi'&&$('heading').textContent==='KARTU PRESTASI'){btn('Grafik Prestasi',()=>open(m));}};
 document.head.append(el('style',`.ws-prestasi-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:12px 0}.ws-prestasi-grid>div{background:#f0f5ef;border-radius:12px;padding:12px;text-align:center;display:grid;gap:4px}.ws-prestasi-grid strong{font-size:24px}.ws-prestasi-grid span{font-size:12px}.ws-prestasi-scroll{overflow-x:auto;max-width:100%;min-width:0}.ws-prestasi{min-width:0;max-width:100%}.ws-prestasi-scroll svg{display:block}`));
})();

/* WS.04C.4C — Grafik Gabungan */
(function(){
 const previous=show;
 const allowed=()=>profile?.disetujui===true&&['admin','pengajar','wali_santri'].includes(profile.role);
 const fmt=n=>n.toLocaleString('id-ID',{maximumFractionDigits:2});
 const color=n=>n>=90?'#075b38':n>50?'#c79b30':'#a32626';
 async function open(m){
  if(!allowed())return;
  const owner=profile,wali=owner.role==='wali_santri',area=el('section');area.className='ws-attendance ws-prestasi';
  $('heading').textContent='Grafik Gabungan';$('tools').replaceChildren();$('content').replaceChildren(area);msg('');btn('Kembali',()=>show(m));
  const valid=()=>profile===owner&&allowed()&&area.isConnected;
  const hero=el('div');hero.className='ws-hero';const logo=el('img');logo.src='logo.png';logo.alt='Logo TPQ Alfalah';logo.className='ws-logo';hero.append(logo);
  for(const [tag,cls,text] of [['h2','ws-greeting','GRAFIK GABUNGAN'],['div','ws-kicker','TPQ MUSLIMAT NU ALFALAH'],['div','ws-kicker','Dk Bandung Ds Kendayakan'],['strong','ws-sub',"Mencetak Generasi Berakhlaq Qur'ani"]]){const n=el(tag,text);n.className=cls;hero.append(n);}area.append(hero);
  const note=el('p','Memuat pilihan…');area.append(note);
  const [students,subjects]=await Promise.all([wali?rpc('lihat_anak_wali'):readRowsWS14C('santri','id,nama_lengkap,nis,kelas_id',q=>q,[['nama_lengkap',true]]),pelajaranAktifWS()]);
  if(!valid())return;if(!students.length){note.textContent='Belum ada santri yang tersedia.';return;}note.remove();
  const sel=el('select'),subject=el('select'),mode=el('select'),period=el('select'),month=el('input'),from=el('input'),to=el('input');
  for(const r of students)sel.append(new Option((r.nama_santri||r.nama_lengkap)+' | '+(r.nis||'—'),String(wali?r.santri_id:r.id)));
  subject.append(new Option('Semua mata pelajaran',''));for(const r of subjects)subject.append(new Option(r.nama,String(r.id)));
  for(const [v,t] of [['month','Bulanan'],['semester','Semester'],['year','Tahunan (tahun pelajaran)'],['manual','Manual']])mode.append(new Option(t,v));
  month.type='month';month.value=month.max=today().slice(0,7);from.type=to.type='date';from.max=to.max=today();
  const filters=el('div');filters.className='ws-att-filter';area.append(filters);
  function field(t,i){const l=el('label',t);l.append(i);filters.append(l);return l;}
  field('Nama santri',sel);field('Mata pelajaran',subject);field('Periode grafik',mode);const ml=field('Bulan dan tahun',month),pl=field('Periode pendidikan',period),fl=field('Dari tanggal',from),tl=field('Sampai tanggal',to);
  let sem=[],years=[];try{[sem,years]=await Promise.all([read('semester'),read('tahun_ajaran')]);}catch(e){area.append(el('p','Kalender pendidikan tidak dapat dimuat. Gunakan Bulanan atau Manual.'));}if(!valid())return;
  const result=el('div');area.append(result);let seq=0;let ready=false;
  const print=btn('Cetak / Simpan PDF',async()=>{if(!ready||!valid())return;const snapshot=result.cloneNode(true),student=students.find(r=>String(wali?r.santri_id:r.id)===sel.value),token=seq;await cetakGrafikWS5($('heading').textContent,snapshot,student,()=>valid()&&token===seq);},filters);print.disabled=true;
  function sync(reset){const v=mode.value;ml.hidden=v!=='month';pl.hidden=!['semester','year'].includes(v);fl.hidden=tl.hidden=v!=='manual';
   if(reset){period.replaceChildren();if(v==='semester')for(const r of sem)period.append(new Option((years.find(y=>String(y.id)===String(r.tahun_ajaran_id))?.nama||'')+' • '+r.nama,String(r.id)));if(v==='year')for(const r of years)period.append(new Option(r.nama,String(r.id)));const active=sem.find(r=>r.aktif);if(active)period.value=String(v==='year'?active.tahun_ajaran_id:active.id);}
   if(v==='month'){const [y,m]=month.value.split('-').map(Number);from.value=month.value+'-01';to.value=month.value+'-'+String(new Date(Date.UTC(y,m,0)).getUTCDate()).padStart(2,'0');}
   if(v==='semester'||v==='year'){const list=v==='year'?years.filter(r=>String(r.id)===period.value):sem.filter(r=>String(r.id)===period.value);from.value=list[0]?.tanggal_mulai||'';to.value=list[0]?.tanggal_selesai||'';}
   if(v!=='manual'&&to.value>today())to.value=today();
  }
  async function load(){const token=++seq,a=from.value,b=to.value;ready=false;print.disabled=true;result.replaceChildren(el('p','Memuat data gabungan…'));if(!a||!b||a>b||b>today()){result.textContent='Rentang tanggal tidak valid.';return;}
   try{const args={p_santri_id:Number(sel.value),p_tanggal_awal:a,p_tanggal_akhir:b};const [attendance,rows]=await Promise.all([rpc('lihat_grafik_kehadiran',args),rpc('lihat_grafik_prestasi',{...args,p_pelajaran_id:subject.value?Number(subject.value):null})]);if(!valid()||token!==seq)return;
    result.replaceChildren(el('h3',sel.selectedOptions[0].text),el('p',subject.selectedOptions[0].text+' • '+tanggal4b(a)+' – '+tanggal4b(b)));
    const avg=xs=>xs.length?xs.reduce((s,n)=>s+n,0)/xs.length:null;
    const vals=rows.map(r=>Number(r.nilai));if(vals.some(n=>!Number.isFinite(n)||n<0||n>100))throw Error('Data nilai tidak valid.');
    const rate=xs=>xs.length?100*xs.filter(r=>r.status==='H').length/xs.length:null;
    const grid=el('div');grid.className='ws-prestasi-grid';for(const [label,n,c,suffix] of [['Kehadiran',rate(attendance),'#3275b5','%'],['Prestasi',avg(vals),vals.length?color(avg(vals)):'#53685b','']]){const card=el('div'),v=el('strong',n===null?'—':fmt(n)+suffix);v.style.color=c;card.append(v,el('span',label));grid.append(card);}result.append(grid,el('p',attendance.length+' hari tercatat • '+rows.length+' nilai evaluasi. Kehadiran seluruh pelajaran; nilai sesuai pilihan pelajaran.'));
    if(!attendance.length&&!rows.length){result.append(el('p','Belum ada data pada periode ini.'));return;}
    if(!rows.length)result.append(el('p',wali?'Belum ada nilai yang dapat ditampilkan. Nilai mengikuti penerbitan rapor.':'Belum ada nilai evaluasi.'));
    const groups=new Map(),key=r=>mode.value==='year'?String(r.semester_id):mode.value==='semester'?r.tanggal.slice(0,7):r.tanggal;
    function group(r){const k=key(r);if(!groups.has(k))groups.set(k,{a:[],v:[]});return groups.get(k);}
    for(const r of attendance)group(r).a.push(r);for(const r of rows)group(r).v.push(Number(r.nilai));
    const months=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
    const points=[...groups].sort((x,y)=>mode.value==='year'?(sem.find(s=>String(s.id)===x[0])?.tanggal_mulai||x[0]).localeCompare(sem.find(s=>String(s.id)===y[0])?.tanggal_mulai||y[0]):x[0].localeCompare(y[0])).map(([k,g])=>({label:mode.value==='year'?(sem.find(s=>String(s.id)===k)?.nama||'Semester '+k):mode.value==='semester'?months[Number(k.slice(5,7))-1]+' '+k.slice(0,4):k.split('-').reverse().join('/'),a:rate(g.a),v:avg(g.v)}));
    const wrap=el('div');wrap.className='ws-prestasi-scroll';const svg=document.createElementNS('http://www.w3.org/2000/svg','svg'),w=points.length<=4?340:40+points.length*90;svg.setAttribute('viewBox',`0 0 ${w} 235`);svg.style.width='100%';svg.style.minWidth=points.length<=4?'0':w+'px';svg.setAttribute('role','img');svg.setAttribute('aria-label','Grafik gabungan kehadiran dan prestasi');
    function draw(tag,attrs,text){const n=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);if(text!=null)n.textContent=text;svg.append(n);}
    for(const n of [0,25,50,75,100]){const y=190-n*1.6;draw('line',{x1:30,x2:w-5,y1:y,y2:y,stroke:'#dce4dd'});draw('text',{x:25,y:y+4,'text-anchor':'end','font-size':10,fill:'#34483c'},n);}
    const step=(w-35)/points.length,bw=Math.min(26,step*.35);points.forEach((p,i)=>{const x=30+(i+.5)*step;for(const [n,c,dx,suffix] of [[p.a,'#3275b5',-bw/2-2,'%'],[p.v,p.v===null?'#53685b':color(p.v),bw/2+2,'']]){const cx=x+dx,y=n===null?190:190-n*1.6;if(n!==null)draw('rect',{x:cx-bw/2,y,width:bw,height:n*1.6,rx:2,fill:c});draw('text',{x:cx,y:y-5,'text-anchor':'middle','font-size':9,fill:c},n===null?'—':fmt(n)+suffix);}draw('text',{x,y:210,'text-anchor':'middle','font-size':9,fill:'#172c23'},p.label);});svg.dataset.groupCount=points.length;svg.dataset.axisLeft=30;svg.dataset.groupStep=step;wrap.append(svg);result.append(wrap,el('p','Biru: Kehadiran (%) • Hijau 90–100, kuning >50 hingga <90, merah 0–50: Prestasi • —: Belum ada data.'));
    ready=true;print.disabled=false;
   }catch(e){if(valid()&&token===seq)result.textContent='Data gagal dimuat: '+e.message;}}
  btn('Muat ulang',load,filters);sel.onchange=subject.onchange=from.onchange=to.onchange=load;mode.onchange=()=>{sync(true);load();};period.onchange=month.onchange=()=>{sync(false);load();};sync(true);await load();
 }
 show=async function(m){await previous(m);if(allowed()&&m[1]==='laporan_kartu_prestasi'&&$('heading').textContent==='KARTU PRESTASI'){btn('Grafik Gabungan',()=>open(m));}};
 document.head.append(el('style',`.ws-prestasi-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:12px 0}.ws-prestasi-grid>div{background:#f0f5ef;border-radius:12px;padding:12px;text-align:center;display:grid;gap:4px}.ws-prestasi-grid strong{font-size:24px}.ws-prestasi-grid span{font-size:12px}.ws-prestasi-scroll{overflow-x:auto;max-width:100%;min-width:0}.ws-prestasi{min-width:0;max-width:100%}.ws-prestasi-scroll svg{display:block}`));
})();


/* WS.04C.5B — cetak grafik dengan kop dan seluruh kelompok data */
async function cetakGrafikWS5(title,snapshot,student,valid){
 const w=window.open('','_blank');if(!w)throw Error('Izinkan pop-up untuk mencetak.');
 try{
 const [p,classes,kelasRows]=await Promise.all([pengaturan4E(),rpc('daftar_wali_kelas_4f').catch(()=>[]),read('kelas').catch(()=>[])]);
 if(!valid()){w.close();return;}
 const d=w.document;d.open();d.write(`<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Grafik Alfalah</title><style>@page{size:A4 portrait;margin:12mm}body{font:11pt Arial,sans-serif;color:#172c23;margin:0}@media screen{body{box-sizing:border-box;max-width:210mm;padding:12mm;margin:0 auto}}header{display:flex;align-items:center;justify-content:space-between;gap:15px;width:100%;padding:0 0 10px 0;margin-bottom:18px;border-bottom:4px double #075525;box-sizing:border-box}header img{width:85px;height:auto;flex-shrink:0}header div{flex:1;text-align:right;font-size:11pt;line-height:1.4;color:#222}header b{font-size:14pt;color:#075525}header strong{font-size:11pt;color:#075525}h1{text-align:center;font-size:15pt}h3{font-size:12pt;margin:8px 0}p{margin:7px 0}.ws-prestasi-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin:8px 0}.ws-prestasi-grid>div{background:#f0f5ef;border-radius:8px;padding:8px;text-align:center;display:grid;gap:3px}.ws-prestasi-grid strong{font-size:18pt}.ws-prestasi-grid span{font-size:10pt}.ws-prestasi-scroll{overflow:visible;width:100%;break-inside:avoid}svg{display:block;width:100%;height:auto;max-height:95mm}footer{display:grid;grid-template-columns:1fr 1fr;text-align:center;line-height:1;gap:0 12px;margin-top:18px;break-inside:avoid}*{print-color-adjust:exact;-webkit-print-color-adjust:exact}</style></head><body></body></html>`);d.close();
 const h=d.createElement('header');for(const n of isiKopAlfalah(p)){if(n.tagName==='IMG')n.src=new URL('logo.png',location.href).href;h.append(d.importNode(n,true));}d.body.append(h);
 const heading=d.createElement('h1');heading.textContent=title.toUpperCase();d.body.append(heading);
 const cl=student?.nama_kelas||kelasRows.find(r=>String(r.id)===String(student?.kelas_id))?.nama_kelas||'—';const line=d.createElement('p');line.textContent='Kelas saat ini: '+cl; snapshot.insertBefore(line,snapshot.children[1]||null);
 for(const svg of snapshot.querySelectorAll('svg')){
 svg.style.minWidth='0';svg.style.width='100%';svg.style.height='auto';
 const [,,width,height]=svg.getAttribute('viewBox').split(/\s+/).map(Number);
 const count=Number(svg.dataset.groupCount||0),left=Number(svg.dataset.axisLeft||35),step=Number(svg.dataset.groupStep||0);
 if(count>8&&step>0){const ns='http://www.w3.org/2000/svg',parent=svg.parentNode;for(let i=0;i<count;i+=8){const span=Math.min(8,count-i)*step,part=document.createElementNS(ns,'svg');part.setAttribute('viewBox',`0 0 ${left+span+5} ${height}`);part.style.cssText='width:100%;height:auto;display:block;break-inside:avoid';const inner=svg.cloneNode(true);inner.setAttribute('x',left);inner.setAttribute('y',0);inner.setAttribute('width',span);inner.setAttribute('height',height);inner.setAttribute('viewBox',`${left+i*step} 0 ${span} ${height}`);inner.style.cssText='overflow:hidden';part.append(inner);for(const n of svg.querySelectorAll('text'))if(Number(n.getAttribute('x'))<left)part.append(n.cloneNode(true));parent.insertBefore(part,svg);}svg.remove();}
 }
 d.body.append(d.importNode(snapshot,true));
 const f=d.createElement('footer');for(const text of ['Wali Kelas','Kendayakan, '+tanggal4b(today()),'','Mengetahui,','','Kepala TPQ MNU Alfalah']){const n=d.createElement('div');n.textContent=text||'\u00a0';f.append(n);}for(let i=0;i<2;i++){const n=d.createElement('div');n.style.height='65px';f.append(n);}for(const text of [classes.find(r=>String(r.kelas_id)===String(student?.kelas_id))?.nama_wali_kelas||'........................',p.nama_kepala_tpq||'........................']){const n=d.createElement('strong');n.textContent=text;f.append(n);}d.body.append(f);
 await Promise.all(Array.from(d.images).map(i=>i.decode()));if(d.fonts)await d.fonts.ready;if(!valid()){w.close();return;}const action=d.createElement('button');action.textContent='Cetak / Simpan PDF';action.style.cssText='display:block;margin:16px auto;padding:10px 18px;background:#075b38;color:white;border:0;border-radius:8px;font:inherit';const style=d.createElement('style');style.textContent='@media print{.ws-print-action{display:none!important}}';d.head.append(style);action.className='ws-print-action';action.onclick=async()=>{try{await ws14hPrint(d,d.body,{jenis:'LAPORAN_PENDIDIKAN'},()=>{w.focus();w.print();},[f]);}catch(e){w.alert(e.message);}};d.body.prepend(action);w.focus();
 }catch(e){w.close();throw e;}
}

/* WS.04C.9D.6E — Capaian Bacaan Al-Qur'an; laporan baca-saja. */
(function(){
  const TITLE='Capaian Bacaan Al-Qur’an';
  const menuEntry=[TITLE,'@ws_capaian_bacaan_9d',['admin','pengajar','wali_santri']];
  const previousShow=show;
  const allowed=()=>!!profile?.disetujui&&!$('app').hidden&&menuEntry[2].includes(profile.role);
  const fmt=n=>Number(n).toLocaleString('id-ID',{maximumFractionDigits:2});
  const labels={ayat:'Ayat',huruf:'Huruf',bobot:'Bobot'};
  const fields={ayat:'jumlah_ayat',huruf:'total_huruf',bobot:'total_bobot'};
  const months=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
  const dateLabel=(d,monthly)=>monthly?months[Number(d.slice(5,7))-1]+' '+d.slice(0,4):d.slice(8,10)+' '+months[Number(d.slice(5,7))-1];
  const safeId=v=>/^\d+$/.test(String(v))&&Number.isSafeInteger(Number(v))&&Number(v)>0;
  const node=(tag,cls,text)=>{const n=el(tag,text);if(cls)n.className=cls;return n;};
  const validNumber=v=>v!==null&&v!==''&&Number.isSafeInteger(Number(v))&&Number(v)>=0;
  function studentKey(s,wali){return String(wali?s.santri_id:s.id);}
  function studentName(s){return String(s.nama_santri||s.nama_lengkap||'Santri');}
  function option(sel,text,value){sel.append(new Option(text,String(value)));}
  function dateInput(){const n=el('input');n.type='date';n.required=true;return n;}
  function chart(rows,metric,accumulated,monthly,root){
    const key=accumulated?'akumulasi_'+metric:fields[metric];
    const max=Math.max(1,...rows.map(r=>Number(r[key])));
    const ceiling=Math.max(4,Math.ceil(max/4)*4);
    const ns='http://www.w3.org/2000/svg';
    root.append(el('h3','Grafik '+(accumulated?'akumulasi ':'')+labels[metric].toLowerCase()+' bacaan'));
    for(let offset=0;offset<rows.length;offset+=12){
      const part=rows.slice(offset,offset+12),wrap=node('div','ws9d-chart-scroll');
      const svg=document.createElementNS(ns,'svg'),left=76,step=76,w=Math.max(340,left+step*part.length+15),span=w-left-15;
      svg.setAttribute('viewBox','0 0 '+w+' 245');svg.setAttribute('role','img');
      svg.setAttribute('aria-label','Grafik '+labels[metric]+' '+(accumulated?'akumulasi':'per periode')+', '+dateLabel(part[0].periode,monthly)+' sampai '+dateLabel(part.at(-1).periode,monthly));
      svg.style.minWidth=(part.length>3?w:0)+'px';svg.style.width='100%';svg.style.height='auto';
      const draw=(tag,attrs,val)=>{const n=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,String(v)));if(val!=null)n.textContent=val;svg.append(n);return n;};
      for(let i=0;i<=4;i++){
        const n=ceiling*i/4,y=185-i*37;
        draw('line',{x1:left,x2:w-15,y1:y,y2:y,stroke:'#dce8df'});
        draw('text',{x:left-6,y:y+4,'text-anchor':'end','font-size':11,fill:'#475c50'},fmt(n));
      }
      const points=part.map((r,i)=>({x:left+(i+.5)*span/part.length,y:185-148*Number(r[key])/ceiling,n:Number(r[key]),label:dateLabel(r.periode,monthly)}));
      if(accumulated)draw('polyline',{points:points.map(p=>p.x+','+p.y).join(' '),fill:'none',stroke:'#087344','stroke-width':3,'stroke-linejoin':'round'});
      for(const p of points){
        if(accumulated)draw('circle',{cx:p.x,cy:p.y,r:4,fill:'#087344'});
        else draw('rect',{x:p.x-19,y:p.y,width:38,height:185-p.y,rx:4,fill:'#087344'});
        draw('text',{x:p.x,y:p.y-9,'text-anchor':'middle','font-size':11,'font-weight':700,fill:'#173c2b'},fmt(p.n));
        draw('text',{x:p.x,y:207,'text-anchor':'middle','font-size':10,fill:'#34483c'},p.label);
      }
      wrap.append(svg);root.append(wrap);
    }
  }
  async function open(){
    if(!allowed())throw Error('Akses ditolak');
    const owner=profile,wali=owner.role==='wali_santri';
    $('app').classList.remove('ws-home');$('heading').textContent=TITLE;
    $('tools').replaceChildren();$('content').replaceChildren();msg('');
    const area=node('div','ws9d-area');$('content').append(area);
    const valid=()=>profile===owner&&allowed()&&area.isConnected&&$('heading').textContent===TITLE;
    btn(wali?'Kembali ke beranda':'Kembali ke menu',async()=>{await start();if(!$('app').hidden)$('actions').scrollIntoView({block:'start'});});
    $('panel').scrollIntoView({block:'start'});
    const initial=node('p','ws9d-note','Memuat pilihan santri dan semester…');area.append(initial);
    let students,semesters;
    try{
      [students,semesters]=await Promise.all([
        wali?rpc('lihat_anak_wali'):readRowsWS14C('santri','id,nama_lengkap,nis,kelas_id',q=>q,[['nama_lengkap',true]]),
        readRowsWS14C('semester','id,nama,tanggal_mulai,tanggal_selesai,aktif',q=>q,[['tanggal_mulai',false]])
      ]);
    }catch(e){if(valid()){initial.textContent='Pilihan gagal dimuat: '+e.message;btn('Coba lagi',open,area);}return;}
    if(!valid())return;
    students=(students||[]).filter(s=>safeId(studentKey(s,wali)));
    const classRows=await readRowsWS14C('kelas','id,nama_kelas');
    if(!valid())return;
    const quranClasses=new Set(classRows.filter(k=>/^(5|6)$/.test(String(k.nama_kelas).trim())).map(k=>String(k.id)));
    students=students.filter(s=>quranClasses.has(String(s.kelas_id)));
    semesters=(semesters||[]).filter(s=>safeId(s.id)&&s.tanggal_mulai&&s.tanggal_selesai);
    if(!students.length||!semesters.length){initial.textContent=!students.length?'Belum ada santri kelas 5 atau 6 yang tersedia untuk akun ini.':'Belum ada kalender semester yang tersedia.';return;}
    initial.remove();
    const formBox=node('form','ws9d-filters noprint'),select=el('select'),sem=el('select'),view=el('select'),metric=el('select'),mode=el('select'),from=dateInput(),to=dateInput();
    for(const s of students)option(select,studentName(s)+(s.nis?' | '+s.nis:''),studentKey(s,wali));
    for(const s of semesters)option(sem,s.nama+' ('+tanggal4b(s.tanggal_mulai)+' – '+tanggal4b(s.tanggal_selesai)+')',s.id);
    const active=semesters.find(s=>s.aktif===true);if(active)sem.value=String(active.id);
    for(const [v,t] of [['harian','Harian'],['bulanan','Bulanan'],['semester','Semester']])option(view,t,v);view.value='bulanan';
    for(const [v,t] of Object.entries(labels))option(metric,t,v);metric.value='bobot';
    option(mode,'Per periode','periode');option(mode,'Akumulasi','akumulasi');
    const field=(title,input)=>{const l=el('label',title);l.append(input);formBox.append(l);return l;};
    field('Nama santri',select);field('Semester',sem);field('Jenis rekap',view);
    const lf=field('Dari tanggal',from),lt=field('Sampai tanggal',to);
    field('Indikator grafik',metric);field('Tampilan grafik',mode);
    const submit=el('button','Tampilkan laporan');submit.type='submit';formBox.append(submit);area.append(formBox);
    const result=node('div','ws9d-report');result.setAttribute('aria-live','polite');area.append(result);
    const print=btn('Cetak / Simpan PDF',()=>{if(valid()&&ready)return window.print();});print.disabled=true;
    let seq=0,ready=false;
    const currentSemester=()=>semesters.find(s=>String(s.id)===sem.value);
    const syncDates=reset=>{
      const s=currentSemester();if(!s)return;
      const full=view.value==='semester';
      lf.hidden=lt.hidden=full;
      from.required=to.required=!full;
      from.min=to.min=s.tanggal_mulai;from.max=to.max=s.tanggal_selesai;
      if(reset||full){from.value=s.tanggal_mulai;to.value=s.tanggal_selesai<today()?s.tanggal_selesai:(today()>=s.tanggal_mulai?today():s.tanggal_selesai);}
      if(full){from.value=s.tanggal_mulai;to.value=s.tanggal_selesai;}
    };
    const dirty=()=>{++seq;ready=false;print.disabled=true;submit.disabled=false;result.replaceChildren(el('p','Pilihan diubah. Tekan Tampilkan laporan.'));};
    sem.onchange=()=>{syncDates(true);dirty();};view.onchange=()=>{syncDates(true);dirty();};
    select.onchange=metric.onchange=mode.onchange=from.onchange=to.onchange=dirty;
    async function load(){
      const token=++seq;ready=false;print.disabled=true;submit.disabled=true;
      result.replaceChildren(el('p','Memuat capaian bacaan…'));
      const s=currentSemester(),student=students.find(x=>studentKey(x,wali)===select.value),viewValue=view.value,metricValue=metric.value,acc=mode.value==='akumulasi',a=from.value,b=to.value;
      const current=()=>valid()&&token===seq;
      try{
        if(!s||!student||!a||!b||a>b||a<s.tanggal_mulai||b>s.tanggal_selesai)throw Error('Pilih rentang tanggal yang berada dalam semester.');
        const args={p_santri_id:Number(studentKey(student,wali)),p_semester_id:Number(s.id),p_tanggal_awal:a,p_tanggal_akhir:b};
        const [data,semesterData]=await Promise.all([
          rpc('grafik_capaian_bacaan_9d',{...args,p_periode:viewValue==='harian'?'harian':'bulanan'}),
          viewValue==='semester'?rpc('rekap_semester_bacaan_9d',{p_santri_id:args.p_santri_id,p_semester_id:args.p_semester_id}):Promise.resolve(null)
        ]);
        if(!current())return;
        if(!Array.isArray(data)||(semesterData!==null&&!Array.isArray(semesterData)))throw Error('Format laporan tidak valid.');
        const rows=[...data].sort((x,y)=>String(x.periode).localeCompare(String(y.periode)));
        result.replaceChildren(el('h3',studentName(student)),el('p',(student.nis?'NIS: '+student.nis+' • ':'')+s.nama+' • '+tanggal4b(a)+' – '+tanggal4b(b)));
        if(!rows.length){result.append(node('p','ws9d-note','Belum ada catatan bacaan yang dapat ditampilkan untuk periode ini.'));return;}
        const numeric=['jumlah_hari','jumlah_catatan','jumlah_ayat','total_huruf','total_bobot','akumulasi_ayat','akumulasi_huruf','akumulasi_bobot'];
        if(rows.some(r=>!/^\d{4}-\d{2}-\d{2}$/.test(String(r.periode))||numeric.some(k=>!validNumber(r[k]))))throw Error('Data angka laporan tidak valid.');
        const sum=k=>rows.reduce((n,r)=>n+Number(r[k]),0);
        const totals=Object.fromEntries(numeric.slice(0,5).map(k=>[k,sum(k)]));
        if(viewValue==='semester'){
          const sr=semesterData[0];
          if(!sr||Object.keys(totals).some(k=>Number(sr[k])!==totals[k]))throw Error('Rekap semester tidak cocok dengan data bulanan. Muat ulang dan periksa hak akses semester.');
        }
        const cards=node('div','ws9d-stats');
        for(const [label,n] of [['Hari mengaji',totals.jumlah_hari],['Catatan',totals.jumlah_catatan],['Jumlah ayat',totals.jumlah_ayat],['Jumlah huruf',totals.total_huruf],['Bobot bacaan',totals.total_bobot],['Rata-rata bobot/hari',totals.jumlah_hari?totals.total_bobot/totals.jumlah_hari:0]]){
          const c=node('div','ws9d-stat');c.append(el('span',label),el('strong',fmt(n)));cards.append(c);
        }
        result.append(cards,el('p','Bobot menunjukkan volume bacaan, bukan nilai kelancaran. Bacaan berulang ikut dihitung.'));
        chart(rows,metricValue,acc,viewValue!=='harian',result);
        result.append(el('h3','Rincian '+(viewValue==='harian'?'harian':'bulanan')));
        const table=el('table'),head=el('thead'),h=el('tr'),body=el('tbody'),foot=el('tfoot');
        const columns=[['Periode','periode'],['Hari','jumlah_hari'],['Catatan','jumlah_catatan'],['Ayat','jumlah_ayat'],['Huruf','total_huruf'],['Bobot','total_bobot'],['Akumulasi '+labels[metricValue].toLowerCase(),'akumulasi_'+metricValue]];
        columns.forEach(([l])=>h.append(el('th',l)));head.append(h);
        for(const r of rows){const tr=el('tr');for(const [,k] of columns)tr.append(el('td',k==='periode'?(viewValue==='harian'?tanggal4b(r[k]):dateLabel(r[k],true)):fmt(r[k])));body.append(tr);}
        const total=el('tr');total.append(el('th','Total'));for(const [,k] of columns.slice(1))total.append(el('th',fmt(k.startsWith('akumulasi')?rows.at(-1)[k]:totals[k])));foot.append(total);
        table.append(head,body,foot);result.append(table);
        ready=true;print.disabled=false;
      }catch(e){if(current())result.replaceChildren(el('p','Laporan gagal dimuat: '+e.message));}
      finally{if(current())submit.disabled=false;}
    }
    formBox.onsubmit=e=>{e.preventDefault();if(valid())load();};
    syncDates(true);await load();
  }
  menus.push(menuEntry);
  show=async function(m){if(m===menuEntry||m?.[1]===menuEntry[1])return open();return previousShow(m);};
  document.head.append(el('style',`
    .ws9d-area{min-width:0;max-width:100%}.ws9d-filters{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 12px;align-items:end;padding:14px;background:#f0f6f1;border:1px solid #dce8df;border-radius:12px}.ws9d-filters label{font-size:13px;font-weight:600;min-width:0}.ws9d-filters input,.ws9d-filters select{margin:4px 0 0}.ws9d-filters>button{grid-column:1/-1;margin:2px 0}.ws9d-report{margin-top:16px;min-width:0}.ws9d-report h3{margin:15px 0 5px;color:#075525}.ws9d-note{padding:12px;background:#f0f6f1;border-radius:10px;color:#435e4e}.ws9d-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:12px 0}.ws9d-stat{background:#f0f6f1;border:1px solid #dce8df;border-radius:11px;padding:12px;display:grid;gap:5px;min-width:0;overflow-wrap:anywhere}.ws9d-stat span{font-size:12px;color:#435e4e}.ws9d-stat strong{font-size:clamp(18px,3vw,25px);color:#075525}.ws9d-chart-scroll{overflow-x:auto;max-width:100%;min-width:0;margin:8px 0;border:1px solid #dce8df;border-radius:10px;padding:4px}.ws9d-chart-scroll svg{display:block}.ws9d-report tfoot{font-weight:700}.ws9d-report td{white-space:nowrap}
    @media(max-width:600px){.ws9d-filters{grid-template-columns:1fr;padding:10px}.ws9d-stats{grid-template-columns:repeat(2,minmax(0,1fr))}}
    @media print{.ws9d-filters{display:none!important}.ws9d-chart-scroll{overflow:visible!important;break-inside:avoid;border:0;padding:0}.ws9d-chart-scroll svg{min-width:0!important;width:100%!important;height:auto!important;max-height:90mm}.ws9d-stats{break-inside:avoid}.ws9d-report td{white-space:normal!important}.ws9d-report{margin:0}.ws9d-stat{print-color-adjust:exact;-webkit-print-color-adjust:exact}}
  `));
})();

/* WS.04C.9D.6F.3 — notifikasi ringkas */
(function(){
 const source=$('msg');
 const toast=el('div');toast.id='ws-toast-6f3';toast.hidden=true;
 const symbol=el('span'),body=el('div'),title=el('strong'),detail=el('div'),close=el('button','×');
 symbol.className='ws-toast-symbol';symbol.setAttribute('aria-hidden','true');body.className='ws-toast-body';detail.className='ws-toast-detail';close.type='button';close.className='ws-toast-close';close.setAttribute('aria-label','Tutup notifikasi');
 body.append(title,detail);toast.append(symbol,body,close);document.body.append(toast);
 source.setAttribute('aria-hidden','true');
 document.head.append(el('style',`#msg{display:none!important}#ws-toast-6f3[hidden]{display:none!important}
 @media screen{body{padding-bottom:calc(150px + env(safe-area-inset-bottom,0px))!important}html{scroll-padding-bottom:150px}
 #ws-toast-6f3{position:fixed;top:auto;bottom:var(--ws-toast-bottom,calc(100px + env(safe-area-inset-bottom,0px)));left:12px;right:12px;max-width:440px;margin:0 auto;z-index:2147483646;display:flex;align-items:flex-start;gap:10px;padding:10px 12px;border:1px solid #cbd5e1;border-left:4px solid #64748b;border-radius:12px;background:#fff;color:#334155;box-shadow:0 5px 20px #0002;box-sizing:border-box;max-height:40vh;overflow:auto;font-size:14px;line-height:1.4}
 #ws-toast-6f3[data-kind=success]{border-color:#b7dfc5;border-left-color:#16803d;color:#166534}#ws-toast-6f3[data-kind=error]{border-color:#f1c1c1;border-left-color:#b91c1c;color:#991b1b}
 #ws-toast-6f3 .ws-toast-symbol{flex:0 0 23px;height:23px;border:1.5px solid currentColor;border-radius:50%;display:grid;place-items:center;font-weight:bold;font-size:15px;box-sizing:border-box}
 #ws-toast-6f3 .ws-toast-body{flex:1;min-width:0;overflow-wrap:anywhere}#ws-toast-6f3 strong{display:block;font-size:14px}#ws-toast-6f3 .ws-toast-detail{font-size:13px;margin-top:2px;color:#334155;white-space:pre-wrap}
 #ws-toast-6f3 .ws-toast-close{flex:0 0 32px;width:32px;min-width:0;height:32px;min-height:0;padding:0;margin:-3px -5px 0 0;background:transparent;color:#475569;border:0;box-shadow:none;font-size:24px;line-height:1;cursor:pointer}}
 @media print{#ws-toast-6f3{display:none!important}}`));
 // WS.04C.9D.6F.4: posisi mengikuti batas atas navigasi aktual.
 function positionToast(){
   const nav=document.getElementById('ws03nav');
   const rect=nav?.getBoundingClientRect();
   const visible=nav&&!nav.hidden&&rect.height>0&&getComputedStyle(nav).visibility!=='hidden'&&getComputedStyle(nav).display!=='none';
   const viewport=window.visualViewport;
   const height=document.documentElement.clientHeight;
   const lower=viewport?Math.min(height,viewport.offsetTop+viewport.height):height;
   const edge=visible&&rect.top<lower?rect.top:lower;
   toast.style.setProperty('--ws-toast-bottom',Math.max(12,height-edge+12)+'px');
 }
 window.addEventListener('resize',positionToast);
 window.visualViewport?.addEventListener('resize',positionToast);
 window.visualViewport?.addEventListener('scroll',positionToast);
 const nav=document.getElementById('ws03nav');
 if(nav&&typeof ResizeObserver!=='undefined')new ResizeObserver(positionToast).observe(nav);
 let timer;function hide(){clearTimeout(timer);toast.hidden=true;}
 close.addEventListener('click',()=>{hide();msg('');});
 function render(){clearTimeout(timer);const text=source.textContent.trim();if(!text){hide();return;}
 const error=/gagal|ditolak|kesalahan|error|permission denied|not allowed|invalid|violat|tidak (?:berhasil|dapat|bisa|valid|diizinkan)|belum terhapus|harus|wajib|dilarang|failed|duplicate|network|fetch|denied/i.test(text);
 const success=!error&&/\bberhasil\b|sukses|memenuhi ketentuan/i.test(text);
 const kind=error?'error':success?'success':'info';toast.dataset.kind=kind;toast.setAttribute('role',error?'alert':'status');toast.setAttribute('aria-live',error?'assertive':'polite');
 symbol.textContent=error?'!':success?'✓':'i';title.textContent=error?'Perhatian':success?'Berhasil!':'Informasi';detail.textContent=text;positionToast();toast.hidden=false;
 if(success)timer=setTimeout(hide,4000);
 }
 new MutationObserver(render).observe(source,{childList:true,characterData:true,subtree:true});render();
})();

/* WS.05C.1 — khusus biodata santri */
async function biodataWS05C(m,r={}){
 const actor=profile?.id;
 const classes=await read('kelas');
 if(profile?.id!==actor||profile?.role!=='admin'||!profile.disetujui)return;
 const area=$('content');area.replaceChildren(el('h3',r.id?'Edit biodata':'Biodata baru'));
 const f=el('form'), inputs={};f.className='ws05c-biodata';
 const groups={nis:'Identitas Santri',alamat:'Alamat Santri',anak_ke:'Keterangan Keluarga',kelas_saat_masuk:'Riwayat Pendidikan',nama_ayah:'Identitas Orang Tua',nama_wali:'Identitas Wali'};
 const choices={jenis_kelamin:['Laki-laki','Perempuan'],status_dalam_keluarga:['Anak Kandung','Anak Tiri','Anak Angkat','Lainnya'],kelas_saat_masuk:[...new Set(classes.map(x=>String(x.nama_kelas)))].sort((a,b)=>a.localeCompare(b,'id',{numeric:true}))};
 function toggle(text,fn){const l=el('label'),c=el('input');c.type='checkbox';c.style.cssText='width:auto;min-height:0;margin-right:8px';l.append(c,document.createTextNode(text));f.append(l);c.onchange=()=>{if(c.checked)fn();};return c;}
 const copy=(from,to)=>{for(const k of ['alamat','desa','kecamatan','kabupaten'])inputs[k+to].value=inputs[k+from].value;};
 let sameParent,sameWali,who;
 for(const [k,label,type] of fields4b){
  if(groups[k])f.append(el('h3',groups[k]));
  if(k==='alamat_orang_tua')sameParent=toggle('Alamat orang tua sama dengan alamat santri',()=>copy('','_orang_tua'));
  if(k==='nama_wali'){const l=el('label','Wali mengikuti');who=el('select');for(const [v,t] of [['','Isi manual'],['ayah','Ayah'],['ibu','Ibu']]){const o=el('option',t);o.value=v;who.append(o);}l.append(who);f.append(l);}
  if(k==='alamat_wali')sameWali=toggle('Alamat wali sama dengan alamat orang tua',()=>copy('_orang_tua','_wali'));
  const l=el('label',label);let i;
  if(choices[k]){i=el('select');const values=[...choices[k]];if(r[k]&&!values.includes(String(r[k])))values.push(String(r[k]));for(const v of ['',...values]){const o=el('option',v||'-- Pilih --');o.value=v;i.append(o);}}
  else{i=el('input');i.type=type;if(type==='number'){i.step='1';i.min='1';}if(type==='date')i.max=today();}
  i.name=k;i.value=r[k]??'';i.required=['nis','nama_lengkap'].includes(k);if(k==='nik'){i.inputMode='numeric';i.pattern='[0-9]{16}';i.maxLength=16;i.title='NIK harus 16 digit angka';}if(k==='tahun_masuk'){i.min='1900';i.max=today().slice(0,4);}
  inputs[k]=i;l.append(i);f.append(l);
 }
 function sync(){if(sameParent.checked)copy('','_orang_tua');if(who.value){inputs.nama_wali.value=inputs['nama_'+who.value].value;inputs.pekerjaan_wali.value=inputs['pekerjaan_'+who.value].value;}if(sameWali.checked)copy('_orang_tua','_wali');}
 who.onchange=()=>{if(who.value){sameWali.checked=true;sync();}};
 f.addEventListener('input',e=>{if(e.target===inputs.tanggal_masuk&&inputs.tanggal_masuk.value)inputs.tahun_masuk.value=inputs.tanggal_masuk.value.slice(0,4);sync();});
 const save=el('button','Simpan');save.type='submit';f.append(save);area.append(f);const cancel=btn('Batal',()=>show(m),area);
 let busy=false,stored=false;
 f.onsubmit=async e=>{e.preventDefault();if(busy||stored)return;busy=true;save.disabled=true;cancel.disabled=true;msg('');try{
  if(profile?.id!==actor||profile?.role!=='admin'||!profile.disetujui)throw Error('Akses ditolak');sync();const v={};for(const [k,,t] of fields4b){const x=inputs[k].value.trim();v[k]=x===''?null:t==='number'?Number(x):x;}
  if(!v.nis||!v.nama_lengkap)throw Error('NIS dan nama lengkap wajib diisi.');if(v.nik&&!/^\d{16}$/.test(v.nik))throw Error('NIK harus 16 digit angka.');
  for(const k of ['tanggal_lahir','tanggal_masuk'])if(v[k]&&v[k]>today())throw Error('Tanggal tidak boleh melebihi hari ini.');
  if(v.tanggal_lahir&&v.tanggal_masuk&&v.tanggal_masuk<v.tanggal_lahir)throw Error('Tanggal masuk tidak boleh sebelum tanggal lahir.');if(v.tanggal_masuk)v.tahun_masuk=Number(v.tanggal_masuk.slice(0,4));
  const dup=await query(db.from('santri').select('id').eq('nis',v.nis).limit(2));if(dup.some(x=>String(x.id)!==String(r.id)))throw Error('NIS sudah digunakan santri lain.');
  if(r.id)await query(db.from('santri').update(v).eq('id',r.id).select('id').single());else await query(db.from('santri').insert(v).select('id').single());stored=true;
  try{await show(m);msg('Biodata berhasil disimpan.');}catch(err){msg('Biodata berhasil disimpan. Muat ulang daftar santri.');}
 }catch(err){msg(err.message);}finally{busy=false;save.disabled=stored;cancel.disabled=false;}};
 f.scrollIntoView({block:'start'});
}

/* WS.05C.12C.8 — Laporan bulanan, hanya baca view yang sudah diaudit; tata letak tabel dan tanda tangan konsisten. */
function kategoriKasManualWS12C(c){
 return !!c&&((c.jenis==='pemasukan'&&['Infak','Donasi','Pemasukan Lainnya','Rapor','Kartu Prestasi','Kartu Syahriyah'].includes(c.nama))||(c.jenis==='pengeluaran'&&c.nama!=='Pembelian Kitab'));
}
function angkaLaporanWS12C(v){
 if(v==null||!(typeof v==='number'||typeof v==='string')||!String(v).match(/^-?\d+$/)||!Number.isSafeInteger(Number(v)))throw Error('Nominal atau jumlah pada laporan tidak valid.');
 return Number(v);
}
function rupiahLaporanWS12C(v){return (v<0?'−':'')+'Rp '+Math.abs(v).toLocaleString('id-ID');}
function validasiLaporanWS12C(r,kategori,kitab){
 const num=k=>angkaLaporanWS12C(r[k]);
 if(!kitab){
  const a=num('saldo_awal'),p=num('pemasukan'),q=num('pengeluaran'),z=num('saldo_akhir');
  let masuk=0,keluar=0;const ids=new Set();
  for(const c of kategori){
   const n=angkaLaporanWS12C(c.total_nominal),j=angkaLaporanWS12C(c.jumlah_transaksi);
   if(c.periode!==r.periode||n<0||j<=0||!c.nama_kategori||ids.has(String(c.kategori_id))||!['pemasukan','pengeluaran'].includes(c.jenis))throw Error('Rincian kategori tidak valid.');
   ids.add(String(c.kategori_id));if(c.jenis==='pemasukan')masuk+=n;else keluar+=n;
  }
  if(p<0||q<0||a+p-q!==z||masuk!==p||keluar!==q)throw Error('Saldo atau rincian kategori tidak cocok dengan laporan. Muat ulang sebelum mencetak.');
 }else{
  const a=num('saldo_awal'),reg=num('penjualan_reguler'),psb=num('penerimaan_kitab_psb'),p=num('total_penerimaan'),q=num('total_pembelian'),net=num('arus_kas_bersih'),z=num('saldo_akhir'),omzet=num('omzet_penjualan'),hpp=num('harga_pokok_terjual'),laba=num('laba_kotor'),jualPSB=num('penjualan_kitab_psb'),u0=num('uang_muka_awal'),u1=num('uang_muka_akhir');
  if([reg,psb,p,q,omzet,hpp,jualPSB,u0,u1].some(n=>n<0)||reg+psb!==p||p-q!==net||a+net!==z||reg+jualPSB!==omzet||omzet-hpp!==laba||u0+psb-jualPSB!==u1)throw Error('Perhitungan laporan kitab tidak cocok. Muat ulang sebelum mencetak.');
 }
}
async function daftarLaporanWS12C(view,columns,periode,order){
 return readRowsWS14C(view,columns,q=>periode?q.eq('periode',periode):q,[[order,!!periode]]);
}
const cssLaporanWS12C=`
#content .ws12c-controls{display:flex;flex-wrap:wrap;align-items:end;gap:10px;margin:0 0 16px}
#content .ws12c-controls label{margin:0;flex:1;min-width:125px;max-width:260px}
#content .ws12c-controls select{margin:4px 0 0;width:100%;box-sizing:border-box}
#content .ws12c-report{color:#173b29;min-width:0}
#content .ws12c-period{text-align:center;font-weight:700;margin:0 0 12px}
#content .ws12c-cards{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:0 0 12px}
#content .ws12c-card{border:1px solid #c9ddce;border-radius:10px;background:#f4f9f5;padding:10px;min-width:0}
#content .ws12c-card span{display:block;font-size:12px;color:#42624d}
#content .ws12c-card strong{display:block;margin-top:5px;font-size:clamp(14px,2.6vw,20px);overflow-wrap:anywhere}
#content .ws12c-card:last-child{background:#e2f0e5;border-color:#8fb99d}
#content .ws12c-section{margin:12px 0 6px;font-size:16px;color:#075525}
#content .ws12c-report table{width:100%!important;min-width:0!important;table-layout:fixed!important;border-collapse:collapse;box-sizing:border-box;margin:0!important}
#content .ws12c-report .ws12c-cols3 th:nth-child(1){width:50%!important}
#content .ws12c-report .ws12c-cols3 th:nth-child(2){width:20%!important}
#content .ws12c-report .ws12c-cols3 th:nth-child(3){width:30%!important}
#content .ws12c-report .ws12c-cols2 th:nth-child(1){width:65%!important}
#content .ws12c-report .ws12c-cols2 th:nth-child(2){width:35%!important}
#content .ws12c-report :is(th,td){min-width:0!important;box-sizing:border-box;white-space:normal;overflow-wrap:anywhere;padding:7px 6px!important;border:1px solid #b6c5bb;vertical-align:middle}
#content .ws12c-report th{background:#e1eee4;color:#075525}
#content .ws12c-report .ws12c-num{text-align:right;font-variant-numeric:tabular-nums;white-space:normal!important;overflow-wrap:anywhere}
#content .ws12c-report .ws12c-count{text-align:center}
#content .ws12c-report tfoot td{font-weight:700;background:#f0f5f1}
#content .ws12c-note{font-size:12px;margin:8px 0;color:#52685a}
#content .ws12c-sign{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-rows:auto auto;column-gap:18px;row-gap:42px;align-items:start;text-align:center;margin:14px 0 0;break-inside:avoid;font-size:13px}
#content .ws12c-sign .ws12c-sign-label{grid-row:1;min-width:0;overflow-wrap:anywhere}
#content .ws12c-sign strong{grid-row:2;display:block;margin:0;min-width:0;overflow-wrap:anywhere}
#content .ws12c-sign .ws12c-sign-left{grid-column:1}
#content .ws12c-sign .ws12c-sign-right{grid-column:2}
@media screen and (max-width:600px){#content .ws12c-cards{grid-template-columns:repeat(2,minmax(0,1fr))}#content .ws12c-report :is(th,td){font-size:12px!important;padding:6px 4px!important}#content .ws12c-sign{font-size:12px;column-gap:8px}}
@media print{
 #content .ws12c-controls{display:none!important}
 #content .ws12c-report{color:#111}
 #content .ws12c-card{padding:6px;border-radius:0;background:#fff!important}
 #content .ws12c-card span{font-size:9pt}
 #content .ws12c-card strong{font-size:12pt}
 #content .ws12c-section{font-size:10pt;margin:6px 0 3px}
 #content .ws12c-report table{font-size:9pt!important;margin:0!important}
 #content .ws12c-report :is(th,td){padding:3px 5px!important;font-size:9pt!important;line-height:1.2}
 #content .ws12c-note{font-size:8pt;margin:5px 0}
 #content .ws12c-period{font-size:11pt;margin:0 0 7px}
 #content .ws12c-sign{margin-top:10px;font-size:10pt;break-inside:avoid}
 #content .ws12c-sign{row-gap:32px}
 #content .ws12c-report :is(th,td){border-color:#666}
 #content .ws12c-report .ws12c-num{white-space:normal!important}
 #content .ws12c-cards{break-inside:avoid;margin-bottom:6px}
 #content .ws12c-section{break-after:avoid;page-break-after:avoid}
 #content .ws12c-report thead{display:table-header-group}
 #content .ws12c-report tfoot{display:table-row-group}
 #content .ws12c-report tr{break-inside:avoid;page-break-inside:avoid}
 #content .ws12c-sign{page-break-inside:avoid}
 #content .ws12c-report .tabel-scroll-5a{display:contents!important;overflow:visible!important}
}
`;
async function bukaLaporanWS12C(m,kitab=false){
 const owner=profile,area=$('content'),heading=$('heading');
 const allowed=()=>profile===owner&&!!owner?.disetujui&&(kitab?(owner.role==='admin'||owner.kepala===true):owner.keuangan===true)&&!$('app').hidden;
 if(!allowed())throw Error('Akses laporan ditolak.');
 const title=kitab?'Laporan Kas Kitab Bulanan':'Laporan Kas TPQ Bulanan',view=kitab?'laporan_kas_kitab_bulanan':'laporan_kas_bulanan';
 const root=el('div'),controls=el('div'),result=el('div'),status=el('p','Memuat periode laporan…');
 controls.className='ws12c-controls noprint';result.className='ws12c-report';status.setAttribute('role','status');
 root.append(controls,status,result);heading.textContent=title;$('tools').replaceChildren();area.replaceChildren(root);
 const active=()=>allowed()&&root.isConnected&&heading.textContent===title;
 btn('Kembali',()=>show(m));
 const print=el('button','Cetak / Simpan PDF');print.type='button';print.disabled=true;$('tools').append(print);
 const reload=el('button','Muat ulang');reload.type='button';$('tools').append(reload);
 const year=el('select'),month=el('select');
 for(const [s,label] of [[year,'Tahun'],[month,'Bulan']]){const l=el('label',label);l.append(s);controls.append(l);}
 year.disabled=month.disabled=true;
 const labelPeriode=p=>new Date(p+'T12:00:00+07:00').toLocaleDateString('id-ID',{month:'long',year:'numeric',timeZone:'Asia/Jakarta'});
 const monthName=p=>new Date(p+'T12:00:00+07:00').toLocaleDateString('id-ID',{month:'long',timeZone:'Asia/Jakarta'});
 let periods=[],seq=0,ready=false;
 const current=()=>month.value;
 const reset=()=>{ready=false;print.disabled=true;result.replaceChildren();};
 function tableTo(parent,headers,rows,foot=null){
  const t=el('table');t.className=headers.length===3?'ws12c-cols3':'ws12c-cols2';
  const head=t.createTHead().insertRow(),body=t.createTBody();
  headers.forEach((h,i)=>{const th=el('th',h);if(i===headers.length-1)th.className='ws12c-num';else if(headers.length===3&&i===1)th.className='ws12c-count';head.append(th);});
  function add(tr,row){row.forEach((v,i)=>{const c=el('td',v);if(i===headers.length-1)c.className='ws12c-num';else if(headers.length===3&&i===1)c.className='ws12c-count';tr.append(c);});}
  rows.forEach(r=>add(body.insertRow(),r));if(foot)add(t.createTFoot().insertRow(),foot);parent.append(t);
 }
 function render(r,categories,setting,p){
  const n=k=>angkaLaporanWS12C(r[k]),rp=k=>rupiahLaporanWS12C(n(k)),cards=el('div');cards.className='ws12c-cards';
  const period=el('p','Periode: '+labelPeriode(p));period.className='ws12c-period';result.append(period,cards);
  for(const [label,key] of [['Saldo Awal','saldo_awal'],['Penerimaan',kitab?'total_penerimaan':'pemasukan'],[kitab?'Pembelian Kitab':'Pengeluaran',kitab?'total_pembelian':'pengeluaran'],['Saldo Akhir','saldo_akhir']]){const card=el('div');card.className='ws12c-card';card.append(el('span',label),el('strong',rp(key)));cards.append(card);}
  const section=title=>{const h=el('h3',title);h.className='ws12c-section';result.append(h);};
  const note=text=>{const n=el('p',text);n.className='ws12c-note';result.append(n);};
  if(!kitab){
   for(const [jenis,label,key] of [['pemasukan','Rincian Pemasukan','pemasukan'],['pengeluaran','Rincian Pengeluaran','pengeluaran']]){
    section(label);const list=categories.filter(c=>c.jenis===jenis).sort((a,b)=>a.nama_kategori.localeCompare(b.nama_kategori,'id'));
    tableTo(result,['Kategori','Transaksi','Nominal'],list.length?list.map(c=>[c.nama_kategori,angkaLaporanWS12C(c.jumlah_transaksi).toLocaleString('id-ID'),rupiahLaporanWS12C(angkaLaporanWS12C(c.total_nominal))]):[['Tidak ada transaksi','0',rupiahLaporanWS12C(0)]],['Total',list.reduce((s,c)=>s+angkaLaporanWS12C(c.jumlah_transaksi),0).toLocaleString('id-ID'),rp(key)]);
   }
   note('Kas TPQ terpisah dari kas kitab.');
  }else{
   section('Arus Kas Kitab');tableTo(result,['Uraian','Nominal'],[['Penjualan reguler',rp('penjualan_reguler')],['Penerimaan kitab PSB',rp('penerimaan_kitab_psb')],['Total penerimaan',rp('total_penerimaan')],['Pembelian kitab',rp('total_pembelian')]],['Arus kas bersih',rp('arus_kas_bersih')]);
   section('Penjualan dan Laba');tableTo(result,['Uraian','Nominal'],[['Omzet penjualan (termasuk kitab PSB)',rp('omzet_penjualan')],['Penjualan kitab PSB (penyerahan)',rp('penjualan_kitab_psb')],['Harga pokok terjual',rp('harga_pokok_terjual')]],['Laba kotor',rp('laba_kotor')]);
   section('Uang Muka Kitab PSB');tableTo(result,['Uraian','Nominal'],[['Uang muka awal',rp('uang_muka_awal')],['Penerimaan kitab PSB',rp('penerimaan_kitab_psb')],['Penyerahan kitab PSB',rp('penjualan_kitab_psb')]],['Uang muka akhir',rp('uang_muka_akhir')]);
   note('Penyerahan kitab PSB bukan penerimaan kas kedua. Kas kitab terpisah dari kas TPQ.');
  }
  if(p.slice(0,7)===today().slice(0,7))note('Periode berjalan • data sampai tanggal '+tanggal4b(today())+' (WIB).');
  const sign=el('div');sign.className='ws12c-sign';
  // Shared grid rows keep the first line of both names level even when either title wraps.
  for(const [side,label,name] of [['left','Petugas penyusun',owner.nama_lengkap],['right','Mengetahui, Kepala TPQ',setting.nama_kepala_tpq]]){
   const caption=el('div',label),person=el('strong',name||'(........................)');
   caption.className='ws12c-sign-label ws12c-sign-'+side;person.className='ws12c-sign-'+side;
   sign.append(caption,person);
  }
  result.append(sign);
 }
 async function load(){
  const token=++seq,p=current();reset();status.textContent='Memuat laporan…';
  if(!p||!active())return;
  try{
   const [rows,categories,settings]=await Promise.all([daftarLaporanWS12C(view,'*',p,'periode'),kitab?Promise.resolve([]):daftarLaporanWS12C('rekap_kategori_kas_bulanan','*',p,'kategori_id'),pengaturan4E()]);
   if(token!==seq||!active())return;
   if(rows.length!==1||rows[0].periode!==p)throw Error('Laporan periode ini tidak tersedia atau akses tidak diizinkan.');
   validasiLaporanWS12C(rows[0],categories,kitab);render(rows[0],categories,settings,p);status.textContent='';ready=true;print.disabled=false;
  }catch(e){if(token===seq&&active()){reset();status.textContent=e.message||'Laporan gagal dimuat.';}}
 }
 function setMonths(preferred){
  const candidates=periods.filter(p=>p.slice(0,4)===year.value);month.replaceChildren(...candidates.map(p=>new Option(monthName(p),p)));
  if(candidates.includes(preferred))month.value=preferred;
 }
 async function init(preferred){
  const token=++seq;reset();year.disabled=month.disabled=reload.disabled=true;status.textContent='Memuat periode laporan…';
  try{
   const rows=await daftarLaporanWS12C(view,'periode',null,'periode');
   if(token!==seq||!active())return;
   periods=[...new Set(rows.map(r=>r.periode).filter(p=>/^\d{4}-(0[1-9]|1[0-2])-01$/.test(p)))].sort().reverse();
   if(!periods.length){year.replaceChildren();month.replaceChildren();status.textContent='Belum ada periode laporan atau akses tidak diizinkan.';return;}
   const selected=periods.includes(preferred)?preferred:periods.find(p=>p.slice(0,7)===today().slice(0,7))||periods[0];
   year.replaceChildren(...[...new Set(periods.map(p=>p.slice(0,4)))].map(y=>new Option(y,y)));year.value=selected.slice(0,4);setMonths(selected);year.disabled=month.disabled=false;await load();
  }catch(e){if(token===seq&&active())status.textContent=e.message||'Periode gagal dimuat.';}
  finally{if(active())reload.disabled=false;}
 }
 year.onchange=()=>{setMonths();load();};month.onchange=load;
 reload.onclick=()=>init(current());
 print.onclick=()=>{if(!ready||!active())return;return wsNav11.run(()=>window.print());};
 await init();
}
document.head.append(el('style',cssLaporanWS12C));
{
 const previousShowWS12C=show;
 show=async function(m){
  await previousShowWS12C(m);
  if(profile?.disetujui&&(profile.role==='admin'||profile.kepala===true)&&m[1]==='ringkasan_kas_kitab'&&$('heading').textContent===m[0]){
   btn('Laporan kas kitab bulanan',()=>bukaLaporanWS12C(m,true));
  }
 };
}

/* WS.05C.12C.14F — Kalender Pendidikan. Ketetapan lokal adalah satu-satunya sumber penutupan. */
(function(){
 const previous=show, menu=['Kalender Pendidikan','@lihat_kalender_14f',['admin','pengajar','wali_santri']];
 menus.push(menu);
 const allowed=()=>profile?.disetujui===true&&menu[2].includes(profile.role);
 const admin=()=>allowed()&&profile.role==='admin';
 const types={LIBUR:'Libur',UJIAN:'Ujian / tes',RAPOR:'Rapor / ijazah',PSB:'Penerimaan santri baru',KBM:'Kegiatan belajar',KEGIATAN:'Kegiatan lain'};
 const make=(tag,cls,text)=>{const n=el(tag,text);if(cls)n.className=cls;return n;};
 const day=(y,m,d)=>[String(y).padStart(4,'0'),String(m).padStart(2,'0'),String(d).padStart(2,'0')].join('-');
 const monthRange=m=>{
  if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(m))throw Error('Pilih bulan yang valid.');
  const [y,n]=m.split('-').map(Number);if(y<1900||y>2100)throw Error('Tahun kalender di luar batas.');
  const end=new Date(Date.UTC(y,n,0)).getUTCDate(),first=new Date(Date.UTC(y,n-1,1)).getUTCDay();
  return {y,n,end,first,from:day(y,n,1),to:day(y,n,end)};
 };
 const inDay=(r,d)=>r.tanggal_mulai<=d&&r.tanggal_selesai>=d;
 const scope=r=>r.kelas_id==null?'Semua kelas':(/^kelas\s/i.test(r.nama_kelas||'')?r.nama_kelas:'Kelas '+(r.nama_kelas||r.kelas_id));
 const flags=r=>[r.tutup_absensi?'Absensi ditutup':null,r.tutup_prestasi?'Kartu prestasi ditutup':null].filter(Boolean).join(' • ')||'Informasi saja — input tetap berlaku';
 const span=r=>tanggal4b(r.tanggal_mulai)+(r.tanggal_selesai===r.tanggal_mulai?'':' – '+tanggal4b(r.tanggal_selesai));
 async function open(back=null,initial=today().slice(0,7)){
  if(!allowed())throw Error('Akses ditolak');
  const owner=profile, root=make('section','ws14f-calendar');
  $('app').classList.remove('ws-home');$('heading').textContent=menu[0];$('tools').replaceChildren();$('content').replaceChildren(root);msg('');
  if(back)btn('Kembali',()=>show(back));else if(owner.role==='wali_santri')btn('← Beranda wali',()=>start());
  const valid=()=>profile===owner&&allowed()&&root.isConnected;
  const top=make('div','ws14f-controls'),main=make('div','ws14f-main'),status=make('p','ws14f-status');
  status.setAttribute('role','status');root.append(top,status,main);
  const month=el('input');month.type='month';month.min='1900-01';month.max='2100-12';month.value=initial;
  const label=el('label','Bulan dan tahun');label.append(month);
  const prev=btn('‹',()=>shift(-1),top);prev.title='Bulan sebelumnya';prev.setAttribute('aria-label',prev.title);top.append(label);const next=btn('›',()=>shift(1),top);next.title='Bulan berikutnya';next.setAttribute('aria-label',next.title);
  function shift(n){
   const r=monthRange(month.value),d=new Date(Date.UTC(r.y,r.n-1+n,1));
   const v=day(d.getUTCFullYear(),d.getUTCMonth()+1,1).slice(0,7);if(v<month.min||v>month.max)return;month.value=v;return load();
  }
  let seq=0, rows=[],loaded=false;
  btn('Muat ulang',load);
  if(admin())btn('Tambah ketetapan TPQ',()=>edit(null,null));
  function eventCard(r,parent){
   const c=make('article','ws14f-event '+(r.status==='REFERENSI'?'ws14f-ref':r.status==='DIBATALKAN'?'ws14f-cancelled':'ws14f-local'));
   c.append(make('strong','ws14f-event-title',r.judul),el('div',span(r)),el('small',types[r.jenis]+' • '+scope(r)));
   if(r.status==='REFERENSI')c.append(make('span','ws14f-tag','Referensi BADKO — belum berlaku'));
   else if(r.status==='DIBATALKAN')c.append(make('span','ws14f-tag','Dibatalkan — tidak berlaku'));
   else c.append(make('span','ws14f-tag',flags(r)));
   if(admin()&&r.catatan)c.append(make('p','ws14f-note',r.catatan));
   if(admin()&&r.status!=='DIBATALKAN'){
    const actions=make('div','ws14f-event-actions');c.append(actions);
    if(r.status==='REFERENSI')btn('Gunakan sebagai acuan',()=>edit(null,r),actions);
    else{btn('Edit ketetapan',()=>edit(r,null),actions);btn('Batalkan ketetapan',()=>cancelEvent(r),actions);}
   }
   parent.append(c);
  }
  function render(r){
   main.replaceChildren();
   const title=make('h3','ws14f-month',new Date(Date.UTC(r.y,r.n-1,1)).toLocaleDateString('id-ID',{month:'long',year:'numeric',timeZone:'UTC'}));
   const grid=make('div','ws14f-grid');grid.setAttribute('aria-label','Kalender '+title.textContent);
   for(const name of ['Ahad','Sen','Sel','Rab','Kam','Jum','Sab'])grid.append(make('div','ws14f-weekday',name));
   for(let i=0;i<r.first;i++)grid.append(make('div','ws14f-empty',''));
   for(let i=1;i<=r.end;i++){
    const d=day(r.y,r.n,i),h=rows.filter(x=>inDay(x,d)&&x.status==='DITETAPKAN'),refs=rows.filter(x=>inDay(x,d)&&x.status==='REFERENSI');
    const full=h.some(x=>x.kelas_id==null&&x.tutup_absensi&&x.tutup_prestasi),partial=h.some(x=>x.tutup_absensi||x.tutup_prestasi);
    const cell=make('div','ws14f-day'+(full?' ws14f-closed':partial?' ws14f-partial':h.length?' ws14f-info':'')+(d===today()?' ws14f-today':''));
    cell.append(make('strong','',String(i)));
    if(full)cell.append(make('small','','Tutup'));
    else if(partial)cell.append(make('small','','Terbatas'));
    else if(h.length)cell.append(make('small','','Agenda'));
    if(admin()&&refs.length)cell.append(make('small','ws14f-refdot','Acuan'));
    cell.title=h.map(x=>x.judul+' ('+scope(x)+')').concat(admin()?refs.map(x=>'Acuan: '+x.judul):[]).join('\n');
    grid.append(cell);
   }
   main.append(title,grid,make('p','ws14f-note','Tutup = kedua modul ditutup untuk semua kelas. Terbatas = sebagian kelas atau modul ditutup. Jumat tidak otomatis libur.'));
   const local=rows.filter(x=>x.status==='DITETAPKAN');
   main.append(el('h3','Ketetapan TPQ Alfalah'));
   if(!local.length)main.append(make('p','ws14f-note','Belum ada ketetapan pada bulan ini.'));
   local.forEach(r=>eventCard(r,main));
   if(admin()){
    const refs=rows.filter(x=>x.status==='REFERENSI');
    main.append(el('h3','Referensi BADKO LPQ Kabupaten Tegal'),make('p','ws14f-note','Acuan tertulis 2026/2027. Tidak otomatis mengubah semester atau menutup modul. Cocokkan tanggal Ramadan dan hari raya dengan keputusan TPQ.'));
    if(!refs.length)main.append(make('p','ws14f-note','Tidak ada keterangan tertulis BADKO untuk bulan ini.'));
    refs.forEach(r=>eventCard(r,main));
    const cancelled=rows.filter(x=>x.status==='DIBATALKAN');
    if(cancelled.length){const detail=el('details');detail.append(el('summary','Ketetapan dibatalkan ('+cancelled.length+')'));cancelled.forEach(r=>eventCard(r,detail));main.append(detail);}
   }
  }
  async function load(){
   const token=++seq;loaded=false;top.hidden=false;main.replaceChildren();status.textContent='Memuat kalender…';
   try{
    const r=monthRange(month.value);
    const data=await ws14cPages(()=>db.rpc('lihat_kalender_14f',{p_mulai:r.from,p_selesai:r.to},{count:'exact'}),[['tanggal_mulai',true],['tanggal_selesai',true],['id',true]],['id'],'kalender pendidikan',false,()=>valid()&&token===seq);
    if(!valid()||token!==seq)return;
    if(!Array.isArray(data)||data.some(x=>!['REFERENSI','DITETAPKAN','DIBATALKAN'].includes(x.status)||!types[x.jenis]))throw Error('Data kalender belum dapat diverifikasi.');
    rows=data;render(r);loaded=true;status.textContent='';
   }catch(e){if(valid()&&token===seq){main.replaceChildren();status.textContent='Kalender gagal dimuat: '+e.message;}}
  }
  const payload=(r,status='DITETAPKAN')=>({p_id:r.id||null,p_referensi_id:r.referensi_id||null,p_judul:r.judul,p_mulai:r.tanggal_mulai,p_selesai:r.tanggal_selesai,p_jenis:r.jenis,p_kelas_id:r.kelas_id==null?null:Number(r.kelas_id),p_tutup_absensi:r.tutup_absensi,p_tutup_prestasi:r.tutup_prestasi,p_catatan:r.catatan||'',p_status:status});
  async function cancelEvent(r){
   if(!valid()||!admin()||!loaded)return;
   if(!await alfalahConfirm('Batalkan ketetapan "'+r.judul+'"? Penutupan dari ketetapan ini berhenti berlaku. Ketetapan lain dan catatan lama tidak berubah.'))return;
   await rpc('atur_kalender_14f',payload(r,'DIBATALKAN'));if(valid())await load();
  }
  async function edit(existing,reference){
   if(!valid()||!admin())return;
   const r=existing||reference||{}, v=monthRange(month.value);
   const classes=await read('kelas');if(!valid()||!admin())return;
   ++seq;loaded=false;status.textContent='';main.replaceChildren();top.hidden=true;
   const editor=make('form','ws14f-form'), title=el('input'),from=el('input'),to=el('input'),kind=el('select'),classSelect=el('select'),abs=el('input'),prest=el('input'),note=el('textarea');
   main.append(el('h3',existing?'Edit ketetapan TPQ':'Tetapkan agenda TPQ Alfalah'));
   if(reference)main.append(make('p','ws14f-note','Acuan: '+reference.judul+'. Silakan ubah tanggal sesuai kebijakan Alfalah. Referensi asli tidak ikut berubah.'));
   title.required=true;title.maxLength=160;title.value=r.judul||'';
   from.type=to.type='date';from.required=to.required=true;from.min=to.min='1900-01-01';from.max=to.max='2100-12-31';
   from.value=r.tanggal_mulai||(today().slice(0,7)===month.value?today():v.from);to.value=r.tanggal_selesai||from.value;
   for(const [key,value] of Object.entries(types))kind.append(new Option(value,key));kind.value=r.jenis||'LIBUR';
   classSelect.append(new Option('Semua kelas',''));for(const k of classes.sort((a,b)=>String(a.nama_kelas).localeCompare(String(b.nama_kelas),'id',{numeric:true})))classSelect.append(new Option(/^kelas\s/i.test(k.nama_kelas)?k.nama_kelas:'Kelas '+k.nama_kelas,String(k.id)));
   classSelect.value=r.kelas_id==null?'':String(r.kelas_id);
   abs.type=prest.type='checkbox';abs.checked=existing?!!existing.tutup_absensi:kind.value==='LIBUR';prest.checked=existing?!!existing.tutup_prestasi:kind.value==='LIBUR';
   kind.onchange=()=>{abs.checked=prest.checked=kind.value==='LIBUR';};
   note.maxLength=500;note.value=existing?.catatan||'';note.placeholder='Catatan kebijakan (khusus admin)';
   for(const [t,i] of [['Judul agenda',title],['Mulai',from],['Selesai (termasuk tanggal ini)',to],['Jenis',kind],['Berlaku untuk',classSelect]]){const l=el('label',t);l.append(i);editor.append(l);}
   for(const [t,i] of [['Tutup input absensi',abs],['Tutup input kartu prestasi',prest]]){const l=make('label','ws14f-check');l.append(i,el('span',t));editor.append(l);}
   const l=el('label','Catatan');l.append(note);editor.append(l,make('p','ws14f-note','Tidak menghapus data lama. Penutupan ditolak jika periode dan kelas sudah memiliki catatan pada modul terkait. Ujian dan rapor dapat menjadi informasi saja.'));
   const error=make('p','ws14f-status'),save=el('button','Tetapkan / Simpan');save.type='submit';
   const actions=make('div','ws14f-event-actions');actions.append(save);btn('Batal',async()=>{top.hidden=false;await load();},actions);
   editor.append(error,actions);main.append(editor);
   editor.onsubmit=async e=>{
    e.preventDefault();if(wsNav11.busy()||!valid()||!admin()||!editor.isConnected)return;
    const end=wsNav11.begin();save.disabled=true;error.textContent='';
    try{
     if(to.value<from.value)throw Error('Tanggal selesai tidak boleh sebelum tanggal mulai.');
     const record={id:existing?.id,referensi_id:existing?.referensi_id||reference?.id,judul:title.value.trim(),tanggal_mulai:from.value,tanggal_selesai:to.value,jenis:kind.value,kelas_id:classSelect.value||null,tutup_absensi:abs.checked,tutup_prestasi:prest.checked,catatan:note.value};
     if(!record.judul)throw Error('Judul wajib diisi.');
     if(!await alfalahConfirm('Tetapkan '+record.judul+' ('+span(record)+') untuk '+classSelect.selectedOptions[0].text+'? '+flags(record)+'.'))return;
     await rpc('atur_kalender_14f',payload(record));
     if(valid()){month.value=from.value.slice(0,7);top.hidden=false;await load();if(loaded)status.textContent='Ketetapan berhasil disimpan.';}
    }catch(e){if(valid()&&editor.isConnected)error.textContent=e.message;}
    finally{save.disabled=false;end();}
   };
  }
  month.onchange=()=>{if(!top.hidden)load();};await load();
 }
 show=async function(m){
  if(m===menu||m[1]===menu[1])return open();
  await previous(m);
  if(allowed()&&['laporan_absensi_harian','laporan_kartu_prestasi'].includes(m[1])&&$('heading').textContent.trim().toLowerCase()===m[0].trim().toLowerCase()){
   btn('Kalender Pendidikan',()=>open(m));
  }
 };
 document.head.append(el('style',`
 .ws14f-calendar{min-width:0;color:#174b34}
 .ws14f-controls{display:grid;grid-template-columns:1fr minmax(140px,1.15fr) 1fr;gap:8px;align-items:end;margin-bottom:12px}
 .ws14f-controls[hidden]{display:none!important}
 .ws14f-controls label{margin:0}.ws14f-controls input{width:100%;box-sizing:border-box}
 .ws14f-month{margin:12px 0;text-align:center;text-transform:capitalize}
 .ws14f-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px}
 .ws14f-weekday{text-align:center;font-size:12px;font-weight:700;padding:5px 0}
 .ws14f-day,.ws14f-empty{min-height:57px;border-radius:8px;padding:5px;border:1px solid #dce8df;box-sizing:border-box;overflow:hidden}
 .ws14f-empty{border-color:transparent}.ws14f-day{display:flex;flex-direction:column;gap:3px;background:#fff}
 .ws14f-day small{font-size:10px;line-height:1.15;overflow-wrap:anywhere}
 .ws14f-closed{background:#fbe6e1;border-color:#d69d90;color:#862f25}
 .ws14f-partial{background:#fff1d1;border-color:#dbc079;color:#735411}
 .ws14f-info{background:#e0eee4;border-color:#9bc8aa}
 .ws14f-today{outline:2px solid #267245;outline-offset:-2px}
 .ws14f-refdot{color:#7c641d}
 .ws14f-note{font-size:13px;color:#55655b;line-height:1.45}
 .ws14f-event{display:grid;gap:5px;border:1px solid #dce7df;border-left:4px solid #28834c;padding:12px;margin:8px 0;border-radius:9px;background:white;overflow-wrap:anywhere}
 .ws14f-event.ws14f-ref{border-left-color:#bc993f;background:#fcf9ee}.ws14f-event.ws14f-cancelled{border-left-color:#8b9691;background:#f4f5f4}
 .ws14f-tag{font-size:12px;font-weight:600}.ws14f-event-actions{display:flex;gap:8px;flex-wrap:wrap}.ws14f-event-actions button{flex:1;min-width:120px}
 .ws14f-form label{display:block;margin:8px 0}.ws14f-form input:not([type=checkbox]),.ws14f-form select,.ws14f-form textarea{width:100%;box-sizing:border-box}
 .ws14f-form .ws14f-check{display:flex;gap:9px;align-items:center}.ws14f-check input[type=checkbox]{width:20px;height:20px;flex:none;margin:0}
 .ws14f-status{font-size:14px;color:#435f4e}.ws14f-status:empty{display:none}
 @media(max-width:520px){.ws14f-controls{gap:4px;grid-template-columns:1fr 1.4fr 1fr}.ws14f-controls button{padding:8px 3px;font-size:11px}.ws14f-grid{gap:2px}.ws14f-day,.ws14f-empty{min-height:48px;padding:3px}.ws14f-day small{font-size:9px}.ws14f-weekday{font-size:10px}}
 `));
})();

/* QRCode for JavaScript, Copyright (c) 2009 Kazuhiko Arase. MIT License.
Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:
The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE. */

const QR14H=(()=>{const modules={
'./QR8bitByte':function(module,exports,require){
var QRMode = require('./QRMode');

function QR8bitByte(data) {
	this.mode = QRMode.MODE_8BIT_BYTE;
	this.data = data;
}

QR8bitByte.prototype = {

	getLength : function() {
		return this.data.length;
	},
	
	write : function(buffer) {
		for (var i = 0; i < this.data.length; i++) {
			// not JIS ...
			buffer.put(this.data.charCodeAt(i), 8);
		}
	}
};

module.exports = QR8bitByte;

},
'./QRBitBuffer':function(module,exports,require){
function QRBitBuffer() {
	this.buffer = [];
	this.length = 0;
}

QRBitBuffer.prototype = {

	get : function(index) {
		var bufIndex = Math.floor(index / 8);
		return ( (this.buffer[bufIndex] >>> (7 - index % 8) ) & 1) == 1;
	},
	
	put : function(num, length) {
		for (var i = 0; i < length; i++) {
			this.putBit( ( (num >>> (length - i - 1) ) & 1) == 1);
		}
	},
	
	getLengthInBits : function() {
		return this.length;
	},
	
	putBit : function(bit) {
	
		var bufIndex = Math.floor(this.length / 8);
		if (this.buffer.length <= bufIndex) {
			this.buffer.push(0);
		}
	
		if (bit) {
			this.buffer[bufIndex] |= (0x80 >>> (this.length % 8) );
		}
	
		this.length++;
	}
};

module.exports = QRBitBuffer;

},
'./QRErrorCorrectLevel':function(module,exports,require){
module.exports = {
	L : 1,
	M : 0,
	Q : 3,
	H : 2
};


},
'./QRMaskPattern':function(module,exports,require){
module.exports = {
	PATTERN000 : 0,
	PATTERN001 : 1,
	PATTERN010 : 2,
	PATTERN011 : 3,
	PATTERN100 : 4,
	PATTERN101 : 5,
	PATTERN110 : 6,
	PATTERN111 : 7
};

},
'./QRMath':function(module,exports,require){
var QRMath = {

	glog : function(n) {
	
		if (n < 1) {
			throw new Error("glog(" + n + ")");
		}
		
		return QRMath.LOG_TABLE[n];
	},
	
	gexp : function(n) {
	
		while (n < 0) {
			n += 255;
		}
	
		while (n >= 256) {
			n -= 255;
		}
	
		return QRMath.EXP_TABLE[n];
	},
	
	EXP_TABLE : new Array(256),
	
	LOG_TABLE : new Array(256)

};
	
for (var i = 0; i < 8; i++) {
	QRMath.EXP_TABLE[i] = 1 << i;
}
for (var i = 8; i < 256; i++) {
	QRMath.EXP_TABLE[i] = QRMath.EXP_TABLE[i - 4]
		^ QRMath.EXP_TABLE[i - 5]
		^ QRMath.EXP_TABLE[i - 6]
		^ QRMath.EXP_TABLE[i - 8];
}
for (var i = 0; i < 255; i++) {
	QRMath.LOG_TABLE[QRMath.EXP_TABLE[i] ] = i;
}

module.exports = QRMath;

},
'./QRMode':function(module,exports,require){
module.exports = {
    MODE_NUMBER :       1 << 0,
    MODE_ALPHA_NUM :    1 << 1,
    MODE_8BIT_BYTE :    1 << 2,
    MODE_KANJI :        1 << 3
};

},
'./QRPolynomial':function(module,exports,require){
var QRMath = require('./QRMath');

function QRPolynomial(num, shift) {
	if (num.length === undefined) {
		throw new Error(num.length + "/" + shift);
	}

	var offset = 0;

	while (offset < num.length && num[offset] === 0) {
		offset++;
	}

	this.num = new Array(num.length - offset + shift);
	for (var i = 0; i < num.length - offset; i++) {
		this.num[i] = num[i + offset];
	}
}

QRPolynomial.prototype = {

	get : function(index) {
		return this.num[index];
	},
	
	getLength : function() {
		return this.num.length;
	},
	
	multiply : function(e) {
	
		var num = new Array(this.getLength() + e.getLength() - 1);
	
		for (var i = 0; i < this.getLength(); i++) {
			for (var j = 0; j < e.getLength(); j++) {
				num[i + j] ^= QRMath.gexp(QRMath.glog(this.get(i) ) + QRMath.glog(e.get(j) ) );
			}
		}
	
		return new QRPolynomial(num, 0);
	},
	
	mod : function(e) {
	
		if (this.getLength() - e.getLength() < 0) {
			return this;
		}
	
		var ratio = QRMath.glog(this.get(0) ) - QRMath.glog(e.get(0) );
	
		var num = new Array(this.getLength() );
		
		for (var i = 0; i < this.getLength(); i++) {
			num[i] = this.get(i);
		}
		
		for (var x = 0; x < e.getLength(); x++) {
			num[x] ^= QRMath.gexp(QRMath.glog(e.get(x) ) + ratio);
		}
	
		// recursive call
		return new QRPolynomial(num, 0).mod(e);
	}
};

module.exports = QRPolynomial;

},
'./QRRSBlock':function(module,exports,require){
var QRErrorCorrectLevel = require('./QRErrorCorrectLevel');

function QRRSBlock(totalCount, dataCount) {
	this.totalCount = totalCount;
	this.dataCount  = dataCount;
}

QRRSBlock.RS_BLOCK_TABLE = [

	// L
	// M
	// Q
	// H

	// 1
	[1, 26, 19],
	[1, 26, 16],
	[1, 26, 13],
	[1, 26, 9],
	
	// 2
	[1, 44, 34],
	[1, 44, 28],
	[1, 44, 22],
	[1, 44, 16],

	// 3
	[1, 70, 55],
	[1, 70, 44],
	[2, 35, 17],
	[2, 35, 13],

	// 4		
	[1, 100, 80],
	[2, 50, 32],
	[2, 50, 24],
	[4, 25, 9],
	
	// 5
	[1, 134, 108],
	[2, 67, 43],
	[2, 33, 15, 2, 34, 16],
	[2, 33, 11, 2, 34, 12],
	
	// 6
	[2, 86, 68],
	[4, 43, 27],
	[4, 43, 19],
	[4, 43, 15],
	
	// 7		
	[2, 98, 78],
	[4, 49, 31],
	[2, 32, 14, 4, 33, 15],
	[4, 39, 13, 1, 40, 14],
	
	// 8
	[2, 121, 97],
	[2, 60, 38, 2, 61, 39],
	[4, 40, 18, 2, 41, 19],
	[4, 40, 14, 2, 41, 15],
	
	// 9
	[2, 146, 116],
	[3, 58, 36, 2, 59, 37],
	[4, 36, 16, 4, 37, 17],
	[4, 36, 12, 4, 37, 13],
	
	// 10		
	[2, 86, 68, 2, 87, 69],
	[4, 69, 43, 1, 70, 44],
	[6, 43, 19, 2, 44, 20],
	[6, 43, 15, 2, 44, 16],

	// 11
	[4, 101, 81],
	[1, 80, 50, 4, 81, 51],
	[4, 50, 22, 4, 51, 23],
	[3, 36, 12, 8, 37, 13],

	// 12
	[2, 116, 92, 2, 117, 93],
	[6, 58, 36, 2, 59, 37],
	[4, 46, 20, 6, 47, 21],
	[7, 42, 14, 4, 43, 15],

	// 13
	[4, 133, 107],
	[8, 59, 37, 1, 60, 38],
	[8, 44, 20, 4, 45, 21],
	[12, 33, 11, 4, 34, 12],

	// 14
	[3, 145, 115, 1, 146, 116],
	[4, 64, 40, 5, 65, 41],
	[11, 36, 16, 5, 37, 17],
	[11, 36, 12, 5, 37, 13],

	// 15
	[5, 109, 87, 1, 110, 88],
	[5, 65, 41, 5, 66, 42],
	[5, 54, 24, 7, 55, 25],
	[11, 36, 12],

	// 16
	[5, 122, 98, 1, 123, 99],
	[7, 73, 45, 3, 74, 46],
	[15, 43, 19, 2, 44, 20],
	[3, 45, 15, 13, 46, 16],

	// 17
	[1, 135, 107, 5, 136, 108],
	[10, 74, 46, 1, 75, 47],
	[1, 50, 22, 15, 51, 23],
	[2, 42, 14, 17, 43, 15],

	// 18
	[5, 150, 120, 1, 151, 121],
	[9, 69, 43, 4, 70, 44],
	[17, 50, 22, 1, 51, 23],
	[2, 42, 14, 19, 43, 15],

	// 19
	[3, 141, 113, 4, 142, 114],
	[3, 70, 44, 11, 71, 45],
	[17, 47, 21, 4, 48, 22],
	[9, 39, 13, 16, 40, 14],

	// 20
	[3, 135, 107, 5, 136, 108],
	[3, 67, 41, 13, 68, 42],
	[15, 54, 24, 5, 55, 25],
	[15, 43, 15, 10, 44, 16],

	// 21
	[4, 144, 116, 4, 145, 117],
	[17, 68, 42],
	[17, 50, 22, 6, 51, 23],
	[19, 46, 16, 6, 47, 17],

	// 22
	[2, 139, 111, 7, 140, 112],
	[17, 74, 46],
	[7, 54, 24, 16, 55, 25],
	[34, 37, 13],

	// 23
	[4, 151, 121, 5, 152, 122],
	[4, 75, 47, 14, 76, 48],
	[11, 54, 24, 14, 55, 25],
	[16, 45, 15, 14, 46, 16],

	// 24
	[6, 147, 117, 4, 148, 118],
	[6, 73, 45, 14, 74, 46],
	[11, 54, 24, 16, 55, 25],
	[30, 46, 16, 2, 47, 17],

	// 25
	[8, 132, 106, 4, 133, 107],
	[8, 75, 47, 13, 76, 48],
	[7, 54, 24, 22, 55, 25],
	[22, 45, 15, 13, 46, 16],

	// 26
	[10, 142, 114, 2, 143, 115],
	[19, 74, 46, 4, 75, 47],
	[28, 50, 22, 6, 51, 23],
	[33, 46, 16, 4, 47, 17],

	// 27
	[8, 152, 122, 4, 153, 123],
	[22, 73, 45, 3, 74, 46],
	[8, 53, 23, 26, 54, 24],
	[12, 45, 15, 28, 46, 16],

	// 28
	[3, 147, 117, 10, 148, 118],
	[3, 73, 45, 23, 74, 46],
	[4, 54, 24, 31, 55, 25],
	[11, 45, 15, 31, 46, 16],

	// 29
	[7, 146, 116, 7, 147, 117],
	[21, 73, 45, 7, 74, 46],
	[1, 53, 23, 37, 54, 24],
	[19, 45, 15, 26, 46, 16],

	// 30
	[5, 145, 115, 10, 146, 116],
	[19, 75, 47, 10, 76, 48],
	[15, 54, 24, 25, 55, 25],
	[23, 45, 15, 25, 46, 16],

	// 31
	[13, 145, 115, 3, 146, 116],
	[2, 74, 46, 29, 75, 47],
	[42, 54, 24, 1, 55, 25],
	[23, 45, 15, 28, 46, 16],

	// 32
	[17, 145, 115],
	[10, 74, 46, 23, 75, 47],
	[10, 54, 24, 35, 55, 25],
	[19, 45, 15, 35, 46, 16],

	// 33
	[17, 145, 115, 1, 146, 116],
	[14, 74, 46, 21, 75, 47],
	[29, 54, 24, 19, 55, 25],
	[11, 45, 15, 46, 46, 16],

	// 34
	[13, 145, 115, 6, 146, 116],
	[14, 74, 46, 23, 75, 47],
	[44, 54, 24, 7, 55, 25],
	[59, 46, 16, 1, 47, 17],

	// 35
	[12, 151, 121, 7, 152, 122],
	[12, 75, 47, 26, 76, 48],
	[39, 54, 24, 14, 55, 25],
	[22, 45, 15, 41, 46, 16],

	// 36
	[6, 151, 121, 14, 152, 122],
	[6, 75, 47, 34, 76, 48],
	[46, 54, 24, 10, 55, 25],
	[2, 45, 15, 64, 46, 16],

	// 37
	[17, 152, 122, 4, 153, 123],
	[29, 74, 46, 14, 75, 47],
	[49, 54, 24, 10, 55, 25],
	[24, 45, 15, 46, 46, 16],

	// 38
	[4, 152, 122, 18, 153, 123],
	[13, 74, 46, 32, 75, 47],
	[48, 54, 24, 14, 55, 25],
	[42, 45, 15, 32, 46, 16],

	// 39
	[20, 147, 117, 4, 148, 118],
	[40, 75, 47, 7, 76, 48],
	[43, 54, 24, 22, 55, 25],
	[10, 45, 15, 67, 46, 16],

	// 40
	[19, 148, 118, 6, 149, 119],
	[18, 75, 47, 31, 76, 48],
	[34, 54, 24, 34, 55, 25],
	[20, 45, 15, 61, 46, 16]
];

QRRSBlock.getRSBlocks = function(typeNumber, errorCorrectLevel) {
	
	var rsBlock = QRRSBlock.getRsBlockTable(typeNumber, errorCorrectLevel);
	
	if (rsBlock === undefined) {
		throw new Error("bad rs block @ typeNumber:" + typeNumber + "/errorCorrectLevel:" + errorCorrectLevel);
	}

	var length = rsBlock.length / 3;
	
	var list = [];
	
	for (var i = 0; i < length; i++) {

		var count = rsBlock[i * 3 + 0];
		var totalCount = rsBlock[i * 3 + 1];
		var dataCount  = rsBlock[i * 3 + 2];

		for (var j = 0; j < count; j++) {
			list.push(new QRRSBlock(totalCount, dataCount) );	
		}
	}
	
	return list;
};

QRRSBlock.getRsBlockTable = function(typeNumber, errorCorrectLevel) {

	switch(errorCorrectLevel) {
	case QRErrorCorrectLevel.L :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
	case QRErrorCorrectLevel.M :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
	case QRErrorCorrectLevel.Q :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
	case QRErrorCorrectLevel.H :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
	default :
		return undefined;
	}
};

module.exports = QRRSBlock;

},
'./QRUtil':function(module,exports,require){
var QRMode = require('./QRMode');
var QRPolynomial = require('./QRPolynomial');
var QRMath = require('./QRMath');
var QRMaskPattern = require('./QRMaskPattern');

var QRUtil = {

    PATTERN_POSITION_TABLE : [
        [],
        [6, 18],
        [6, 22],
        [6, 26],
        [6, 30],
        [6, 34],
        [6, 22, 38],
        [6, 24, 42],
        [6, 26, 46],
        [6, 28, 50],
        [6, 30, 54],        
        [6, 32, 58],
        [6, 34, 62],
        [6, 26, 46, 66],
        [6, 26, 48, 70],
        [6, 26, 50, 74],
        [6, 30, 54, 78],
        [6, 30, 56, 82],
        [6, 30, 58, 86],
        [6, 34, 62, 90],
        [6, 28, 50, 72, 94],
        [6, 26, 50, 74, 98],
        [6, 30, 54, 78, 102],
        [6, 28, 54, 80, 106],
        [6, 32, 58, 84, 110],
        [6, 30, 58, 86, 114],
        [6, 34, 62, 90, 118],
        [6, 26, 50, 74, 98, 122],
        [6, 30, 54, 78, 102, 126],
        [6, 26, 52, 78, 104, 130],
        [6, 30, 56, 82, 108, 134],
        [6, 34, 60, 86, 112, 138],
        [6, 30, 58, 86, 114, 142],
        [6, 34, 62, 90, 118, 146],
        [6, 30, 54, 78, 102, 126, 150],
        [6, 24, 50, 76, 102, 128, 154],
        [6, 28, 54, 80, 106, 132, 158],
        [6, 32, 58, 84, 110, 136, 162],
        [6, 26, 54, 82, 110, 138, 166],
        [6, 30, 58, 86, 114, 142, 170]
    ],

    G15 : (1 << 10) | (1 << 8) | (1 << 5) | (1 << 4) | (1 << 2) | (1 << 1) | (1 << 0),
    G18 : (1 << 12) | (1 << 11) | (1 << 10) | (1 << 9) | (1 << 8) | (1 << 5) | (1 << 2) | (1 << 0),
    G15_MASK : (1 << 14) | (1 << 12) | (1 << 10)    | (1 << 4) | (1 << 1),

    getBCHTypeInfo : function(data) {
        var d = data << 10;
        while (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G15) >= 0) {
            d ^= (QRUtil.G15 << (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G15) ) );    
        }
        return ( (data << 10) | d) ^ QRUtil.G15_MASK;
    },

    getBCHTypeNumber : function(data) {
        var d = data << 12;
        while (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G18) >= 0) {
            d ^= (QRUtil.G18 << (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G18) ) );    
        }
        return (data << 12) | d;
    },

    getBCHDigit : function(data) {

        var digit = 0;

        while (data !== 0) {
            digit++;
            data >>>= 1;
        }

        return digit;
    },

    getPatternPosition : function(typeNumber) {
        return QRUtil.PATTERN_POSITION_TABLE[typeNumber - 1];
    },

    getMask : function(maskPattern, i, j) {
        
        switch (maskPattern) {
            
        case QRMaskPattern.PATTERN000 : return (i + j) % 2 === 0;
        case QRMaskPattern.PATTERN001 : return i % 2 === 0;
        case QRMaskPattern.PATTERN010 : return j % 3 === 0;
        case QRMaskPattern.PATTERN011 : return (i + j) % 3 === 0;
        case QRMaskPattern.PATTERN100 : return (Math.floor(i / 2) + Math.floor(j / 3) ) % 2 === 0;
        case QRMaskPattern.PATTERN101 : return (i * j) % 2 + (i * j) % 3 === 0;
        case QRMaskPattern.PATTERN110 : return ( (i * j) % 2 + (i * j) % 3) % 2 === 0;
        case QRMaskPattern.PATTERN111 : return ( (i * j) % 3 + (i + j) % 2) % 2 === 0;

        default :
            throw new Error("bad maskPattern:" + maskPattern);
        }
    },

    getErrorCorrectPolynomial : function(errorCorrectLength) {

        var a = new QRPolynomial([1], 0);

        for (var i = 0; i < errorCorrectLength; i++) {
            a = a.multiply(new QRPolynomial([1, QRMath.gexp(i)], 0) );
        }

        return a;
    },

    getLengthInBits : function(mode, type) {

        if (1 <= type && type < 10) {

            // 1 - 9

            switch(mode) {
            case QRMode.MODE_NUMBER     : return 10;
            case QRMode.MODE_ALPHA_NUM  : return 9;
            case QRMode.MODE_8BIT_BYTE  : return 8;
            case QRMode.MODE_KANJI      : return 8;
            default :
                throw new Error("mode:" + mode);
            }

        } else if (type < 27) {

            // 10 - 26

            switch(mode) {
            case QRMode.MODE_NUMBER     : return 12;
            case QRMode.MODE_ALPHA_NUM  : return 11;
            case QRMode.MODE_8BIT_BYTE  : return 16;
            case QRMode.MODE_KANJI      : return 10;
            default :
                throw new Error("mode:" + mode);
            }

        } else if (type < 41) {

            // 27 - 40

            switch(mode) {
            case QRMode.MODE_NUMBER     : return 14;
            case QRMode.MODE_ALPHA_NUM  : return 13;
            case QRMode.MODE_8BIT_BYTE  : return 16;
            case QRMode.MODE_KANJI      : return 12;
            default :
                throw new Error("mode:" + mode);
            }

        } else {
            throw new Error("type:" + type);
        }
    },

    getLostPoint : function(qrCode) {
        
        var moduleCount = qrCode.getModuleCount();
        var lostPoint = 0;
        var row = 0; 
        var col = 0;

        
        // LEVEL1
        
        for (row = 0; row < moduleCount; row++) {

            for (col = 0; col < moduleCount; col++) {

                var sameCount = 0;
                var dark = qrCode.isDark(row, col);

                for (var r = -1; r <= 1; r++) {

                    if (row + r < 0 || moduleCount <= row + r) {
                        continue;
                    }

                    for (var c = -1; c <= 1; c++) {

                        if (col + c < 0 || moduleCount <= col + c) {
                            continue;
                        }

                        if (r === 0 && c === 0) {
                            continue;
                        }

                        if (dark === qrCode.isDark(row + r, col + c) ) {
                            sameCount++;
                        }
                    }
                }

                if (sameCount > 5) {
                    lostPoint += (3 + sameCount - 5);
                }
            }
        }

        // LEVEL2

        for (row = 0; row < moduleCount - 1; row++) {
            for (col = 0; col < moduleCount - 1; col++) {
                var count = 0;
                if (qrCode.isDark(row,     col    ) ) count++;
                if (qrCode.isDark(row + 1, col    ) ) count++;
                if (qrCode.isDark(row,     col + 1) ) count++;
                if (qrCode.isDark(row + 1, col + 1) ) count++;
                if (count === 0 || count === 4) {
                    lostPoint += 3;
                }
            }
        }

        // LEVEL3

        for (row = 0; row < moduleCount; row++) {
            for (col = 0; col < moduleCount - 6; col++) {
                if (qrCode.isDark(row, col) && 
                        !qrCode.isDark(row, col + 1) && 
                         qrCode.isDark(row, col + 2) && 
                         qrCode.isDark(row, col + 3) && 
                         qrCode.isDark(row, col + 4) && 
                        !qrCode.isDark(row, col + 5) && 
                         qrCode.isDark(row, col + 6) ) {
                    lostPoint += 40;
                }
            }
        }

        for (col = 0; col < moduleCount; col++) {
            for (row = 0; row < moduleCount - 6; row++) {
                if (qrCode.isDark(row, col) &&
                        !qrCode.isDark(row + 1, col) &&
                         qrCode.isDark(row + 2, col) &&
                         qrCode.isDark(row + 3, col) &&
                         qrCode.isDark(row + 4, col) &&
                        !qrCode.isDark(row + 5, col) &&
                         qrCode.isDark(row + 6, col) ) {
                    lostPoint += 40;
                }
            }
        }

        // LEVEL4
        
        var darkCount = 0;

        for (col = 0; col < moduleCount; col++) {
            for (row = 0; row < moduleCount; row++) {
                if (qrCode.isDark(row, col) ) {
                    darkCount++;
                }
            }
        }
        
        var ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
        lostPoint += ratio * 10;

        return lostPoint;       
    }

};

module.exports = QRUtil;

},
'./index':function(module,exports,require){
//---------------------------------------------------------------------
// QRCode for JavaScript
//
// Copyright (c) 2009 Kazuhiko Arase
//
// URL: http://www.d-project.com/
//
// Licensed under the MIT license:
//   http://www.opensource.org/licenses/mit-license.php
//
// The word "QR Code" is registered trademark of 
// DENSO WAVE INCORPORATED
//   http://www.denso-wave.com/qrcode/faqpatent-e.html
//
//---------------------------------------------------------------------
// Modified to work in node for this project (and some refactoring)
//---------------------------------------------------------------------

var QR8bitByte = require('./QR8bitByte');
var QRUtil = require('./QRUtil');
var QRPolynomial = require('./QRPolynomial');
var QRRSBlock = require('./QRRSBlock');
var QRBitBuffer = require('./QRBitBuffer');

function QRCode(typeNumber, errorCorrectLevel) {
	this.typeNumber = typeNumber;
	this.errorCorrectLevel = errorCorrectLevel;
	this.modules = null;
	this.moduleCount = 0;
	this.dataCache = null;
	this.dataList = [];
}

QRCode.prototype = {
	
	addData : function(data) {
		var newData = new QR8bitByte(data);
		this.dataList.push(newData);
		this.dataCache = null;
	},
	
	isDark : function(row, col) {
		if (row < 0 || this.moduleCount <= row || col < 0 || this.moduleCount <= col) {
			throw new Error(row + "," + col);
		}
		return this.modules[row][col];
	},

	getModuleCount : function() {
		return this.moduleCount;
	},
	
	make : function() {
		// Calculate automatically typeNumber if provided is < 1
		if (this.typeNumber < 1 ){
			var typeNumber = 1;
			for (typeNumber = 1; typeNumber < 40; typeNumber++) {
				var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, this.errorCorrectLevel);

				var buffer = new QRBitBuffer();
				var totalDataCount = 0;
				for (var i = 0; i < rsBlocks.length; i++) {
					totalDataCount += rsBlocks[i].dataCount;
				}

				for (var x = 0; x < this.dataList.length; x++) {
					var data = this.dataList[x];
					buffer.put(data.mode, 4);
					buffer.put(data.getLength(), QRUtil.getLengthInBits(data.mode, typeNumber) );
					data.write(buffer);
				}
				if (buffer.getLengthInBits() <= totalDataCount * 8)
					break;
			}
			this.typeNumber = typeNumber;
		}
		this.makeImpl(false, this.getBestMaskPattern() );
	},
	
	makeImpl : function(test, maskPattern) {
		
		this.moduleCount = this.typeNumber * 4 + 17;
		this.modules = new Array(this.moduleCount);
		
		for (var row = 0; row < this.moduleCount; row++) {
			
			this.modules[row] = new Array(this.moduleCount);
			
			for (var col = 0; col < this.moduleCount; col++) {
				this.modules[row][col] = null;//(col + row) % 3;
			}
		}
	
		this.setupPositionProbePattern(0, 0);
		this.setupPositionProbePattern(this.moduleCount - 7, 0);
		this.setupPositionProbePattern(0, this.moduleCount - 7);
		this.setupPositionAdjustPattern();
		this.setupTimingPattern();
		this.setupTypeInfo(test, maskPattern);
		
		if (this.typeNumber >= 7) {
			this.setupTypeNumber(test);
		}
	
		if (this.dataCache === null) {
			this.dataCache = QRCode.createData(this.typeNumber, this.errorCorrectLevel, this.dataList);
		}
	
		this.mapData(this.dataCache, maskPattern);
	},

	setupPositionProbePattern : function(row, col)  {
		
		for (var r = -1; r <= 7; r++) {
			
			if (row + r <= -1 || this.moduleCount <= row + r) continue;
			
			for (var c = -1; c <= 7; c++) {
				
				if (col + c <= -1 || this.moduleCount <= col + c) continue;
				
				if ( (0 <= r && r <= 6 && (c === 0 || c === 6) ) || 
                     (0 <= c && c <= 6 && (r === 0 || r === 6) ) || 
                     (2 <= r && r <= 4 && 2 <= c && c <= 4) ) {
					this.modules[row + r][col + c] = true;
				} else {
					this.modules[row + r][col + c] = false;
				}
			}		
		}		
	},
	
	getBestMaskPattern : function() {
	
		var minLostPoint = 0;
		var pattern = 0;
	
		for (var i = 0; i < 8; i++) {
			
			this.makeImpl(true, i);
	
			var lostPoint = QRUtil.getLostPoint(this);
	
			if (i === 0 || minLostPoint >  lostPoint) {
				minLostPoint = lostPoint;
				pattern = i;
			}
		}
	
		return pattern;
	},
	
	createMovieClip : function(target_mc, instance_name, depth) {
	
		var qr_mc = target_mc.createEmptyMovieClip(instance_name, depth);
		var cs = 1;
	
		this.make();

		for (var row = 0; row < this.modules.length; row++) {
			
			var y = row * cs;
			
			for (var col = 0; col < this.modules[row].length; col++) {
	
				var x = col * cs;
				var dark = this.modules[row][col];
			
				if (dark) {
					qr_mc.beginFill(0, 100);
					qr_mc.moveTo(x, y);
					qr_mc.lineTo(x + cs, y);
					qr_mc.lineTo(x + cs, y + cs);
					qr_mc.lineTo(x, y + cs);
					qr_mc.endFill();
				}
			}
		}
		
		return qr_mc;
	},

	setupTimingPattern : function() {
		
		for (var r = 8; r < this.moduleCount - 8; r++) {
			if (this.modules[r][6] !== null) {
				continue;
			}
			this.modules[r][6] = (r % 2 === 0);
		}
	
		for (var c = 8; c < this.moduleCount - 8; c++) {
			if (this.modules[6][c] !== null) {
				continue;
			}
			this.modules[6][c] = (c % 2 === 0);
		}
	},
	
	setupPositionAdjustPattern : function() {
	
		var pos = QRUtil.getPatternPosition(this.typeNumber);
		
		for (var i = 0; i < pos.length; i++) {
		
			for (var j = 0; j < pos.length; j++) {
			
				var row = pos[i];
				var col = pos[j];
				
				if (this.modules[row][col] !== null) {
					continue;
				}
				
				for (var r = -2; r <= 2; r++) {
				
					for (var c = -2; c <= 2; c++) {
					
						if (Math.abs(r) === 2 || 
                            Math.abs(c) === 2 ||
                            (r === 0 && c === 0) ) {
							this.modules[row + r][col + c] = true;
						} else {
							this.modules[row + r][col + c] = false;
						}
					}
				}
			}
		}
	},
	
	setupTypeNumber : function(test) {
	
		var bits = QRUtil.getBCHTypeNumber(this.typeNumber);
        var mod;
	
		for (var i = 0; i < 18; i++) {
			mod = (!test && ( (bits >> i) & 1) === 1);
			this.modules[Math.floor(i / 3)][i % 3 + this.moduleCount - 8 - 3] = mod;
		}
	
		for (var x = 0; x < 18; x++) {
			mod = (!test && ( (bits >> x) & 1) === 1);
			this.modules[x % 3 + this.moduleCount - 8 - 3][Math.floor(x / 3)] = mod;
		}
	},
	
	setupTypeInfo : function(test, maskPattern) {
	
		var data = (this.errorCorrectLevel << 3) | maskPattern;
		var bits = QRUtil.getBCHTypeInfo(data);
        var mod;
	
		// vertical		
		for (var v = 0; v < 15; v++) {
	
			mod = (!test && ( (bits >> v) & 1) === 1);
	
			if (v < 6) {
				this.modules[v][8] = mod;
			} else if (v < 8) {
				this.modules[v + 1][8] = mod;
			} else {
				this.modules[this.moduleCount - 15 + v][8] = mod;
			}
		}
	
		// horizontal
		for (var h = 0; h < 15; h++) {
	
			mod = (!test && ( (bits >> h) & 1) === 1);
			
			if (h < 8) {
				this.modules[8][this.moduleCount - h - 1] = mod;
			} else if (h < 9) {
				this.modules[8][15 - h - 1 + 1] = mod;
			} else {
				this.modules[8][15 - h - 1] = mod;
			}
		}
	
		// fixed module
		this.modules[this.moduleCount - 8][8] = (!test);
	
	},
	
	mapData : function(data, maskPattern) {
		
		var inc = -1;
		var row = this.moduleCount - 1;
		var bitIndex = 7;
		var byteIndex = 0;
		
		for (var col = this.moduleCount - 1; col > 0; col -= 2) {
	
			if (col === 6) col--;
	
			while (true) {
	
				for (var c = 0; c < 2; c++) {
					
					if (this.modules[row][col - c] === null) {
						
						var dark = false;
	
						if (byteIndex < data.length) {
							dark = ( ( (data[byteIndex] >>> bitIndex) & 1) === 1);
						}
	
						var mask = QRUtil.getMask(maskPattern, row, col - c);
	
						if (mask) {
							dark = !dark;
						}
						
						this.modules[row][col - c] = dark;
						bitIndex--;
	
						if (bitIndex === -1) {
							byteIndex++;
							bitIndex = 7;
						}
					}
				}
								
				row += inc;
	
				if (row < 0 || this.moduleCount <= row) {
					row -= inc;
					inc = -inc;
					break;
				}
			}
		}
		
	}

};

QRCode.PAD0 = 0xEC;
QRCode.PAD1 = 0x11;

QRCode.createData = function(typeNumber, errorCorrectLevel, dataList) {
	
	var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, errorCorrectLevel);
	
	var buffer = new QRBitBuffer();
	
	for (var i = 0; i < dataList.length; i++) {
		var data = dataList[i];
		buffer.put(data.mode, 4);
		buffer.put(data.getLength(), QRUtil.getLengthInBits(data.mode, typeNumber) );
		data.write(buffer);
	}

	// calc num max data.
	var totalDataCount = 0;
	for (var x = 0; x < rsBlocks.length; x++) {
		totalDataCount += rsBlocks[x].dataCount;
	}

	if (buffer.getLengthInBits() > totalDataCount * 8) {
		throw new Error("code length overflow. (" + 
            buffer.getLengthInBits() + 
            ">" +  
            totalDataCount * 8 + 
            ")");
	}

	// end code
	if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
		buffer.put(0, 4);
	}

	// padding
	while (buffer.getLengthInBits() % 8 !== 0) {
		buffer.putBit(false);
	}

	// padding
	while (true) {
		
		if (buffer.getLengthInBits() >= totalDataCount * 8) {
			break;
		}
		buffer.put(QRCode.PAD0, 8);
		
		if (buffer.getLengthInBits() >= totalDataCount * 8) {
			break;
		}
		buffer.put(QRCode.PAD1, 8);
	}

	return QRCode.createBytes(buffer, rsBlocks);
};

QRCode.createBytes = function(buffer, rsBlocks) {

	var offset = 0;
	
	var maxDcCount = 0;
	var maxEcCount = 0;
	
	var dcdata = new Array(rsBlocks.length);
	var ecdata = new Array(rsBlocks.length);
	
	for (var r = 0; r < rsBlocks.length; r++) {

		var dcCount = rsBlocks[r].dataCount;
		var ecCount = rsBlocks[r].totalCount - dcCount;

		maxDcCount = Math.max(maxDcCount, dcCount);
		maxEcCount = Math.max(maxEcCount, ecCount);
		
		dcdata[r] = new Array(dcCount);
		
		for (var i = 0; i < dcdata[r].length; i++) {
			dcdata[r][i] = 0xff & buffer.buffer[i + offset];
		}
		offset += dcCount;
		
		var rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
		var rawPoly = new QRPolynomial(dcdata[r], rsPoly.getLength() - 1);

		var modPoly = rawPoly.mod(rsPoly);
		ecdata[r] = new Array(rsPoly.getLength() - 1);
		for (var x = 0; x < ecdata[r].length; x++) {
            var modIndex = x + modPoly.getLength() - ecdata[r].length;
			ecdata[r][x] = (modIndex >= 0)? modPoly.get(modIndex) : 0;
		}

	}
	
	var totalCodeCount = 0;
	for (var y = 0; y < rsBlocks.length; y++) {
		totalCodeCount += rsBlocks[y].totalCount;
	}

	var data = new Array(totalCodeCount);
	var index = 0;

	for (var z = 0; z < maxDcCount; z++) {
		for (var s = 0; s < rsBlocks.length; s++) {
			if (z < dcdata[s].length) {
				data[index++] = dcdata[s][z];
			}
		}
	}

	for (var xx = 0; xx < maxEcCount; xx++) {
		for (var t = 0; t < rsBlocks.length; t++) {
			if (xx < ecdata[t].length) {
				data[index++] = ecdata[t][xx];
			}
		}
	}

	return data;

};

module.exports = QRCode;

}
};const cache={};function require(id){if(!cache[id]){const m={exports:{}};cache[id]=m;modules[id](m,m.exports,require);}return cache[id].exports;}return {QRCode:require("./index"),level:require("./QRErrorCorrectLevel").M,levelH:require("./QRErrorCorrectLevel").H};})();
/* WS.05C.12C.14H — Pilihan tanda tangan; QR persetujuan internal. */
const ws14hNames={KUITANSI:'Kuitansi pembayaran',BUKTI_KELUAR:'Bukti keluar',SURAT:'Surat keluar',RAPOR:'Rapor',JADWAL:'Jadwal pelajaran',LAPORAN_KEUANGAN:'Laporan keuangan',LAPORAN_KITAB:'Laporan kitab',LAPORAN_PENDIDIKAN:'Laporan pendidikan',INVENTARIS:'Inventaris',REKAP_PSB:'Rekap pendaftaran'};
const ws14hAdmin=()=>profile?.role==='admin'&&profile.disetujui===true;
const ws14hStyle=`
.ws14h-dialog{width:min(440px,calc(100vw - 28px));max-width:95vw;box-sizing:border-box;border:1px solid #c8d9cd;border-radius:15px;padding:20px;color:#174a34;background:white;font:15px/1.5 Arial,sans-serif;max-height:90vh;overflow:auto}
.ws14h-dialog::backdrop{background:#122c23a8}
.ws14h-dialog h3{margin:0 0 10px;font-size:19px}
.ws14h-dialog label{display:flex;align-items:flex-start;gap:10px;padding:12px 8px;margin:5px 0;border:1px solid #dce5dc;border-radius:8px;cursor:pointer}
.ws14h-dialog input[type=radio]{margin:4px 0 0;width:17px;height:17px;min-height:0;flex:none;accent-color:#087342}
.ws14h-dialog small{display:block;color:#56655d;font-size:12px}
.ws14h-dialog .actions{display:flex;gap:8px;margin-top:14px}
.ws14h-dialog button{flex:1;min-width:0;border:0;border-radius:8px;padding:11px;color:#fff;background:#075c37;font:inherit;cursor:pointer}
.ws14h-dialog button:first-child{background:#e9efeb;color:#194733}
.ws14h-qr{display:flex!important;justify-content:flex-end;align-items:center;gap:12px;text-align:left!important;margin:14px 0 0;break-inside:avoid;page-break-inside:avoid;color:#172c23;font:12px/1.4 Arial,sans-serif!important}
.ws14h-qr img{width:30mm!important;height:30mm!important;object-fit:contain;image-rendering:pixelated;flex:none}
.ws14h-qr div{max-width:76mm;overflow-wrap:anywhere}
.ws14h-qr small{display:block;font-size:10px;margin-top:4px}
.ws14h-manual{margin:15px 0 0;text-align:right;break-inside:avoid;page-break-inside:avoid;font:13px/1.4 Arial,sans-serif}
.ws14h-manual div{height:65px}
@media print{.ws14h-dialog{display:none!important}.ws14h-qr{font-size:10pt!important}.ws14h-qr small{font-size:8pt}}
`;
function ws14hCSS(doc){if(!doc.getElementById('ws14hStyle')){const s=doc.createElement('style');s.id='ws14hStyle';s.textContent=ws14hStyle;doc.head.append(s);}}
function ws14hChoose(doc,meta){
 ws14hCSS(doc);
 return new Promise(resolve=>{
  const d=doc.createElement('dialog');d.className='ws14h-dialog';d.setAttribute('aria-labelledby','ws14h-choice-title');
  const h=doc.createElement('h3');h.id='ws14h-choice-title';h.textContent='Pilihan Tanda Tangan';d.append(h);
  const allow=ws14hAdmin()&&!!meta?.jenis&&meta.allow!==false&&!!globalThis.crypto?.subtle;
  const opts=[['manual','Manual','Ruang tanda tangan dan stempel basah seperti biasa.'],['elektronik','Elektronik (QR)','Persetujuan internal atas nama akun admin yang menyetujui. Bukan tanda tangan tersertifikasi.'],['kosong','Kosong','Tidak menampilkan bagian tanda tangan, termasuk nama dan jabatan.']];
  for(const [value,label,description] of opts){
   const l=doc.createElement('label'),i=doc.createElement('input'),s=doc.createElement('span'),b=doc.createElement('strong'),p=doc.createElement('small');
   i.type='radio';i.name='ws14hmode';i.value=value;i.checked=value==='manual';i.disabled=value==='elektronik'&&!allow;
   b.textContent=label;p.textContent=description+(i.disabled?' Tidak tersedia untuk akun/dokumen ini.':'');s.append(b,p);l.append(i,s);d.append(l);
  }
  const actions=doc.createElement('div');actions.className='actions';
  const cancel=doc.createElement('button'),ok=doc.createElement('button');cancel.type=ok.type='button';cancel.textContent='Batal';ok.textContent='Lanjutkan';actions.append(cancel,ok);d.append(actions);doc.body.append(d);
  let done=false;
  const onHide=()=>finish(null);
  const finish=v=>{if(done)return;done=true;doc.defaultView?.removeEventListener('pagehide',onHide);if(d.open)d.close();d.remove();resolve(v);};
  doc.defaultView?.addEventListener('pagehide',onHide,{once:true});
  cancel.onclick=()=>finish(null);d.addEventListener('cancel',e=>{e.preventDefault();finish(null);});
  ok.onclick=()=>{const mode=d.querySelector('input:checked')?.value;if(mode==='elektronik'&&!allow)return;finish(mode||'manual');};
  try{d.showModal();}catch(e){finish(null);}
 });
}
function ws14hURL(token){if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(token))throw Error('Kode verifikasi tidak valid.');const u=new URL('verifikasi.html',window.location.href);u.hash=token;return u.href;}
function ws14hQR(token,doc=document){
 const qr=new QR14H.QRCode(0,QR14H.level);qr.addData(ws14hURL(token));qr.make();
 const count=qr.getModuleCount(),scale=8,quiet=4,canvas=doc.createElement('canvas');canvas.width=canvas.height=(count+quiet*2)*scale;
 const c=canvas.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,canvas.width,canvas.height);c.fillStyle='#000';
 for(let row=0;row<count;row++)for(let col=0;col<count;col++)if(qr.isDark(row,col))c.fillRect((col+quiet)*scale,(row+quiet)*scale,scale,scale);
 return canvas;
}
/* WS.13F.5A.6G.4K.2 — QR surat dengan logo kecil, ECC H, quiet zone 4 modul. */
function ws14hLetterQR6g4k2(token,logo,doc=document){
 const qr=new QR14H.QRCode(0,QR14H.levelH);qr.addData(ws14hURL(token));qr.make();
 const count=qr.getModuleCount(),quiet=4,scale=Math.max(1,Math.floor(355/(count+quiet*2)));
 const canvas=doc.createElement('canvas');canvas.width=canvas.height=(count+quiet*2)*scale;
 const c=canvas.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,canvas.width,canvas.height);c.fillStyle='#000';
 for(let row=0;row<count;row++)for(let col=0;col<count;col++)if(qr.isDark(row,col))c.fillRect((col+quiet)*scale,(row+quiet)*scale,scale,scale);
 // Small, module-aligned white clearing; no finder/timing/quiet-zone overlap.
 if(logo?.naturalWidth&&logo?.naturalHeight&&count>=37){
  const modules=9,side=modules*scale,start=(quiet+(count-modules)/2)*scale,max=(modules-2)*scale;
  // Center overlay is intentionally small; actual scan should be checked after printing.
  c.fillStyle='#fff';c.fillRect(start,start,side,side);
  const f=Math.min(max/logo.naturalWidth,max/logo.naturalHeight),w=logo.naturalWidth*f,h=logo.naturalHeight*f;
  c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(logo,Math.round(start+(side-w)/2),Math.round(start+(side-h)/2),Math.round(w),Math.round(h));
 }
 return canvas;
}
function ws14hDate(s){return new Intl.DateTimeFormat('id-ID',{dateStyle:'medium',timeStyle:'medium',timeZone:'Asia/Jakarta'}).format(new Date(s))+' WIB';}
function ws14hMeta(jenis,r,keys){const expected={};for(const k of keys)if(Object.prototype.hasOwnProperty.call(r,k))expected[k]=r[k]??null;return {jenis,id:String(r.id),nomor:String(r.nomor_kwitansi??r.nomor_surat??''),expected};}
async function ws14hIssue(meta,root,owner){
 if(!ws14hAdmin()||profile!==owner||meta.allow===false||!root.isConnected)throw Error('Akses atau dokumen berubah. Buka kembali.');
 if(meta.jenis==='RAPOR'){
  const fresh=await rpc('lihat_rapor_4k',{});
  const selected=fresh.filter(x=>String(x.riwayat_kelas_id)===meta.id);
  if(!selected.length||selected.some(x=>x.status_rapor!=='Terbit')||ws14hRaporSnapshot(selected)!==meta.snapshot)throw Error('Data rapor berubah. Buka kembali.');
 }
 // Sidik teks pratinjau untuk catatan internal, bukan tanda tangan digital atas byte PDF.
 const norm=root.cloneNode(true);norm.querySelectorAll('button,.ws-print-action,.ws14h-dialog,.ws14h-qr').forEach(n=>n.remove());
 const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(norm.textContent))),n=>n.toString(16).padStart(2,'0')).join('');
 if(profile!==owner||!root.isConnected)throw Error('Sesi berubah. Buka kembali.');
 const r=await rpc('buat_registrasi_14h',{p_jenis:meta.jenis,p_sumber_id:meta.id??null,p_nomor:meta.nomor??null,p_hash:hash,p_expected:meta.expected??null});
 if(!r?.token||!r?.nama||!r.waktu||r.jenis!==meta.jenis)throw Error('Registrasi tidak terkonfirmasi. Periksa menu Verifikasi Dokumen.');
 if(profile!==owner||!root.isConnected)throw Error('Sesi berubah setelah registrasi. Periksa menu Verifikasi Dokumen.');
 return r;
}
function ws14hRaporSnapshot(rows){return JSON.stringify(rows.map(r=>JSON.stringify(Object.keys(r).sort().map(k=>[k,r[k]]))).sort());}
function ws14hQRBlock(doc,r,original){
 const e=doc.createElement('div');e.className='ws14h-qr';const im=doc.createElement('img');im.alt='QR verifikasi dokumen';im.src=ws14hQR(r.token,doc).toDataURL('image/png');
 const body=doc.createElement('div'),b=doc.createElement('strong');b.textContent='Disetujui secara elektronik (internal)';body.append(b);
 const add=(text,tag='div')=>{const n=doc.createElement(tag);n.textContent=text;body.append(n);};
 add(r.nama);add(ws14hDate(r.waktu));add('Kode: '+r.token.slice(-8).toUpperCase(),'small');if(original)add('Petugas sesuai dokumen: '+original);
 add('Pindai QR untuk memeriksa registrasi. Bukan TTE tersertifikasi.','small');e.append(im,body);return e;
}
let ws14hPrinting=false;
async function ws14hPrint(doc,root,meta,nativePrint,signs){
 if(ws14hPrinting)return;ws14hPrinting=true;const owner=profile;let cleanup=null;
 try{
  if(!root.isConnected)return;
  const mode=await ws14hChoose(doc,meta);
  if(!mode)return;
  if(profile!==owner||!root.isConnected)throw Error('Dokumen atau sesi berubah. Buka kembali.');
  if(mode==='manual'){nativePrint();return mode;}
  const before=signs.map(n=>[n,n.style.getPropertyValue('display'),n.style.getPropertyPriority('display')]);let qr=null;
  if(mode==='elektronik'){
   const r=await ws14hIssue(meta,root,owner);
   const actor=signs.find(n=>n.classList.contains('ttd4H'))?.querySelector('strong,b')?.textContent;
   qr=ws14hQRBlock(doc,r,actor);await qr.querySelector('img').decode();
  }
  if(profile!==owner||!root.isConnected)throw Error('Dokumen berubah. Buka kembali.');
  for(const [n] of before)n.style.setProperty('display','none','important');
  if(qr)root.append(qr);
  const win=doc.defaultView;
  cleanup=()=>{for(const [n,v,p] of before){if(v)n.style.setProperty('display',v,p);else n.style.removeProperty('display');}qr?.remove();win.removeEventListener('afterprint',cleanup);cleanup=null;};
  win.addEventListener('afterprint',cleanup,{once:true});
  try{nativePrint();}catch(e){cleanup?.();throw e;}
  // Chrome desktop dispatches afterprint; timeout is a local cleanup fallback only.
  setTimeout(()=>cleanup?.(),180000);
  return mode;
 }finally{ws14hPrinting=false;}
}
function ws14hMainMeta(root,heading,signs){
 const specific=root.querySelector('.kwitansi4H,.rapor4k')?.ws14hMeta;
 if(specific)return specific;
 if(signs.some(n=>n.matches('.pengesahan4E')))return {jenis:'JADWAL'};
 if(signs.some(n=>n.matches('.ttdInventaris4M2')))return {jenis:'INVENTARIS'};
 if(signs.some(n=>n.matches('.ttd4N')))return {jenis:'LAPORAN_KITAB'};
 if(signs.some(n=>n.matches('.ws12c-sign')))return {jenis:/kitab/i.test(heading)?'LAPORAN_KITAB':'LAPORAN_KEUANGAN'};
 if(/absensi|prestasi|capaian bacaan|jadwal|nilai/i.test(heading))return {jenis:'LAPORAN_PENDIDIKAN',allow:!/rapor/i.test(heading)};
 if(/syahriyah|pembayaran kegiatan|ringkasan kas|buku kas|riwayat koreksi/i.test(heading))return {jenis:'LAPORAN_KEUANGAN'};
 if(/kas kitab|penjualan kitab|stok kitab/i.test(heading))return {jenis:'LAPORAN_KITAB'};
 return {allow:false};
}
function ws14hManualFooter(doc,root){const f=doc.createElement('div');f.className='ws14h-manual';const a=doc.createElement('span'),b=doc.createElement('div'),c=doc.createElement('strong');a.textContent='Petugas penyusun';c.textContent=profile?.nama_lengkap||'(........................)';f.append(a,b,c);root.append(f);return f;}
async function ws14hRegistry(offset=0){
 if(!ws14hAdmin())throw Error('Akses ditolak.');
 const owner=profile,root=$('content');$('heading').textContent='Verifikasi Dokumen';$('tools').replaceChildren();root.replaceChildren(el('p','Memuat registrasi...'));
 const rows=await rpc('daftar_registrasi_14h',{p_offset:offset});
 if(profile!==owner||!ws14hAdmin())return;
 root.replaceChildren(el('p','Persetujuan elektronik internal. Pencabutan QR tidak membatalkan transaksi, surat, maupun rapor.'));
 btn('Muat ulang',()=>ws14hRegistry(offset));if(offset)btn('‹ Sebelumnya',()=>ws14hRegistry(Math.max(0,offset-50)));if(rows.length===50)btn('Berikutnya ›',()=>ws14hRegistry(offset+50));
 root.append(el('p','Halaman '+(offset/50+1)));
 if(!rows.length){root.append(el('p','Belum ada registrasi pada halaman ini.'));return;}
 for(const r of rows){
  const card=el('div');card.style.cssText='border:1px solid #dce7df;border-radius:8px;padding:12px;margin:8px 0;overflow-wrap:anywhere';
  card.append(el('strong',ws14hNames[r.jenis]||r.jenis),el('p',(r.nomor_resmi?'Nomor: '+r.nomor_resmi+' · ':'')+r.nama_penandatangan+' · '+ws14hDate(r.dibuat_pada)),el('p',r.dicabut_pada?'Dicabut':'Periksa status terkini melalui QR'));
  const link=el('a','Buka halaman verifikasi');link.href=ws14hURL(r.token);link.target='_blank';link.rel='noopener noreferrer';card.append(link);
  if(!r.dicabut_pada)btn('Cabut QR',async()=>{if(!ws14hAdmin()||profile!==owner)throw Error('Akses ditolak.');if(!await alfalahConfirm('Cabut registrasi QR ini? Dokumen sumber tidak diubah.'))return;await rpc('cabut_dokumen_14h',{p_token:r.token});await ws14hRegistry(offset);},card);
  root.append(card);
 }
}
ws14hCSS(document);
{
 const oldPrint=window.print.bind(window);
 window.print=async()=>{
  if(ws14hPrinting)return;
  const root=$('content');if(!root?.isConnected)return oldPrint();
  const signs=[...root.querySelectorAll('.ttd4H,.ttd4k,.ttd4N,.ttdInventaris4M2,.pengesahan4E,.ws12c-sign,.sign6c,.signs6h1')];
  const heading=$('heading')?.textContent||'',meta=ws14hMainMeta(root,heading,signs);
  if(!signs.length&&!meta.jenis)return oldPrint();
  // Reports previously without a signature receive one optional, clearly named manual block.
  // Wali printing a report without a signature retains the existing layout.
  let extra=null;
  if(!signs.length&&profile?.role==='wali_santri')return oldPrint();
  if(!signs.length){extra=ws14hManualFooter(document,root);signs.push(extra);}
  const remove=()=>extra?.remove();if(extra)window.addEventListener('afterprint',remove,{once:true});
  let mode;
  try{mode=await ws14hPrint(document,root,meta,oldPrint,signs);}
  catch(e){msg(e.message);}
  finally{if(extra){if(!mode){window.removeEventListener('afterprint',remove);remove();}else setTimeout(()=>{window.removeEventListener('afterprint',remove);remove();},180000);}}
 };
 menus.push(['Verifikasi Dokumen','@ws14h_registry',['admin']]);
 const prevShow=show;
 show=(m,...args)=>m?.[1]==='@ws14h_registry'?ws14hRegistry():prevShow(m,...args);
}

// WS.05C.12C.14K.4C — periode TPQ ditentukan admin, tanpa aktivasi otomatis.
function periodeAdmin14K4C(){
 if(profile?.role!=='admin'||!profile.disetujui)throw Error('Akses ditolak.');
}
function periodePasangan14K4C(s,t){
 const a=s.filter(r=>String(r.tahun_ajaran_id)===String(t.id));
 const g=a.find(r=>r.nama==='Ganjil'),p=a.find(r=>r.nama==='Genap');
 return a.length===2&&g&&p?{g,p}:null;
}
function periodeSnapshot14K4C(t,g,p){
 return {nama:t.nama,tahun_mulai:t.tanggal_mulai,tahun_selesai:t.tanggal_selesai,ganjil_mulai:g.tanggal_mulai,ganjil_selesai:g.tanggal_selesai,genap_mulai:p.tanggal_mulai,genap_selesai:p.tanggal_selesai};
}
function periodeValid14K4C(v){
 const n=String(v.p_nama||'').trim();
 if(!n||n.length>60)throw Error('Nama tahun pelajaran wajib diisi (maksimal 60 karakter).');
 const d=[v.p_ganjil_mulai,v.p_ganjil_selesai,v.p_genap_mulai,v.p_genap_selesai];
 if(d.some(x=>!/^\d{4}-\d{2}-\d{2}$/.test(x||'')))throw Error('Lengkapi keempat tanggal semester.');
 if(d[0]>d[1]||d[1]>=d[2]||d[2]>d[3])throw Error('Tanggal semester harus berurutan dan tidak tumpang tindih.');
 v.p_nama=n;
 return v;
}
function periodeForm14K4C(m,t,s,years){
 periodeAdmin14K4C();
 const pasangan=t?periodePasangan14K4C(s,t):null;
 if(t&&!pasangan)throw Error('Tahun ini belum memiliki pasangan Ganjil dan Genap yang lengkap.');
 const g=pasangan?.g,p=pasangan?.p;
 const sumber=years.filter(x=>periodePasangan14K4C(s,x));
 const fields=[
 ['p_nama','Nama tahun pelajaran','text',t?.nama],
 ['p_ganjil_mulai','Semester Ganjil — tanggal mulai','date',g?.tanggal_mulai],
 ['p_ganjil_selesai','Semester Ganjil — tanggal selesai','date',g?.tanggal_selesai],
 ['p_genap_mulai','Semester Genap — tanggal mulai','date',p?.tanggal_mulai],
 ['p_genap_selesai','Semester Genap — tanggal selesai','date',p?.tanggal_selesai]
 ];
 if(!t)fields.push(['p_salin_dari','Salin jadwal, mata pelajaran kelas dan bobot dari (opsional)',opts(sumber,x=>x.nama),null,true]);
 $('tools').replaceChildren();
 form(m,t?'Ubah periode '+t.nama:'Tambah Tahun Pelajaran',fields,async v=>{
   periodeAdmin14K4C();periodeValid14K4C(v);
   if(!await alfalahConfirm(t?'Simpan tanggal baru? Semester aktif tidak diubah. Periode yang sudah memiliki riwayat operasional tidak dapat diubah.':'Buat tahun pelajaran dan dua semester baru? Keduanya belum aktif. Data santri, transaksi, dan kalender tidak disalin.'))throw Error('Dibatalkan.');
   await rpc('simpan_periode_14k4c',{p_tahun_id:t?.id??null,p_nama:v.p_nama,p_ganjil_mulai:v.p_ganjil_mulai,p_ganjil_selesai:v.p_ganjil_selesai,p_genap_mulai:v.p_genap_mulai,p_genap_selesai:v.p_genap_selesai,p_salin_dari:v.p_salin_dari||null,p_lama:t?periodeSnapshot14K4C(t,g,p):null});
 });
 const note=el('p',t?'Tanggal dapat diubah sebelum ada riwayat atau tagihan semester. Libur di antara dua semester diperbolehkan.':'Isi berdasarkan keputusan TPQ. Tahun pelajaran berjalan dari awal Ganjil sampai akhir Genap. Jika tidak menyalin, jadwal dan mata pelajaran kelas harus disusun sendiri; bobot awal RH 40%, SMT 60%.');
 $('content').insertBefore(note,$('content').querySelector('form'));
}
async function kelolaPeriode14K4C(m){
 periodeAdmin14K4C();
 const owner=profile,[s,years]=await Promise.all([read('semester'),read('tahun_ajaran')]);
 if(profile!==owner)throw Error('Sesi berubah. Muat ulang.');
 $('heading').textContent='TAHUN PELAJARAN DAN SEMESTER';
 $('tools').replaceChildren();$('content').replaceChildren();
 btn('Tambah tahun pelajaran',()=>periodeForm14K4C(m,null,s,years));
 btn('Aktifkan semester',()=>periode5B(m));
 btn('Kembali ke pengaturan',()=>show(m));
 const root=el('div');root.className='pengaturan5B';
 const note=el('p','Tanggal mengikuti kalender TPQ. Aktivasi semester dilakukan terpisah oleh admin; tanggal tidak mengaktifkan semester otomatis.');
 $('content').append(note,root);
 for(const t of [...years].sort((a,b)=>String(b.tanggal_mulai).localeCompare(String(a.tanggal_mulai)))){
   const d=el('div');d.className='kartu5B';
   d.append(el('h3',t.nama+(t.aktif?' — AKTIF':'')));
   for(const r of s.filter(x=>String(x.tahun_ajaran_id)===String(t.id)).sort((a,b)=>String(a.tanggal_mulai).localeCompare(String(b.tanggal_mulai)))){
     d.append(el('p',r.nama+(r.aktif?' (Aktif)':'')+': '+tanggal4b(r.tanggal_mulai)+' – '+tanggal4b(r.tanggal_selesai)));
   }
   btn('Ubah tanggal periode',()=>periodeForm14K4C(m,t,s,years),d);
   root.append(d);
 }
 if(!years.length)root.append(el('p','Belum ada tahun pelajaran.'));
}

// WS.05C.12C.14K.7A — Pendaftaran mandiri; pertahankan halaman saat sesi diperiksa.
{
 // Simpan hanya pilihan halaman di tab ini, tidak menyimpan data formulir,
 // email, atau password. Pemeriksaan sesi tanpa akun bukan perintah menutup form.
 const modeKey14k7='alfalah.14k7.register-open';
 let requestedRegister14k7=false;
 try{requestedRegister14k7=sessionStorage.getItem(modeKey14k7)==='1';}catch(_){}
 const visible14k7=(mode)=>{
   requestedRegister14k7=mode==='register';
   try{
     if(requestedRegister14k7)sessionStorage.setItem(modeKey14k7,'1');
     else sessionStorage.removeItem(modeKey14k7);
   }catch(_){}
   $('loginform').hidden=mode!=='login';
   $('loginNote14K7').hidden=mode!=='login';
   $('registerOpen14K7').hidden=mode!=='login';
   $('registerForm14K7').hidden=mode!=='register';
   $('pending14K7').hidden=mode!=='pending';
   $('forgotOpen14K7C').hidden=mode!=='login';
   $('forgotForm14K7C').hidden=mode!=='forgot';
   $('recovery14K7C').hidden=mode!=='recovery';
   $('loginTitle14K7').textContent=mode==='register'?'Daftar akun':mode==='pending'?'Menunggu persetujuan':mode==='forgot'?'Lupa password':mode==='recovery'?'Buat password baru':'Masuk aplikasi';
 };
 const clearSecrets14k7=()=>{
   $('password').value='';
   $('regPassword14K7').value='';
   $('regConfirm14K7').value='';
 };
 const publicStatus14k7=(text,error=false)=>{
   const p=$('loginStatus14K7');p.textContent=text||'';p.classList.toggle('error14k7',error);
 };
 const toLogin14k7=()=>{
   clearSecrets14k7();visible14k7('login');publicStatus14k7('');
 };
 $('registerOpen14K7').onclick=e=>{
   e?.preventDefault();e?.stopPropagation();
   if(wsNav11.busy())return;
   clearSecrets14k7();msg('');publicStatus14k7('');visible14k7('register');
 };
 $('registerBack14K7').onclick=e=>{e?.preventDefault();e?.stopPropagation();if(!wsNav11.busy())toLogin14k7();};

 $('registerForm14K7').onsubmit=async e=>{
   e.preventDefault();
   if(wsNav11.busy())return;
   const b=$('registerSubmit14K7'),back=$('registerBack14K7');
   const name=$('regName14K7').value.trim(),email=$('regEmail14K7').value.trim();
   const hp=$('regPhone14K7').value.trim().replace(/[\s()-]/g,'');
   const requested=$('regRole14K7').value,password=$('regPassword14K7').value;
   if(!name||name.length>100){publicStatus14k7('Isi nama lengkap, maksimal 100 karakter.',true);return;}
   if(!/^\+?[0-9]{8,15}$/.test(hp)){publicStatus14k7('Nomor HP belum valid. Contoh: 081234567890.',true);return;}
   if(!['pengajar','wali_santri'].includes(requested)){publicStatus14k7('Pilih jenis permohonan akun.',true);return;}
   if(password.length<10||password!==$('regConfirm14K7').value){publicStatus14k7('Password minimal 10 karakter dan kedua password harus sama.',true);return;}
   const end=wsNav11.begin();b.disabled=back.disabled=true;msg('');publicStatus14k7('Mengirim permohonan…');
   try{
      // Jangan mengirim role, persetujuan, atau identitas pemilik dari browser.
      const redirect=new URL('./',location.href);redirect.search='';redirect.hash='';
      const {data,error}=await db.auth.signUp({
         email,password,options:{emailRedirectTo:redirect.href,data:{nama_lengkap:name,no_hp:hp,permintaan_peran_14k7:requested}}
      });
      if(error)throw error;
      if(!data?.user)throw Error('Permohonan belum dapat dikonfirmasi.');
      // Meski Auth mengembalikan sesi, pendaftaran bukan persetujuan.
      if(data.session){await query(db.auth.signOut({scope:'local'}));}
      profile=null;
      $('registerForm14K7').reset();
      $('identity').value=email;
      toLogin14k7();
      publicStatus14k7(data.session?'Permohonan diterima. Masuk kembali untuk memeriksa status persetujuan admin.':'Jika pendaftaran diterima, buka email konfirmasi (periksa folder spam), lalu masuk. Admin tetap harus menyetujui akun.');
   }catch(err){
      // Jangan menampilkan kredensial atau detail provider ke pengguna.
      const code=String(err?.code||'');
      const help=code==='weak_password'?'Gunakan password yang lebih kuat.':code==='over_email_send_rate_limit'||code==='over_request_rate_limit'?'Terlalu banyak percobaan. Tunggu sebelum mencoba lagi.':code==='signup_disabled'?'Pendaftaran belum diaktifkan. Hubungi admin TPQ.':'Permohonan belum dapat dipastikan. Periksa email, koneksi, dan hubungi admin jika masih gagal.';
      publicStatus14k7(help,true);
   }finally{clearSecrets14k7();b.disabled=back.disabled=false;end();}
 };
 // WS.05C.12C.14K.7C — forgot password and verified-recovery screens.
 let forgotOpen14k7c=false, recoverySaved14k7c=false;
 const recovery=ws14k7cRecovery;
 const setRecoveryStatus=(t,error=false)=>{
   const p=$('recoveryStatus14K7C');p.textContent=t||'';p.classList.toggle('error14k7',error);
 };
 const recoveryURL=()=>{const u=new URL('./',location.href);u.hash='';u.search='';return u.href;};
 const recoveryError=err=>{
   const code=String(err?.code||'');
   if(code==='over_email_send_rate_limit'||code==='over_request_rate_limit'||err?.status===429)return 'Terlalu banyak percobaan. Tunggu sebelum mencoba lagi.';
   if(code==='weak_password')return 'Gunakan password yang lebih kuat.';
   if(code==='same_password')return 'Gunakan password baru yang berbeda.';
   if(code==='reauthentication_needed'||code==='reauthentication_not_valid'||code==='current_password_required')return 'Supabase meminta verifikasi tambahan. Hubungi admin TPQ.';
   if(['otp_expired','session_not_found','refresh_token_not_found','bad_jwt'].includes(code))return 'Tautan atau sesi tidak valid. Minta email pemulihan baru.';
   return 'Proses belum berhasil. Periksa koneksi atau hubungi admin TPQ.';
 };
 const requestRecovery=async email=>{
   const {error}=await db.auth.resetPasswordForEmail(email,{redirectTo:recoveryURL()});
   // Do not reveal whether an address has a registered account.
   if(error&&!['user_not_found','email_not_confirmed'].includes(String(error.code||'')))throw error;
 };
 const showForgot=()=>{
   forgotOpen14k7c=true;clearSecrets14k7();msg('');publicStatus14k7('');
   visible14k7('forgot');$('forgotEmail14K7C').value=$('identity').value.includes('@')?$('identity').value.trim():'';
   $('forgotEmail14K7C').focus();
 };
 $('forgotOpen14K7C').onclick=()=>{if(!wsNav11.busy()&&!recovery.active)showForgot();};
 $('forgotBack14K7C').onclick=()=>{if(!wsNav11.busy()){forgotOpen14k7c=false;toLogin14k7();}};
 $('forgotForm14K7C').onsubmit=async e=>{
   e.preventDefault();if(wsNav11.busy()||recovery.active)return;
   const email=$('forgotEmail14K7C').value.trim(),b=$('forgotSubmit14K7C'),back=$('forgotBack14K7C');
   if(!email||!$('forgotEmail14K7C').checkValidity())return;
   const end=wsNav11.begin();b.disabled=back.disabled=true;publicStatus14k7('Mengirim permintaan…');
   try{
     await requestRecovery(email);$('identity').value=email;
     publicStatus14k7('Jika email terdaftar dan memenuhi syarat, tautan pemulihan akan dikirim. Periksa kotak masuk dan spam. Gunakan tautan terbaru.');
   }catch(e){publicStatus14k7(recoveryError(e),true);}finally{b.disabled=back.disabled=false;end();}
 };
 function cleanRecoveryURL(){
   const u=new URL(location.href),h=new URLSearchParams(u.hash.slice(1));
   if(['access_token','refresh_token','error_code','error_description','type'].some(k=>h.has(k)))u.hash='';
   for(const k of ['code','error','error_code','error_description','type'])u.searchParams.delete(k);
   if(u.href!==location.href)history.replaceState(history.state,'',u.href);
 }
 function renderRecovery(s){
   profile=null;$('app').hidden=true;$('login').hidden=false;forgotOpen14k7c=false;
   visible14k7('recovery');clearSecrets14k7();publicStatus14k7('');
   const allowed=recovery.valid(s)&&!recoverySaved14k7c;
   $('recoveryForm14K7C').hidden=!allowed;
   $('recoveryAccount14K7C').textContent=allowed?(s.user.email||'Akun yang terverifikasi'):'';
   $('recoveryExit14K7C').textContent=recoverySaved14k7c?'Kembali ke masuk':'Batalkan dan kembali ke masuk';
   setRecoveryStatus(recoverySaved14k7c?'Password sudah diperbarui. Keluar dari sesi pemulihan sebelum masuk kembali.':allowed?'Buat password baru untuk akun Ebook Alfalah ini.':'Tautan pemulihan tidak valid atau sudah kedaluwarsa. Kembali ke masuk dan minta tautan baru.',!allowed&&!recoverySaved14k7c);
   $('menu').replaceChildren();$('tools').replaceChildren();$('content').replaceChildren();
   cleanRecoveryURL();
 }
 async function exitRecovery(){
   // Sign out of recovery before allowing the normal login/approval flow.
   const {error}=await db.auth.signOut({scope:recoverySaved14k7c?'global':'local'});
   if(error&&error.code!=='session_not_found'&&error.name!=='AuthSessionMissingError')throw error;
   const {data,error:sessionError}=await db.auth.getSession();
   if(sessionError||data?.session)throw Error('Sesi belum ditutup.');
   recovery.clear();forgotOpen14k7c=false;recoverySaved14k7c=false;
   $('recoveryForm14K7C').reset();$('recoveryForm14K7C').hidden=true;cleanRecoveryURL();
   await start();
 }
 $('recoveryExit14K7C').onclick=async()=>{
   if(wsNav11.busy())return;
   const end=wsNav11.begin();$('recoveryExit14K7C').disabled=true;
   try{const saved=recoverySaved14k7c;await exitRecovery();publicStatus14k7(saved?'Password berhasil diubah. Silakan masuk dengan password baru.':'Silakan minta tautan pemulihan baru jika diperlukan.');}
   catch(e){setRecoveryStatus('Belum berhasil menutup sesi. Coba lagi setelah koneksi tersedia.',true);}
   finally{$('recoveryExit14K7C').disabled=false;end();}
 };
 $('recoveryForm14K7C').onsubmit=async e=>{
   e.preventDefault();if(wsNav11.busy()||!recovery.active||recoverySaved14k7c)return;
   const form=$('recoveryForm14K7C'),b=$('recoverySubmit14K7C'),exit=$('recoveryExit14K7C');
   const password=$('newPassword14K7C').value,confirm=$('confirmPassword14K7C').value;
   if(password.length<10||password!==confirm){setRecoveryStatus('Password minimal 10 karakter dan kedua isian harus sama.',true);return;}
   const end=wsNav11.begin();b.disabled=exit.disabled=true;setRecoveryStatus('Menyimpan password…');
   try{
      const {data,error}=await db.auth.getSession();
      if(error||!recovery.valid(data?.session))throw {code:'session_not_found'};
      const {data:verified,error:verifyError}=await db.auth.getUser();
      if(verifyError||!verified?.user||verified.user.id!==recovery.bound?.user)throw {code:'session_not_found'};
      // Recheck binding after the network call; a different tab may have changed the session.
      const check=await db.auth.getSession();
      if(check.error||!recovery.valid(check.data?.session))throw {code:'session_not_found'};
      const updated=await db.auth.updateUser({password});
      if(updated.error)throw updated.error;
      if(updated.data?.user?.id!==verified.user.id)throw Error('Akun tidak terkonfirmasi.');
      recoverySaved14k7c=true;form.reset();form.hidden=true;
      $('recoveryExit14K7C').textContent='Kembali ke masuk';
      setRecoveryStatus('Password berhasil diubah. Menutup sesi…');
      try{await exitRecovery();publicStatus14k7('Password berhasil diubah. Silakan masuk dengan password baru.');}
      catch(_){setRecoveryStatus('Password sudah diubah, tetapi sesi belum berhasil ditutup. Tekan Kembali ke masuk untuk mencoba lagi.',true);}
   }catch(e){setRecoveryStatus(recoveryError(e),true);}
   finally{form.reset();b.disabled=exit.disabled=false;end();}
 };
 // Profile change uses the same verified email recovery path. Never ask the admin for another user's password.
 $('profilePassword14K7C').onclick=async()=>{
   if(wsNav11.busy()||!profile?.disetujui||$('app').hidden||recovery.active)return;
   const actor=profile.id,end=wsNav11.begin(),button=$('profilePassword14K7C'),out=$('profilePasswordStatus14K7C');
   button.disabled=true;out.textContent='Memeriksa akun…';
   try{
      const {data,error}=await db.auth.getUser();
      if(error||data?.user?.id!==actor||profile?.id!==actor)throw {code:'session_not_found'};
      const email=data.user.email;
      if(!email||!data.user.email_confirmed_at){out.textContent='Akun ini belum memiliki email terverifikasi. Hubungi admin TPQ.';return;}
      if(!await alfalahConfirm('Kirim tautan ganti password ke email akun Anda ('+email+')? Anda tidak perlu mengingat password lama.')){out.textContent='Permintaan dibatalkan.';return;}
      const now=await db.auth.getSession();
      if(now.error||now.data?.session?.user?.id!==actor||profile?.id!==actor||recovery.active)throw {code:'session_not_found'};
      await requestRecovery(email);
      out.textContent='Periksa email Anda (termasuk spam). Buka tautan terbaru untuk membuat password baru.';
   }catch(e){out.textContent=recoveryError(e);}finally{button.disabled=false;end();}
 };
 // Callback is synchronous; SDK calls happen only after this event callback returns.
 db.auth.onAuthStateChange((event,s)=>{
   if(event==='PASSWORD_RECOVERY'){
      recovery.accept(s);profile=null;$('app').hidden=true;
      // Handles the case where the SDK delivers the event after the first start().
      setTimeout(function refresh(){
        if(!recovery.active)return;
        if(wsNav11.busy()){setTimeout(refresh,60);return;}
        start().catch(()=>setRecoveryStatus('Sesi pemulihan belum dapat diperiksa.',true));
      },0);
   }else if(recovery.active&&event==='SIGNED_OUT'&&!recoverySaved14k7c){recovery.invalidate();}
 });

 const startBefore14k7=start;
 // Periksa persetujuan sebelum memanggil rangkaian pemuatan modul lama. Akun
 // pending tidak pernah membuka menu internal. Kebijakan server tetap wajib.
 start=async function(){
    $('app').hidden=true;
    profile=null;
    const {data,error}=await db.auth.getSession();
    // Fail closed on a recovery/error URL before any operational query.
    if(recovery.active){
      // SDK initialization may notify PASSWORD_RECOVERY on its next task.
      if(recovery.incoming&&!recovery.bound&&!recovery.fault&&!error){
        for(let i=0;i<20&&!recovery.bound;i++)await new Promise(r=>setTimeout(r,50));
      }
      let verifiedSession=data?.session;
      if(!error&&recovery.bound){
        const fresh=await db.auth.getSession();verifiedSession=fresh.error?null:fresh.data?.session;
      }
      renderRecovery(error?null:verifiedSession);return;
    }
    if(error){$('login').hidden=false;visible14k7('login');throw error;}
    const session=data?.session;
    if(!session){
      $('login').hidden=false;
      if(requestedRegister14k7){
        // Jangan reset input jika start() dipanggil ulang saat pengguna mengisi.
        visible14k7('register');
      }else if(forgotOpen14k7c){visible14k7('forgot');}
      else toLogin14k7();
      return;
    }
    forgotOpen14k7c=false;
    $('profilePasswordStatus14K7C').textContent='';
    $('login').hidden=false;visible14k7('pending');
    $('pendingText14K7').textContent='Memeriksa status persetujuan akun…';
    const {data:p,error:err}=await db.from('profiles').select('id,nama_lengkap,role,disetujui,pemilik_aplikasi').eq('id',session.user.id).maybeSingle();
    if(err||!p){
      $('pendingText14K7').textContent='Profil belum dapat diperiksa. Coba periksa kembali atau hubungi admin TPQ.';
      return;
    }
    if(p.disetujui!==true){
      $('pendingText14K7').textContent='Assalamu’alaikum, '+p.nama_lengkap+'. Akun Anda belum disetujui. Hubungi admin TPQ untuk verifikasi identitas dan penetapan akses.';
      $('menu').replaceChildren();$('tools').replaceChildren();$('content').replaceChildren();
      return;
    }
    // Jangan jalankan modul lama jika status berubah ketika halaman dimuat.
    try{
      await startBefore14k7();
      if(profile?.disetujui!==true){
        profile=null;$('app').hidden=true;$('login').hidden=false;visible14k7('pending');
        $('pendingText14K7').textContent='Persetujuan akun belum tersedia. Hubungi admin TPQ.';
      }
    }catch(err){
      profile=null;$('app').hidden=true;$('login').hidden=false;visible14k7('pending');
      $('pendingText14K7').textContent='Gagal memuat akun. Coba periksa kembali atau hubungi admin.';
    }
 };
 $('pendingRefresh14K7').onclick=async()=>{
    if(wsNav11.busy())return;
    const end=wsNav11.begin();try{await start();}catch(e){publicStatus14k7('Status belum dapat diperiksa.',true);}finally{end();}
 };
 $('pendingLogout14K7').onclick=async()=>{
    if(wsNav11.busy())return;
    const end=wsNav11.begin();
    try{await query(db.auth.signOut({scope:'local'}));profile=null;msg('');await start();}
    catch(e){publicStatus14k7('Belum berhasil keluar. Coba kembali.',true);}finally{end();}
 };
}

// WS.05C.12C.14K.9C — dashboard baca saja; RLS dan RPC lama tetap berlaku.
{
 const title='Dashboard Keuangan', oldStart=start;
 const css=el('style',`#afDash9{color:#153d32;background:#f4f7f5;padding:clamp(10px,2vw,24px);border-radius:18px;font:14px/1.5 system-ui,sans-serif}#afDash9 *{box-sizing:border-box}#afDash9 .hero{background:linear-gradient(125deg,#073c30,#17654e);color:white;border-radius:16px;padding:24px;border-bottom:3px solid #c9a65d}#afDash9 .hero h2{color:white;margin:5px 0;font-size:clamp(22px,4vw,34px)}#afDash9 .gold{color:#f1d594;letter-spacing:1.5px;font-size:11px}#afDash9 .filters{display:flex;flex-wrap:wrap;gap:12px;margin:16px 0}#afDash9 .filters label{flex:1 1 145px;min-width:0}#afDash9 select{width:100%;color:#153d32;background:white}#afDash9 .cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,155px),1fr));gap:12px;margin:14px 0}#afDash9 .metric{background:white;border:1px solid #dce7df;border-top:3px solid #b99449;border-radius:12px;padding:15px;box-shadow:0 4px 14px #123c3010;min-width:0}#afDash9 .metric strong{display:block;font-size:clamp(17px,2.5vw,25px);overflow-wrap:anywhere;color:#104b39}#afDash9 .section{background:white;border:1px solid #dce7df;border-radius:14px;padding:16px;margin:14px 0;overflow:auto}#afDash9 h3{color:#104b39;margin:0 0 12px}#afDash9 table{width:100%;border-collapse:collapse;font-size:13px}#afDash9 th{background:#104b39;color:white}#afDash9 td,#afDash9 th{padding:8px;white-space:normal}#afDash9 .bar{height:10px;border-radius:8px;background:#e6eee9;overflow:hidden;margin:5px 0}#afDash9 .bar i{display:block;height:100%;background:#16815d}#afDash9 .bar.out i{background:#bd9250}#afDash9 .note{color:#50675d;font-size:12px}#afDash9 .printkop{display:none}@media print{#afDash9{background:white;padding:0;color:#111}#afDash9 .filters,#afDash9 .hero{display:none}#afDash9 .printkop{display:flex}#afDash9 .metric,#afDash9 .section{box-shadow:none;break-inside:avoid}#afDash9 table{font-size:10px}#afDash9 .section{overflow:visible;break-inside:auto}}#afDash9 .filters label{flex:1 1 100%;}#afDash9 .filters select{font-size:14px}#afDash9 .program-note{flex-basis:100%}#afDash9 [hidden]{display:none!important}#afDash9 .metric[data-metric="Lunas"]{border-top-color:#16834b}#afDash9 .metric[data-metric="Cicilan"]{border-top-color:#b78113}#afDash9 .metric[data-metric="Belum bayar"],#afDash9 .metric[data-metric="Sisa tagihan"]{border-top-color:#c83d3d}#afDash9 .metric[data-metric="Belum ditagih"]{border-top-color:#64748b}#afDash9 .metric[data-metric="Lunas"] strong{color:#16834b}#afDash9 .metric[data-metric="Cicilan"] strong{color:#94620b}#afDash9 .metric[data-metric="Belum bayar"] strong,#afDash9 .metric[data-metric="Sisa tagihan"] strong{color:#b52d2d}@media screen and (max-width:600px){#afDash9 .cards{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}#afDash9 .metric{padding:10px}#afDash9 .hero{padding:16px}#afDash9 .section{padding:10px}}@media print{#afDash9 .cards{grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;margin:5px 0}#afDash9 .metric{padding:5px}#afDash9 .metric strong{font-size:12px}#afDash9 .section{padding:6px;margin:6px 0}#afDash9 h3{font-size:12px;margin:0 0 4px;break-after:avoid}#afDash9 p{margin:4px 0;font-size:10px}#afDash9 td,#afDash9 th{padding:3px;color:#111!important}#afDash9 th{background:#e5eee8!important;font-weight:bold}#afDash9 tr{break-inside:avoid}#afDash9 thead{display:table-header-group}#afDash9 .bar{height:5px;margin:2px 0}#afDash9 .section:has(.bar){font-size:10px}}`);document.head.append(css);
 const allowed=()=>profile?.disetujui===true&&profile.keuangan===true&&!$('app').hidden;
 const num=v=>{const n=Number(v);if(v==null||!Number.isSafeInteger(n))throw Error('Nilai laporan tidak valid.');return n;};
 const sum=(a,k)=>a.reduce((s,r)=>num(s+num(r[k])),0);
 const monthLabel=p=>new Date(p+'-01T12:00:00+07:00').toLocaleDateString('id-ID',{month:'long',year:'numeric',timeZone:'Asia/Jakarta'});
 function block(p,c,t){const d=el('div');d.className=c;if(t)d.append(el('h3',t));p.append(d);return d;}
 function cards(p,items){const d=block(p,'cards');for(const [l,v] of items){const x=block(d,'metric');x.dataset.metric=l;x.append(el('span',l),el('strong',v));}}
 function tbl(p,headers,rows){const t=el('table'),h=t.createTHead().insertRow();headers.forEach(x=>h.append(el('th',x)));const b=t.createTBody();for(const r of rows){const tr=b.insertRow();r.forEach(x=>tr.append(el('td',String(x??'—'))));}if(rows.length)p.append(t);else p.append(el('p','Belum ada data.'));}
 function select(p,label,options,value){const l=el('label',label),s=el('select');for(const [v,t] of options)s.append(new Option(t,v));if(value!=null)s.value=value;l.append(s);p.append(l);return s;}
 function bars(p,rows,max){for(const [label,a,b] of rows){p.append(el('div',label+' • '+rupiah(a)+(b==null?'':' / '+rupiah(b))));for(const [v,c] of [[a,'bar'],[b,'bar out']]){if(v==null)continue;const d=block(p,c),i=el('i');i.style.width=Math.max(0,Math.min(100,max?v/max*100:0))+'%';d.append(i);}}}
 async function open(){
  if(!allowed()||await rpc('akses_laporan_keuangan',{})!==true)throw Error('Akses dashboard ditolak.');
  const owner=profile,kitab=owner.role==='admin'||owner.kepala===true;
  $('heading').textContent=title;$('tools').replaceChildren();$('content').replaceChildren();
  const root=block($('content'),'');root.id='afDash9';const active=()=>profile===owner&&allowed()&&root.isConnected;
  btn('Muat ulang',open);btn('Kembali ke menu',()=>$('actions').scrollIntoView({block:'start'}));
  const print=btn('Cetak / Simpan PDF',()=>window.print());print.disabled=true;
  const hero=block(root,'hero');hero.append(el('div','TPQ MUSLIMAT NU ALFALAH'),el('h2',title),el('div','Ringkasan kas dan monitoring pembayaran'));hero.firstChild.className='gold';
  const controls=block(root,'filters noprint'),result=block(root,'');result.textContent='Memuat data…';$('panel').scrollIntoView({block:'start'});
  try{
   const read9=(n,c='*')=>readRowsWS14C(n,c,q=>q,[],active);
   const [cash,cat,ks,stock,classes,students,hist,sem,programs,sy,kt,raw,setting]=await Promise.all([read9('laporan_kas_bulanan'),read9('rekap_kategori_kas_bulanan'),kitab?read9('laporan_kas_kitab_bulanan'):[],kitab?read9('laporan_stok_kitab'):[],read9('kelas','id,nama_kelas'),read9('santri','id,nama_lengkap,status,kelas_id'),read9('riwayat_kelas_santri','id,santri_id,kelas_id,semester_id'),read9('semester'),read9('program_tagihan'),read9('status_syahriyah'),read9('status_tagihan_kegiatan'),read9('tagihan_kegiatan','id,program_id'),pengaturan4E()]);
   if(!active())return;
   const mode=select(controls,'Bagian',[['tpq','Kas TPQ'],...(kitab?[['kitab','Kas Kitab']]:[]),['pay','Monitoring pembayaran']]);
   const months=[...new Set([...cash,...ks].map(r=>r.periode.slice(0,7)).concat(today().slice(0,7)))].sort().reverse();
   const period=select(controls,'Bulan',months.map(p=>[p,monthLabel(p)]));
   const type=select(controls,'Jenis pembayaran',[['sy','Syahriyah'],...programs.map(p=>['p'+p.id,p.nama+' • '+(sem.find(s=>String(s.id)===String(p.semester_id))?.nama||'')+' '+(sem.find(s=>String(s.id)===String(p.semester_id))?.tanggal_mulai||'')])]);
   if(!programs.length){const notice=el('p','Belum ada program kegiatan yang tersedia untuk akun ini. Program yang dibuat melalui menu Pembayaran Kegiatan akan muncul setelah Muat ulang.');notice.className='note program-note';controls.append(notice);}
   const cl=select(controls,'Kelas',[['','Semua kelas'],...classes.map(c=>[String(c.id),'Kelas '+c.nama_kelas]),['?','Kelas belum tercatat']]);
   function render(){if(!active())return;print.disabled=true;result.replaceChildren();try{
    result.append(el('h3',mode.options[mode.selectedIndex].text+' — '+monthLabel(period.value)));
    type.parentElement.hidden=cl.parentElement.hidden=mode.value!=='pay';const pn=controls.querySelector('.program-note');if(pn)pn.hidden=mode.value!=='pay';period.parentElement.hidden=mode.value==='pay'&&type.value!=='sy';
    if(mode.value!=='pay'){
     const book=mode.value==='kitab',all=book?ks:cash,r=all.find(x=>x.periode.slice(0,7)===period.value);if(!r){result.append(el('p','Laporan periode belum tersedia.'));return;}
     const inkey=book?'total_penerimaan':'pemasukan',outkey=book?'total_pembelian':'pengeluaran';
     cards(result,[['Saldo awal',rupiah(num(r.saldo_awal))],['Penerimaan',rupiah(num(r[inkey]))],['Pengeluaran',rupiah(num(r[outkey]))],['Saldo akhir',rupiah(num(r.saldo_akhir))]]);
     const trend=all.filter(x=>x.periode.slice(0,7)<=period.value).sort((a,b)=>a.periode.localeCompare(b.periode)).slice(-6);bars(block(result,'section','Tren kas • penerimaan / pengeluaran'),trend.map(x=>[monthLabel(x.periode.slice(0,7)),num(x[inkey]),num(x[outkey])]),Math.max(0,...trend.flatMap(x=>[num(x[inkey]),num(x[outkey])])));
     if(book){cards(result,[['Omzet',rupiah(num(r.omzet_penjualan))],['Harga pokok',rupiah(num(r.harga_pokok_terjual))],['Laba kotor',rupiah(num(r.laba_kotor))],['Uang muka PSB akhir',rupiah(num(r.uang_muka_akhir))]]);tbl(block(result,'section','Stok kitab saat ini (bukan stok historis)'),['Kitab','Tersedia','Inventaris'],stock.map(x=>[x.nama,x.stok_tersedia,x.stok_inventaris]));}
     else{const c=cat.filter(x=>x.periode.slice(0,7)===period.value);for(const j of ['pemasukan','pengeluaran']){const a=c.filter(x=>x.jenis===j);bars(block(result,'section','Komposisi '+j),a.map(x=>[x.nama_kategori,num(x.total_nominal)]),sum(a,'total_nominal'));if(!a.length)result.lastChild.append(el('p','Belum ada transaksi.'));}}
    }else{
     const isSy=type.value==='sy',p=programs.find(x=>'p'+x.id===type.value),[y,m]=period.value.split('-').map(Number),end=new Date(Date.UTC(y,m,0)).toISOString().slice(0,10),begin=period.value+'-01';
     const semesters=isSy?sem.filter(s=>s.tanggal_mulai<=end&&s.tanggal_selesai>=begin):sem.filter(s=>String(s.id)===String(p?.semester_id));
     if(semesters.length!==1){result.append(el('p','Semester untuk periode ini tidak tunggal atau belum tersedia.'));return;}
     const sid=String(semesters[0].id),map=new Map(),rawIds=new Set(raw.filter(x=>String(x.program_id)===String(p?.id)).map(x=>String(x.id)));
     const bills=isSy?sy.filter(x=>Number(x.tahun)===y&&Number(x.bulan)===m):kt.filter(x=>rawIds.has(String(x.tagihan_id)));
     for(const h of hist.filter(x=>String(x.semester_id)===sid)){const id=String(h.santri_id);if(map.has(id))throw Error('Riwayat kelas ganda; periksa data.');map.set(id,{id,k:String(h.kelas_id),b:null});}
     for(const b of bills){const id=String(b.santri_id);if(!map.has(id))map.set(id,{id,k:'?',b:null});if(map.get(id).b)throw Error('Tagihan ganda pada periode/program.');map.get(id).b=b;}
     const rows=[...map.values()].map(x=>{const s=students.find(s=>String(s.id)===x.id);if(!s)throw Error('Data santri tidak tersedia.');const t=x.b?num(x.b.tagihan):0,d=x.b?num(x.b.dibayar):0;if(t<0||d<0||d>t)throw Error('Nominal tagihan tidak konsisten.');return {...x,n:s.nama_lengkap,t,d,sisa:t-d,status:!x.b?'Belum ditagih':d>=t?'Lunas':d>0?'Cicilan':'Belum bayar'};}).filter(x=>!cl.value||x.k===cl.value);
     const statuses=['Lunas','Cicilan','Belum bayar','Belum ditagih'],count=(a,s)=>a.filter(x=>x.status===s).length;
     cards(result,statuses.map(s=>[s,String(count(rows,s))+' santri']));cards(result,[['Total tagihan',rupiah(sum(rows,'t'))],['Dibayar',rupiah(sum(rows,'d'))],['Sisa tagihan',rupiah(sum(rows,'sisa'))]]);
     result.append(el('p','Program: '+(isSy?'Syahriyah '+monthLabel(period.value):p.nama)+' • Semester '+semesters[0].nama+' • Berdasarkan riwayat kelas semester. Belum ditagih tidak berarti menunggak. Pembayaran kumulatif hingga saat data dimuat.'));
     tbl(block(result,'section','Rekap per kelas'),['Kelas','Total','Lunas','Cicil','Belum bayar','Belum ditagih'],[...classes.map(c=>[String(c.id),c.nama_kelas]),['?','Belum tercatat']].filter(([id])=>!cl.value||id===cl.value).map(([id,n])=>{const a=rows.filter(x=>x.k===id);return [n,a.length,...statuses.map(s=>count(a,s))];}));
     const graph=block(result,'section','Pelunasan per kelas');for(const c of classes.filter(c=>!cl.value||String(c.id)===cl.value)){const group=rows.filter(x=>x.k===String(c.id)&&x.b),paid=count(group,'Lunas'),pct=group.length?100*paid/group.length:0;graph.append(el('div','Kelas '+c.nama_kelas+' · '+(group.length?Math.round(pct)+'% ('+paid+'/'+group.length+')':'Belum ada tagihan')));const bar=block(graph,'bar'),fill=el('i');fill.style.width=pct+'%';bar.append(fill);}
     if(rows.length)tbl(block(result,'section','Rincian santri'),['Nama','Kelas','Status','Tagihan','Dibayar','Sisa'],rows.sort((a,b)=>a.n.localeCompare(b.n,'id')).map(x=>[x.n,classes.find(c=>String(c.id)===x.k)?.nama_kelas||'—',x.status,rupiah(x.t),rupiah(x.d),rupiah(x.sisa)]));if(!rows.length)result.append(el('p','Belum ada data santri untuk pilihan ini.'));
    }
    const note=el('p','Data dibaca dari laporan database. Dimuat '+new Date().toLocaleString('id-ID',{timeZone:'Asia/Jakarta'})+' WIB.');note.className='note';result.append(note);print.disabled=false;
   }catch(e){result.replaceChildren(el('p','Dashboard belum dapat ditampilkan: '+e.message));}}
   for(const s of [mode,period,type,cl])s.onchange=render;render();
  }catch(e){if(active())result.textContent='Gagal memuat dashboard: '+e.message;}
 }
 start=async function(){await oldStart();for(const e of document.querySelectorAll('small')){if(e.textContent.includes('WS.05C.12C.14K.7C'))e.textContent=e.textContent.replace('WS.05C.12C.14K.7C','WS.05C.12C.14K.9C');}if(allowed()&&!$('menu').querySelector('[data-af-dash9]')){const b=btn(title,open,$('menu'));b.dataset.afDash9='1';}};
}

// WS.05C.12C.14K.10D — galeri privat.
{
 const title='Galeri & Dokumentasi', oldStart=start;
 const allowed=()=>profile?.disetujui===true&&!$('app').hidden;
 const manager=()=>allowed()&&(profile.role==='admin'||profile.kepala===true);
 const uploader=()=>manager()||(allowed()&&profile.role==='pengajar');
 const bucket=()=>db.storage.from('foto-galeri');
 async function freshPhoto(f){
   const owner=profile;
   if(!allowed())throw Error('Akses ditolak.');
   const {data,error}=await db.auth.getSession();
   if(error||!data.session||data.session.user.id!==owner.id)throw Error('Sesi tidak berlaku. Masuk kembali.');
   const headers={apikey:db.supabaseKey,Authorization:'Bearer '+data.session.access_token};
   const check=await fetch(db.supabaseUrl+'/rest/v1/foto_galeri?select=id&id=eq.'+encodeURIComponent(f.id),{headers,cache:'no-store'});
   if(!check.ok||!(await check.json()).length||profile!==owner)throw Error('Akses foto ditolak. Muat ulang galeri.');
   const path=f.path_foto.split('/').map(encodeURIComponent).join('/');
   const res=await fetch(db.supabaseUrl+'/storage/v1/object/authenticated/foto-galeri/'+path,{headers,cache:'no-store'});
   if(!res.ok||profile!==owner)throw Error('Akses foto ditolak. Muat ulang galeri.');
   const blob=await res.blob();
   if(profile!==owner)throw Error('Sesi berubah.');
   return blob;
 }

 const readG=(n,filter=q=>q)=>ws14cPages(()=>filter(db.from(n).select('*',{count:'exact'})),[[n==='kategori_galeri'?'nama':'id',true]],[n==='kategori_galeri'?'nama':'id'],n);
 document.head.append(el('style',`#afGallery{background:#f3f7f3;color:#164b38;padding:14px;border-radius:16px}#afGallery .hero{background:#104d37;color:white;padding:20px;border-radius:12px;border-bottom:3px solid #c6a35c}#afGallery .hero h2{color:white}#afGallery .tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,160px),1fr));gap:12px;margin:12px 0}#afGallery .tile{background:white;border:1px solid #d9e5dc;border-radius:12px;padding:12px;overflow-wrap:anywhere}#afGallery img{width:100%;height:150px;object-fit:contain;background:#edf3ed}#afGallery button{margin:4px 0;white-space:normal}#afGallery label{display:block;margin:8px 0}#afGallery input,#afGallery select{max-width:100%;box-sizing:border-box}#afGallery .tile h3{color:#164b38}#afGallery.category-page{padding-bottom:96px}#afGallery .category-tile{margin-top:12px}#afGallery .category-actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:12px}#afGallery .category-actions button{margin:0!important;width:100%;min-width:0;min-height:44px;box-sizing:border-box;white-space:normal;overflow-wrap:anywhere;background:#09583d;color:white}#afGallery .category-actions button.withdraw{background:#946018}#afGallery .category-actions button.publish{background:#008238}#afGallery .photo-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:12px}#afGallery .photo-actions button{margin:0!important;flex:1 1 105px;min-width:0;min-height:44px;background:#176044;color:white}#afGallery .photo-actions button.withdraw{background:#946018}#afGallery .photo-actions button.publish{background:#008238}#afGallery .photo-status{display:inline-block;padding:4px 10px;border-radius:8px;background:#e9edf0;color:#45525c;font-weight:600}#afGallery .photo-status.live{background:#e0f3e7;color:#126139}dialog.af-photo-preview{box-sizing:border-box;width:min(92vw,900px);max-width:92vw;max-height:90vh;border:1px solid #d9e5dc;border-radius:16px;padding:12px;overflow:auto;background:white;color:#164b38}dialog.af-photo-preview::backdrop{background:#0009}dialog.af-photo-preview img{display:block;width:auto;max-width:100%;max-height:65vh;object-fit:contain;margin:0 auto 12px}dialog.af-photo-preview button{display:block;margin:0 auto;min-height:44px}`));
 function base(){if(!allowed())throw Error('Akses ditolak');$('heading').textContent=title;$('tools').replaceChildren();$('content').replaceChildren();const r=el('div');r.id='afGallery';$('content').append(r);return r;}
 function field(p,label,type,value=''){const l=el('label',label),i=el('input');i.type=type;i.value=value;l.append(i);p.append(l);return i;}
 function select(p,label,values){const l=el('label',label),s=el('select');for(const [v,t] of values)s.append(new Option(t,v));l.append(s);p.append(l);return s;}
 async function change(n,id,v,key='id'){return query(db.from(n).update(v).eq(key,id).select(key).single());}
 async function categories(){const r=base();r.classList.add('category-page');btn('Kembali',open);const rows=await readG('kategori_galeri');const name=field(r,'Kategori baru','text');btn('Tambah kategori',async()=>{await query(db.from('kategori_galeri').insert({nama:name.value.trim()}));await categories();},r);for(const c of rows){const d=el('div');d.className='tile category-tile';r.append(d);const i=field(d,'Nama kategori','text',c.nama);const actions=el('div');actions.className='category-actions';d.append(actions);btn('Simpan nama',async()=>{await change('kategori_galeri',c.nama,{nama:i.value.trim()},'nama');await categories();},actions);const toggle=btn(c.aktif?'Nonaktifkan':'Aktifkan',async()=>{await change('kategori_galeri',c.nama,{aktif:!c.aktif},'nama');await categories();},actions);toggle.classList.add(c.aktif?'withdraw':'publish');}}
 async function albumForm(){const r=base();btn('Kembali',open);const cats=(await readG('kategori_galeri')).filter(c=>c.aktif);const j=field(r,'Judul album','text'),c=select(r,'Kategori',cats.map(x=>[x.nama,x.nama])),t=field(r,'Tanggal kegiatan','date',today()),k=field(r,'Keterangan','text');btn('Simpan album',async()=>{if(!t.value||!c.value)throw Error('Pilih tanggal dan kategori');await query(db.from('album_galeri').insert({judul:j.value.trim(),kategori:c.value,tahun:Number(t.value.slice(0,4)),tanggal_kegiatan:t.value,keterangan:k.value}));await open();},r);}
 async function compress(file){if(!['image/jpeg','image/png'].includes(file.type)||file.size>25000000)throw Error('Gunakan JPEG/PNG maksimal 25 MB sebelum kompresi');const im=await createImageBitmap(file);try{const c=document.createElement('canvas');let scale=Math.min(1,1600/Math.max(im.width,im.height));for(let a=0;a<8;a++){c.width=Math.max(1,Math.round(im.width*scale));c.height=Math.max(1,Math.round(im.height*scale));const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(im,0,0,c.width,c.height);for(const q of [.85,.7,.55,.4]){const b=await new Promise(resolve=>c.toBlob(resolve,'image/jpeg',q));if(b&&b.size<=500000)return b;}scale*=.75;}throw Error('Foto tidak dapat dikompresi');}finally{im.close();}}
 async function album(a){const r=base();btn('Kembali ke album',open);r.append(el('h2',a.judul),el('p',a.kategori+' • '+a.tahun+' • '+(a.diterbitkan?'Terbit':'Draf')));if(manager())btn(a.diterbitkan?'Tarik album':'Terbitkan album',async()=>{if(!await alfalahConfirm('Ubah publikasi album? Pastikan izin dokumentasi sudah tersedia.'))return;await change('album_galeri',a.id,{diterbitkan:!a.diterbitkan});await album({...a,diterbitkan:!a.diterbitkan});});
 if(uploader()){const f=field(r,'Pilih foto JPEG/PNG (maksimal 10 sekaligus)','file');f.accept='image/jpeg,image/png';f.multiple=true;btn('Unggah foto',async()=>{const files=[...f.files];if(!files.length||files.length>10)throw Error('Pilih 1–10 foto');let ok=0,fail=[];for(const file of files){let id,path;try{const blob=await compress(file);id=crypto.randomUUID();path=a.id+'/'+id+'.jpg';await query(db.from('foto_galeri').insert({id,album_id:a.id,judul:file.name.slice(0,150),path_foto:path}));await query(bucket().upload(path,blob,{contentType:'image/jpeg',upsert:false}));ok++;}catch(e){fail.push(file.name+': '+e.message+(path?' (periksa draf sebelum mengulang)':''));}}await album(a);msg(ok+' foto berhasil. '+fail.join('; '));},r);}
 const rows=await readG('foto_galeri',q=>q.eq('album_id',a.id));const grid=el('div');grid.className='tiles';r.append(grid);for(const f of rows){const d=el('div');d.className='tile';grid.append(d);const status=el('p',f.diterbitkan?'Terbit':'Draf');status.className='photo-status'+(f.diterbitkan?' live':'');d.append(el('h3',f.judul),status);if(f.keterangan)d.append(el('p',f.keterangan));const im=el('img');im.alt=f.judul;im.loading='lazy';d.append(im);try{const blob=await freshPhoto(f);const url=URL.createObjectURL(blob);im.onload=im.onerror=()=>URL.revokeObjectURL(url);im.src=url;}catch(e){d.append(el('p','Foto tidak tersedia atau akses ditolak.'));}const actions=el('div');actions.className='photo-actions';d.append(actions);btn('Lihat foto',async()=>{const b=await freshPhoto(f);const url=URL.createObjectURL(b),dialog=el('dialog'),img=el('img');dialog.className='af-photo-preview';dialog.setAttribute('aria-label',f.judul);img.src=url;img.alt=f.judul;const close=el('button','Tutup');close.onclick=()=>dialog.close();dialog.append(img,close);document.body.append(dialog);dialog.onclose=()=>{URL.revokeObjectURL(url);dialog.remove();};dialog.showModal();},actions);btn('Unduh',async()=>{const b=await freshPhoto(f);const url=URL.createObjectURL(b),link=el('a');link.href=url;link.download=f.id+'.jpg';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);},actions);if(manager()){btn('Edit foto',()=>{const r=base();btn('Kembali',()=>album(a));const j=field(r,'Judul foto','text',f.judul),k=field(r,'Keterangan foto','text',f.keterangan||'');j.maxLength=150;k.maxLength=2000;btn('Simpan perubahan',async()=>{if(!j.value.trim())throw Error('Judul wajib diisi');await change('foto_galeri',f.id,{judul:j.value.trim(),keterangan:k.value.trim()});await album(a);},r);},actions);const pub=btn(f.diterbitkan?'Tarik foto':'Terbitkan foto',async()=>{if(!await alfalahConfirm('Ubah publikasi foto? Pastikan izin wali tersedia.'))return;await change('foto_galeri',f.id,{diterbitkan:!f.diterbitkan});await album(a);},actions);pub.classList.add(f.diterbitkan?'withdraw':'publish');}}if(!rows.length)r.append(el('p','Belum ada foto.'));}
 async function open(){const r=base();btn('Muat ulang',open);if(manager())btn('Buat album',albumForm);if(profile.role==='admin')btn('Kelola kategori',categories);const hero=el('div');hero.className='hero';hero.append(el('h2',title),el('p','Mengabadikan kenangan, merawat sejarah.'));r.append(hero);const [cats,albums]=await Promise.all([readG('kategori_galeri'),readG('album_galeri')]);const c=select(r,'Kategori',[['','Semua kategori'],...cats.map(x=>[x.nama,x.nama])]),y=select(r,'Tahun',[['','Semua tahun'],...[...new Set(albums.map(a=>a.tahun))].sort((a,b)=>b-a).map(v=>[v,v])]),s=field(r,'Cari album','search');const g=el('div');g.className='tiles';r.append(g);function render(){g.replaceChildren();for(const a of albums.filter(a=>(!c.value||a.kategori===c.value)&&(!y.value||String(a.tahun)===y.value)&&a.judul.toLowerCase().includes(s.value.toLowerCase()))){const d=el('div');d.className='tile';d.append(el('h3',a.judul),el('p',a.kategori+' • '+a.tahun),el('p',a.diterbitkan?'Terbit':'Draf'));btn('Buka album',()=>album(a),d);g.append(d);}if(!g.children.length)g.append(el('p','Belum ada album.'));}c.onchange=y.onchange=s.oninput=render;render();$('panel').scrollIntoView({block:'start'});}
 start=async function(){await oldStart();if(allowed()&&!$('menu').querySelector('[data-af-gallery]')){const b=btn(title,open,$('menu'));b.dataset.afGallery='1';}for(const e of document.querySelectorAll('small'))if(e.textContent.includes('WS.05C.12C.14K.9C'))e.textContent=e.textContent.replace('WS.05C.12C.14K.9C','WS.05C.12C.14K.10H.7');};
}

// WS.13F.5A.6C — Foto Profil privat, satu objek per akun. Tidak mengubah tabel, RPC, atau role.
{
  const bucket='foto-profil', maxBytes=200000;
  const app=$('app'), button=$('afProfileChange6C'), status=$('afProfileStatus6C');
  let owner=null, epoch=0, photoURL=null, sessionUser=undefined, photoVersion=0;
  let dialog=null, closeDialog=null;
  const allowed=id=>!!id&&profile?.id===id&&profile?.disetujui===true&&!app.hidden&&!ws14k7cRecovery.active&&(sessionUser===undefined||sessionUser===id);
  const current=(id,turn)=>owner===id&&epoch===turn&&allowed(id);
  const path=id=>id+'/profil.jpg';
  function paint(){
    const show=!!photoURL&&allowed(owner);
    for(const img of document.querySelectorAll('[data-af-profile-photo]')){
      if(show){if(img.getAttribute('src')!==photoURL)img.src=photoURL;img.hidden=false;}
      else{img.hidden=true;img.removeAttribute('src');}
      const fallback=img.previousElementSibling;if(fallback)fallback.hidden=show;
    }
    button.disabled=!allowed(owner);
  }
  function clear(){
    ++epoch;owner=null;const old=photoURL;photoURL=null;paint();if(old)URL.revokeObjectURL(old);
    status.textContent='';if(closeDialog)closeDialog();
  }
  function setPhoto(blob,id,turn){
    if(!current(id,turn))return;
    const old=photoURL;photoURL=URL.createObjectURL(blob);paint();if(old)URL.revokeObjectURL(old);
  }
  async function verify(id,turn){
    if(!current(id,turn))throw Error('Sesi berubah. Masuk kembali.');
    const {data,error}=await db.auth.getUser();
    if(error||data?.user?.id!==id||!current(id,turn))throw Error('Sesi belum terverifikasi. Masuk kembali.');
  }
  async function load(id,turn){
    const version=photoVersion;
    try{
      await verify(id,turn);
      const {data,error}=await db.storage.from(bucket).download(path(id));
      if(!current(id,turn)||version!==photoVersion)return;
      if(error){status.textContent='Foto belum tersedia atau belum dapat dimuat. Anda dapat memilih foto sendiri.';return;}
      if(!(data instanceof Blob)||!data.size||data.size>maxBytes||data.type!=='image/jpeg')throw Error('Format foto tersimpan tidak sesuai.');
      setPhoto(data,id,turn);status.textContent='Foto profil pribadi.';
    }catch(_){if(current(id,turn)&&version===photoVersion)status.textContent='Foto belum dapat dimuat. Periksa koneksi dan coba masuk kembali.';}
  }
  // WS.13F.5A.6D.3A — editor lokal: geser, zoom, dan ekspor crop yang sama.
  async function decodePhoto(file){
    if(!file||!['image/jpeg','image/png'].includes(file.type))throw Error('Pilih foto JPG, JPEG, atau PNG.');
    if(!file.size||file.size>20*1024*1024)throw Error('Ukuran file sumber maksimal 20 MB.');
    const signature=new Uint8Array(await file.slice(0,8).arrayBuffer());
    const jpeg=signature[0]===255&&signature[1]===216&&signature[2]===255;
    const png=[137,80,78,71,13,10,26,10].every((v,i)=>signature[i]===v);
    if((file.type==='image/jpeg'&&!jpeg)||(file.type==='image/png'&&!png))throw Error('Isi file tidak sesuai format foto.');
    const url=URL.createObjectURL(file),image=new Image();
    try{
      image.src=url;await image.decode();
      const w=image.naturalWidth,h=image.naturalHeight;
      if(!w||!h||w*h>50000000)throw Error('Resolusi foto terlalu besar. Pilih foto yang lebih kecil.');
      return {image,w,h,url};
    }catch(e){URL.revokeObjectURL(url);throw e;}
  }
  const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
  function cropState(source,zoom,cx,cy){
    const side=Math.min(source.w,source.h)/zoom,half=side/2;
    return {side,cx:clamp(cx,half,source.w-half),cy:clamp(cy,half,source.h-half)};
  }
  function drawCrop(canvas,source,crop,size){
    if(canvas.width!==size||canvas.height!==size)canvas.width=canvas.height=size;
    const ctx=canvas.getContext('2d');if(!ctx)throw Error('Browser tidak mendukung pengolahan foto.');
    ctx.fillStyle='#fff';ctx.fillRect(0,0,size,size);
    ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
    ctx.drawImage(source.image,crop.cx-crop.side/2,crop.cy-crop.side/2,crop.side,crop.side,0,0,size,size);
  }
  async function compress(source,crop){
    const canvas=document.createElement('canvas');
    for(const target of [640,512,384,256,192]){
      const size=Math.max(1,Math.floor(Math.min(crop.side,target)));
      drawCrop(canvas,source,crop,size);
      for(const quality of [0.9,0.8,0.7,0.55,0.4]){
        const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',quality));
        if(blob?.type==='image/jpeg'&&blob.size>0&&blob.size<=maxBytes)return blob;
      }
    }
    throw Error('Foto belum dapat diperkecil hingga 200 KB.');
  }
  function open(){
    if(wsNav11.busy()||!allowed(owner)||dialog)return;
    const id=owner,turn=epoch,d=el('dialog');dialog=d;d.className='af-profile-dialog6c';d.setAttribute('aria-label','Ganti Foto Profil');
    const title=el('h3','Ganti Foto Profil'),note=el('p','Pilih JPG atau PNG. Geser foto dalam lingkaran agar wajah pas, lalu atur zoom. Hasil disimpan sebagai JPEG maksimal 200 KB. Foto asli tetap utuh.');
    const input=el('input');input.type='file';input.accept='image/jpeg,image/png';input.setAttribute('aria-label','Pilih foto profil');
    const editor=el('div');editor.className='af-crop-editor6d3a';editor.hidden=true;
    const preview=el('canvas');preview.className='af-crop-preview6d3a';preview.tabIndex=0;preview.setAttribute('aria-label','Pratinjau foto. Geser dengan sentuhan, mouse, atau tombol panah.');preview.setAttribute('role','img');
    const hint=el('p','Geser foto di dalam lingkaran.');hint.className='af-crop-hint6d3a';
    const zoomLabel=el('label','Zoom: '),zoomValue=el('span','100%'),zoom=el('input');zoom.type='range';zoom.min='1';zoom.max='4';zoom.step='0.05';zoom.value='1';zoom.setAttribute('aria-label','Zoom foto');zoomLabel.append(zoomValue,zoom);
    const reset=el('button','Reset posisi');reset.type='button';reset.className='af-crop-reset6d3a';
    editor.append(preview,hint,zoomLabel,reset);
    const info=el('p','Foto bersifat pribadi. Hanya akun Anda yang dapat mengaksesnya.');info.setAttribute('role','status');info.setAttribute('aria-live','polite');
    const row=el('div');row.className='af-profile-buttons6c';const cancel=el('button','Batal'),save=el('button','Simpan Foto');cancel.type=save.type='button';save.disabled=true;row.append(cancel,save);d.append(title,note,input,editor,info,row);document.body.append(d);
    let source=null,crop=null,seq=0,saving=false,closed=false,drag=null;
    const valid=()=>!closed&&current(id,turn);
    const editable=()=>valid()&&!saving&&!!source&&!!crop;
    function stopDrag(){if(drag){const pointer=drag.id;drag=null;if(preview.hasPointerCapture(pointer))preview.releasePointerCapture(pointer);}}
    function resetPreview(){stopDrag();if(source)URL.revokeObjectURL(source.url);source=null;crop=null;editor.hidden=true;zoom.value='1';zoomValue.textContent='100%';save.disabled=true;preview.width=preview.height=1;}
    function render(cx,cy){crop=cropState(source,Number(zoom.value),cx,cy);drawCrop(preview,source,crop,320);zoomValue.textContent=Math.round(Number(zoom.value)*100)+'%';}
    function move(dx,dy){const rect=preview.getBoundingClientRect(),width=preview.clientWidth||rect.width;if(!width)return;const scale=crop.side/width;render(crop.cx-dx*scale,crop.cy-dy*scale);}
    preview.addEventListener('pointerdown',e=>{if(!editable()||drag||e.button!==0)return;e.preventDefault();preview.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY};});
    preview.addEventListener('pointermove',e=>{if(!editable()||!drag||drag.id!==e.pointerId)return;e.preventDefault();const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.x=e.clientX;drag.y=e.clientY;move(dx,dy);});
    for(const name of ['pointerup','pointercancel','lostpointercapture'])preview.addEventListener(name,e=>{if(drag?.id===e.pointerId)stopDrag();});
    preview.addEventListener('keydown',e=>{if(!editable())return;const delta={ArrowLeft:[-10,0],ArrowRight:[10,0],ArrowUp:[0,-10],ArrowDown:[0,10]}[e.key];if(delta){e.preventDefault();move(...delta);}});
    zoom.oninput=()=>{if(editable()){stopDrag();render(crop.cx,crop.cy);}};
    reset.onclick=()=>{if(editable()){stopDrag();zoom.value='1';render(source.w/2,source.h/2);}};
    function finish(){if(closed)return;closed=true;++seq;resetPreview();d.close();d.remove();if(dialog===d){dialog=null;closeDialog=null;}}
    closeDialog=finish;cancel.onclick=()=>{if(!saving)finish();};d.addEventListener('cancel',e=>{e.preventDefault();if(!saving)finish();});
    input.onchange=async()=>{
      if(!valid()||saving)return;const token=++seq;resetPreview();if(!input.files[0]){info.textContent='Pilih foto terlebih dahulu.';return;}
      info.textContent='Membaca foto di perangkat…';
      try{
        const decoded=await decodePhoto(input.files[0]);if(!valid()||token!==seq){URL.revokeObjectURL(decoded.url);return;}
        source=decoded;render(source.w/2,source.h/2);editor.hidden=false;save.disabled=false;
        info.textContent='Atur posisi dan zoom. Foto profil lama tetap digunakan sampai Anda menekan Simpan Foto.';
      }catch(e){if(valid()&&token===seq){resetPreview();info.textContent=e.message||'Foto tidak dapat dibaca.';}}
    };
    save.onclick=async()=>{
      if(!editable()||wsNav11.busy())return;
      stopDrag();const selected=source,selection={...crop};saving=true;save.disabled=cancel.disabled=input.disabled=zoom.disabled=reset.disabled=true;const end=wsNav11.begin();info.textContent='Mengompresi foto…';
      try{
        const blob=await compress(selected,selection);if(!valid())return;
        info.textContent='Menyimpan foto privat (JPEG • '+(blob.size/1000).toFixed(1)+' KB)…';
        await verify(id,turn);
        if(!valid())return;
        // Hanya path akun aktif; tidak mengubah tabel, role atau kebijakan Storage.
        const {error}=await db.storage.from(bucket).upload(path(id),blob,{contentType:'image/jpeg',upsert:true,cacheControl:'0'});
        if(!valid())return;
        if(error)throw error;
        ++photoVersion;setPhoto(blob,id,turn);status.textContent='Foto profil berhasil disimpan (JPEG • '+(blob.size/1000).toFixed(1)+' KB).';finish();
      }catch(e){if(valid())info.textContent='Foto belum berhasil diproses atau penyimpanan belum dapat dipastikan. Periksa koneksi dan coba kembali.';}
      finally{saving=false;end();if(valid()){cancel.disabled=input.disabled=zoom.disabled=reset.disabled=false;save.disabled=!source||!crop;}}
    };
    try{d.showModal();cancel.focus();}catch(_){finish();status.textContent='Browser tidak dapat membuka pemilih foto.';}
  }
  button.onclick=open;
  const previousStart=start;
  start=async function(){
    clear();await previousStart();
    if(!allowed(profile?.id))return;
    owner=profile.id;const turn=epoch;paint();void load(owner,turn);
  };
  // Session callbacks do not make SDK calls. Clear photos and in-flight UI on logout or account switch.
  db.auth.onAuthStateChange((event,s)=>{
    if(event==='SIGNED_OUT'||event==='PASSWORD_RECOVERY'){sessionUser=event==='SIGNED_OUT'?null:s?.user?.id;clear();return;}
    if(s?.user?.id){sessionUser=s.user.id;if(owner&&owner!==sessionUser)clear();}
  });
  new MutationObserver(()=>{if(app.hidden||ws14k7cRecovery.active)clear();else paint();}).observe(app,{attributes:true,attributeFilter:['hidden']});
  document.addEventListener('DOMContentLoaded',paint,{once:true});
  window.addEventListener('pagehide',clear);
  window.addEventListener('pageshow',e=>{if(e.persisted&&allowed(profile?.id)){owner=profile.id;paint();void load(owner,epoch);}});
  paint();
}

// WS.05C.12C.11: satu render standar aktif, termasuk seluruh pembungkus modul lama.
{
  const showSebelumWS12C11=show,startSebelumWS12C11=start;
  show=(...args)=>wsNav11.render(()=>showSebelumWS12C11(...args));
  start=(...args)=>wsNav11.render(()=>startSebelumWS12C11(...args));
}
start().catch(e=>msg(e.message));

// WS.13F.5A.6G.4M.1 — dialog alasan dan konfirmasi pembatalan surat.
// Tidak mengganti prompt global; RPC dan validasi server tetap menjadi pengaman utama.
function alfalahCancelLetter6g4m(nomor){
 return new Promise(resolve=>{
  const d=el('dialog');d.className='af-confirm-57 af-confirm-letter-6g4e af-cancel-letter-6g4m';
  const title=el('h3','Pembatalan Surat');title.id='af-cancel-letter-title';d.setAttribute('aria-labelledby',title.id);
  const intro=el('p','Apakah Anda yakin ingin membatalkan surat ini?');
  const number=el('p','Nomor: '+String(nomor||'—'));number.className='af-cancel-number';
  const note=el('p','Surat yang dibatalkan tidak berlaku lagi. Nomor surat tetap tercatat dan QR tidak lagi dinyatakan berlaku.');note.className='af-cancel-warning';
  const label=el('label','Alasan pembatalan (wajib)');label.htmlFor='af-cancel-letter-reason';
  const input=el('textarea');input.id=label.htmlFor;input.rows=3;input.maxLength=1000;input.required=true;input.placeholder='Tuliskan alasan pembatalan surat...';
  const count=el('small','0/1000 karakter');count.id='af-cancel-letter-count';input.setAttribute('aria-describedby',count.id);
  const row=el('div');row.className='af-confirm-actions';
  const back=el('button','Kembali'),ok=el('button','Batalkan Surat');back.type=ok.type='button';ok.disabled=true;
  row.append(back,ok);d.append(title,intro,number,note,label,input,count,row);document.body.append(d);
  let done=false;
  const valid=()=>input.value.trim().length>0&&input.value.length<=1000;
  const update=()=>{count.textContent=input.value.length+'/1000 karakter';ok.disabled=!valid();};
  const abandon=()=>finish(null);
  function finish(value){if(done)return;done=true;window.removeEventListener('pagehide',abandon);if(d.open)d.close();d.remove();resolve(value);}
  input.addEventListener('input',update);
  back.onclick=abandon;ok.onclick=()=>{if(valid())finish(input.value.trim());};
  d.addEventListener('cancel',e=>{e.preventDefault();abandon();});
  d.addEventListener('close',abandon);window.addEventListener('pagehide',abandon,{once:true});
  try{d.showModal();back.focus();}catch(_){abandon();}
 });
}

function alfalahConfirm(message,options={}){
 return new Promise(resolve=>{
  const d=el('dialog');d.className='af-confirm-57';
  const title=el('h3',options.title||'Ebook Alfalah'),p=el('p',message),row=el('div');row.className='af-confirm-actions';
  if(options.title){d.classList.add('af-confirm-letter-6g4e');d.setAttribute('aria-label',options.title);}
  else d.setAttribute('aria-label','Ebook Alfalah');
  const cancel=el('button','Batal'),ok=el('button',options.ok||'Simpan');cancel.type=ok.type='button';
  d.append(title,p);if(options.detail){const note=el('p',options.detail);note.className='af-confirm-letter-note';d.append(note);}
  row.append(cancel,ok);d.append(row);document.body.append(d);
  let done=false;const finish=v=>{if(done)return;done=true;if(d.open)d.close();d.remove();resolve(v);};
  cancel.onclick=()=>finish(false);ok.onclick=()=>finish(true);
  d.addEventListener('cancel',e=>{e.preventDefault();finish(false);});
  d.addEventListener('close',()=>finish(false));
  try{d.showModal();cancel.focus();}catch(_){finish(false);}
 });
}
function alfalahMonthFilter(rows){const area=$('content');const key=Object.keys(rows[0]||{}).find(k=>/^(bulan|periode|bulan_tahun)$/.test(k));if(!key)return;const month=v=>{const m=String(v??'').match(/^(\d{4})-(\d{2})/);return m?m[1]+'-'+m[2]:''};const keys=[...new Set(rows.map(r=>month(r[key])).filter(Boolean))].sort().reverse();if(!keys.length)return;const label=v=>new Date(v+'-01T12:00:00').toLocaleDateString('id-ID',{month:'long',year:'numeric'});const select=el('select');select.setAttribute('aria-label','Bulan dan Tahun');select.append(new Option('Semua Periode',''));for(const k of keys)select.append(new Option(label(k),k));const wrap=el('label','Bulan dan Tahun');wrap.append(select);wrap.className='af-period-57';function render(){table(rows.filter(r=>!select.value||month(r[key])===select.value).map(r=>({...r,[key]:month(r[key])?label(month(r[key])):r[key]})));area.prepend(wrap);}select.onchange=render;render();}

// Tata letak khusus kartu prestasi; kolom aksi tidak dicetak.
document.head.append(el('style',`
#content .afPrestasiRingkas{width:100%;table-layout:fixed;min-width:0!important}
#content .afPrestasiRingkas :is(td,th){min-width:0!important;white-space:normal;overflow-wrap:anywhere;padding:5px 3px;vertical-align:middle}
#content .afPrestasiRingkas :is(td,th):first-child{width:27%;white-space:nowrap;overflow-wrap:normal}
#content .afPrestasiRingkas :is(td,th):nth-child(2){width:17%}
#content .afPrestasiRingkas :is(td,th):nth-child(3){width:19%}
#content .afPrestasiRingkas.afPrestasiAksi :is(td,th):last-child{width:15%}
#content .afPrestasiEdit{min-width:0!important;width:auto!important;padding:5px!important;font-size:14px;white-space:nowrap}
@media screen and (max-width:600px){#content .afPrestasiRingkas{font-size:clamp(10px,3.1vw,13px)!important}#content .afPrestasiRingkas :is(td,th){padding:5px 2px!important;font-size:inherit!important}#content .afPrestasiEdit span{display:none}#content .afPrestasiEdit{min-height:32px;font-size:14px!important}}
@media print{#content .afPrestasiNoPrint{display:none!important}#content .afPrestasiRingkas{font-size:11pt!important}#content .afPrestasiRingkas :is(td,th){padding:6px!important}}
`));
