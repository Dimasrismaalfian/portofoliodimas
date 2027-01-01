const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const wa='https://wa.me/6287879545233?text='+encodeURIComponent('Halo Dimas, saya tertarik untuk mengenal lebih jauh tentang portofolio dan pengalaman Anda.');
$$('.wa').forEach(a=>a.href=wa);

const exp=[
['Desain Grafis','Warkop Babeh','Desember 2025–Februari 2026',['Mendesain menu warkop','Membuat desain tampilan makanan dan minuman untuk postingan sosial media']],
['Transport Control','PT Jeje Harapan Transindo','Februari–Mei 2026',['Melakukan monitoring terhadap unit yang digunakan dalam perjalanan pengiriman paket','Melakukan penginputan surat tugas ke dalam website monitoring','Melakukan pelaporan terhadap unit yang mengalami kerusakan dan problem solving terhadap unit tersebut','Melakukan call driver','Melakukan monitoring kapal yang beroperasi dalam pengiriman paket logistik']],
['Admin','Toko Souvenirkitasemua','Juni–Agustus 2026',['Mengelola pesanan masuk dari marketplace','Membalas chat pelanggan','Mengedit foto pesanan pelanggan','Memastikan hasil editing dan printing sesuai dengan pesanan pelanggan','Membuat laporan dalam bentuk file Excel','Pengarsipan pesanan pelanggan']],
['Anggota','Pramuka Peduli Kota Bekasi','2021–2025',['Melakukan evakuasi korban bencana banjir di beberapa titik di Kota Bekasi dengan prioritas pertolongan','Melakukan pencarian korban bencana Gunung Semeru di Lumajang yang tertimbun, evakuasi korban, hingga membangun beberapa huntara','Mendata korban bencana di lokasi yang dikunjungi dan membuat visualisasi korban terdampak']],
['Pelatihan: Data Analytics & Software Engineering','RevoU Tech Academy','Februari–Juni 2024',['Mengikuti bootcamp Data Analytics & Software Engineering with AI','Data cleaning pada dataset dari mitra MSIB Batch 6','Visualisasi data di Excel dan dashboard di Looker Studio','Pengecekan website kelompok sebelum diperlihatkan ke mitra','Membuat laporan PPT dan mempresentasikannya kepada mitra']]];
$('#tl').innerHTML=exp.map(([r,c,t,l])=>`<article class="card"><time>${t}</time><h3>${r}</h3><span class="mute">${c}</span><ul>${l.map(x=>`<li>${x}</li>`).join('')}</ul></article>`).join('');

const sk=[['chart-column','Data Analytics','Mengolah dan menyajikan data.','Analisis data, manajemen basis data, Looker Studio, Google Colab'],
['palette','Graphic Design','Membuat visual dan konten.','Desain grafis, editor video dan foto, Canva, CapCut'],
['pen-ruler','UI/UX Design','Merancang antarmuka dan alur.','UI/UX design, Figma, Miro'],
['code','Web Development','Pemrograman web dasar.','Visual Studio Code, XAMPP'],
['comments','Administration & Communication','Mendukung kerja tim dan operasional.','Microsoft Office, administrasi, marketing, komunikasi, public speaking, kepemimpinan, kerja sama tim, problem solving, manajemen waktu, manajemen risiko']];
$('#sk').innerHTML=sk.map(([i,n,d,l])=>`<div class="card"><i class="fa-solid fa-${i}"></i><h3>${n}</h3><p>${d}</p><small>${l}</small></div>`).join('');

const tools={Word:'word',Excel:'excel',PowerPoint:'ppt',Canva:'canva',Figma:'figma',CapCut:'capcut','Looker Studio':'looker','Google Colab':'','VS Code':'vscode',XAMPP:'',Miro:'',HTML:'html',CSS:'css',SQL:'sql',Spreadsheet:'spreedsheet'};
$('#tools').innerHTML=Object.entries(tools).map(([n,k])=>`<div class="card">${k?`<img src="${IMG[k]}" alt="Logo ${n}" loading="lazy">`:`<b aria-hidden="true">${n[0]}</b>`}${n}</div>`).join('');

// Ganti isi img dengan path gambar karya, mis. img:'menu.jpg'
const pj=[
{n:'Menu Warkop Babeh',c:'Graphic Design',d:'Desain menu serta visual makanan dan minuman untuk media sosial.',t:'Belum dicantumkan',img:''},
{n:'Edit Foto Pesanan Pelanggan',c:'Graphic Design',d:'Penyuntingan foto untuk produk cetak di Toko Souvenirkitasemua.',t:'Belum dicantumkan',img:''},
{n:'Dashboard Data RevoU',c:'Data Analytics',d:'Pembersihan dataset mitra, visualisasi, dan dashboard selama bootcamp.',t:'Excel, Looker Studio',img:''},
{n:'Rancangan UI/UX',c:'UI/UX Design',d:'Placeholder: isi dengan studi kasus desain antarmuka Anda.',t:'Figma',img:''},
{n:'Website Portofolio Versi Awal',c:'Web Development',d:'Halaman portofolio pribadi sebelumnya.',t:'HTML, CSS',img:''}];
const thumb=p=>p.img?`<img class="thumb" src="${p.img}" alt="${p.n}" loading="lazy">`:`<div class="thumb">Gambar karya<br>belum tersedia</div>`;
const show=f=>{$('#pj').innerHTML=pj.map((p,i)=>f=='Semua'||p.c==f?`<article class="card">${thumb(p)}<small>${p.c}</small><h3>${p.n}</h3><p>${p.d}</p><small>Tools: ${p.t}</small><div class="row"><button class="btn" data-p="${i}">View Project</button></div></article>`:'').join('')};
['Semua','Data Analytics','Graphic Design','UI/UX Design','Web Development'].forEach((f,i)=>{const b=document.createElement('button');b.className='btn'+(i?'':' main');b.textContent=f;b.onclick=()=>{$$('#filters .btn').forEach(x=>x.classList.toggle('main',x==b));show(f)};$('#filters').append(b)});show('Semua');

const ct=[['Sertifikat MSIB 6','MSIB Batch 6','Studi Independen Bersertifikat, Februari–Juni 2024'],
['Sertifikat RevoU_page-0001','RevoU Tech Academy','Certificate of Achievement: Data Analytics & Software Development'],
['Sertifikat RevoU_page-0002','Transkrip RevoU','Rincian materi dan penilaian'],
['mkb','Pelatihan Manajemen Kedaruratan Bencana','Pelatihan, November–Desember 2021']];
$('#ct').innerHTML=ct.map(([k,n,d],i)=>`<button class="card cert" data-c="${i}"><img src="${IMG[k]}" alt="${n}" loading="lazy"><h3>${n}</h3><small>${d}</small></button>`).join('');

let cur=0;const dlg=$('#dlg');
const cert=i=>{cur=(i+ct.length)%ct.length;const[k,n,d]=ct[cur];$('#body').innerHTML=`<h3>${n}</h3><small>${d}</small><div class="view"><img src="${IMG[k]}" alt="${n}"></div>`;$('#pager').style.display='flex'};
document.addEventListener('click',e=>{const c=e.target.closest('[data-c]'),p=e.target.closest('[data-p]'),d=e.target.closest('[data-d]');
if(c){cert(+c.dataset.c);dlg.showModal()}
if(p){const x=pj[p.dataset.p];$('#body').innerHTML=`${thumb(x)}<small>${x.c}</small><h3>${x.n}</h3><p>${x.d}</p><small>Tools: ${x.t}</small>`;$('#pager').style.display='none';dlg.showModal()}
if(d)cert(cur+ +d.dataset.d)});
$('#x').onclick=()=>dlg.close();$('#zoom').onclick=()=>$('.view').classList.toggle('zoom');

const nav=$('nav'),bur=$('#burger');
bur.onclick=()=>bur.setAttribute('aria-expanded',nav.classList.toggle('open'));
nav.onclick=()=>{nav.classList.remove('open');bur.setAttribute('aria-expanded',false)};
const scroll=()=>{$('header').classList.toggle('on',scrollY>20);$('#top').classList.toggle('on',scrollY>600);
let id='home';$$('section').forEach(s=>{if(s.getBoundingClientRect().top<200)id=s.id});
if(innerHeight+scrollY>=document.body.scrollHeight-4)id='contact';
$$('nav a').forEach(a=>a.classList.toggle('active',a.hash=='#'+id))};
addEventListener('scroll',scroll,{passive:true});scroll();
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&(e.target.classList.add('in'),io.unobserve(e.target))));
$$('section h2,#tl article,.bento .card').forEach(el=>{el.classList.add('js-r');io.observe(el)});
$('#form').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);location.href=`mailto:dimassatria884@gmail.com?subject=${encodeURIComponent(f.get('s'))}&body=${encodeURIComponent(f.get('m')+'\n\n'+f.get('n')+' ('+f.get('e')+')')}`};