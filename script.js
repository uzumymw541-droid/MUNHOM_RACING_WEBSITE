const $=s=>document.querySelector(s),root=document.documentElement;
const say=(th,en)=>root.lang==="th"?th:en;
let timer;function toast(t){const e=$("#toast");e.textContent=t;e.hidden=false;clearTimeout(timer);timer=setTimeout(()=>e.hidden=true,6000)}
try{if(localStorage.getItem("lang")==="en")root.lang="en"}catch{}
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
