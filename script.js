const $=s=>document.querySelector(s),root=document.documentElement;
const say=(th,en)=>root.lang==="th"?th:en;
let timer;function toast(t){const e=$("#toast");e.textContent=t;e.hidden=false;clearTimeout(timer);timer=setTimeout(()=>e.hidden=true,6000)}
try{if(localStorage.getItem("lang")==="en")root.lang="en"}catch{}
// layout: gallery (with chip table) on top, video in its old place (runs before the slider code)
(()=>{const g=$("#gallery"),swipe=$(".swipe"),arrows=$("[data-go]").parentElement,chip=$("figure.chip"),trial=$(".trial");
const both=(th,en)=>`<span lang="th">${th}</span><span lang="en">${en}</span>`;
if(chip){chip.classList.remove("chip");g.append(chip)}
const n=g.children.length;
[...g.children].forEach((f,i)=>{const c=f.querySelector("figcaption"),t=c.firstChild;if(t.nodeType===3)t.textContent=`${i+1}/${n} · `;else c.prepend(`${i+1}/${n} · `)});
swipe.innerHTML=both(`ปัดซ้าย-ขวาเพื่อดูครบ ${n} ภาพ`,`Swipe to see all ${n} images`);
const v=document.createElement("figure");v.className="promo";
v.innerHTML=`<div class="coming">${both("<b>เวอร์ชั่นใหม่กำลังมา</b><strong>ตัวเต็มตัว</strong>","<b>The new version is coming</b><strong>Full release</strong>")}</div>`;
trial.before(v);
const top=document.createElement("section");top.className="showcase";top.append(swipe,g,arrows);$(".hero").after(top);
trial.querySelector("p").remove();
const a=trial.querySelector("a");a.removeAttribute("href");a.removeAttribute("target");a.setAttribute("aria-disabled","true");
a.innerHTML=both("ปิดอัปเดต รอดาวน์โหลดเวอร์ชั่นล่าสุดได้เลย!!!","Closed for update. The latest version is coming!!!");
const note=$("#download .notice");if(note)note.innerHTML=both("ปิดอัปเดต รอดาวน์โหลดเวอร์ชั่นล่าสุดได้เลย!!!","Closed for update. The latest version is coming!!!");
const css0=document.createElement("style");css0.textContent=`.promo{margin:16px 0;text-align:center}
.coming{aspect-ratio:20/9;display:flex;align-items:center;justify-content:center;border:4px solid transparent;border-radius:10px;background:linear-gradient(115deg,#e6191933 0 18%,transparent 18% 82%,#ff7b0033 82%) padding-box,linear-gradient(#0a0808,#0a0808) padding-box,linear-gradient(90deg,#a23cff,#e61919,#ff7b00,#a23cff) border-box;background-size:auto,auto,200% 100%;animation:edge 3s linear infinite;box-shadow:0 0 14px #a23cffaa,0 0 28px #e6191966}
@keyframes edge{to{background-position:0 0,0 0,200% 0}}@media(prefers-reduced-motion:reduce){.coming{animation:none}}
.coming span[lang]>b,.coming span[lang]>strong{display:block;font-style:italic;font-weight:900;line-height:1.3;padding:0 8px}.coming b{color:#fff;font-size:clamp(1.3rem,6.5vw,3rem)}
.coming strong{font-size:clamp(2.2rem,12vw,5.5rem);background:linear-gradient(100deg,#e61919,#ff7b00,#ffd36b,#e61919);background-size:200% auto;-webkit-background-clip:text;background-clip:text;color:transparent;animation:shine 2.5s linear infinite}
@media(prefers-reduced-motion:reduce){.coming strong{animation:none}}`;document.head.append(css0);
const css=document.createElement("style");css.textContent=`
.showcase{padding-top:12px;padding-bottom:0}
.gallery figure img{object-fit:contain}
.promo figcaption{margin-top:8px;font-weight:600}
.trial a.btn[aria-disabled]{display:block;cursor:default;background:#0a0808;border:2px solid #a23cff;box-shadow:0 0 18px #a23cff88}
.trial a.btn[aria-disabled] span{font-size:clamp(1rem,4.5vw,1.4rem);background:linear-gradient(90deg,#ff2b2b,#22d65a,#a23cff,#ff2b2b);background-size:200% auto;-webkit-background-clip:text;background-clip:text;color:transparent;animation:shine 2.5s linear infinite}
@keyframes shine{to{background-position:200% center}}
@media(prefers-reduced-motion:reduce){.trial a.btn[aria-disabled] span{animation:none}}
#funcs,#specs,#guide{padding-top:12px;padding-bottom:12px;font-size:.85rem;line-height:1.35}
#funcs h2,#specs h2,#guide h2{font-size:1.15rem;margin:0 0 8px}
#funcs table,#funcs tbody{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:4px;width:100%}
#funcs tr:first-child{display:none}
#funcs tr{display:flex;justify-content:space-between;align-items:center;gap:6px;border:1px solid #ffffff22}
#funcs th,#funcs td{border:0;padding:4px 6px}#funcs td{font-size:0;color:#22d65a}#funcs td::before{content:"✔";font-size:.9rem}
#funcs td span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
#funcs p{margin:6px 0 0}
#specs .split{gap:6px}#specs .panel{padding:8px}#specs h3{margin:0 0 4px;font-size:.95rem}#specs ul{margin:0;padding-left:16px}
#guide details{margin:4px 0}#guide summary{padding:6px 8px}#guide p,#guide ul{margin:4px 0}`;
document.head.append(css);
const d=$("#guide details[open]");if(d)d.open=false})();
$("#lang").onclick=()=>{root.lang=say("en","th");try{localStorage.setItem("lang",root.lang)}catch{}$("#result").hidden=true};
document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>{const g=$("#gallery");g.scrollBy({left:b.dataset.go*g.clientWidth,behavior:"smooth"})});
$("#order").onsubmit=e=>{
 e.preventDefault();const em=e.target.elements.e;if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em.value.trim())){em.setAttribute("aria-invalid","true");em.focus();toast(say("อีเมลไม่ถูกต้อง กรุณาตรวจสอบอีกครั้ง","Invalid email address. Please check it."));return}em.removeAttribute("aria-invalid");const f=new FormData(e.target),s=say("สั่งซื้อคีย์ MUNHOM ECU","MUNHOM ECU key order");
 const m=`${s}\n${say("ชื่อ","Name")}: ${f.get("n")}\n${say("อีเมลรับคีย์","Email for key")}: ${f.get("e")}\n${say("รุ่นรถ","Motorcycle")}: ${f.get("m")}\nDevice ID: ${f.get("d")}\n${say("รุ่นแอป","Edition")}: ${f.get("p")}`;
 $("#msg").value=m;$("#result").hidden=false;$("#mail").href=`mailto:uzumymw541@gmail.com?subject=${encodeURIComponent(s)}&body=${encodeURIComponent(m)}`;
 toast(say("ยังไม่ได้ส่ง กรุณากดปุ่มด้านล่างเพื่อส่งให้แอดมิน","Not sent yet. Send it with the buttons below."))};
$("#copy").onclick=async()=>{try{await navigator.clipboard.writeText($("#msg").value);toast(say("คัดลอกแล้ว","Copied"))}catch{$("#msg").select();toast(say("กดค้างเพื่อคัดลอก","Press and hold to copy"))}};
document.querySelectorAll("[data-line]").forEach(el=>el.addEventListener("click",e=>{e.preventDefault();$("#linebox").showModal()}));
document.querySelectorAll(".zoom").forEach(b=>b.onclick=()=>{const i=b.querySelector("img"),z=$("#zoombox img");z.src=i.src;z.alt=i.alt;$("#zoombox").showModal()});
document.querySelectorAll("[data-close]").forEach(b=>b.onclick=()=>b.closest("dialog").close());
$("#linebox").addEventListener("click",e=>{if(e.target===e.currentTarget)e.currentTarget.close()});
$("#trackform").onsubmit=e=>{e.preventDefault();const n=new FormData(e.target).get("track").replace(/[^A-Za-z0-9]/g,"");if(!n){toast(say("กรุณากรอกเลขพัสดุ","Enter a tracking number"));return}window.open("https://th.kex-express.com/th/track/?track="+encodeURIComponent(n),"_blank","noopener")};
// auto-slide every 3.5 s; waits while touched, hovered, zoomed or off screen
(()=>{const g=$("#gallery");let hold=false,seen=false,until=0;
const wait=()=>{until=Date.now()+5000};
g.addEventListener("pointerdown",()=>{hold=true});
["pointerup","pointercancel","touchend"].forEach(t=>addEventListener(t,()=>{if(hold){hold=false;wait()}}));
g.addEventListener("touchstart",()=>{hold=true},{passive:true});
g.addEventListener("wheel",wait,{passive:true});
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",wait));
new IntersectionObserver(e=>{seen=e[0].isIntersecting}).observe(g);
setInterval(()=>{if(hold||!seen||document.hidden||document.querySelector("dialog[open]")||Date.now()<until)return;
const w=g.clientWidth+16,n=g.children.length,i=Math.round(g.scrollLeft/w);
g.scrollTo({left:((i+1)%n)*w,behavior:"smooth"})},3500)})();
// falling snow
(()=>{if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
const c=document.createElement("canvas");c.id="snow";c.setAttribute("aria-hidden","true");document.body.append(c);
const x=c.getContext("2d");let W,H,F=[],last=0;
const make=y=>({x:Math.random()*W,y,r:1+Math.random()*2.5,v:25+Math.random()*45,p:Math.random()*6});
const size=()=>{const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);F=Array.from({length:Math.min(120,Math.round(W/6))},()=>make(Math.random()*H))};
size();let w=innerWidth;addEventListener("resize",()=>{if(innerWidth!==w){w=innerWidth;size()}});
const tick=t=>{const dt=Math.min(.05,(t-last)/1000);last=t;x.clearRect(0,0,W,H);x.fillStyle="rgba(255,255,255,.85)";
for(const f of F){f.y+=f.v*dt;f.x+=Math.sin(t/900+f.p)*.35;if(f.y>H+4)Object.assign(f,make(-4));x.beginPath();x.arc(f.x,f.y,f.r,0,7);x.fill()}
requestAnimationFrame(tick)};requestAnimationFrame(tick)})();

document.querySelectorAll("[data-open]").forEach(b=>b.addEventListener("click",e=>{e.preventDefault();$("#"+b.dataset.open).showModal()}));

// Product catalogue: products appear only after a category is chosen
(()=>{const box=$('#catalog'),buttons=[...box.querySelectorAll('[data-filter]')],items=[...box.querySelectorAll('article[data-category]')],pick=box.querySelector('.pick');
const show=f=>{buttons.forEach(b=>{const on=b.dataset.filter===f;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on))});
items.forEach(a=>{a.hidden=!f||(f!=='all'&&!a.dataset.category.split(' ').includes(f))});pick.hidden=!!f;box.scrollTop=0};
buttons.forEach(b=>b.addEventListener('click',()=>show(b.dataset.filter)));box.addEventListener('close',()=>show(''));show('')})();

// Show the product name instead of a broken image until the file exists
document.querySelectorAll('img[data-fallback]').forEach(i=>{const hide=()=>{i.hidden=true};i.addEventListener('error',hide);if(i.complete&&!i.naturalWidth&&i.loading!=='lazy')hide()});

// Customer hub tabs: keep the original forms and actions intact
(()=>{const tabs=[...document.querySelectorAll('.hub-tab')],panels=[...document.querySelectorAll('.hub-panel')];
tabs.forEach(tab=>tab.addEventListener('click',()=>{const id=tab.dataset.tab;tabs.forEach(t=>{const active=t===tab;t.classList.toggle('active',active);t.setAttribute('aria-selected',String(active))});panels.forEach(panel=>{const active=panel.id===id;panel.hidden=!active;panel.classList.toggle('active',active)})}))})();

// 30-minute release countdown: one shared end time (Thai time), so a refresh does not restart it
(()=>{const end=Date.parse("2026-12-27T17:00:00+07:00"),before=$("#software-suite");if(!before)return;
const both=(th,en)=>`<span lang="th">${th}</span><span lang="en">${en}</span>`;
const box=document.createElement("div");box.className="count";
box.innerHTML=`<p></p><strong role="timer"></strong>`;before.before(box);
const css=document.createElement("style");css.textContent=`.count{margin:16px;padding:14px;text-align:center;border:3px solid #e61919;border-radius:12px;background:#0a0808;box-shadow:0 0 22px #e6191988}
.trial a.btn.go{display:block;width:max-content;max-width:90%;margin:8px auto;padding:10px 22px;font-weight:800;color:#fff;border-radius:8px;border:2px solid transparent;background:linear-gradient(110deg,#e61919 35%,#ffd36b 50%,#ff7b00 65%) padding-box,repeating-conic-gradient(#fff 0 25%,#000 0 50%) 0 0/10px 10px border-box;background-size:250% 100%,10px 10px;text-shadow:0 1px 3px #000;animation:race 1.6s linear infinite,glow .8s ease-in-out infinite alternate}
@keyframes race{from{background-position:150% 0,0 0}to{background-position:-100% 0,20px 0}}@keyframes glow{from{box-shadow:0 0 6px #e61919}to{box-shadow:0 0 20px #ff7b00}}
@media(prefers-reduced-motion:reduce){.trial a.btn.go{animation:none}}
.count p{margin:0;font-weight:700;font-size:1.1rem}.count strong{display:block;color:#ff2b2b;font-size:clamp(3.5rem,22vw,8rem);line-height:1.1;font-variant-numeric:tabular-nums;text-shadow:0 0 18px #e61919}`;document.head.append(css);
const label=box.querySelector("p"),num=box.querySelector("strong");let done=null;
const tick=()=>{const left=Math.max(0,Math.ceil((end-Date.now())/1000));
num.textContent=String(Math.floor(left/60)).padStart(2,"0")+":"+String(left%60).padStart(2,"0");
if(done!==!left){done=!left;label.innerHTML=left?both("นับถอยหลังปล่อยดาวน์โหลด พร้อมให้ทดสอบ","Countdown to the test download release"):both("ครบเวลาแล้ว รอลิงก์ดาวน์โหลดสักครู่","Time is up. The download link is coming shortly.")}
if(!left){clearInterval(id);release()}};
function release(){box.remove();const a=$(".trial a.btn");if(!a)return;
a.href="https://drive.google.com/drive/folders/1IvJRad2OG_QoB5QN108BU_0V-KjLlEZL";a.target="_blank";a.rel="noopener";a.removeAttribute("aria-disabled");a.classList.add("go");
a.innerHTML=both("🏁 ดาวน์โหลด ทดลองใช้ฟรี 7 วัน 🏁","🏁 Download the 7-day free trial 🏁");
const note=$("#download .notice");if(note)note.innerHTML=both("เปิดให้ดาวน์โหลดแล้ว ทดลองใช้ฟรี 7 วัน","Download is open. Try it free for 7 days.")}
let id;id=setInterval(tick,1000);tick()})();

// packages: drop SET 1 and SET 2, move the wireless box into the software row, tag it as pre-order gear
(()=>{const grid=$("#software-suite .sw-grid"),sec=$("#packages"),card=sec&&sec.querySelector("article.feat-product");if(!grid||!card)return;
card.classList.add("sw-card","preorder");
const tag=document.createElement("span");tag.className="corner";tag.innerHTML='<span lang="th">พรีออเดอร์อุปกรณ์</span><span lang="en">Pre-order gear</span>';
card.prepend(tag);grid.append(card);sec.remove();
const css=document.createElement("style");css.textContent=`#software-suite .sw-grid{display:flex;gap:12px;overflow-x:auto;align-items:stretch;scroll-snap-type:x mandatory;padding-bottom:8px}
#software-suite .sw-grid>article{flex:1 0 clamp(230px,23%,320px);min-width:0;scroll-snap-align:start}
.preorder{position:relative}.preorder .corner{position:absolute;top:0;right:0;z-index:2;background:linear-gradient(90deg,#e61919,#ff7b00);color:#fff;font-weight:700;font-size:.85rem;padding:5px 10px;border-radius:0 8px 0 10px;pointer-events:none}
.preorder .zoom img{width:100%;height:auto;aspect-ratio:4/3;object-fit:contain}`;document.head.append(css)})();

// app guide: move it out of the app-info popup, in place of the 8 feature items
(()=>{const guide=$("#guide"),feat=$("#features .feat");if(!guide||!feat)return;
feat.replaceWith(guide);
const css=document.createElement("style");css.textContent=`#features #guide{max-width:760px;margin:12px auto;padding:14px;border:2px solid #ff7b00;border-radius:14px;background:#0a0808e6;box-shadow:0 0 18px #e6191966;display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:8px;align-items:start;font-size:.9rem;line-height:1.5}
#features #guide h2{grid-column:1/-1;text-align:center;font-size:1.2rem;margin:0}
#features #guide details{margin:0;border-radius:8px}#features #guide details[open]{grid-column:1/-1}
#features #guide summary{padding:10px 12px;font-weight:700;cursor:pointer}
#guide h2 span,#guide summary span{background:linear-gradient(100deg,#fff 40%,#ffd36b 48%,#ff2b2b 52%,#fff 60%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:run 2.8s linear infinite}
@keyframes run{from{background-position:100% 0}to{background-position:-66% 0}}
@media(prefers-reduced-motion:reduce){#guide h2 span,#guide summary span{animation:none}}
#funcs table{display:block}#funcs tbody{width:100%}`;
document.head.append(css)})();

// no title or intro above the guide
document.querySelectorAll("#features>h2,#features>p:first-of-type").forEach(e=>e.remove());

// small card for the external XDF Utils tool, beside the pre-order section
(()=>{const sec=$("#products");if(!sec)return;
const both=(th,en)=>`<span lang="th">${th}</span><span lang="en">${en}</span>`;
const a=document.createElement("a");a.className="xdfbox";a.href="https://xdf-utils.com/";a.target="_blank";a.rel="noopener noreferrer";
a.innerHTML=`<strong>🔓 XDF Utils</strong>${both("ปลดรหัสแก้ไขไฟล์ XDF ออนไลน์","Unlock XDF edit passwords online")}<small>${both("เว็บภายนอก · ใช้กับไฟล์ของคุณเองหรือที่ได้รับอนุญาตเท่านั้น","External site · only for files you own or may unlock")}</small><em>${both("เปิดหน้าต่าง ↗","Open window ↗")}</em>`;
a.onclick=e=>{if(matchMedia("(min-width:700px) and (pointer:fine)").matches){e.preventDefault();const w=open(a.href,"xdfutils","popup,width=460,height=720");if(w)w.opener=null;else location.href=a.href}};
sec.append(a);sec.classList.add("has-xdf");
const css=document.createElement("style");css.textContent=`#products.has-xdf{display:grid;grid-template-columns:1fr minmax(130px,200px);gap:8px 12px;align-items:center}
#products.has-xdf>h2,#products.has-xdf>p{grid-column:1;min-width:0}
.xdfbox{grid-column:2;grid-row:1/span 2;display:flex;flex-direction:column;gap:4px;text-align:center;padding:10px;border:2px solid #2fa8ff;border-radius:10px;background:#0a0808;color:#fff;text-decoration:none;font-size:.85rem;box-shadow:0 0 14px #2fa8ff66}
.xdfbox strong{font-size:1rem;color:#2fa8ff}.xdfbox small{opacity:.75;font-size:.7rem}.xdfbox em{font-style:normal;font-weight:700;background:#e61919;border-radius:6px;padding:5px}`;
document.head.append(css)})();

// contacts: LINE removed everywhere, its buttons become email buttons (Facebook stays)
(()=>{const mail="mailto:uzumymw541@gmail.com";
document.querySelectorAll("a,button").forEach(el=>{if(el.closest("#linebox"))return;
const isLine=el.matches('[data-line],[data-open="linebox"],a[href*="line.me"],a[href*="lin.ee"]')||/\bLINE\b|ไลน์/.test(el.textContent);if(!isLine)return;
const near=el.parentElement;
if([...near.querySelectorAll('a[href^="mailto:"]')].some(x=>x!==el)){el.remove();return}
const a=document.createElement("a");a.className=el.className;a.href=mail;a.innerHTML='<span lang="th">อีเมล</span><span lang="en">Email</span>';el.replaceWith(a)});
document.querySelectorAll('#linebox,img[src*="line-qr"]').forEach(e=>e.remove())})();

// contact channels: LINE removed everywhere, Facebook and email stay
(()=>{const word=/(?<![-A-Za-z])LINE(?![A-Za-z])/;
document.querySelectorAll('[data-line],a[href*="line.me"],a[href*="lin.ee"],#linebox,img[src*="line-qr"]').forEach(e=>e.remove());
document.querySelectorAll("a,button").forEach(e=>{if(word.test(e.textContent)&&!/Facebook/i.test(e.textContent))e.remove()});
const walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let t;
while((t=walk.nextNode())){if(t.parentElement.closest("script,style")||!word.test(t.data))continue;
t.data=t.data.replace(/\s*(หรือ|และ|\/|,|·|\||or|and|&)\s*(ทาง|ผ่าน)?\s*LINE(?![A-Za-z])/g,"").replace(/(?<![-A-Za-z])LINE(?![A-Za-z])\s*(หรือ|และ|\/|,|·|\||or|and|&)\s*/g,"")}
const css=document.createElement("style");css.textContent=`#software-suite article a[href*="facebook"]{flex:1 0 100%;grid-column:1/-1;text-align:center}`;document.head.append(css)})();

// what's new in v5.14.0
(()=>{const before=$("#software-suite");if(!before)return;
const both=(th,en)=>`<span lang="th">${th}</span><span lang="en">${en}</span>`;
const items=[["เชื่อมต่อได้ 3 ทาง: USB OTG, Bluetooth, Wi-Fi มีสวิตช์เปิด/ปิดแยกกัน ใช้ทีละทาง","Three connections: USB OTG, Bluetooth, Wi-Fi, each with its own switch, used one at a time"],
["หน้าจูนน้ำมันและองศาจุดระเบิด เปิดไฟล์ .bin คู่กับ .xdf ได้","Fuel and ignition tuning screens open a .bin file together with an .xdf"],
["กดค้าง 1 วินาที เครื่องสั่น แล้วลากคลุมช่องตัวเลขได้","Hold for 1 second until it vibrates, then drag to select cells"],
["มีฐานข้อมูล .xdf ในแอป 11 ชุด: K2TG, K60S, K03 (H01, T61), K1T, K20, K2J, K87, KYJ, KZZ, K2SF (Click160)","11 built-in .xdf definitions: K2TG, K60S, K03 (H01, T61), K1T, K20, K2J, K87, KYJ, KZZ, K2SF (Click160)"],
["ถ้า .xdf ไม่ตรงกับ .bin แอปจะเตือนและล็อกการแก้ค่า","If the .xdf does not match the .bin, the app warns you and locks editing"],
["ระบบเข้าโหมดกู้การอัดไฟล์ (Recovery Flash) เมื่อสายหรือสัญญาณหลุดกลางคัน","Enters Recovery Flash mode if the cable or signal drops mid-write"],
["ปรับความเสถียรการเชื่อมต่อ Bluetooth Classic และ BLE","More stable Bluetooth Classic and BLE connections"]];
const sec=document.createElement("section");sec.className="news";
sec.innerHTML=`<h2>${both("มีอะไรใหม่ v5.14.0","What’s new in v5.14.0")}</h2><p>${both("MUNHOM Android · 28 ธ.ค. 2026 · v5.9 – v5.14","MUNHOM Android · 28 Dec 2026 · v5.9 – v5.14")}</p><ul>${items.map(i=>`<li>${both(i[0],i[1])}</li>`).join("")}</ul>`;
before.before(sec);
const css=document.createElement("style");css.textContent=`.news{max-width:760px;margin:16px auto;padding:14px;border:2px solid #a23cff;border-radius:12px;background:#0a0808e6;box-shadow:0 0 16px #e6191966}
.news h2{margin:0;font-size:1.3rem;color:#ff7b00}.news p{margin:4px 0 8px;font-size:.8rem;opacity:.75}.news ul{margin:0;padding-left:18px;line-height:1.6;font-size:.92rem}`;document.head.append(css)})();

// new full-version slides replace every old slide
(()=>{const g=$("#gallery"),swipe=$(".swipe");if(!g)return;
const both=(th,en)=>`<span lang="th">${th}</span><span lang="en">${en}</span>`;
const caps=[["หน้าปัดเรือนไมล์ดิจิทัล","Digital dashboard"],["ตารางน้ำมัน 3D","3D fuel map"],["องศาจุดระเบิด 3D","3D ignition map"],["AFR เป้าหมาย 3D","3D target AFR"],["กราฟ 3D เต็มจอ","Full-screen 3D graph"],["กราฟเส้น 2D","2D line graph"],["ตารางค่าตัวใหญ่ อ่านง่าย","Large, readable table"],["จับเวลาอัตราเร่ง","Acceleration timer"],["อ่านและลบโค้ด DTC","Read and clear DTCs"],["เทสอุปกรณ์และรีเซ็ต","Actuator test and reset"],["Virtual Dyno และการเชื่อมต่อ","Virtual Dyno and connection"]];
const shots=["Screenshot_2026-12-28-14-45-07-63_9dde5e71932cfadb392078f30bbf8f69.jpg", "Screenshot_2026-12-28-14-47-18-38_9dde5e71932cfadb392078f30bbf8f69.jpg", "Screenshot_2026-12-28-14-47-25-54_9dde5e71932cfadb392078f30bbf8f69.jpg", "Screenshot_2026-12-28-14-46-59-92_9dde5e71932cfadb392078f30bbf8f69.jpg", "Screenshot_2026-12-28-14-47-45-53_9dde5e71932cfadb392078f30bbf8f69.jpg", "Screenshot_2026-12-28-14-47-52-92_9dde5e71932cfadb392078f30bbf8f69.jpg", "Screenshot_2026-12-28-14-48-10-95_9dde5e71932cfadb392078f30bbf8f69.jpg", "Screenshot_2026-12-28-14-45-19-16_9dde5e71932cfadb392078f30bbf8f69.jpg", "Screenshot_2026-12-28-14-45-30-94_9dde5e71932cfadb392078f30bbf8f69.jpg", "Screenshot_2026-12-28-14-48-26-45_9dde5e71932cfadb392078f30bbf8f69.jpg", "Screenshot_2026-12-28-14-48-41-26_9dde5e71932cfadb392078f30bbf8f69.jpg"];
g.innerHTML=caps.map((c,i)=>`<figure><img src="${shots[i]}" alt="${c[1]}" loading="lazy" width="1400" height="630" style="width:100%;height:auto;cursor:zoom-in"><figcaption>${i+1}/${caps.length} · ${both(c[0],c[1])}</figcaption></figure>`).join("");
g.querySelectorAll("img").forEach(i=>i.onclick=()=>{const z=$("#zoombox img");z.src=i.src;z.alt=i.alt;$("#zoombox").showModal()});
if(swipe)swipe.innerHTML=both(`ปัดซ้าย-ขวาเพื่อดูครบ ${caps.length} ภาพ`,`Swipe to see all ${caps.length} images`)})();

// download paused: big flaming button, no links to the download folders
(()=>{const both=(th,en)=>`<span lang="th">${th}</span><span lang="en">${en}</span>`;
const msg=both("กำลังรอให้ CEO ตื่นก่อน<br>เดี๋ยวจะมาเปิดให้ดาวน์โหลดได้นะค่ะ!!!!","Waiting for the CEO to wake up<br>Downloads will open soon!!!!");
document.querySelectorAll('a[href*="drive.google.com/drive/folders"]').forEach(a=>{a.removeAttribute("href");a.setAttribute("aria-disabled","true")});
const a=$(".trial a.btn");if(a){a.className="btn fire";a.innerHTML="🔥 "+msg+" 🔥"}
const note=$("#download .notice");if(note)note.innerHTML=msg;
const css=document.createElement("style");css.textContent=`.trial a.btn.fire{display:block;margin:10px 0;padding:22px 10px;text-align:center;cursor:default;font-size:clamp(1.3rem,6vw,2.4rem);font-weight:900;font-style:italic;line-height:1.5;color:#fff;border:3px solid #ff7b00;border-radius:12px;background:linear-gradient(0deg,#ff2b00,#e61919 30%,#3a0500 75%,#0a0808);background-size:100% 160%;text-shadow:0 0 4px #fff,0 -3px 8px #ffd000,0 -8px 16px #ff7b00,0 -14px 28px #e61919;animation:fire .7s ease-in-out infinite alternate}
@keyframes fire{from{background-position:0 100%;box-shadow:0 -4px 14px #ff7b00,0 0 26px #e61919}to{background-position:0 55%;box-shadow:0 -12px 30px #ffd000,0 0 44px #ff2b00}}
@media(prefers-reduced-motion:reduce){.trial a.btn.fire{animation:none}}`;document.head.append(css)})();

// free edition button replaces the flaming "waiting" button
(()=>{const url="https://drive.google.com/drive/folders/1_K7JPj7UiVFfVS-7eb3q_lv2P0DeA0ha";
const both=(th,en)=>`<span lang="th">${th}</span><span lang="en">${en}</span>`;
const a=$(".trial a.btn");if(!a)return;
a.className="btn freebtn";a.href=url;a.target="_blank";a.rel="noopener";a.removeAttribute("aria-disabled");
a.innerHTML=`<small>${both("เวอร์ชั่นใช้ฟรี · กดเพื่อดาวน์โหลด","Free edition · tap to download")}</small><b>MUNHOM_PRO_MAX_FREE</b>`;
const note=$("#download .notice");if(note){const l=a.cloneNode(true);note.replaceChildren(l)}
const css=document.createElement("style");css.textContent=`a.btn.freebtn{position:relative;overflow:hidden;display:block;width:max-content;max-width:100%;margin:10px auto;padding:12px 26px;text-align:center;border:3px solid transparent;border-radius:12px;color:#fff;background:linear-gradient(#12081a,#12081a) padding-box,linear-gradient(90deg,#a23cff,#e61919,#ff7b00,#a23cff) border-box;background-size:auto,200% 100%;animation:freeedge 2.5s linear infinite;box-shadow:0 0 16px #a23cffaa,0 0 30px #e6191955}
a.btn.freebtn small{display:block;font-size:.8rem;margin-bottom:2px}
a.btn.freebtn b{display:block;font-size:clamp(1rem,5.2vw,1.7rem);font-weight:900;font-style:italic;background:linear-gradient(90deg,#c77dff,#ff3b3b,#ff9a2b,#c77dff);background-size:200% auto;-webkit-background-clip:text;background-clip:text;color:transparent;animation:shine 2.5s linear infinite}
a.btn.freebtn::after{content:"";position:absolute;top:0;bottom:0;width:40px;left:-60px;transform:skewX(-20deg);background:#ffffff44;animation:sweep 2.8s ease-in-out infinite;pointer-events:none}
@keyframes freeedge{to{background-position:0 0,200% 0}}@keyframes sweep{60%,100%{left:120%}}
@media(prefers-reduced-motion:reduce){a.btn.freebtn,a.btn.freebtn b,a.btn.freebtn::after{animation:none}}`;document.head.append(css)})();

// only one download button stays on the site: the free edition under the banner
(()=>{const keep=$(".trial a.freebtn");if(!keep)return;
keep.closest(".trial").id="get-free";
const tab=$('.hub-tab[data-tab="download"]'),panel=$("#download");
if(panel){const next=[...document.querySelectorAll(".hub-tab")].find(t=>t!==tab);if(next)next.click();panel.remove()}
if(tab)tab.remove();
document.querySelectorAll("a,button").forEach(e=>{if(e===keep||e.closest("header,nav"))return;
if(e.matches('[aria-disabled],a[href*="drive.google.com"],a[href$=".apk"]')||(/ดาวน์โหลด|MUNHOM_PRO_MAX_/.test(e.textContent)&&e.matches(".btn,[href='#download']")))e.remove()});
document.querySelectorAll('a[href="#download"]').forEach(a=>a.href="#get-free");
const p=document.createElement("p");p.className="unlock";
p.innerHTML='<span lang="th">ต้องการตัวปลดล็อกทุกฟังก์ชัน? สั่งซื้อแล้วทางร้านจะส่งให้พร้อมไฟล์ APK ติดต่อทาง <a href="https://www.facebook.com/share/1AMzshgyHZ/" target="_blank" rel="noopener">Facebook</a> หรือ <a href="mailto:uzumymw541@gmail.com">อีเมล</a></span><span lang="en">Want every function unlocked? Order it and we will send it with the APK. Contact us on <a href="https://www.facebook.com/share/1AMzshgyHZ/" target="_blank" rel="noopener">Facebook</a> or by <a href="mailto:uzumymw541@gmail.com">email</a>.</span>';
keep.after(p);
const css=document.createElement("style");css.textContent=`.unlock{max-width:560px;margin:8px auto;text-align:center;font-size:.9rem}.unlock a{color:#ff9a2b;font-weight:700}`;document.head.append(css)})();

// show every screenshot of the full version (all 22 files already in the repo)
(()=>{const g=$("#gallery"),swipe=$(".swipe");if(!g)return;
const both=(th,en)=>`<span lang="th">${th}</span><span lang="en">${en}</span>`;
const list=`45-02-30|จับคู่ไฟล์ XDF|XDF matching
45-07-63|หน้าปัดดิจิทัล|Digital dashboard
45-12-36|ค่าเซ็นเซอร์สด|Live sensor data
45-16-19|ค่าสูงสุด|Peak hold
45-19-16|จับเวลาอัตราเร่ง|Acceleration timer
45-30-94|อ่านโค้ด DTC|DTC scan
45-53-28|ตารางเรียลไทม์ 8×6|Real-time 8×6 table
46-32-53|ตารางเรียลไทม์เต็มจอ|Full-screen real-time table
46-38-79|ข้อมูลดิบและบันทึก CSV|Raw data and CSV log
46-59-92|AFR เป้าหมาย 3D|3D target AFR
47-18-38|ตารางน้ำมัน 3D|3D fuel map
47-25-54|องศาจุดระเบิด 3D|3D ignition map
47-30-77|ตารางค่าเต็มจอ|Full-screen table
47-39-81|กราฟ 3D|3D graph
47-45-53|กราฟ 3D เต็มจอ|Full-screen 3D graph
47-52-92|กราฟเส้น 2D|2D line graph
48-10-95|ตารางตัวใหญ่ อ่านง่าย|Large, readable table
48-26-45|เทสอุปกรณ์และรีเซ็ต|Actuator test and reset
48-30-26|Virtual Dyno|Virtual Dyno
48-41-26|จัดการการเชื่อมต่อ|Connection panel
48-46-20|ตั้งค่าหน้าจอ|Display settings
50-17-51|คลังไฟล์ .bin / .xdf|.bin / .xdf library`.split("\n").map(l=>l.split("|"));
g.innerHTML=list.map(([t,th,en],i)=>`<figure><img src="Screenshot_2026-12-28-14-${t}_9dde5e71932cfadb392078f30bbf8f69.jpg" alt="${en}" loading="lazy" width="1400" height="630" style="width:100%;height:auto;cursor:zoom-in"><figcaption>${i+1}/${list.length} · ${both(th,en)}</figcaption></figure>`).join("");
g.querySelectorAll("img").forEach(i=>i.onclick=()=>{const z=$("#zoombox img");z.src=i.src;z.alt=i.alt;$("#zoombox").showModal()});
if(swipe)swipe.innerHTML=both(`ปัดซ้าย-ขวาเพื่อดูครบ ${list.length} ภาพ`,`Swipe to see all ${list.length} images`)})();

// clean up: remove the guide box and the "coming soon" banner, pull the download button up
(()=>{$("#guide")?.remove();$("figure.promo")?.remove();
const f=$("#features");if(f&&!f.textContent.trim()&&!f.querySelector("img,video,a,button"))f.classList.add("empty");
const css=document.createElement("style");css.textContent=`#features.empty{padding:0;margin:0;min-height:0;border:0}
.showcase{padding-bottom:0;margin-bottom:0}#get-free{padding-top:8px;margin-top:0}#get-free>p:empty{display:none}`;document.head.append(css)})();

// XDF unlock link: move it under the download area and point it at the workspace page
(()=>{const box=$(".xdfbox"),trial=$("#get-free");if(!box||!trial)return;
box.href="https://xdf-utils.com/workspace";box.classList.add("wide");
box.closest("#products")?.classList.remove("has-xdf");trial.after(box);
const css=document.createElement("style");css.textContent=`.xdfbox.wide{max-width:560px;margin:12px auto}`;document.head.append(css)})();

// promo video after the 22-photo slider, before the free-download button
(()=>{const g=$("#gallery"),trial=$("#get-free");if(!g||!trial)return;
const both=(th,en)=>`<span lang="th">${th}</span><span lang="en">${en}</span>`;
const v=document.createElement("figure");v.className="promo2";
v.innerHTML=`<video autoplay muted loop playsinline controls preload="metadata" src="promo2.mp4"></video><figcaption>${both("คลิปตัวอย่างการใช้งาน","Demo clip")}</figcaption>`;
v.querySelector("video").onerror=()=>{v.hidden=true};
trial.before(v);
const css=document.createElement("style");css.textContent=`.promo2{margin:16px;text-align:center}.promo2 video{width:100%;max-width:760px;height:auto;border-radius:8px}.promo2 figcaption{margin-top:6px;font-weight:600}`;document.head.append(css)})();

// new wireless bundle section: remove old wireless-box/cable promo, add 6,900-baht combo + comparison + solo box
(()=>{document.querySelector("#software-suite .preorder")?.remove();
document.querySelector("#software-suite .sw-grid")?.querySelectorAll('img[src*="wireless-kline-pro"],img[alt*="K-LINE"],img[alt*="K-Line"]').forEach(img=>img.closest("article,figure")?.remove());
const after=$("#software-suite");if(!after)return;
const both=(th,en)=>`<span lang="th">${th}</span><span lang="en">${en}</span>`;
const fb="https://www.facebook.com/share/1AMzshgyHZ/",mail="mailto:uzumymw541@gmail.com";
const order=label=>`<a class="btn ord" href="${fb}" target="_blank" rel="noopener">Facebook</a><a class="btn ord" href="${mail}">${both("อีเมล","Email")}</a>`;
const sec=document.createElement("section");sec.id="wireless-bundle";
sec.innerHTML=`
<h2>${both("ชุดคู่หูจูนไร้สายเต็มระบบ","Full wireless tuning bundle")}</h2>
<p class="tag">${both("Software + Hardware Bundle · MUNHOM ECU TUNER PRO MAX × MUNHOM Wireless K-Line Pro","Software + Hardware Bundle · MUNHOM ECU TUNER PRO MAX × MUNHOM Wireless K-Line Pro")}</p>
<figure class="wb-banner"><img src="bundle-promo2.webp" alt="MUNHOM wireless tuning bundle, 6,900 baht" loading="lazy"></figure>
<ul class="wb-points">
<li>${both("Bluetooth 5.3 เชื่อมต่อไว สัญญาณเดียว","Bluetooth 5.3, fast single-channel sync")}</li>
<li>${both("ปลั๊กตรงรุ่น Honda 4-PIN DLC เสียบใช้งานได้ทันที","Honda 4-PIN DLC plug, plug and play")}</li>
<li>${both("แบตเตอรี่ 800mAh ในตัว แจ้งเตือน % แบตบนหน้าจอมือถือ","Built-in 800mAh battery, shows % on your phone")}</li>
<li>${both("อัดไฟล์ไร้สายความเร็วสูง 5–20 วินาที (Turbo Flash)","Fast wireless flashing, 5–20 seconds (Turbo Flash)")}</li>
</ul>
<p class="wb-price">${both("ราคาโปรโมชันชุดคู่ ","Bundle price ")}<strong>6,900 ${both("บาท (ตลอดชีพ)","baht (lifetime)")}</strong></p>
<div class="wb-cta">${order()}</div>
<figure class="wb-compare"><img src="compare-3900-6900.webp" alt="Compare 3,900 baht software only vs 6,900 baht bundle" loading="lazy"></figure>
<article class="wb-solo">
<figure><img src="solo-promo.webp" alt="MUNHOM Wireless K-Line Pro, Honda 4-PIN, Bluetooth 5.3" loading="lazy"></figure>
<div><h3>${both("กล่องจูนไร้สายเดี่ยว","Standalone wireless box")}</h3>
<p>MUNHOM Wireless K-Line Pro</p>
<ul>
<li>${both("Bluetooth 5.3","Bluetooth 5.3")}</li>
<li>${both("ปลั๊ก Honda 4-PIN","Honda 4-PIN plug")}</li>
<li>${both("แบต 800mAh แจ้ง % บนมือถือ","800mAh battery, shows % on phone")}</li>
<li>${both("อัดไฟ 5–20 วินาที","Flashing in 5–20 seconds")}</li>
</ul>
<div class="wb-cta">${order()}</div></div>
</article>`;
after.after(sec);
const css=document.createElement("style");css.textContent=`
#wireless-bundle{max-width:900px;margin:24px auto;padding:0 12px}
#wireless-bundle h2{color:#ff7b00;font-size:1.3rem;margin:0 0 2px;text-align:center}
#wireless-bundle .tag{text-align:center;font-size:.8rem;opacity:.8;margin:0 0 10px}
#wireless-bundle img{width:100%;height:auto;border-radius:10px;display:block}
#wireless-bundle .wb-banner{margin:0 0 10px;box-shadow:0 0 18px #e6191966}
#wireless-bundle .wb-points{list-style:none;margin:0 0 10px;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:6px;font-size:.88rem}
#wireless-bundle .wb-points li{border:1px solid #ffffff22;border-radius:8px;padding:8px 10px;background:#0a0808}
#wireless-bundle .wb-price{text-align:center;font-size:1rem;margin:4px 0}
#wireless-bundle .wb-price strong{color:#ffd36b;font-size:1.3rem}
#wireless-bundle .wb-cta{display:flex;gap:10px;justify-content:center;margin:8px 0 18px;flex-wrap:wrap}
#wireless-bundle .btn.ord{padding:8px 20px;border-radius:8px;font-weight:700;text-decoration:none;color:#fff}
#wireless-bundle .btn.ord:first-child{background:#1877f2}#wireless-bundle .btn.ord:last-child{background:#22a559}
#wireless-bundle .wb-compare{margin:0 0 22px}
#wireless-bundle .wb-solo{display:grid;grid-template-columns:minmax(180px,300px) 1fr;gap:16px;align-items:center;border-top:1px solid #ffffff22;padding-top:18px}
#wireless-bundle .wb-solo h3{margin:0 0 2px;font-size:1.05rem}
#wireless-bundle .wb-solo p{margin:0 0 6px;opacity:.8;font-size:.85rem}
#wireless-bundle .wb-solo ul{margin:0 0 10px;padding-left:18px;font-size:.88rem;line-height:1.5}
@media(max-width:560px){#wireless-bundle .wb-solo{grid-template-columns:1fr}}`;
document.head.append(css)})();

// remove the BIN Editor Pro product card
document.querySelectorAll("#software-suite .sw-grid>*").forEach(c=>{if(/BIN EDITOR PRO/i.test((c.querySelector("h3,h4")||c).textContent)&&!/TUNER PRO MAX/i.test((c.querySelector("h3,h4")||c).textContent))c.remove()});

// turn the comparison image into a swiper (more slides are added below), and swap the note for a feature highlight list
(()=>{const img=$("#wireless-bundle .wb-compare img");if(!img)return;
const fig=img.closest("figure");
fig.outerHTML=`<div class="wb-swipe"><div class="wb-track">
<figure><img src="compare-3900-6900.webp" alt="Compare 3,900 baht software only vs 6,900 baht bundle" loading="lazy"></figure>
</div><div class="wb-dots"><span></span></div></div>`;
const track=$("#wireless-bundle .wb-track"),dots=[...document.querySelectorAll("#wireless-bundle .wb-dots span")];
track.addEventListener("scroll",()=>{const i=Math.round(track.scrollLeft/track.clientWidth);document.querySelectorAll("#wireless-bundle .wb-dots span").forEach((d,n)=>d.classList.toggle("on",n===i))},{passive:true});
dots[0]?.classList.add("on");
const css=document.createElement("style");css.textContent=`.wb-swipe{margin:0 0 22px}.wb-track{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:0;border-radius:10px}
.wb-track figure{flex:0 0 100%;scroll-snap-align:start;margin:0}
.wb-dots{display:flex;justify-content:center;gap:6px;margin-top:8px}.wb-dots span{width:7px;height:7px;border-radius:50%;background:#ffffff44}.wb-dots span.on{background:#ff7b00}`;document.head.append(css)})();

(()=>{const both=(th,en)=>`<span lang="th">${th}</span><span lang="en">${en}</span>`;
document.querySelectorAll("#wireless-bundle blockquote,#wireless-bundle .wb-note").forEach(e=>e.remove());
document.querySelectorAll("#wireless-bundle p").forEach(p=>{if(/บลูทูธ K-Line ทั่วไป/.test(p.textContent))p.remove()});
const anchor=$("#wireless-bundle .wb-cta");if(!anchor)return;
const items=[["เชื่อมต่อได้ 3 ทาง USB OTG, Bluetooth, Wi-Fi","Connects via USB OTG, Bluetooth, or Wi-Fi"],
["อ่านค่าเซ็นเซอร์เรียลไทม์ พร้อมกราฟ 3D","Real-time sensor data with 3D graphs"],
["อ่านและลบโค้ด DTC ในตัว","Built-in DTC read and clear"],
["เทสอุปกรณ์และรีเซ็ตระบบ (Actuator test & Reset)","Actuator test and system reset"],
["Virtual Dyno วัดแรงม้าแบบเสมือน","Virtual Dyno horsepower estimate"],
["อัดไฟล์ ECU ความเร็วสูง 5–20 วินาที","High-speed ECU flashing in 5–20 seconds"]];
const box=document.createElement("div");box.className="wb-caps";
box.innerHTML=`<h4>${both("ความสามารถเด่นของแอป","Key app capabilities")}</h4><ul>${items.map(i=>`<li>${both(i[0],i[1])}</li>`).join("")}</ul>`;
anchor.after(box);
const css=document.createElement("style");css.textContent=`.wb-caps{max-width:720px;margin:14px auto 22px;padding:12px 14px;border:1px solid #ffffff22;border-radius:10px;background:#0a0808}
.wb-caps h4{margin:0 0 6px;color:#ff7b00;font-size:1rem}.wb-caps ul{margin:0;padding-left:18px;font-size:.88rem;line-height:1.6}`;document.head.append(css)})();

// remove the "ข้อมูลแอป" toggle button, add Android/RAM requirement note above the software suite
(()=>{document.querySelectorAll("[data-open]").forEach(b=>{if(/ข้อมูลแอป/.test(b.textContent))b.remove()});
const both=(th,en)=>`<span lang="th">${th}</span><span lang="en">${en}</span>`;
const before=$("#software-suite");if(before&&!$("#req-note")){
const p=document.createElement("p");p.id="req-note";
p.innerHTML=both("Android 12 ขึ้นไป · RAM 6 GB","Android 12 and up · 6 GB RAM");
before.before(p);
const css=document.createElement("style");css.textContent=`#req-note{text-align:center;margin:10px 0;font-size:clamp(1.1rem,4.5vw,1.6rem);font-weight:900;font-style:italic;letter-spacing:.02em;
background:linear-gradient(100deg,#111 0 15%,#ff7b00 15% 45%,#a23cff 45% 70%,#111 70%);background-size:220% auto;-webkit-background-clip:text;background-clip:text;color:transparent;
text-shadow:0 0 14px #ff7b0055;animation:reqshine 3s linear infinite}
@keyframes reqshine{to{background-position:-120% 0}}
@media(prefers-reduced-motion:reduce){#req-note{animation:none}}`;document.head.append(css)}})();

// ---- Vietnamese (VN): cycle ไทย → EN → VN; VN text is applied from a dictionary and remembered in localStorage ----
(()=>{const VI={
"ความสามารถแอป":"Tính năng ứng dụng","สินค้าพรีออเดอร์":"Sản phẩm đặt trước","ดาวน์โหลด":"Tải xuống","บริการ":"Dịch vụ","เช็กพัสดุ":"Tra cứu vận đơn","อีเมล":"Email","ติดต่อ":"Liên hệ",
"ซอฟต์แวร์หลักของร้าน":"Phần mềm chính của cửa hàng","ชุดคู่หูจูนไร้สายเต็มระบบ":"Bộ đôi nạp không dây trọn gói","กล่องจูนไร้สายเดี่ยว":"Hộp nạp không dây đơn",
"ราคาโปรโมชันชุดคู่":"Giá khuyến mãi bộ đôi","ตลอดชีพ":"vĩnh viễn","บาท":"baht",
"อัดไฟล์ความเร็วสูง 5–20 วินาที":"Nạp file tốc độ cao 5–20 giây","อัดไฟล์ไร้สายความเร็วสูง 5–20 วินาที (Turbo Flash)":"Nạp file không dây tốc độ cao 5–20 giây (Turbo Flash)",
"อัดไฟล์":"Nạp file","อัดไฟ":"Nạp","รีแมพ":"Remap","กล่องจูนไร้สาย":"Bộ nạp không dây","คีย์ตลอดชีพ":"Key vĩnh viễn",
"ตารางน้ำมัน 3D":"Bản đồ xăng 3D","องศาจุดระเบิด 3D":"Góc đánh lửa 3D","ตารางน้ำมัน":"Bản đồ xăng","ไฟจุดระเบิด":"Đánh lửa",
"หน้าปัดเรือนไมล์ดิจิทัล 60 FPS":"Đồng hồ kỹ thuật số 60 FPS","หน้าปัดดิจิทัล":"Đồng hồ kỹ thuật số","ตารางตัวใหญ่ อ่านง่าย":"Bảng số lớn, dễ đọc",
"จับเวลาอัตราเร่ง":"Đo thời gian tăng tốc","อ่านและลบโค้ด DTC":"Đọc và xóa mã DTC","เทสอุปกรณ์และรีเซ็ต":"Kiểm tra thiết bị và reset",
"ปัดซ้าย-ขวาเพื่อดูครบ":"Vuốt trái-phải để xem đủ","ภาพ":"ảnh",
"เชื่อมต่อได้ 3 ทาง":"Kết nối được 3 cách","อ่านค่าเซ็นเซอร์เรียลไทม์":"Đọc cảm biến thời gian thực","Virtual Dyno วัดแรงม้าแบบเสมือน":"Virtual Dyno đo công suất ảo",
"ความสามารถเด่นของแอป":"Tính năng nổi bật của ứng dụng",
"Bluetooth 5.3 เชื่อมต่อไว สัญญาณเดียว":"Bluetooth 5.3, kết nối nhanh một kênh",
"ปลั๊กตรงรุ่น Honda 4-PIN DLC เสียบใช้งานได้ทันที":"Đầu cắm đúng dòng Honda 4-PIN DLC, cắm là dùng",
"แบตเตอรี่ 800mAh ในตัว แจ้งเตือน % แบตบนหน้าจอมือถือ":"Pin 800mAh tích hợp, báo % pin trên màn hình điện thoại",
"ปลั๊ก Honda 4-PIN":"Đầu cắm Honda 4-PIN","แบต 800mAh แจ้ง % บนมือถือ":"Pin 800mAh báo % trên điện thoại","อัดไฟ 5–20 วินาที":"Nạp file 5–20 giây",
"รองรับ":"Hỗ trợ","อุปกรณ์ที่รองรับ":"Thiết bị hỗ trợ","ฟังก์ชันที่รองรับ":"Chức năng hỗ trợ","สเปคเครื่องที่ใช้งาน":"Cấu hình thiết bị yêu cầu",
"ขั้นต่ำ":"Tối thiểu","แนะนำ":"Khuyến nghị","คู่มือและรายละเอียดครบวงจรของแอป":"Hướng dẫn và chi tiết đầy đủ của ứng dụng",
"หลักการทำงาน":"Nguyên lý hoạt động","ข้อควรระวังสำคัญ":"Lưu ý quan trọng","หมายเหตุคลังไฟล์เดิมในแอป":"Ghi chú thư viện file gốc trong ứng dụng",
"เวอร์ชันใช้ฟรี":"Phiên bản miễn phí","กดเพื่อดาวน์โหลด":"Nhấn để tải xuống","ต้องการตัวปลดล็อกทุกฟังก์ชัน?":"Cần khóa mở toàn bộ chức năng?",
"สั่งซื้อแล้วทางร้านจะส่งให้พร้อมไฟล์ APK":"Sau khi đặt mua, cửa hàng sẽ gửi kèm file APK","ติดต่อทาง":"Liên hệ qua",
"มีอะไรใหม่":"Có gì mới","เวอร์ชั่นใหม่กำลังมา":"Phiên bản mới đang đến","ตัวเต็มตัว":"Bản đầy đủ",
"เชื่อมต่อได้ 3 ทาง: USB OTG, Bluetooth, Wi-Fi":"Kết nối 3 cách: USB OTG, Bluetooth, Wi-Fi",
"Android 12 ขึ้นไป · RAM 6 GB":"Android 12 trở lên · RAM 6 GB",
"ศูนย์บริการลูกค้า":"Trung tâm hỗ trợ khách hàng","กำลังรอให้ CEO ตื่นก่อน":"Đang chờ CEO thức dậy",
"ตรวจสอบพัสดุ":"Tra cứu vận đơn","เลขพัสดุ":"Mã vận đơn","กรุณากรอกเลขพัสดุ":"Vui lòng nhập mã vận đơn",
"ปลดล็อกไฟล์ XDF":"Mở khóa file XDF","เว็บภายนอก":"Trang ngoài","ใช้กับไฟล์ของคุณเองหรือที่ได้รับอนุญาตเท่านั้น":"Chỉ dùng với file của bạn hoặc file được cấp phép",
"สนับสนุนค่ากาแฟ":"Ủng hộ tiền cà phê","ชื่อบัญชี":"Tên tài khoản","ช่องทางติดต่อ":"Kênh liên hệ","ที่อยู่ร้าน":"Địa chỉ cửa hàng",
"MUNHOM RACING":"MUNHOM RACING","MUNHOM ECU TUNER PRO MAX":"MUNHOM ECU TUNER PRO MAX","MUNHOM YAMAHA PRO MAX":"MUNHOM YAMAHA PRO MAX","MUNHOM WIRELESS K-LINE PRO":"MUNHOM WIRELESS K-LINE PRO"};
const keys=Object.keys(VI).sort((a,b)=>b.length-a.length);
const tr=t=>{for(const k of keys)t=t.split(k).join(VI[k]);return t};
const hasTh=/[ก-๙]/;
const cfg=(()=>{try{return localStorage.getItem("lang")}catch{return null}})();
// button: cycle th → en → vi → th
const btn=$("#lang");
if(btn){btn.onclick=e=>{e.stopImmediatePropagation();e.preventDefault();
 const cur=root.lang;const next=cur==="th"?"en":cur==="en"?"vi":"th";
 try{localStorage.setItem("lang",next)}catch{}
 if(next==="vi"||cfg==="vi"){location.reload();return}
 root.lang=next;$("#result")&&($("#result").hidden=true)};
 btn.innerHTML='<span lang="th">ไทย</span> / <span lang="en">EN</span> / <span lang="vi">VN</span>'}
if(cfg==="vi"){root.lang="vi";
 // rewrite each Thai/English text pair into Vietnamese, then keep the whole page translated
 document.querySelectorAll("span[lang='th']").forEach(s=>{const h=s.parentElement;if(!h||h.dataset.vi)return;
   const t=s.textContent.trim();if(!t)return;h.dataset.vi="1";s.replaceWith(document.createTextNode(tr(t)));
   h.querySelectorAll(":scope>span[lang='en']").forEach(x=>x.remove())});
 const walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;const todo=[];
 while((n=walk.nextNode())){if(hasTh.test(n.data)&&!n.parentElement.closest("script,style"))todo.push(n)}
 todo.forEach(x=>{x.data=tr(x.data)});
 const css=document.createElement("style");css.textContent=`html[lang="vi"] body,html[lang="vi"] button,html[lang="vi"] a{font-family:system-ui,"Segoe UI","Noto Sans","Helvetica Neue",Arial,sans-serif;line-height:1.55;overflow-wrap:anywhere;word-break:normal}
html[lang="vi"] .btn,html[lang="vi"] button,html[lang="vi"] a.btn{white-space:normal;padding-left:.8em;padding-right:.8em;letter-spacing:0;font-size:.95em}
html[lang="vi"] h1,html[lang="vi"] h2,html[lang="vi"] h3{line-height:1.35;letter-spacing:0}`;document.head.append(css);
}})();

// ---- VN follow-up: Yamaha card feature text in 3 languages, toggle label fix, remaining Thai strings ----
(()=>{const root=document.documentElement;
const style=document.createElement("style");style.textContent=`#lang span{display:inline!important}`;document.head.append(style);
const T={th:"จูนไร้สายบน Android ครบจบในแอปเดียว ตั้งแต่ Grand Filano, Aerox, NMAX ไปจนถึง XMAX 300 / 350 มีไฟล์แท้ในตัว ไม่ต้องเสี่ยงดูดไฟล์ อัดไวใน 20 วินาที!",
en:"All-in-one wireless Android tuning from Grand Filano, Aerox, NMAX up to XMAX 300 / 350. Built-in genuine stock files—no risky ECU reading required, fast flashing in 20 seconds!",
vi:"Canh chỉnh không dây trên Android trọn gói trong một ứng dụng, từ Grande (Grand Filano), NVX (Aerox), NMAX đến XMAX 300 / 350. Tích hợp sẵn file zin chính hãng, không cần đọc file rủi ro, nạp siêu tốc chỉ 20 giây!"};
const card=[...document.querySelectorAll("article")].find(a=>/YAMAHA PRO MAX/i.test(a.textContent));
if(card&&!card.querySelector(".yfeat")){const p=document.createElement("p");p.className="yfeat";
p.innerHTML=`<span lang="th">${T.th}</span><span lang="en">${T.en}</span><span lang="vi">${T.vi}</span>`;
(card.querySelector("details")||card).append(p);
const c2=document.createElement("style");c2.textContent=`.yfeat{font-size:.85rem;line-height:1.5;margin:8px 0 0;color:#e8f7ff}`;document.head.append(c2)}
const VI2={"Yêu cầu":"Yêu cầu","ดูรายละเอียด":"Xem chi tiết","เร็วๆ นี้ (COMING SOON)":"Sắp ra mắt (COMING SOON)","เร็วๆ นี้":"Sắp ra mắt",
"ขอคีย์ / ซื้อคีย์":"Yêu cầu Key / Mua Key","Dịch vụRemapหน้าร้าน":"Dịch vụ Remap tại cửa hàng","คำถามที่พบบ่อย":"Câu hỏi thường gặp",
"ชื่อ":"Họ tên","รุ่นรถ":"Dòng xe","รหัสประจำเครื่อง":"Mã thiết bị","รุ่นแอป":"Phiên bản ứng dụng","เตรียมคำสั่งซื้อ":"Chuẩn bị đơn hàng",
"ห้ามแจกจ่ายหรือขายต่อคีย์":"Không phát tán hoặc bán lại key","กรุณาเก็บคีย์ไว้ให้ดี":"Vui lòng giữ key cẩn thận","ผู้มีคีย์อัปเดตเวอร์ชันใหม่ได้ฟรีตลอดชีพ":"Người có key được cập nhật phiên bản mới miễn phí trọn đời",
"สั่งซื้อรหัสเปิดใช้งาน":"Đặt mua mã kích hoạt","ช่วยเหลือ":"Trợ giúp","ความเป็นส่วนตัว":"Quyền riêng tư","ข้อกำหนด":"Điều khoản",
"Remapกล่อง ECU":"Remap hộp ECU","จูนกล่อง API":"Nạp API hộp ECU","ปลดรอบ":"Mở giới hạn vòng tua","เดินหอบ":"Chỉnh chạy không tải","เพิ่มไฟ":"Tăng lửa","เพิ่มน้ำมัน":"Tăng xăng","ยิงไฟท่อ":"Bắn lửa xả","เช็กโค้ด":"Kiểm tra mã lỗi","ลบโค้ด":"Xóa mã lỗi",
"Có gì mới":"Có gì mới","Phiên bản mới đang đến":"Phiên bản mới đang đến"};
const keys=Object.keys(VI2).sort((a,b)=>b.length-a.length);
const tr=t=>{for(const k of keys)t=t.split(k).join(VI2[k]);return t};
if(root.lang==="vi"||(()=>{try{return localStorage.getItem("lang")==="vi"}catch{return false}})()){
 const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;const todo=[];
 while((n=w.nextNode())){if(/[ก-๙]/.test(n.data)&&!n.parentElement.closest("script,style,#lang"))todo.push(n)}
 todo.forEach(x=>{x.data=tr(x.data)});
 document.querySelectorAll("button,a,input,label,summary,h2,h3,h4,p,li").forEach(el=>{if(/[ก-๙]/.test(el.getAttribute("placeholder")||""))el.setAttribute("placeholder",tr(el.getAttribute("placeholder")))});
}})();

// add the FTDI high-speed flashing guide as a third slide in the bundle swiper
(()=>{const track=document.querySelector("#wireless-bundle .wb-track");if(!track||track.querySelector('img[src="guide-flash.webp"]'))return;
const f=document.createElement("figure");f.innerHTML='<img src="guide-flash.webp" alt="FTDI high-speed flashing guide" loading="lazy">';track.append(f);
const dots=document.querySelector("#wireless-bundle .wb-dots");if(dots){const s=document.createElement("span");dots.append(s)}})();

// full-version teaser button above the what's-new box: matte colours, shimmer, not clickable yet
(()=>{const news=document.querySelector("section.news");if(!news||document.getElementById("full-soon"))return;
const both=(th,en,vi)=>`<span lang="th">${th}</span><span lang="en">${en}</span><span lang="vi">${vi}</span>`;
const d=document.createElement("div");d.id="full-soon";
d.innerHTML=`<span class="fs-btn" aria-disabled="true"><b>${both("ดาวน์โหลดตัวเต็ม","Full version download","Tải bản đầy đủ")}</b><small>${both("เร็วๆ นี้ · ทดลองใช้เร็วๆ นี้","Coming soon · free trial soon","Sắp ra mắt · dùng thử sớm")}</small></span>`;
news.before(d);
const css=document.createElement("style");css.textContent=`#full-soon{text-align:center;margin:14px 0}
#full-soon .fs-btn{display:inline-block;min-width:min(88%,460px);padding:12px 18px;border-radius:10px;cursor:default;color:#c9c3c3;background:linear-gradient(100deg,#1a1717 0 40%,#2b2424 50%,#1a1717 60%) 0 0/250% 100%,#141010;border:1px solid #5a4d4d;box-shadow:inset 0 0 0 1px #0006;position:relative;overflow:hidden;animation:fsshine 3.2s linear infinite}
#full-soon b{display:block;font-size:1.05rem;letter-spacing:.04em;text-transform:uppercase;font-weight:800}
#full-soon small{display:block;font-size:.78rem;opacity:.75;margin-top:2px}
@keyframes fsshine{from{background-position:120% 0,0 0}to{background-position:-120% 0,0 0}}
@media(prefers-reduced-motion:reduce){#full-soon .fs-btn{animation:none}}`;document.head.append(css)})();

// full-version teaser: show only the app name (matte, shimmer), no extra labels
(()=>{const box=document.getElementById("full-soon");if(!box)return;
box.innerHTML='<span class="fs-btn" aria-disabled="true"><b>MUNHOM_PRO_MAX_FULL</b></span>';
const css=document.createElement("style");css.textContent=`#full-soon .fs-btn b{display:block;font-size:clamp(1.05rem,4.8vw,1.5rem);font-style:italic;font-weight:900;letter-spacing:.02em;text-transform:none;color:transparent;background:linear-gradient(100deg,#6b6161 0 40%,#d9d2d2 50%,#6b6161 60%) 0 0/250% 100%;-webkit-background-clip:text;background-clip:text}
#full-soon .fs-btn{padding:14px 18px}`;document.head.append(css)})();

// mascot placements: one sticker beside each guide/section, sized small and consistent
(()=>{const M=[
 ["mascot/01_hello_welcome_HD.webp","hello",   ()=>document.querySelector(".hero, header, main > section:first-of-type"),"after"],
 ["mascot/14_download_HD.webp","download",     ()=>document.getElementById("get-free"),"before"],
 ["mascot/02_tuning_ecu_mapping_HD.webp","tune",()=>document.querySelector("#software-suite"),"before"],
 ["mascot/16_checklist_done_HD.webp","check",  ()=>document.querySelector(".wb-caps"),"after"],
 ["mascot/19_shopping_orders_HD.webp","order", ()=>document.querySelector("#wireless-bundle .wb-cta"),"after"],
 ["mascot/17_warning_alert_HD.webp","warn",   ()=>document.querySelector("#req-note")||document.querySelector("section.news"),"before"],
 ["mascot/21_ecu_tuning_laptop_HD.webp","laptop",()=>document.querySelector("#features"),"after"],
 ["mascot/23_service_hello_HD.webp","service",()=>document.querySelector("#customer-center, #customer-hub, .hub-tabs"),"before"],
 ["mascot/22_like_thank_you_HD.webp","thanks",()=>document.querySelector("footer"),"before"]];
const css=document.createElement("style");css.textContent=`.mascot{display:flex;align-items:center;gap:10px;margin:14px auto;max-width:720px;padding:0 12px}
.mascot img{width:112px;height:auto;flex:0 0 auto;filter:drop-shadow(0 0 10px #e6191955);animation:bob 4s ease-in-out infinite}
.mascot.r{flex-direction:row-reverse;text-align:right}
@keyframes bob{50%{transform:translateY(-4px)}}
@media(max-width:560px){.mascot img{width:84px}}
@media(prefers-reduced-motion:reduce){.mascot img{animation:none}}`;document.head.append(css);
M.forEach(([src,alt,find,where],i)=>{const t=find();if(!t)return;
 const f=document.createElement("figure");f.className="mascot"+(i%2?" r":"");f.setAttribute("aria-hidden","true");
 f.innerHTML=`<img src="${src}" alt="" loading="lazy">`;
 where==="before"?t.before(f):t.after(f)})})();

// poster placed in the empty gap under the full-version teaser button
(()=>{const news=document.querySelector("section.news");if(!news||document.getElementById("poster-showcase"))return;
const f=document.createElement("figure");f.id="poster-showcase";
f.innerHTML='<img src="poster-banner.webp" alt="MUNHOM RACING ชุดคู่จูนไร้สายเต็มระบบ 6,900 บาท" loading="lazy">';
const css=document.createElement("style");css.textContent="#poster-showcase{max-width:640px;margin:16px auto;padding:0 12px}#poster-showcase img{width:100%;height:auto;border-radius:14px;box-shadow:0 0 22px #e6191966,0 0 0 1px #ff7b0055;display:block}";
document.head.append(css);
const full=document.getElementById("full-soon");(full||news).after(f);
})();

// remove the poster placed under the full-version button
document.getElementById("poster-showcase")?.remove();

// ---- Knowledge Base + safety zones (adds only; nothing removed) ----
(()=>{const el=(h)=>{const t=document.createElement("template");t.innerHTML=h.trim();return t.content.firstElementChild};
const css=document.createElement("style");css.textContent=`
.kb-guard{position:sticky;top:0;z-index:50;margin:0;padding:8px 12px;background:#7f1d1d;color:#fff;font-size:.85rem;font-weight:700;text-align:center;border-bottom:2px solid #ff7b00}
.kb-guard details summary{cursor:pointer;list-style:none}.kb-guard p{margin:6px 0 0;font-weight:500;text-align:left}
.kb{max-width:900px;margin:18px auto;padding:0 12px}.kb h2{color:#ff7b00;font-size:1.25rem;margin:0 0 8px}
.kb-tabs{display:flex;gap:6px;overflow-x:auto;padding-bottom:6px}.kb-tabs a{flex:0 0 auto;padding:6px 10px;border:1px solid #ff7b0066;border-radius:999px;color:#fff;text-decoration:none;font-size:.8rem}
.kb-filter{width:100%;padding:8px 10px;margin:6px 0 10px;border-radius:8px;border:1px solid #ffffff33;background:#0a0808;color:#fff}
.kb details{border:1px solid #ffffff22;border-radius:10px;margin:6px 0;background:#0a0808}.kb summary{padding:10px 12px;font-weight:700;cursor:pointer}
.kb details>div{padding:0 12px 10px;font-size:.88rem;line-height:1.6}
.kb-matrix{width:100%;border-collapse:collapse;display:block;overflow-x:auto;font-size:.8rem}.kb-matrix th,.kb-matrix td{border:1px solid #ffffff22;padding:6px;text-align:left}
.kb-badge{display:inline-block;padding:2px 8px;border-radius:6px;font-size:.72rem;font-weight:700}.ok{background:#14532d}.warn{background:#7c2d12}.lock{background:#4c0519}
.kb-cards{display:grid;grid-template-columns:1fr;gap:8px}@media(min-width:700px){.kb-cards{grid-template-columns:1fr 1fr}}
.kb-cards div{border:1px solid #ff7b0044;border-radius:10px;padding:10px;background:#0a0808;font-size:.85rem;line-height:1.55}.kb-cards b{color:#ffd36b}`;
document.head.append(css);

// Zone 1: global guard above the download area
const guard=el(`<div class="kb-guard" role="alert"><details><summary>⚠️ ห้ามแฟลชตอนไฟแบตรถตก หรือสัญญาณ BLE/OTG ไม่นิ่ง · กดอ่านต่อ</summary><p>หากยังไม่ได้สำรองไฟล์เดิม (Stock ROM) หรือไม่ผ่าน FlashSafetyCheck (12 ข้อ) หรือรหัส ECU ไม่ตรงคู่ ให้หยุดทันที</p></details></div>`);
const dl=document.getElementById("get-free");if(dl)dl.before(guard);

// Zone 2 + 3 + 4 + 5 in one knowledge-base block placed before the what's-new box
const kb=el(`<section class="kb" id="knowledge-base">
<h2>ฐานความรู้การใช้งาน</h2>
<input class="kb-filter" type="search" placeholder="ค้นหา เช่น แบต, OTG, BLE, checksum, R8C" aria-label="ค้นหาในฐานความรู้">
<nav class="kb-tabs"><a href="#kb-conn">การเชื่อมต่อ</a><a href="#kb-steps">ขั้นตอน</a><a href="#kb-chip">ชิป USB</a><a href="#kb-rom">ไฟล์ ROM</a><a href="#kb-warn">ข้อควรระวัง</a></nav>
<details id="kb-conn" open><summary>การเชื่อมต่อ: เปิดได้ทีละ 1 ช่องทาง</summary><div>BLE ไร้สาย (XIAO ESP32-C6 • 10400 bps) สำหรับความคล่องตัวและเช็กหน้างาน · USB OTG สำหรับงานแฟลชหนัก ต้องปิดพอร์ตและเคลียร์บัฟเฟอร์ก่อนสลับช่องทางทุกครั้ง · สถานะแบต BLE (Service 0x180F / 0x2A19) แบต 800mAh</div></details>
<details id="kb-steps"><summary>ลำดับการใช้งาน</summary><div>1. เปิดสวิตช์กุญแจ/ดับเครื่อง → 2. Handshake/รหัสกล่อง → 3. สำรองไฟล์เดิม → 4. จับคู่ .bin/.xdf → 5. ตรวจ checksum → 6. เช็กความปลอดภัย 12 ข้อ → 7. เริ่มแฟลช → 8. รีเช็ตสถานะหลังจบ</div></details>
<details id="kb-chip"><summary>ตารางชิป USB</summary><div><table class="kb-matrix"><tr><th>ชิป</th><th>สถานะ</th><th>หมายเหตุ</th></tr>
<tr><td>FTDI FT232RL / FT232H</td><td><span class="kb-badge ok">แนะนำ</span></td><td>รองรับ Latency 1 ms + Burst</td></tr>
<tr><td>CH340 / CH341</td><td><span class="kb-badge warn">ใช้ได้</span></td><td>โหมดมาตรฐาน 10400 bps (ไม่รองรับโหมดเร่งความเร็ว)</td></tr>
<tr><td>CP2102 / CP210x</td><td><span class="kb-badge warn">ใช้ได้</span></td><td>โหมดมาตรฐาน</td></tr>
<tr><td>PL2303</td><td><span class="kb-badge warn">จำกัด</span></td><td>เสถียรน้อยกว่า แนะนำเปลี่ยน</td></tr></table></div></details>
<details id="kb-rom"><summary>ไฟล์ ROM และการจับคู่</summary><div>กฎจับคู่ .bin/.xdf ป้องกันรุ่นย่อยที่หน้าตาใกล้เคียงกัน เช่น K1ZF-T01 กับ K1ZF-T11 · ตรวจ checksum ทั้งก่อนและหลังแก้/Redo · ดู diff/offset ก่อนแฟลช · <span class="kb-badge lock">ล็อกแฟลช</span> หาก R8C ID เป็น 00 ทั้งหมด หรือยังเป็น UNVERIFIED · <span class="kb-badge ok">ไฟล์ในเครื่อง</span> กับ <span class="kb-badge ok">ยืนยันจาก ECU จริง</span> แยกกันชัดเจน</div></details>
<div class="kb-cards" id="kb-warn">
<div><b>สภาพรถและแบต</b><br>ห้ามแฟลชตอนไฟอ่อนหรือตก คุมไฟให้นิ่ง ห้ามบิดกุญแจหรือขยับปลั๊ก 4-PIN DLC ขณะเขียน</div>
<div><b>มือถือและพลังงาน</b><br>ปิดโหมดประหยัดพลังงานที่ตัด BLE/OTG ห้ามสลับแอป ล็อกจอ หรือปล่อยสายเรียกค้าง เช็กแบตมือถือและแบตโมดูล 800mAh</div>
<div><b>การเชื่อมต่อและความเร็ว</b><br>ห้ามสลับโหมดความเร็วหรือเปลี่ยนช่องทางขณะอ่าน/เขียน ห้ามฝืนใช้โหมดเร่งความเร็วกับสายที่ไม่ใช่ FTDI</div>
<div><b>ตรวจไฟล์ ROM</b><br>ยืนยัน ECU ID และ ROM size ให้ตรงคู่ ตรวจ diff/checksum และห้ามแฟลชหาก R8C ID ยังไม่ยืนยัน</div>
</div></section>`);
const news=document.querySelector("section.news");if(news)news.before(kb);

// zone 2 filter: hide non-matching details
kb.querySelector(".kb-filter").addEventListener("input",e=>{const q=e.target.value.trim().toLowerCase();
 kb.querySelectorAll("details").forEach(d=>{d.style.display=!q||d.textContent.toLowerCase().includes(q)?"":"none"});
 kb.querySelectorAll(".kb-cards>div").forEach(c=>{c.style.display=!q||c.textContent.toLowerCase().includes(q)?"":"none"})});
})();

// ---- Wireless stability highlight (WIRELESS K-LINE PRO), wording kept conservative ----
(()=>{const box=document.getElementById("kb-warn");if(!box||document.getElementById("kb-stable"))return;
const card=document.createElement("div");card.id="kb-stable";
card.innerHTML=`<b>ความเสถียรของกล่องไร้สาย (WIRELESS K-LINE PRO)</b><br>ออกแบบให้ใช้เช็กหน้างานได้อย่างมั่นใจ ลดโอกาสข้อมูลขาดหายจากการรับ-ส่งผ่าน UART ด้วยการจัดการบัฟเฟอร์และรีเซ็ตสถานะเซสชัน ไม่อนุญาตให้เปิดหลายช่องทางพร้อมกัน และมีระบบ Watchdog ช่วยกันค้างระหว่างโหมดแฟลช<br><span class="kb-badge warn">คำแนะนำ</span> โหมดไร้สาย BLE เหมาะกับความคล่องตัว อ่านค่าสด และวินิจฉัย ส่วนงานแฟลชหนักที่ต้องการความนิ่งสูงสุดให้ใช้สาย USB OTG (ชิป FTDI)`;
box.prepend(card);
// the claims above must be confirmed by the developer before publishing
})();

// ---- Sales + knowledge: "why pair with the knowledge" card and updated Q&A (conservative wording) ----
(()=>{if(document.getElementById("qa-updated"))return;
const both=(th,en)=>`<span lang="th">${th}</span><span lang="en">${en}</span>`;
const anchor=document.querySelector("#wireless-bundle .wb-cta")||document.querySelector("#wireless-bundle");if(!anchor)return;
const why=document.createElement("div");why.className="why-box";
why.innerHTML=`<b>${both("ทำไมต้องใช้คู่กับความรู้ในคู่มือ","Why use it with the guide")}</b><p>${both("ตัวไร้สายออกแบบเพื่อลดปัญหาหน้างาน เช่น สายเกะกะ ขั้วหลวม หรือข้อมูลค้าง โดยเน้นการเคลียร์บัฟเฟอร์ UART และรีเซ็ตเซสชัน ส่วนงานแฟลชหนักที่ต้องการความนิ่งสูงสุดแนะนำโหมดสาย USB OTG (ชิป FTDI)","Designed to reduce cable clutter, loose contacts and stale data on site. For heavy flashing that needs maximum stability, USB OTG with an FTDI chip is recommended.")}</p>`;
anchor.after(why);
const qa=document.createElement("section");qa.id="qa-updated";qa.className="kb";
const items=[
["การเชื่อมต่อและความเสถียร","ใช้ได้กี่ช่องทาง?","เปิดได้ทีละ 1 ช่องทาง ได้แก่ BLE ไร้สาย (XIAO ESP32-C6 • 10400 bps) หรือ USB OTG ต้องปิดช่องทางเดิมก่อนสลับ"],
["การเชื่อมต่อและความเสถียร","ไร้สายเหมาะกับงานอะไร?","เหมาะกับความคล่องตัว อ่านค่าสด และวินิจฉัยหน้างาน สำหรับแฟลชหนักให้ใช้สาย USB OTG (FTDI)"],
["แบตเตอรี่และการรับประกัน","แบต 800mAh บอกอะไรได้บ้าง?","แจ้งเตือนเปอร์เซ็นต์แบตของกล่องบนหน้าจอมือถือ ควรชาร์จเก็บไว้ก่อนใช้งาน"],
["แบตเตอรี่และการรับประกัน","รับประกันเท่าไร?","รับประกันฮาร์ดแวร์ 2 ปี แนะนำเปลี่ยนแบตหรือเคสทุก 1 ปี ดูรายละเอียดกับทางร้าน"],
["ไฟล์ ROM และชิป","ไฟล์ .bin กับ .xdf ต้องตรงกันอย่างไร?","แอปตรวจการจับคู่ และจะเตือนหรือล็อกการแก้ค่าถ้าไม่ตรง เช่น K1ZF-T01 กับ K1ZF-T11 ต้องไม่สลับกัน"],
["ไฟล์ ROM และชิป","ทำไมปุ่มแฟลชถูกล็อก?","แอปจะล็อกการแฟลชเมื่อยืนยัน R8C ID จาก ECU จริงไม่ได้ หรือเป็น 00 ทั้งหมด ต้องยืนยันก่อนทุกครั้ง"],
["การใช้งานจริงบนรถ","ต้องสำรองไฟล์เดิมไหม?","ควรสำรองไฟล์เดิม (Stock ROM) ทุกครั้งก่อนแฟลช และตรวจ checksum ก่อนและหลังแก้"],
["การใช้งานจริงบนรถ","ทำไมต้องเช็กความปลอดภัย 12 ข้อ?","ช่วยป้องกันการแฟลชตอนไฟตกหรือสัญญาณไม่นิ่ง ถ้าไม่ผ่านให้หยุดทันที"]];
const groups=[...new Set(items.map(i=>i[0]))];
qa.innerHTML=`<h2>${both("คำถามที่พบบ่อย (อัปเดต)","Frequently asked questions (updated)")}</h2>`+groups.map(g=>`<details><summary>${g}</summary><div>${items.filter(i=>i[0]===g).map(i=>`<p><b>${i[1]}</b><br>${i[2]}</p>`).join("")}</div></details>`).join("");
const dl=document.getElementById("kb-warn")?.closest("section.kb");(dl||anchor.parentElement).after(qa);
const css=document.createElement("style");css.textContent=`.why-box{max-width:720px;margin:14px auto;padding:12px 14px;border-left:4px solid #ff7b00;background:#0a0808;border-radius:8px;font-size:.9rem;line-height:1.55}
#qa-updated details p{margin:6px 0}`;document.head.append(css)})();

// ---- Quick menu bar + two-line CTA labels + light effects (mobile-safe) ----
(()=>{if(document.getElementById("quick-bar"))return;
const css=document.createElement("style");css.textContent=`
#quick-bar{display:flex;gap:8px;overflow-x:auto;padding:8px 12px;scroll-snap-type:x proximity;scrollbar-width:none;background:#0a0808;border-bottom:1px solid #ff7b0033}
#quick-bar::-webkit-scrollbar{display:none}
#quick-bar a{flex:0 0 auto;scroll-snap-align:start;padding:8px 14px;border-radius:999px;border:1px solid #ff7b0066;color:#fff;font-weight:800;font-size:.85rem;text-decoration:none;white-space:nowrap;transition:box-shadow .3s,border-color .3s}
#quick-bar a:hover,#quick-bar a:focus-visible{box-shadow:0 0 10px #ff7b0066}
#quick-bar a.on{border-color:#ff3b3b;box-shadow:0 0 8px #ff3b3b88,0 0 0 1px #ff7b00aa}
.cta2{display:flex;flex-direction:column;align-items:flex-start;gap:2px;line-height:1.25;text-align:left;padding:8px 14px;border-radius:10px;border:1px solid #ff7b0088;background:linear-gradient(90deg,#3a0808,#7a1a05);color:#fff;text-decoration:none;font-weight:800;transition:box-shadow .3s,transform .2s}
.cta2 small{font-weight:500;font-size:.75rem;color:#ffd7a8}
.cta2 .arr{display:inline-block;transition:transform .3s}
.cta2:hover,.cta2:focus-visible{box-shadow:0 0 14px #ff7b0077;transform:translateY(-1px)}
.cta2:hover .arr,.cta2:focus-visible .arr{transform:translateX(3px)}
.cta2.main{background:linear-gradient(100deg,#e61919,#ff7b00 60%,#ffb347);background-size:200% 100%;animation:sweepcta 6s ease-in-out infinite}
@keyframes sweepcta{50%{background-position:100% 0}}
@media(prefers-reduced-motion:reduce){.cta2.main{animation:none}.cta2 .arr{transition:none}}
@media(max-width:430px){#quick-bar a{font-size:.8rem;padding:7px 12px}.cta2{width:100%}}`;
document.head.append(css);

// quick menu bar under the header
const header=document.querySelector("header")||document.body.firstElementChild;
const items=[["ฐานความรู้","#knowledge-base"],["ชิป & ROM","#kb-chip"],["Q&A","#qa-updated"],["ชุดคู่ 6,900","#wireless-bundle"]];
const bar=document.createElement("nav");bar.id="quick-bar";bar.setAttribute("aria-label","เมนูด่วน");
bar.innerHTML=items.map(([t,h])=>`<a href="${h}">${t}</a>`).join("");
header.after(bar);
const links=[...bar.querySelectorAll("a")];
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){links.forEach(l=>l.classList.toggle("on",l.getAttribute("href")==="#"+e.target.id))}}),{rootMargin:"-40% 0px -55% 0px"});
items.forEach(([,h])=>{const s=document.querySelector(h);if(s)io.observe(s)});

// two-line CTA on product "details" and knowledge headings
const sub={"MUNHOM ECU TUNER PRO MAX":"โปรตลอดชีพ • อัปเดตฟรี","MUNHOM BIN EDITOR PRO":"สอบถามรายละเอียดที่ร้าน","MUNHOM YAMAHA PRO MAX":"เร็วๆ นี้ • จูน Yamaha ครบจบในแอป","ชุดคู่หูจูนไร้สายเต็มระบบ":"กันสัญญาณหลุด • รับประกัน 2 ปี • โปร 6,900"};
document.querySelectorAll("#software-suite details, #software-suite summary, #software-suite .details-toggle").forEach(el=>{
 const t=(el.textContent||"").trim();if(!/ดูรายละเอียด/.test(t)||el.dataset.cta)return;el.dataset.cta="1";
 const card=el.closest("article");const title=card?.querySelector("h2,h3")?.textContent.trim()||"";
 const note=Object.keys(sub).find(k=>title.includes(k))?sub[k=Object.keys(sub).find(k=>title.includes(k))]:"ดูรายละเอียดเพิ่มเติม";
 el.classList.add("cta2");el.innerHTML=`<span>ดูรายละเอียด <span class="arr">→</span></span><small>${note}</small>`});
// KB headings: add a selling line under each knowledge summary
const kbNote={"การเชื่อมต่อ":"กันสัญญาณหลุด • เลือกช่องทางให้เหมาะกับงาน","ลำดับการใช้งาน":"ทำตามลำดับ ลดความเสี่ยงหน้างาน","ตารางชิป USB":"FTDI แนะนำสำหรับแฟลชหนัก","ไฟล์ ROM":"ตรวจคู่ไฟล์ก่อนแฟลชทุกครั้ง"};
document.querySelectorAll("#knowledge-base details>summary").forEach(s=>{const t=s.textContent;const k=Object.keys(kbNote).find(x=>t.includes(x));if(!k||s.querySelector("small"))return;
 s.innerHTML=`${t}<small style="display:block;font-weight:500;font-size:.78rem;color:#ffd7a8;margin-top:2px">${kbNote[k]}</small>`});
// primary CTA
document.querySelectorAll("#wireless-bundle .btn.ord").forEach(b=>b.classList.add("cta2","main"));
})();

// recommended tablet for use with the shop's software (contact for price; not sold on site)
(()=>{if(document.getElementById("rec-tablet"))return;
const anchor=document.querySelector("#wireless-bundle")||document.querySelector("section.news");if(!anchor)return;
const sec=document.createElement("section");sec.id="rec-tablet";sec.className="rec";
sec.innerHTML=`<h2>สินค้าแนะนำ: แท็บเล็ตสำหรับโปรแกรม MUNHOM</h2>
<p class="rec-tag">Xiaomi Pad · หน้าจอ 12.1 นิ้ว 2.5K · แนะนำโดยทางร้าน ไม่ได้เป็นผู้จำหน่ายแบรนด์</p>
<div class="rec-swipe"><div class="rec-track">
<figure><img src="tablet-1.webp" alt="หน้าจอคมชัด 2.5K ขนาด 12.1 นิ้ว รีเฟรชเรต 120Hz" loading="lazy"></figure>
<figure><img src="tablet-2.webp" alt="แบตเตอรี่ 12000mAh (typ) รองรับชาร์จย้อนกลับ 27W" loading="lazy"></figure>
<figure><img src="tablet-3.webp" alt="หน่วยประมวลผล Snapdragon 7s Gen 4 ระดับ 4nm" loading="lazy"></figure>
</div></div>
<ul class="rec-points">
<li>หน้าจอ 12.1 นิ้ว ความละเอียด 2.5K รีเฟรชเรตสูงสุด 120Hz (ตรงกับข้อแนะนำของแอป)</li>
<li>แบตเตอรี่ขนาดใหญ่ 12000mAh (typ) รองรับการชาร์จย้อนกลับ 27W</li>
<li>ชิปเซ็ต Snapdragon 7s Gen 4 (4nm)</li>
</ul>
<p class="rec-check">ก่อนซื้อ ตรวจสเปกกับข้อกำหนดแอป: Android 12 ขึ้นไป · RAM 6 GB ขึ้นไป · หน้าจอ 60Hz ขึ้นไป (แนะนำ 120Hz)</p>
<p class="rec-cta"><a class="cta2 main" href="https://www.facebook.com/share/1AMzshgyHZ/" target="_blank" rel="noopener"><span>สอบถามราคาและสั่งซื้อ ↗</span><small>Facebook ของร้าน</small></a> <a class="cta2" href="mailto:uzumymw541@gmail.com"><span>อีเมล</span><small>uzumymw541@gmail.com</small></a></p>`;
anchor.after(sec);
const css=document.createElement("style");css.textContent=`#rec-tablet{max-width:760px;margin:22px auto;padding:14px;border:1px solid #ff7b0044;border-radius:12px;background:#0a0808}
#rec-tablet h2{color:#ff7b00;font-size:1.2rem;margin:0 0 4px}#rec-tablet .rec-tag{font-size:.8rem;opacity:.75;margin:0 0 10px}
#rec-tablet .rec-track{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;border-radius:10px}
#rec-tablet .rec-track figure{flex:0 0 100%;margin:0;scroll-snap-align:start}#rec-tablet img{width:100%;height:auto;display:block;border-radius:8px}
#rec-tablet .rec-points{padding-left:18px;font-size:.9rem;line-height:1.6}
#rec-tablet .rec-check{font-size:.8rem;color:#ffd7a8;margin:8px 0}
#rec-tablet .rec-cta{display:flex;gap:10px;flex-wrap:wrap}`;document.head.append(css)})();

// ===== v5.17.2 (1 Jan 2027): new slides, Key Edition card, what's new =====
(()=>{
// paste the APK download link between the quotes, then upload this file again
const TRIAL_APK_URL="https://drive.google.com/drive/folders/1IvJRad2OG_QoB5QN108BU_0V-KjLlEZL";

const g=$("#gallery"),swipe=$(".swipe");
if(g){const caps=["หน้าปัดเรือนไมล์","ตารางน้ำมันแบบเต็มจอ","ตารางน้ำมัน 3D และเครื่องมือปรับค่า","กราฟ 3D เต็มจอ","AFR เป้าหมาย 3D","เปิด/ปิดโค้ด DTC และเซนเซอร์","จัดการการเชื่อมต่อและอัดไฟล์","ตั้งค่าและตัวการ์ตูน"];
g.innerHTML=caps.map((c,i)=>`<figure><img src="v517-${i+1}.webp" alt="${c}" loading="lazy" width="1600" height="720" style="width:100%;height:auto;cursor:zoom-in"><figcaption>${i+1}/${caps.length} · ${c}</figcaption></figure>`).join("");
g.scrollLeft=0;
g.querySelectorAll("img").forEach(i=>i.onclick=()=>{const z=$("#zoombox img");z.src=i.src;z.alt=i.alt;$("#zoombox").showModal()});
if(swipe)swipe.textContent=`ปัดซ้าย-ขวาเพื่อดูครบ ${caps.length} ภาพ`}

const free=$("#get-free a.freebtn");
if(free){const card=document.createElement("div");card.className="trial517";
card.innerHTML=`<p class="t5-ribbon">🎉 ของขวัญปีใหม่ 2027 จากร้าน MUNHOM RACING มอบสิทธิ์ทดลองใช้งานเต็มระบบ!</p>
<div class="t5-logo"><img src="assets/app-icon.png" alt="" width="64" height="64" onerror="this.remove()"><b>⚡ MUNHOM ECU TUNER PRO MAX</b></div>
<p class="t5-ver">MUNHOM Key Edition v5.23.0 (อัปเดตล่าสุด)</p>
<a class="t5-btn">ดาวน์โหลดแอป MUNHOM Key Edition (v5.23.0)</a>
<p class="t5-note">โหลดติดตั้งฟรี! แล้วทักแชท Facebook / อีเมล เพื่อขอรับรหัสคีย์เปิดใช้งานกับทางร้านได้ทันที (รองรับ Android 12 ขึ้นไป)</p>
<a class="t5-key" href="#customer-hub">💬 ขอรับรหัสคีย์ทดลอง / สั่งซื้อคีย์</a>`;
const a=card.querySelector(".t5-btn");
if(TRIAL_APK_URL){a.href=TRIAL_APK_URL;a.target="_blank";a.rel="noopener"}else{a.setAttribute("aria-disabled","true");a.insertAdjacentHTML("afterend",'<p class="t5-wait">ลิงก์ดาวน์โหลดกำลังจะเปิดเร็วๆ นี้</p>')}
card.querySelector(".t5-key").onclick=()=>document.querySelector('.hub-tab[data-tab="key"]')?.click();
free.replaceWith(card);
const w=document.createElement("section");w.className="whats-new";w.id="whats-new";
w.innerHTML=`<h2>มีอะไรใหม่ในเวอร์ชัน v5.23.0 (What's New)</h2><ul>
<li>แก้ไขจุดแสดงผลตารางจูนครบ 49 รุ่นกล่อง</li>
<li>เพิ่มระบบเลือกจับคู่ไฟล์ .xdf ด้วยตัวเอง (Manual Match)</li>
<li>อัปเกรดหน้า AFR / Lambda / สวิตช์เปิด-ปิด O2</li>
<li>ระบบแปลงรหัสกล่อง ECU อัตโนมัติ</li></ul>
<details><summary>อัปเดตก่อนหน้า v5.20.1</summary><p>แถบเครื่องมือจูนตารางใหม่ 4 ช่อง</p><ul>
<li><b>ปรับค่า:</b> เพิ่ม/ลดทีละขั้น เลือกเป็น % หรือตัวเลขตรง และพิมพ์ค่าเองได้</li>
<li><b>ประวัติ:</b> ปุ่มย้อนกลับ / ทำซ้ำ</li>
<li><b>เกลี่ยช่องที่เลือก:</b> สมูท และไล่ค่าแนวตั้ง แนวนอน หรือ 2 มิติ</li>
<li><b>แบ่งย่าน:</b> จูน 5 ย่านตามรอบเครื่องและคันเร่ง ปรับช่วงเองได้</li></ul></details>
<details><summary>อัปเดตก่อนหน้า v5.19.0</summary><ul>
<li>เปิดดูและปรับจูนตาราง .xdf รุ่นใหม่ครบ 48 ชุด (45 รุ่นกล่อง) รวมถึง PCX 160 ปี 2025 (K1ZT-TC1 / TF1 จอสี), Lead 125 2025 (K2TG), Click 160 (K2SF) และ Giorno+ (K3MF)</li>
<li>ระบบ Auto-Detect กล่อง ECU อัตโนมัติ เสียบสายติดปุ๊บ ตรวจจับรหัสกล่องและเติมค่าให้อัตโนมัติทันที พร้อมหน้าจอเชื่อมต่อแบบใหม่สะอาดตาไร้ข้อความแดงกวนสายตา</li>
<li>ระบบความปลอดภัยอัจฉริยะ: แจ้งเตือนและล็อกปุ่มอัดไฟล์อัตโนมัติสำหรับกล่องรุ่นใหม่ 256KB/384KB หรือกล่องที่ยังไม่มีโปรโตคอลในระบบ ป้องกันกล่องเสียหาย 100% (ส่วนกล่องตระกูล 48KB–128KB ดูด-อัดไฟล์ได้ตามปกติ)</li>
<li>เพิ่มปุ่มลัดเปิด "การเชื่อมต่อ OTG" สำหรับมือถือ OPPO / Vivo / Realme (ไม่ต้องเปิดโหมดผู้พัฒนา แอปธนาคารใช้งานได้ปกติ)</li></ul></details>`;
card.after(w)}

const head=$("header");
if(head){const bar=document.createElement("div");bar.className="announce-bar";bar.setAttribute("role","note");
bar.innerHTML=`<b>🎉 อัปเดตใหม่ล่าสุด v5.23.0!</b> แก้ไขจุดแสดงผลตารางจูนครบ 49 รุ่นกล่อง, เพิ่มระบบเลือกจับคู่ไฟล์ .xdf ด้วยตัวเอง (Manual Match), อัปเกรดหน้า AFR / Lambda / สวิตช์เปิด-ปิด O2 และระบบแปลงรหัสกล่อง ECU อัตโนมัติ — <a href="#get-free">กดดาวน์โหลดติดตั้งทับตัวเดิมได้ทันที</a> (คีย์เดิมใช้งานต่อได้เลย)`;
head.after(bar)}

const news=document.querySelector("section.news");
if(news){const groups=[
["🎁 ของขวัญปีใหม่: โหลดฟรีเต็มระบบ ขอรับคีย์ได้ที่ร้าน",["โหลดติดตั้งฟรี แล้วทักแชท Facebook / อีเมล รับรหัสคีย์เปิดใช้งานกับแอดมินได้ทันที","มีให้เลือกทั้งคีย์ทดลองใช้งาน และคีย์แท้ตลอดชีพ (1 คีย์ ต่อ 1 เครื่อง)","ใช้เน็ตเฉพาะตอนเปิดแอปเพื่อตรวจสอบสิทธิ์ ระหว่างจูนกล่องออฟไลน์ได้ไม่หลุด"]],
["🔧 จูนได้มากขึ้น",["ไฟล์ .xdf ในแอปเพิ่มจาก 11 เป็น 43 ชุด","รหัสรุ่นที่เพิ่ม: K04, K0F, K0G, K0WF, K12M, K1T, K1ZF, K1ZP, K20J, K26, K2TA, K33, K36F, K36S, K3MF, K58, K59K, K60F, K73, K97F, KWW, KYL, KZZJ","เปิด/ปิดโค้ด DTC และเซนเซอร์ทีละรายการ ในรุ่นที่ .xdf รองรับ","มีปุ่ม \"ย้อน\" และ \"ทำซ้ำ\" แก้พลาดก็กลับได้","ตารางลื่นขึ้น จัดหมวดหมู่แบบ TunerPro","เปิดไฟล์ .xdf ที่มีภาษาไทยได้"]],
["🛡️ อัดไฟล์อุ่นใจขึ้น",["ตรวจว่ากล่อง ECU กับไฟล์ตรงกันก่อนเขียน ถ้าไม่ตรงหรือยืนยันไม่ได้ ระบบจะล็อก","เช็กแรงดันไฟ เครื่องดับ และ Checksum พร้อมแสดงจุดที่ต่างก่อนเขียน","ต้องกดยืนยัน 2 จังหวะ กันกดพลาด"]],
["📊 ใช้งานสะดวกขึ้น",["หน้าเชื่อมต่อแบบเต็มจอ ปุ่มใหญ่ กดง่าย","เก็บประวัติการเชื่อมต่อและส่งออกได้","แสดงค่า AFR โดยประมาณจากเซนเซอร์ O2","ตัวการ์ตูนวิ่งตามค่าเซนเซอร์สด ปรับขนาดและความสว่างได้","รองรับเมาส์และคีย์บอร์ดบนแท็บเล็ต"]]];
news.innerHTML=`<h2>มีอะไรใหม่ใน MUNHOM v5.17.2 (อัปเดตต้อนรับปีใหม่ 1 ม.ค. 2027)</h2>`+groups.map(([h,l])=>`<div class="n5"><h3>${h}</h3><ul>${l.map(x=>`<li>${x}</li>`).join("")}</ul></div>`).join("")}

const css=document.createElement("style");css.textContent=`.announce-bar{padding:10px 16px;text-align:center;font-size:.9rem;line-height:1.55;color:#fff;background:linear-gradient(90deg,#b31212,#b34700);border-bottom:2px solid #ffd36b}.announce-bar b{color:#ffe9a8}.announce-bar a{color:#fff;font-weight:700;text-decoration:underline}
.t5-ver{margin:0 0 10px;font-size:.95rem;font-weight:800;color:#22d65a;text-shadow:none}
.whats-new{max-width:620px;margin:12px auto;padding:14px;text-align:left;border:2px solid #22d65a;border-radius:14px;background:#0a0808e6}.whats-new h2{margin:0 0 8px;font-size:1.1rem;line-height:1.4}.whats-new ul{margin:0;padding-left:18px;font-size:.9rem;line-height:1.6}.whats-new li{margin:6px 0}#get-free .whats-new p{margin:0 0 6px;font-size:.9rem;font-weight:700;color:#ffd36b;text-shadow:none;text-align:left}.whats-new details{margin-top:10px}.whats-new summary{font-size:.9rem;cursor:pointer}
.trial517{max-width:620px;margin:12px auto;padding:0 14px 14px;text-align:center;border:2px solid #ff7b00;border-radius:16px;background:linear-gradient(160deg,#1d0707,#0a0808 60%);box-shadow:0 0 24px #e6191955;overflow:hidden}
.t5-ribbon{margin:0 -14px 12px;padding:10px 12px;background:linear-gradient(90deg,#e61919,#ff7b00);color:#fff;font-weight:800;font-size:.9rem}
.t5-logo{display:flex;align-items:center;justify-content:center;gap:10px;margin-bottom:12px;font-style:italic;color:#fff}.t5-logo img{border-radius:12px}
a.t5-btn{display:block;padding:16px 12px;border-radius:12px;background:linear-gradient(90deg,#e61919,#ff7b00);color:#fff;font-weight:900;font-size:clamp(1rem,4.8vw,1.35rem);text-decoration:none;transition:box-shadow .25s,transform .15s}
a.t5-btn[href]:hover,a.t5-btn[href]:active,a.t5-btn[href]:focus-visible{box-shadow:0 0 26px #ff7b00;transform:translateY(-1px)}
a.t5-btn[aria-disabled]{opacity:.6;cursor:default}.t5-note{font-size:.85rem;margin:10px 0 0}a.t5-key{display:inline-block;margin-top:10px;padding:9px 18px;border-radius:999px;background:#08783e;border:1px solid #22d65a;color:#fff;font-weight:700;font-size:.9rem;text-decoration:none}.t5-wait{font-size:.8rem;color:#ffd36b;margin:6px 0 0}
.news .n5{margin-top:12px;padding:10px 12px;border-left:3px solid #ff7b00;border-radius:8px;background:#ffffff0a}.news .n5 h3{margin:0 0 6px;font-size:1rem;color:#ffd36b}.news h2{font-size:1.15rem;line-height:1.4}`;
document.head.append(css)})();

// USB chip capability matrix, right under the hero slider
(()=>{const show=$(".showcase");if(!show)return;
const f=document.createElement("figure");f.className="chip-top";
f.innerHTML='<img src="chip-matrix2.webp" alt="ตารางความสามารถชิป USB / USB Chip Capability Matrix"><figcaption><span lang="th">ตารางความสามารถชิป USB (แตะเพื่อขยาย)</span><span lang="en">USB Chip Capability Matrix (tap to enlarge)</span></figcaption>';
f.firstChild.onclick=e=>{const z=$("#zoombox img");z.src=e.target.src;z.alt=e.target.alt;$("#zoombox").showModal()};
show.append(f);
const css=document.createElement("style");css.textContent=`.chip-top{max-width:900px;margin:14px auto 0;text-align:center}.chip-top img{display:block;width:100%;height:auto;border-radius:10px;cursor:zoom-in}.chip-top figcaption{margin-top:6px;font-size:.85rem}`;document.head.append(css)})();
