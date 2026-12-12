/* Testimoni pengunjung (Supabase, tabel detox_testimoni). Testimoni baru otomatis berstatus
   "disetujui" (trigger di Supabase), jadi langsung tampil. */
const TS={
id:{nav:"Testimoni",h:"Testimoni Pengunjung",intro:"Bagikan kesan Anda setelah membaca artikel ini. Testimoni Anda langsung tampil setelah dikirim.",form:"Tulis testimoni Anda",name:"Nama",from:"Asal / peran (opsional)",msg:"Testimoni Anda",send:"Kirim testimoni",sending:"Mengirim…",list:"Testimoni yang tampil",empty:"Belum ada testimoni yang ditampilkan. Jadilah yang pertama.",load:"Memuat testimoni…",slow:"Testimoni belum bisa dimuat. Coba muat ulang halaman.",priv:"Nama dan testimoni langsung tampil untuk umum. Jangan menulis data pribadi.",ok:"Terima kasih! Testimoni Anda sudah terkirim dan langsung tampil.",fail:"Gagal mengirim: ",req:"Nama minimal 2 huruf dan testimoni 10–600 huruf."},
en:{nav:"Testimonials",h:"Visitor Testimonials",intro:"Share your impressions after reading this article. Your testimonial appears right after you send it.",form:"Write your testimonial",name:"Name",from:"Origin / role (optional)",msg:"Your testimonial",send:"Submit testimonial",sending:"Sending…",list:"Published testimonials",empty:"No testimonials shown yet. Be the first.",load:"Loading testimonials…",slow:"Testimonials could not be loaded. Try reloading the page.",priv:"Your name and testimonial are shown publicly right away. Do not include personal data.",ok:"Thank you! Your testimonial was sent and is shown right away.",fail:"Could not submit: ",req:"Name needs at least 2 letters and the testimonial 10–600 characters."},
ar:{nav:"الشهادات",h:"شهادات الزوار",intro:"شاركنا انطباعك بعد قراءة هذا المقال. تظهر شهادتك مباشرة بعد إرسالها.",form:"اكتب شهادتك",name:"الاسم",from:"الجهة / الصفة (اختياري)",msg:"شهادتك",send:"إرسال الشهادة",sending:"جارٍ الإرسال…",list:"الشهادات المنشورة",empty:"لا توجد شهادات معروضة بعد. كن الأول.",load:"جارٍ تحميل الشهادات…",slow:"تعذّر تحميل الشهادات. أعد تحميل الصفحة.",priv:"يظهر اسمك وشهادتك للجميع مباشرة. لا تكتب بيانات شخصية.",ok:"شكراً لك! وصلت شهادتك وهي تظهر الآن مباشرة.",fail:"تعذّر الإرسال: ",req:"يجب أن يتكون الاسم من حرفين على الأقل والشهادة من 10 إلى 600 حرف."}};
const TESTI={
view(){const s=TS[lang];return `<div class="wrap"><h2>${s.h}</h2><p>${s.intro}</p><form class="card" id="tform" novalidate><h3>${s.form}</h3><div class="tf"><label>${s.name}<input id="tn" maxlength="60" autocomplete="name" required></label><label>${s.from}<input id="tf" maxlength="60" autocomplete="off"></label></div><label>${s.msg}<textarea id="tm" rows="4" maxlength="600" required dir="auto"></textarea></label><p class="tnote">${s.priv}</p><div class="tabs"><button type="submit" id="tsend" class="on">${s.send}</button><span id="tst" role="status" aria-live="polite"></span></div></form><h3 style="margin-top:2rem">${s.list}</h3><p id="tload" class="tnote">${s.load}</p><div id="tlist" class="tlist" aria-live="polite"></div></div>`},
async after(){const s=TS[lang];let alive=true,busy=false;cleanup.push(()=>alive=false);
 const st=m=>$("#tst").textContent=m;
 const draw=rows=>{const list=$("#tlist"),load=$("#tload");list.textContent="";load.hidden=rows.length>0;if(!rows.length)load.textContent=s.empty;
  rows.forEach(x=>{const c=document.createElement("article");c.className="card tc rv see";
   const h=document.createElement("header"),av=document.createElement("span"),nm=document.createElement("b"),fr=document.createElement("small");
   av.className="av";av.textContent=String(x.nama||"?").trim().charAt(0).toUpperCase();nm.textContent=x.nama||"";
   const d=new Date(x.created_at).toLocaleDateString(lang,{year:"numeric",month:"short",day:"numeric"});fr.textContent=(x.peran?x.peran+" · ":"")+d;
   const w=document.createElement("div");w.append(nm,document.createElement("br"),fr);h.append(av,w);c.append(h);
   const p=document.createElement("p");p.dir="auto";p.style.whiteSpace="pre-line";p.textContent=x.pesan;c.append(p);list.append(c)})};
 const refresh=async()=>{try{const rows=await Backend.list("detox_testimoni","id,nama,peran,pesan,bahasa,created_at","created_at.desc",100);if(alive)draw(rows||[])}catch{if(alive)$("#tload").textContent=s.slow}};
 $("#tform").onsubmit=async e=>{e.preventDefault();if(busy)return;const nama=$("#tn").value.trim(),peran=$("#tf").value.trim(),pesan=$("#tm").value.trim();
  if(nama.length<2||pesan.length<10||pesan.length>600)return st(s.req);
  const b=$("#tsend");busy=true;b.disabled=true;b.textContent=s.sending;
  try{await Backend.insert("detox_testimoni",{nama,peran:peran||null,pesan,bahasa:lang});if(alive){e.target.reset();st(s.ok);refresh()}}catch(err){if(alive)st(s.fail+(err.message||err))}
  busy=false;if(alive){b.disabled=false;b.textContent=s.send}};
 refresh()}};
