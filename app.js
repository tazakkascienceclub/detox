document.documentElement.classList.add("js");
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const store={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
let lang=store.get("lang")||"id",T,rtl,cleanup=[];
/* photo: set to e.g. "m1.webp" once uploaded */
const TEAM=[["Muhammad Adelio","Reyhan","#f4c04a"],["Muhammad Afrizal","Ghiffari","#4fd1ff"],["Fahruddin","Aziz","#ff8a65"],["Abdul Hakim","Hamid","#7ee08a"],["Muhammad Dhiyaul","Haqi","#c9a2ff"],["Kafka Ataya","Nara","#ff7fb0"]].map(a=>({first:a[0],last:a[1],color:a[2],photo:"person.svg"}));
const ROUTES={beranda:"home",artikel:"art","artikel-pdf":"art",tim:"team",institusi:"inst",galeri:"gal",testimoni:"testi",dashboard:"dash"};
function every(fn,ms){const i=setInterval(fn,ms);cleanup.push(()=>clearInterval(i))}
function listen(t,e,f,o){t.addEventListener(e,f,o);cleanup.push(()=>t.removeEventListener(e,f,o))}

function particles(c,waves){const x=c.getContext("2d");let id,t=0;const P=Array.from({length:50},()=>[Math.random(),Math.random(),Math.random()*2+.5]);
 (function f(){const w=c.width=c.clientWidth,h=c.height=c.clientHeight;t+=.01;
  if(waves)for(let k=0;k<4;k++){x.beginPath();for(let i=0;i<=w;i+=8){const y=h*(.72+k*.06)+Math.sin(i/(90+k*30)+(rtl?-t:t)*(2+k*.4))*(22-k*3)*(i/w*(rtl?-1:1)+(rtl?1.3:.3));i?x.lineTo(i,y):x.moveTo(i,y)}x.strokeStyle=k%2?"#e9a91f66":"#8ff0b855";x.lineWidth=1.6;x.stroke()}
  x.fillStyle="#fff8";P.forEach(p=>{p[1]=(p[1]-p[2]*.0006+1)%1;x.beginPath();x.arc(p[0]*w,p[1]*h,p[2],0,7);x.fill()});
  if(!calm)id=requestAnimationFrame(f)})();
 cleanup.push(()=>cancelAnimationFrame(id))}

function table(){const s=STR[lang];let r=s.map((n,i)=>`<tr><td>S${i+1} ${n}</td>${D.s[i].map((v,j)=>`<td dir="ltr">${v} (${pct(v,D.n[j])})</td>`).join("")}<td dir="ltr">${[128,137,129,139][i]} (${pct([128,137,129,139][i],139)})</td><td>${D.chi[i]}</td><td>${D.p[i]}</td></tr>`).join("");
 return `<div class="tw"><table><thead><tr><th>${T.strat}</th>${D.cls.map((c,i)=>`<th>${c}<br>(n = ${D.n[i]})</th>`).join("")}<th>${T.total}<br>(N = 139)</th><th>χ²</th><th>p</th></tr></thead><tbody>${r}<tr><td>${T.min4}</td>${["26 (65.0)","29 (90.6)","33 (100)","28 (82.4)","116 (83.5)"].map(v=>`<td dir="ltr">${v}</td>`).join("")}<td></td><td></td></tr></tbody></table></div>`}

const V={
testi(){return TESTI.view()},
home(){return `<section class="hero"><canvas></canvas><div class="wrap"><div class="kick">${T.kick}</div><h1>${TX[lang].title}</h1><p>${T.sum}</p><a class="btn pri" href="#artikel">${T.toArt}</a><a class="btn" href="#dashboard">${T.toDash}</a></div></section>
<div class="wrap grid">${[[139,0,"",T.s1],[82.7,1,"%",T.s2],[100,0,"%",T.s3],[83.5,1,"%",T.s4]].map(a=>`<div class="card stat rv"><b data-n="${a[0]}" data-d="${a[1]}" data-u="${a[2]}">${a[0]}${a[2]}</b><span>${a[3]}</span></div>`).join("")}</div>`},
art(){const pdf=location.hash==="#artikel-pdf",S=TX[lang].sec;
 const head=`<div class="tabs"><a href="#artikel"><button class="${pdf?'':'on'}">${T.text}</button></a><a href="#artikel-pdf"><button class="${pdf?'on':''}">${T.pdf}</button></a><a href="article.pdf" download="digital-detox.pdf"><button tabindex="-1">⬇ ${T.dl}</button></a></div>`;
 if(pdf)return `<div class="wrap">${head}<div class="tabs"><button class="flip" data-pg="-1">‹</button><label>${T.page} <select id="pg">${Array.from({length:16},(_,i)=>`<option value="${i+1}">${i+1} / 16</option>`).join("")}</select></label><button class="flip" data-pg="1">›</button><label>${T.zoom} <input id="zm" type="range" min="50" max="250" value="100" style="width:140px"></label></div><div class="pdf"><img id="pim" src="p-01.jpg" alt="PDF"></div></div>`;
 const cite=p=>p.replace(/\[(\d+(?:,\d+)*)\]/g,(m,g)=>"["+g.split(",").map(n=>`<button class="cite" data-ref="${n}">${n}</button>`).join(",")+"]");
 const block=b=>typeof b==="string"?`<p>${cite(b)}</p>`:b.fig?`<figure><img src="fig${b.fig}.webp" alt="${T['fig'+b.fig]}" data-zoom><figcaption>${T['fig'+b.fig]}. ${T.figEn}</figcaption></figure>`:`<h3>${T.tab1}</h3>${table()}<figcaption>${T.tabnote}</figcaption>`;
 return `<div class="wrap">${head}<h2>${TX[lang].title}</h2><p>${TEAM.map(m=>`<bdi>${m.first} ${m.last}</bdi>`).join(" · ")}<br><bdi>KMI Pondok Modern Tazakka, Batang, Central Java, Indonesia, 2026</bdi></p><div class="art"><aside class="toc card" aria-label="${T.toc}">${[...S,["refs",T.refs]].map(s=>`<button data-go="${s[0]}">${s[1]}</button>`).join("")}</aside><div class="prose">${S.map(s=>`<section id="s-${s[0]}"><h2>${s[1]}</h2>${s[2].map(block).join("")}</section>`).join("")}<section id="s-refs"><h2>${T.refs}</h2><ol class="refs" dir="ltr">${REFS.map((r,i)=>`<li id="ref${i+1}">${r.replace(/(https:\/\/\S+)/,'<a href="$1" target="_blank" rel="noopener">$1</a>')}</li>`).join("")}</ol></section></div></div></div>`},
team(){return `<section class="stage" id="stage" aria-roledescription="carousel"><div class="bg"></div><div class="beam b1"></div><div class="beam b2"></div><div class="floor"></div><div class="shade"></div><canvas></canvas><div class="slide" id="slide"></div><div class="bar"><i id="prog"></i></div><div class="ctl"><button id="tp" class="flip" aria-label="${T.prev}">⏮</button><button id="tt"></button><button id="tn" class="flip" aria-label="${T.next}">⏭</button></div><div class="thumbs">${TEAM.map((m,i)=>`<button data-m="${i}"><img src="${m.photo}" alt=""><bdi>${m.last}</bdi></button>`).join("")}</div></section>`},
inst(){return `<div class="wrap"><img class="logo-big" src="logo.webp" alt="${T.logoCap}"><h2><bdi>KMI Pondok Modern Tazakka</bdi></h2><p>${T.instDesc}</p><h3 style="clear:both">${T.facts}</h3><div class="grid">${["📍","🎓","🕓","📱","👥","🗓"].map((e,i)=>`<div class="card rv"><div style="font-size:1.8rem">${e}</div>${T['f'+(i+1)]}</div>`).join("")}</div></div>`},
gal(){const G=[["fig1.webp","cMethod",T.fig1],["fig2.webp","cResult",T.fig2],["fig3.webp","cInter",T.fig3],["fig4.webp","cInteg",T.fig4],["logo.webp","cId",T.logoCap]];
 return `<div class="wrap"><h2>${T.gal}</h2><div class="tabs">${["all","cMethod","cResult","cInter","cInteg","cId"].map((c,i)=>`<button data-f="${c}" class="${i?'':'on'}">${T[c]}</button>`).join("")}</div><div class="grid gal">${G.map(g=>`<figure class="card" data-c="${g[1]}" tabindex="0"><img src="${g[0]}" alt="${g[2]}" data-zoom><figcaption>${g[2]}</figcaption></figure>`).join("")}</div><p><small>${T.figEn}</small></p></div>`},
dash(){const C=["var(--c1)","var(--c2)","var(--c3)"],H=["3–6","7–9","10–12"],tot=[24,51,64];
 const use=bars([...D.cls.map((c,i)=>[`${c} (${D.n[i]})`,D.use[i],D.n[i]]),[T.total,tot,139]].map(([l,a,n])=>[l,a.map((v,k)=>[v/n,C[k],`${l} · ${H[k]} ${T.hours}: ${v} (${pct(v,n)}%)`,v])]),rtl);
 const strat=STR[lang].map((s,i)=>`<h4>S${i+1} · ${s}</h4>`+bars(D.cls.map((c,j)=>[c,[[D.s[i][j]/D.n[j],"var(--c2)",`${c}: ${D.s[i][j]}/${D.n[j]} (${pct(D.s[i][j],D.n[j])}%)`,pct(D.s[i][j],D.n[j])+"%"]]]),rtl,20,6)).join("");
 const urge=bars(D.cls.map((c,i)=>[c,[[D.urge[i][0]/D.urge[i][1],"var(--au)",`${c}: ${D.urge[i].join("/")}`,D.urge[i].join("/")]]]),rtl,24,8);
 const th=bars(D.theme.map((v,i)=>["T"+(i+1),[[v/30,"var(--c3)",`${THEMES[lang][i]}: ${v}/30`,v+"/30"]]]),rtl,24,8);
 const sl=(id,label,v,max)=>`<label class="sl"><span>${label}: <b id="${id}o">${v}</b><input type="range" id="${id}" min="0" max="${max}" value="${v}"></span></label>`;
 return `<div class="wrap"><h2>${T.dash}</h2><div class="grid">${[["82.7%",T.s2,"95% CI 75.6–88.1"],["46.0%","10–12 "+T.hours,"95% CI 38.0–54.3"],["≈8.8",T.hours,"4.5 · 8 · 11"],["83.5%",T.s4,"116/139"]].map(a=>`<div class="card stat rv"><b>${a[0]}</b><span>${a[1]}<br><bdi>${a[2]}</bdi></span></div>`).join("")}</div>
<div class="card rv" style="margin-top:1rem"><h3>${T.dist}</h3><div class="leg">${H.map((h,i)=>`<span><i style="background:${C[i]}"></i>${h} ${T.hours}</span>`).join("")}</div>${use}<small>χ² = 6.91, p = 0.329 · Kruskal–Wallis H = 5.92, p = 0.111</small></div>
<div class="grid" style="margin-top:1rem;grid-template-columns:repeat(auto-fit,minmax(min(430px,100%),1fr))"><div class="card rv"><h3>${T.stratCh}</h3>${strat}</div><div><div class="card rv"><h3>${T.urges}</h3>${urge}<small>${T.urgesNote}</small></div><div class="card rv" style="margin-top:1rem"><h3>${T.themes}</h3>${th}<small>${THEMES[lang].map((t,i)=>`T${i+1} ${t}`).join(" · ")}</small></div></div></div>
<div class="card rv" style="margin-top:1rem"><h3>${T.calc}</h3><p>${T.calcNote}</p><div class="grid"><div>${[128,137,129,139].map((v,i)=>sl("k"+i,"S"+(i+1)+" "+STR[lang][i],v,139)).join("")}</div><div><div id="g1"></div><p style="text-align:center">${T.lower}<br><bdi>k₁+k₂+k₃+k₄ − 3n</bdi></p></div><div>${tot.map((v,i)=>sl("h"+i,H[i]+" "+T.hours,v,139)).join("")}</div><div><div id="g2"></div><p style="text-align:center">${T.mean}</p></div></div></div>
<div class="card rv" style="margin-top:1rem"><h3>${T.data} · ${T.tab1}</h3>${table()}<small>${T.tabnote}</small><div class="tw" style="margin-top:1rem"><table><tr><th>${T.cls}</th>${H.map(h=>`<th>${h} ${T.hours}</th>`).join("")}<th>n</th></tr>${D.cls.map((c,i)=>`<tr><td>${c}</td>${D.use[i].map(v=>`<td>${v}</td>`).join("")}<td>${D.n[i]}</td></tr>`).join("")}</table></div></div>
<div class="card rv" style="margin-top:1rem;border-color:var(--au)"><h3>⚠ ${T.limit}</h3><p>${T.limits}</p></div></div>`}
};

const after={
testi(){TESTI.after()},
home(){particles($(".hero canvas"),true);$$("[data-n]").forEach(b=>{if(calm)return;const n=+b.dataset.n,d=+b.dataset.d;let s;const f=t=>{s??=t;const k=Math.min((t-s)/1400,1);b.textContent=(n*(1-(1-k)**3)).toFixed(d)+b.dataset.u;if(k<1&&b.isConnected)requestAnimationFrame(f)};requestAnimationFrame(f)})},
art(){
 const sel=$("#pg");if(sel){const im=$("#pim"),zm=$("#zm"),size=()=>im.style.width=($(".pdf").clientWidth-26)*zm.value/100+"px",go=n=>{n=Math.max(1,Math.min(16,n));sel.value=n;im.src=`p-${String(n).padStart(2,"0")}.jpg`};sel.onchange=()=>go(+sel.value);zm.oninput=size;size();listen(window,"resize",size);$$("[data-pg]").forEach(b=>b.onclick=()=>go(+sel.value+ +b.dataset.pg));return}
 const secs=$$(".prose section"),btns=$$("[data-go]");const spy=()=>{let c=secs[0];secs.forEach(s=>{if(s.getBoundingClientRect().top<180)c=s});if(innerHeight+scrollY>=document.body.scrollHeight-4)c=secs.at(-1);btns.forEach(b=>b.classList.toggle("on","s-"+b.dataset.go===c.id))};listen(window,"scroll",spy,{passive:true});spy();
 btns.forEach(b=>b.onclick=()=>$("#s-"+b.dataset.go).scrollIntoView());
 $$(".cite").forEach(c=>c.onclick=()=>{const li=$("#ref"+c.dataset.ref);li.scrollIntoView({block:"center"});li.classList.add("flash");setTimeout(()=>li.classList.remove("flash"),1800)})},
team(){const st=$("#stage");let i=0,el=0,last,paused=calm,id;particles($("canvas",st),false);
 const label=()=>{$("#tt").textContent=paused?"▶ "+T.play:"❚❚ "+T.pause;st.classList.toggle("paused",paused)};
 const show=n=>{i=(n+TEAM.length)%TEAM.length;el=0;const m=TEAM[i];st.style.setProperty("--a",m.color);
  $("#slide").innerHTML=`<div class="name"><span class="tag">${T.author}</span><small>${m.first}</small><strong>${m.last}</strong></div><div class="who"><img class="m${i}" src="${m.photo}" alt="${m.first} ${m.last}${m.photo==="person.svg"?" ("+T.photoNote+")":""}"></div><dl class="prof"><dt>${T.role}</dt><dd>${T.roleV}</dd><dt>${T.instL}</dt><dd><bdi>KMI Pondok Modern Tazakka</bdi></dd><dt>${T.bioL}</dt><dd>${T.bio}</dd>${m.photo==="person.svg"?`<dd><small>📷 ${T.photoNote}</small></dd>`:""}</dl>`;
  $$("[data-m]").forEach((b,k)=>b.classList.toggle("on",k===i));const t=$(`[data-m="${i}"]`),box=t.parentNode;box.scrollBy({left:t.getBoundingClientRect().left-box.getBoundingClientRect().left-box.clientWidth/2+46})};
 const tick=t=>{if(last&&!paused)el+=Math.min(t-last,100);last=t;if(el>=8000)show(i+1);$("#prog").style.width=el/80+"%";id=requestAnimationFrame(tick)};
 show(0);label();id=requestAnimationFrame(tick);cleanup.push(()=>cancelAnimationFrame(id));
 $("#tp").onclick=()=>show(i-1);$("#tn").onclick=()=>show(i+1);$("#tt").onclick=()=>{paused=!paused;label()};$$("[data-m]").forEach(b=>b.onclick=()=>show(+b.dataset.m));
 listen(window,"keydown",e=>{if(e.key==="ArrowRight")show(i+(rtl?-1:1));if(e.key==="ArrowLeft")show(i+(rtl?1:-1))})},
gal(){$$("[data-f]").forEach(b=>b.onclick=()=>{$$("[data-f]").forEach(x=>x.classList.toggle("on",x===b));$$("[data-c]").forEach(f=>f.hidden=b.dataset.f!=="all"&&f.dataset.c!==b.dataset.f)});
 $$("[data-c]").forEach(f=>f.onkeydown=e=>{if(e.key==="Enter")openBox($("img",f))})},
dash(){const upd=()=>{const v=id=>+$("#"+id).value;$$("input[type=range]").forEach(r=>$("#"+r.id+"o").textContent=r.value);
 const lb=Math.max(0,v("k0")+v("k1")+v("k2")+v("k3")-417);$("#g1").innerHTML=gauge(lb/139,`${lb} · ${pct(lb,139)}%`);
 const n=v("h0")+v("h1")+v("h2"),m=n?(4.5*v("h0")+8*v("h1")+11*v("h2"))/n:0;$("#g2").innerHTML=gauge(m/12,n?`${m.toFixed(1)} (n=${n})`:"–")};$$("input[type=range]").forEach(r=>r.oninput=upd);upd()}
};

/* lightbox */
let items=[],bi=0;const box=$("#box");
function paint(){const im=items[bi];$("img",box).src=im.src;$("img",box).alt=im.alt;$("figcaption",box).textContent=im.alt}
function openBox(im){items=$$("[data-zoom]").filter(x=>x.offsetParent);bi=items.indexOf(im);box.hidden=false;paint();$(".x",box).focus()}
const step=d=>{bi=(bi+d+items.length)%items.length;paint()};
$(".x",box).onclick=()=>box.hidden=true;$(".pv",box).onclick=()=>step(-1);$(".nx",box).onclick=()=>step(1);box.onclick=e=>{if(e.target===box)box.hidden=true};
addEventListener("keydown",e=>{if(box.hidden)return;if(e.key==="Escape")box.hidden=true;if(e.key==="ArrowRight")step(rtl?-1:1);if(e.key==="ArrowLeft")step(rtl?1:-1)});
document.addEventListener("click",e=>{const z=e.target.closest(".gal figure,[data-zoom]");if(z&&!box.contains(z))openBox(z.matches("img")?z:$("img",z))});
/* tooltip */
const tip=$("#tip");function showTip(e){const t=e.target.closest?.("[data-tip]");if(!t){tip.hidden=true;return}tip.textContent=t.dataset.tip;tip.hidden=false;const r=t.getBoundingClientRect(),x=e.clientX??r.left,y=e.clientY??r.top;tip.style.left=Math.min(x+12,innerWidth-tip.offsetWidth-8)+"px";tip.style.top=Math.max(y-40,8)+"px"}
["pointermove","pointerdown","focusin"].forEach(n=>document.addEventListener(n,showTip));addEventListener("scroll",()=>tip.hidden=true,{passive:true});

function render(){cleanup.forEach(f=>f());cleanup=[];box.hidden=true;tip.hidden=true;
 const h=location.hash.slice(1),r=ROUTES[h]||"home";T=U[lang];rtl=lang==="ar";
 document.documentElement.lang=lang;document.documentElement.dir=rtl?"rtl":"ltr";
 $("#nav").innerHTML=["beranda","artikel","tim","institusi","galeri","testimoni","dashboard"].map(k=>`<a href="#${k}" class="${ROUTES[k]===r?'on':''}">${k==="testimoni"?TS[lang].nav:T[ROUTES[k]]}</a>`).join("");
 $$("#langs button").forEach(b=>b.classList.toggle("on",b.dataset.l===lang));$("#foot").innerHTML=`<bdi>KMI Pondok Modern Tazakka · Batang · 2026</bdi>`;
 const m=$("#main");m.innerHTML=V[r]();m.style.animation="none";m.offsetHeight;m.style.animation="";after[r]?.();
 if("IntersectionObserver" in window){const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("see");$$("svg.ch",e.target).forEach(s=>s.classList.add("see"));o.unobserve(e.target)}}),{threshold:.03});$$(".rv").forEach(x=>o.observe(x));cleanup.push(()=>o.disconnect())}else $$(".rv,svg.ch").forEach(x=>x.classList.add("see"))}
$$("#langs button").forEach(b=>b.onclick=()=>{lang=b.dataset.l;store.set("lang",lang);render()});
const root=document.documentElement;const th=store.get("theme")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");root.dataset.theme=th;
$("#theme").onclick=()=>{root.dataset.theme=root.dataset.theme==="dark"?"light":"dark";store.set("theme",root.dataset.theme)};
addEventListener("hashchange",()=>{render();scrollTo({top:0,behavior:"instant"})});render();
