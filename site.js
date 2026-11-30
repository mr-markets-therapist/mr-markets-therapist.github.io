{
const root=document.documentElement;root.classList.add("js");
const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
// load choreography: masked headline lines, then staggered rises
const masks=[...document.querySelectorAll(".mask")],rises=[...document.querySelectorAll(".rise")];
const show=()=>{masks.forEach((m,i)=>setTimeout(()=>m.classList.add("in"),still?0:120+i*110));rises.forEach((r,i)=>setTimeout(()=>r.classList.add("in"),still?0:350+i*60))};
requestAnimationFrame(show);
setTimeout(()=>{masks.forEach(m=>m.classList.add("in"));rises.forEach(r=>r.classList.add("in"))},2500);// fail-safe
// count-up figures
const fmt=(v,d)=>v.toFixed(d);
const counters=document.querySelectorAll("[data-count]");
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const el=e.target,to=+el.dataset.count,d=+(el.dataset.dec||0),pre=el.dataset.pre||"",suf=el.dataset.suf||"";if(still){el.textContent=pre+fmt(to,d)+suf;return}const t0=performance.now(),dur=1400;const step=t=>{const k=Math.min(1,(t-t0)/dur),e2=1-(1-k)**3;el.textContent=pre+fmt(to*e2,d)+suf;if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}),{threshold:.4});
counters.forEach(c=>io.observe(c));
// editor's note: words fill from grey to ink as it scrolls
const st=document.querySelector(".statement");
if(st){const words=st.textContent.trim().split(/\s+/);st.innerHTML=words.map(w=>`<span class="w">${w.replace(/&/g,"&amp;").replace(/</g,"&lt;")}</span> `).join("");const ws=[...st.querySelectorAll(".w")];
 const fill=()=>{const r=st.getBoundingClientRect(),vh=innerHeight;const p=still?1:Math.min(1,Math.max(0,(vh*.85-r.top)/(r.height+vh*.35)));const n=Math.round(p*ws.length);ws.forEach((w,i)=>w.classList.toggle("on",i<n))};
 addEventListener("scroll",fill,{passive:true});addEventListener("resize",fill);fill()}
// section filter on the front page
const btns=document.querySelectorAll("[data-filter]"),stories=document.querySelectorAll(".story"),empty=document.querySelector(".empty");
btns.forEach(b=>b.addEventListener("click",()=>{const f=b.dataset.filter;btns.forEach(x=>x.setAttribute("aria-pressed",x===b?"true":"false"));let shown=0;stories.forEach(s=>{const ok=f==="all"||s.dataset.topic===f;s.hidden=!ok;if(ok)shown++});if(empty)empty.hidden=shown>0;document.getElementById("stories").scrollIntoView({behavior:still?"auto":"smooth",block:"start"})}));
}
