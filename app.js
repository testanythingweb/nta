// ===== NTA Parody Shared JS =====
export function roast(msg){
  const b=document.createElement("div");
  b.className="roast-banner";
  b.textContent=msg;
  document.body.prepend(b);
  setTimeout(()=>b.remove(),7000);
}
export function fakeLoader(text="Loading... (like NTA results, forever)"){
  const d=document.createElement("div");
  d.style.cssText="position:fixed;inset:0;background:rgba(255,255,255,.94);display:grid;place-items:center;z-index:9999;font-weight:700;color:#0b3d6b;font-size:18px;text-align:center;padding:20px;";
  d.textContent=text;
  document.body.appendChild(d);
  return ()=>d.remove();
}
export const NTA_JOKES=[
  "Server crashed? That's not a bug, that's a feature.",
  "Answer key revised. Your hard work? Not revised.",
  "Result coming soon. 'Soon' is a relative term.",
  "Helpline busy since 2019. Please hold.",
  "Exam postponed. Your anxiety? On schedule.",
  "Center allocated 300 km away. 'Standard center,' they said.",
  "Admit card download window closed. Your fault, obviously.",
  "Objection window: where objections go to die.",
  "Transparently useless since 2019.",
  "We don't test knowledge. We test tolerance."
];
export function randomJoke(){return NTA_JOKES[Math.floor(Math.random()*NTA_JOKES.length)]}

export function highlightNav(){
  const path=location.pathname.replace(/\/$/,"")||"/";
  document.querySelectorAll(".nta-nav__link").forEach(a=>{
    const href=a.getAttribute("href");
    if(href && (href===path || href===path+".html")) a.setAttribute("aria-current","page");
  });
}
export function initCarousel(selector=".nta-hero-carousel__img", images=[]){
  const img=document.querySelector(selector);
  if(!img||!images.length) return;
  let i=0;
  setInterval(()=>{i=(i+1)%images.length; img.src=`/image/${images[i]}`;},3500);
}