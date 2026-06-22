// All MSM global effects. Call useMSMEffects() in Layout.
import { useEffect } from "react";

declare global {
  interface Window {
    __msmInit?: boolean;
    toggleFaq?: (b: HTMLElement) => void;
    runHealthScanner?: () => void;
    nextStep?: (n: number) => void;
    toggleSound?: () => void;
    openMobileMenu?: () => void;
    closeMobileMenu?: () => void;
  }
}

export function useMSMEffects() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    // Re-run scoped pieces each route mount
    initParticles("hero-canvas", 250);
    initTypewriter("typewriter-tagline");
    renderTaxCalendar("tax-calendar");
    initAura("portrait-img", "aura-canvas");
    fetchMarketData();
    fetchRegulatoryUpdates();
    updateAvailability();
    updateLogoState();
    initScramble();
    initSplitText();
    initWeightOfNumbers();
    initCaseDrag();
    initSignature();
    initParallaxQuote();

    const avInt = setInterval(updateAvailability, 1000);
    const clkInt = setInterval(updateClock, 1000);
    const logoInt = setInterval(updateLogoState, 60000);
    const mktInt = setInterval(fetchMarketData, 60000);
    updateClock();

    if (window.__msmInit) {
      return () => {
        clearInterval(avInt); clearInterval(clkInt); clearInterval(logoInt); clearInterval(mktInt);
      };
    }
    window.__msmInit = true;

    // Global one-time effects
    initCursor();
    initClickRipple();
    initMagnetic();
    initScrollProgress();
    initCrosshair();
    initParallax();
    initLoader();

    // Helpers exposed
    window.toggleFaq = (btn: HTMLElement) => {
      const item = btn.closest(".faq-item") as HTMLElement;
      if (!item) return;
      const answer = item.querySelector(".faq-answer") as HTMLElement;
      const icon = item.querySelector(".faq-icon") as HTMLElement;
      const isOpen = answer.style.display === "block";
      answer.style.display = isOpen ? "none" : "block";
      icon.textContent = isOpen ? "+" : "−";
      btn.setAttribute("aria-expanded", isOpen ? "false" : "true");
    };

    window.nextStep = (step: number) => {
      document.querySelectorAll('[id^="form-step-"]').forEach((el) => ((el as HTMLElement).style.display = "none"));
      const target = document.getElementById("form-step-" + step);
      if (target) target.style.display = "block";
      const lbl = document.getElementById("step-label");
      if (lbl) lbl.textContent = `STEP ${step} OF 3`;
      document.querySelectorAll(".step-dot").forEach((dot, i) => {
        (dot as HTMLElement).style.background = i < step ? "#B09E80" : "rgba(176,158,128,0.2)";
      });
    };

    window.runHealthScanner = runHealthScanner;

    let soundOn = false;
    window.toggleSound = () => {
      const audio = document.getElementById("ambient-audio") as HTMLAudioElement | null;
      const btn = document.getElementById("sound-btn");
      if (!audio || !btn) return;
      if (soundOn) { audio.pause(); btn.textContent = "♪ OFF"; (btn as HTMLElement).style.color = "#7a6e5e"; }
      else { audio.volume = 0.08; audio.play().catch(() => {}); btn.textContent = "♪ ON"; (btn as HTMLElement).style.color = "#B09E80"; }
      soundOn = !soundOn;
    };

    window.openMobileMenu = () => { const m = document.getElementById("mobile-menu"); if (m) { m.style.opacity = "1"; m.style.pointerEvents = "all"; } };
    window.closeMobileMenu = () => { const m = document.getElementById("mobile-menu"); if (m) { m.style.opacity = "0"; m.style.pointerEvents = "none"; } };

    return () => {
      clearInterval(avInt); clearInterval(clkInt); clearInterval(logoInt); clearInterval(mktInt);
    };
  }, []);
}

function initCursor() {
  if ("ontouchstart" in window) return;
  const dot = document.createElement("div");
  dot.style.cssText = `width:5px;height:5px;background:#B09E80;border-radius:50%;position:fixed;pointer-events:none;z-index:99999;transform:translate(-50%,-50%);transition:opacity .2s;`;
  document.body.appendChild(dot);
  const ring = document.createElement("div");
  ring.style.cssText = `width:36px;height:36px;border:1.5px solid #B09E80;border-radius:50%;position:fixed;pointer-events:none;z-index:99998;transform:translate(-50%,-50%);transition:width .3s,height .3s,background .3s,box-shadow .3s;display:flex;align-items:center;justify-content:center;`;
  document.body.appendChild(ring);
  const ringText = document.createElement("span");
  ringText.style.cssText = `font-family:'DM Mono',monospace;font-size:7px;color:#B09E80;letter-spacing:.2em;opacity:0;transition:opacity .3s;text-transform:uppercase;white-space:nowrap;`;
  ring.appendChild(ringText);
  let mx=0,my=0,rx=0,ry=0,smoke=0;
  document.addEventListener("mousemove",(e)=>{ mx=e.clientX; my=e.clientY; dot.style.left=mx+"px"; dot.style.top=my+"px"; if(smoke<12){smoke++; const s=document.createElement("div"); s.style.cssText=`position:fixed;left:${mx}px;top:${my}px;width:4px;height:4px;background:rgba(176,158,128,.5);border-radius:50%;pointer-events:none;z-index:99997;transform:translate(-50%,-50%);transition:all 700ms ease-out;`; document.body.appendChild(s); requestAnimationFrame(()=>{ s.style.width="10px"; s.style.height="10px"; s.style.opacity="0"; }); setTimeout(()=>{s.remove();smoke--;},700); } });
  (function lerp(){ rx+=(mx-rx)*.10; ry+=(my-ry)*.10; ring.style.left=rx+"px"; ring.style.top=ry+"px"; requestAnimationFrame(lerp); })();

  const obs = new MutationObserver(() => bindHovers());
  obs.observe(document.body, { childList: true, subtree: true });
  function bindHovers() {
    document.querySelectorAll<HTMLElement>("[data-cursor-expand]").forEach(el => {
      if ((el as any).__bound) return; (el as any).__bound = true;
      el.addEventListener("mouseenter",()=>{ ring.style.width="120px"; ring.style.height="120px"; ring.style.background="rgba(176,158,128,.08)"; ring.style.boxShadow="0 0 24px rgba(176,158,128,.35)"; ringText.textContent="VIEW PROFILE"; ringText.style.opacity="1"; });
      el.addEventListener("mouseleave",()=>{ ring.style.width="36px"; ring.style.height="36px"; ring.style.background="transparent"; ring.style.boxShadow=""; ringText.style.opacity="0"; });
    });
    document.querySelectorAll<HTMLElement>("button, a").forEach(el => {
      if ((el as any).__bound2) return; (el as any).__bound2 = true;
      el.addEventListener("mouseenter",()=>{ dot.style.opacity="0"; ring.style.width="48px"; ring.style.height="48px"; ring.style.background="rgba(176,158,128,.15)"; });
      el.addEventListener("mouseleave",()=>{ dot.style.opacity="1"; ring.style.width="36px"; ring.style.height="36px"; ring.style.background="transparent"; });
    });
  }
  bindHovers();
  document.addEventListener("click",()=>{ ring.style.transform="translate(-50%,-50%) scale(1.4)"; setTimeout(()=>{ ring.style.transform="translate(-50%,-50%) scale(1)"; },250); });
  document.body.style.cursor = "none";
}

function initClickRipple() {
  document.addEventListener("click",(e)=>{
    for(let i=0;i<3;i++){
      const r=document.createElement("div");
      r.style.cssText=`position:fixed;left:${e.clientX}px;top:${e.clientY}px;width:0;height:0;border:1px solid rgba(176,158,128,${0.6-i*0.15});border-radius:50%;pointer-events:none;z-index:99996;transform:translate(-50%,-50%);transition:all ${0.6+i*0.15}s cubic-bezier(.16,1,.3,1);transition-delay:${i*0.08}s;`;
      document.body.appendChild(r);
      requestAnimationFrame(()=>{ r.style.width=`${60+i*20}px`; r.style.height=`${60+i*20}px`; r.style.opacity="0"; });
      setTimeout(()=>r.remove(),900+i*150);
    }
  });
}

function initMagnetic() {
  const obs = new MutationObserver(()=>bind());
  obs.observe(document.body,{childList:true,subtree:true});
  function bind() {
    document.querySelectorAll<HTMLElement>(".btn-primary, .btn-ghost, button").forEach(btn=>{
      if((btn as any).__mag) return; (btn as any).__mag=true;
      btn.addEventListener("mousemove",(e)=>{
        const r=btn.getBoundingClientRect(); const cx=r.left+r.width/2, cy=r.top+r.height/2;
        const dx=e.clientX-cx, dy=e.clientY-cy; const d=Math.sqrt(dx*dx+dy*dy); const max=80;
        if(d<max){ const f=(max-d)/max; btn.style.transform=`translate(${dx*f*.35}px,${dy*f*.35}px)`; }
      });
      btn.addEventListener("mouseleave",()=>{ btn.style.transform="translate(0,0)"; btn.style.transition="transform .6s cubic-bezier(.34,1.56,.64,1)"; setTimeout(()=>{ btn.style.transition="transform .3s cubic-bezier(.16,1,.3,1)"; },600); });
    });
  }
  bind();
}

function initScrollProgress() {
  const bar=document.createElement("div");
  bar.style.cssText="position:fixed;top:0;left:0;height:2px;width:0%;background:#B09E80;z-index:999999;transition:width .1s linear;";
  document.body.appendChild(bar);
  window.addEventListener("scroll",()=>{ const p=window.scrollY/(document.documentElement.scrollHeight-window.innerHeight)*100; bar.style.width=p+"%"; },{passive:true});
}

function initCrosshair() {
  const c=document.createElement("div");
  c.style.cssText="position:fixed;pointer-events:none;z-index:9000;opacity:0;transition:opacity .3s;";
  c.innerHTML=`<div id="ch-top" style="position:absolute;width:1px;height:0;background:#B09E80;left:50%;top:0;transform:translateX(-50%);transition:height .4s cubic-bezier(.16,1,.3,1)"></div><div id="ch-bottom" style="position:absolute;width:1px;height:0;background:#B09E80;left:50%;bottom:0;transform:translateX(-50%);transition:height .4s cubic-bezier(.16,1,.3,1)"></div><div id="ch-left" style="position:absolute;height:1px;width:0;background:#B09E80;top:50%;left:0;transform:translateY(-50%);transition:width .4s cubic-bezier(.16,1,.3,1)"></div><div id="ch-right" style="position:absolute;height:1px;width:0;background:#B09E80;top:50%;right:0;transform:translateY(-50%);transition:width .4s cubic-bezier(.16,1,.3,1)"></div>`;
  document.body.appendChild(c);
  const obs=new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting){
      const r=e.target.getBoundingClientRect();
      c.style.left=r.left+"px"; c.style.top=r.top+"px"; c.style.width=r.width+"px"; c.style.height=r.height+"px"; c.style.opacity="1";
      (document.getElementById("ch-top") as HTMLElement).style.height="20px";
      (document.getElementById("ch-bottom") as HTMLElement).style.height="20px";
      (document.getElementById("ch-left") as HTMLElement).style.width="20px";
      (document.getElementById("ch-right") as HTMLElement).style.width="20px";
      setTimeout(()=>{ c.style.opacity="0"; ["ch-top","ch-bottom"].forEach(id=>(document.getElementById(id) as HTMLElement).style.height="0"); ["ch-left","ch-right"].forEach(id=>(document.getElementById(id) as HTMLElement).style.width="0"); },1200);
    }
  }),{threshold:.3});
  const m=new MutationObserver(()=>document.querySelectorAll("section").forEach(s=>obs.observe(s)));
  m.observe(document.body,{childList:true,subtree:true});
  document.querySelectorAll("section").forEach(s=>obs.observe(s));
}

function initParallax() {
  const handle = ()=>{ document.querySelectorAll<HTMLElement>("[data-parallax]").forEach(el=>{
    const depth=parseFloat(el.getAttribute("data-parallax")||"0.1");
    const x=(mousePX/window.innerWidth-0.5)*2, y=(mousePY/window.innerHeight-0.5)*2;
    el.style.transform=`translate(${x*depth*20}px,${y*depth*20}px)`; el.style.transition="transform .1s linear";
  }); };
  let mousePX=0,mousePY=0;
  document.addEventListener("mousemove",e=>{ mousePX=e.clientX; mousePY=e.clientY; handle(); });
}

function initLoader() {
  const l=document.createElement("div");
  l.id="loader";
  l.style.cssText="position:fixed;inset:0;background:#111317;z-index:9999999;display:flex;flex-direction:column;align-items:center;justify-content:center;";
  l.innerHTML=`<div style="font-family:'Fraunces',serif;font-style:italic;font-weight:200;font-size:36px;color:#EFEFEA;margin-bottom:8px;">MSM Advisory</div><div style="font-family:'DM Mono',monospace;font-size:8.5px;letter-spacing:.35em;color:#7a6e5e;margin-bottom:40px;">MALIK SUNIL &amp; COMPANY · EST. 2012</div><div style="width:220px;height:1px;background:rgba(176,158,128,.2);position:relative;"><div id="loader-bar" style="height:100%;width:0;background:#B09E80;transition:width 1.5s cubic-bezier(.16,1,.3,1)"></div></div>`;
  document.body.appendChild(l);
  requestAnimationFrame(()=>{ const b=document.getElementById("loader-bar"); if(b) b.style.width="100%"; });
  setTimeout(()=>{ l.style.transition="opacity .8s"; l.style.opacity="0"; setTimeout(()=>l.remove(),800); },1700);
}

function initParticles(id: string, count: number) {
  const canvas = document.getElementById(id) as HTMLCanvasElement | null;
  if (!canvas) return;
  if ((canvas as any).__init) return; (canvas as any).__init = true;
  const ctx = canvas.getContext("2d")!;
  let W=canvas.offsetWidth, H=canvas.offsetHeight;
  canvas.width=W; canvas.height=H;
  let mx=W/2,my=H/2;
  const isMobile=window.innerWidth<768;
  const n=isMobile?80:count;
  const p=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.8,vy:(Math.random()-.5)*.8,radius:.5+Math.random()*1.7,alpha:.06+Math.random()*.34,pulsePhase:Math.random()*Math.PI*2,pulseSpeed:.004+Math.random()*.008}));
  canvas.addEventListener("mousemove",e=>{ const r=canvas.getBoundingClientRect(); mx=e.clientX-r.left; my=e.clientY-r.top; });
  window.addEventListener("resize",()=>{ W=canvas.offsetWidth; H=canvas.offsetHeight; canvas.width=W; canvas.height=H; });
  (function loop(){
    ctx.clearRect(0,0,W,H);
    p.forEach(pa=>{
      pa.x+=pa.vx+(mx/W-.5)*.08; pa.y+=pa.vy+(my/H-.5)*.08; pa.pulsePhase+=pa.pulseSpeed;
      const dx=pa.x-mx,dy=pa.y-my,d=Math.sqrt(dx*dx+dy*dy);
      if(d<100){ const f=(100-d)/100*.6; pa.x+=(dx/d)*f; pa.y+=(dy/d)*f; }
      if(pa.x<0)pa.x=W; if(pa.x>W)pa.x=0; if(pa.y<0)pa.y=H; if(pa.y>H)pa.y=0;
      const a=pa.alpha*(.7+.3*Math.sin(pa.pulsePhase));
      ctx.beginPath(); ctx.arc(pa.x,pa.y,pa.radius,0,Math.PI*2); ctx.fillStyle=`rgba(176,158,128,${a})`; ctx.fill();
    });
    for(let i=0;i<p.length;i++) for(let j=i+1;j<p.length;j++){
      const dx=p[i].x-p[j].x,dy=p[i].y-p[j].y,d=Math.sqrt(dx*dx+dy*dy);
      if(d<160){ const o=(1-d/160)*.12; ctx.beginPath(); ctx.moveTo(p[i].x,p[i].y); ctx.lineTo(p[j].x,p[j].y); ctx.strokeStyle=`rgba(176,158,128,${o})`; ctx.lineWidth=.5; ctx.stroke(); }
    }
    requestAnimationFrame(loop);
  })();
}

function initTypewriter(id: string) {
  const el=document.getElementById(id); if(!el) return; if((el as any).__tw) return; (el as any).__tw=true;
  const t=["Where Compliance Meets Strategy.","12 Years. Zero Compromise.","India's Ambitious Enterprises Trust MSM.","Institutional Grade. Human Scale.","Your Capital Protected. Your Future Structured."];
  let c=0,i=0,del=false;
  (function type(){ const tx=t[c]; if(del){ el.textContent=tx.substring(0,i-1); i--; } else { el.textContent=tx.substring(0,i+1); i++; }
    let s=del?40:80; if(!del&&i===tx.length){ s=2000; del=true; } else if(del&&i===0){ del=false; c=(c+1)%t.length; s=400; }
    setTimeout(type,s);
  })();
}

const TAX_DATES: Record<number, {date:number,label:string,type:string}[]> = {
  1:[{date:7,label:"TDS Deposit — Dec Quarter",type:"tds"},{date:15,label:"Advance Tax Installment 3 (75%)",type:"advance"},{date:31,label:"GSTR-9 Annual Return Deadline",type:"gst"}],
  2:[{date:7,label:"TDS Deposit — Jan",type:"tds"},{date:15,label:"GSTR-1 Monthly Return",type:"gst"}],
  3:[{date:7,label:"TDS Deposit — Feb",type:"tds"},{date:15,label:"Advance Tax Final Installment (100%)",type:"advance"},{date:31,label:"Year End — Close Books",type:"important"}],
  4:[{date:7,label:"TDS Deposit — Mar",type:"tds"},{date:30,label:"PF/ESI Annual Returns",type:"compliance"}],
  5:[{date:7,label:"TDS Deposit — Apr",type:"tds"},{date:31,label:"Income Tax Return — Audit Cases Deadline",type:"itr"}],
  6:[{date:7,label:"TDS Deposit — May",type:"tds"},{date:15,label:"Advance Tax Installment 1 (15%)",type:"advance"},{date:30,label:"TDS Certificate Issue Deadline",type:"tds"}],
  7:[{date:7,label:"TDS Deposit — Jun",type:"tds"},{date:31,label:"ITR Filing Deadline — Non-Audit",type:"itr"}],
  8:[{date:7,label:"TDS Deposit — Jul",type:"tds"},{date:31,label:"Tax Audit Report Deadline",type:"audit"}],
  9:[{date:7,label:"TDS Deposit — Aug",type:"tds"},{date:15,label:"Advance Tax Installment 2 (45%)",type:"advance"},{date:30,label:"Transfer Pricing Report Deadline",type:"important"}],
  10:[{date:7,label:"TDS Deposit — Sep",type:"tds"},{date:31,label:"ITR Filing Deadline — Audit Cases",type:"itr"}],
  11:[{date:7,label:"TDS Deposit — Oct",type:"tds"},{date:15,label:"GSTR-1 Monthly Return",type:"gst"}],
  12:[{date:7,label:"TDS Deposit — Nov",type:"tds"},{date:15,label:"Advance Tax Installment 3 — Corporate",type:"advance"},{date:31,label:"Belated ITR Last Date",type:"itr"}],
};
function renderTaxCalendar(id: string) {
  const c=document.getElementById(id); if(!c) return; if((c as any).__tc) return; (c as any).__tc=true;
  const months=["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];
  const colors: Record<string,string> = {tds:"#7a6e5e",advance:"#B09E80",gst:"#B09E80",itr:"#EFEFEA",audit:"#B09E80",compliance:"#7a6e5e",important:"#EFEFEA"};
  c.style.cssText="display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:#B09E80;border:1px solid #B09E80;";
  for(let m=1;m<=12;m++){
    const cell=document.createElement("div"); cell.style.cssText="background:#111317;padding:20px;";
    const dates=TAX_DATES[m]||[];
    cell.innerHTML=`<div style="font-family:'DM Mono',monospace;font-size:9px;letter-spacing:.3em;color:#B09E80;margin-bottom:12px;">${months[m-1]}</div>${dates.map(d=>`<div style="margin-bottom:8px;padding-bottom:8px;border-bottom:1px solid rgba(176,158,128,.08);"><span style="font-family:'DM Mono',monospace;font-size:8px;color:${colors[d.type]};letter-spacing:.2em">${d.date} — </span><span style="font-family:'Inter',sans-serif;font-size:12px;font-weight:300;color:rgba(239,239,234,.7);line-height:1.6">${d.label}</span></div>`).join("")}`;
    c.appendChild(cell);
  }
}

function initAura(pid: string, cid: string) {
  const portrait=document.getElementById(pid); const canvas=document.getElementById(cid) as HTMLCanvasElement|null;
  if(!portrait||!canvas) return; if((canvas as any).__a) return; (canvas as any).__a=true;
  const ctx=canvas.getContext("2d")!; canvas.width=600; canvas.height=600;
  canvas.style.cssText="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);pointer-events:none;opacity:0;transition:opacity .5s;";
  const kw=["PRECISION","AUTHORITY","TRUST","12 YEARS","ICAI","ZERO COMPROMISE"];
  let angle=0,frame=0;
  function draw(){
    ctx.clearRect(0,0,600,600);
    const cx=300,cy=300;
    [{r:160,a:.15},{r:220,a:.10},{r:280,a:.06}].forEach((ring,i)=>{
      const pu=.5+.5*Math.sin(Date.now()*.001+i);
      ctx.beginPath(); ctx.arc(cx,cy,ring.r+pu*5,0,Math.PI*2); ctx.strokeStyle=`rgba(176,158,128,${ring.a+pu*.05})`; ctx.lineWidth=1; ctx.stroke();
    });
    kw.forEach((w,i)=>{ const a=angle+(i/kw.length)*Math.PI*2; const r=200+(i%2)*40; const x=cx+Math.cos(a)*r, y=cy+Math.sin(a)*r;
      ctx.font="8px DM Mono"; ctx.fillStyle="rgba(176,158,128,.5)"; ctx.fillText(w,x-ctx.measureText(w).width/2,y);
    });
    angle+=.003; frame=requestAnimationFrame(draw);
  }
  portrait.addEventListener("mouseenter",()=>{ canvas.style.opacity="1"; draw(); });
  portrait.addEventListener("mouseleave",()=>{ canvas.style.opacity="0"; cancelAnimationFrame(frame); });
}

async function fetchMarketData() {
  const symbols=["^NSEI","^BSESN","USDINR=X"]; const labels=["NIFTY 50","SENSEX","USD/INR"];
  if(!document.getElementById("market-strip")) return;
  for(let i=0;i<symbols.length;i++){
    try{
      const url=`https://query1.finance.yahoo.com/v8/finance/chart/${symbols[i]}?interval=1d&range=1d`;
      const res=await fetch(url); const data=await res.json();
      const price=data.chart.result[0].meta.regularMarketPrice;
      const prev=data.chart.result[0].meta.chartPreviousClose;
      const ch=((price-prev)/prev*100).toFixed(2); const up=Number(ch)>=0;
      const el=document.getElementById(`market-${i}`);
      if(el) el.innerHTML=`<span style="font-family:'DM Mono',monospace;font-size:8px;letter-spacing:.25em;color:#7a6e5e">${labels[i]}</span> <span style="font-family:'DM Mono',monospace;font-size:9px;letter-spacing:.2em;color:#B09E80;margin-left:6px">${price.toFixed(2)}</span> <span style="font-family:'DM Mono',monospace;font-size:8px;letter-spacing:.2em;color:${up?"#B09E80":"#7a6e5e"};margin-left:4px">${up?"▲":"▼"} ${Math.abs(Number(ch))}%</span>`;
    }catch(e){
      const el=document.getElementById(`market-${i}`);
      if(el) el.innerHTML=`<span style="font-family:'DM Mono',monospace;font-size:8px;letter-spacing:.25em;color:#7a6e5e">${labels[i]}</span> <span style="font-family:'DM Mono',monospace;font-size:9px;color:#B09E80;margin-left:6px">—</span>`;
    }
  }
}

async function fetchRegulatoryUpdates() {
  const ticker=document.getElementById("regulatory-ticker"); if(!ticker) return;
  const feeds=["https://api.rss2json.com/v1/api.json?rss_url=https%3A%2F%2Fwww.incometaxindia.gov.in%2Frss%2Fnews.xml","https://api.rss2json.com/v1/api.json?rss_url=https%3A%2F%2Fwww.mca.gov.in%2FMinistryV2%2Frss.html"];
  let items: string[]=[];
  for(const u of feeds){ try{ const r=await fetch(u); const d=await r.json(); if(d.items) items=items.concat(d.items.slice(0,5).map((i: any)=>i.title)); }catch{} }
  if(!items.length) items=["CBDT: ITR Filing Deadline Extended","GST Council: New Circular on Input Tax Credit","MCA: Annual Return Filing Update","RBI: Repo Rate Decision Announced","ICAI: New Auditing Standards Effective"];
  const content=items.map(i=>`★ ${i.toUpperCase()}`).join("  ·  ");
  ticker.innerHTML=`<div style="display:inline-block;animation:tickerScroll 30s linear infinite;white-space:nowrap;font-family:'DM Mono',monospace;font-size:8px;letter-spacing:.25em;color:#B09E80;padding-left:24px;">${content}  ·  ${content}</div>`;
}

function updateAvailability() {
  const el=document.getElementById("ca-availability"); if(!el) return;
  const ist=new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Kolkata"}));
  const day=ist.getDay(), hour=ist.getHours();
  const isWD=day>=1&&day<=6, isWH=hour>=9&&hour<19; const ok=isWD&&isWH;
  if(ok){ el.innerHTML=`<span style="display:inline-block;width:6px;height:6px;background:#B09E80;border-radius:50%;animation:pulse 1.5s infinite;margin-right:8px;"></span><span style="font-family:'DM Mono',monospace;font-size:8px;letter-spacing:.2em;color:#B09E80">CA SUNIL MALIK — AVAILABLE FOR CONSULTATION</span>`; }
  else { const nd=new Date(ist); if(hour>=19||!isWD){ nd.setDate(nd.getDate()+(day===6?2:day===0?1:1)); nd.setHours(9,0,0,0); } else nd.setHours(9,0,0,0);
    const diff=nd.getTime()-ist.getTime(); const h=Math.floor(diff/3600000), m=Math.floor((diff%3600000)/60000), s=Math.floor((diff%60000)/1000);
    el.innerHTML=`<span style="display:inline-block;width:6px;height:6px;background:#7a6e5e;border-radius:50%;margin-right:8px;"></span><span style="font-family:'DM Mono',monospace;font-size:8px;letter-spacing:.2em;color:#7a6e5e">NEXT AVAILABLE — ${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}</span>`;
  }
}

function updateClock() {
  const el=document.getElementById("nav-clock"); if(!el) return;
  el.textContent=new Date().toLocaleString("en-US",{timeZone:"Asia/Kolkata",weekday:"short",day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false}).toUpperCase()+" IST";
}

function updateLogoState() {
  const hour=new Date().getHours();
  const logo=document.getElementById("msm-logo"); const sub=document.getElementById("msm-logo-sub"); if(!logo) return;
  let state,glow,op;
  if(hour>=6&&hour<12){ state="MORNING COUNSEL"; glow="drop-shadow(0 0 8px rgba(176,158,128,.6))"; op=1; }
  else if(hour>=12&&hour<17){ state="ACTIVE SESSION"; glow="drop-shadow(0 0 4px rgba(176,158,128,.4))"; op=1; }
  else if(hour>=17&&hour<21){ state="EVENING ADVISORY"; glow="drop-shadow(0 0 6px rgba(176,158,128,.3))"; op=.9; }
  else { state="AFTER HOURS"; glow="none"; op=.5; }
  logo.style.filter=glow; logo.style.opacity=String(op); logo.style.transition="filter 2s ease, opacity 2s ease";
  if(sub) sub.textContent=state;
}

function initScramble() {
  const obs=new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting){
      const el=e.target as HTMLElement; const f=el.getAttribute("data-final"); if(!f) return;
      const isDec=f.includes("."); const num=parseFloat(f); const suf=f.replace(/[0-9.]/g,"");
      const start=performance.now(); const dur=2000;
      (function up(t: number){ const p=Math.min((t-start)/dur,1);
        if(p<1){ el.textContent=Math.floor(Math.random()*num*1.5)+suf; requestAnimationFrame(up); }
        else el.textContent=(isDec?num.toFixed(1):Math.floor(num))+suf;
      })(performance.now());
      obs.unobserve(el);
    }
  }),{threshold:.5});
  document.querySelectorAll("[data-final]").forEach(e=>obs.observe(e));
}

function initSplitText() {
  document.querySelectorAll<HTMLElement>("h1, h2").forEach(el=>{
    if((el as any).__split) return; (el as any).__split=true;
    el.classList.add("split-text");
    const words=el.innerText.split(" ");
    el.innerHTML=words.map(w=>{ const letters=w.split("").map((l,i)=>`<span class="letter" style="transition-delay:${i*.04}s">${l}</span>`).join(""); return `<span class="word">${letters}</span>`; }).join(" ");
  });
  const obs=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add("revealed"); e.target.querySelectorAll<HTMLElement>(".letter").forEach((l,i)=>{ l.style.transitionDelay=`${i*.03}s`; }); } }),{threshold:.2});
  document.querySelectorAll(".split-text").forEach(e=>obs.observe(e));
}

function initWeightOfNumbers() {
  const track=document.getElementById("weight-track"); if(!track) return;
  const panels=document.querySelectorAll<HTMLElement>(".weight-panel"); if(!panels.length) return;
  let filed=false;
  const onScroll=()=>{
    const scrolled=window.scrollY-track.offsetTop;
    const total=track.offsetHeight-window.innerHeight;
    const p=Math.max(0,Math.min(1,scrolled/total));
    const idx=Math.min(Math.floor(p*panels.length),panels.length-1);
    panels.forEach((pa,i)=>pa.style.opacity=i===idx?"1":"0");
    if(idx===2&&!filed){ filed=true; const el=document.getElementById("filing-count"); let c=0; const tgt=847;
      const iv=setInterval(()=>{ c+=Math.ceil(tgt/60); if(c>=tgt){c=tgt;clearInterval(iv);} if(el) el.textContent=String(c); },30);
    }
  };
  window.addEventListener("scroll",onScroll,{passive:true}); onScroll();
}

function initCaseDrag() {
  const t=document.getElementById("case-track") as HTMLElement|null; if(!t) return;
  let down=false,sx=0,sl=0;
  t.addEventListener("mousedown",e=>{ down=true; t.classList.add("dragging"); sx=e.pageX-t.offsetLeft; sl=t.scrollLeft; });
  t.addEventListener("mouseleave",()=>{ down=false; t.classList.remove("dragging"); });
  t.addEventListener("mouseup",()=>{ down=false; t.classList.remove("dragging"); });
  t.addEventListener("mousemove",e=>{ if(!down) return; e.preventDefault(); t.scrollLeft=sl-(e.pageX-t.offsetLeft-sx); });
}

function initSignature() {
  const p=document.getElementById("sig-path") as unknown as SVGPathElement|null; if(!p) return; if((p as any).__s) return; (p as any).__s=true;
  const len=p.getTotalLength(); p.style.strokeDasharray=String(len); p.style.strokeDashoffset=String(len); p.style.transition="none";
  const c=document.getElementById("signature-container"); if(!c) return;
  const obs=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ p.style.transition="stroke-dashoffset 2s cubic-bezier(.16,1,.3,1)"; p.style.strokeDashoffset="0"; obs.unobserve(e.target); } }),{threshold:.5});
  obs.observe(c);
}

function initParallaxQuote() {
  const onScroll=()=>{ const s=document.getElementById("quote-wall"); if(!s) return;
    const r=s.getBoundingClientRect(); const p=-r.top/window.innerHeight;
    const bg=document.getElementById("quote-bg"); const mid=document.getElementById("quote-mid");
    if(bg) bg.style.transform=`translateY(${p*60}px)`;
    if(mid) mid.style.transform=`translateY(${p*30}px)`;
  };
  window.addEventListener("scroll",onScroll,{passive:true});
}

function runHealthScanner() {
  const turnover=parseFloat((document.getElementById("scanner-turnover") as HTMLInputElement)?.value||"0");
  const entity=(document.getElementById("scanner-entity") as HTMLSelectElement)?.value||"";
  const industry=(document.getElementById("scanner-industry") as HTMLSelectElement)?.value||"";
  if(!turnover||!entity||!industry){ alert("Please fill all fields"); return; }
  let score=100; const risks: string[]=[], opps: string[]=[];
  if(turnover>1&&entity==="proprietorship"){ score-=12; risks.push("Entity type not optimal for turnover above ₹1 Cr — tax exposure elevated"); }
  if(turnover>5&&entity!=="private_limited"){ score-=8; risks.push("Private Limited structure recommended for turnover above ₹5 Cr"); }
  if(turnover>10){ score-=5; risks.push("Transfer pricing documentation may be required for related party transactions"); }
  if(industry==="real_estate"){ score-=6; risks.push("RERA compliance audit recommended for real estate entities"); }
  if(industry==="export"){ score-=4; risks.push("FEMA compliance and DTAA planning critical for export businesses"); }
  if(turnover>2) opps.push("GST input tax credit optimisation can reduce effective tax rate by 3–8%");
  if(turnover>5) opps.push("Advance tax planning can free up ₹2–15L in working capital annually");
  if(entity==="private_limited"&&turnover<10) opps.push("Section 44AB tax audit can be leveraged for enhanced credibility with lenders");
  if(turnover>25) opps.push("Transfer pricing structuring can achieve 12–18% effective tax reduction");
  if(industry==="startup") opps.push("80-IAC tax holiday: 3-year 100% profit deduction available for DPIIT-recognised startups");
  score=Math.max(score,40);
  const r=document.getElementById("scanner-result"); if(!r) return;
  r.innerHTML=`<div style="text-align:center;padding:40px 0;"><div style="font-family:'DM Mono',monospace;font-size:9px;letter-spacing:.3em;color:#7a6e5e;margin-bottom:16px;">MSM FINANCIAL HEALTH SCORE</div><div style="width:120px;height:120px;margin:0 auto 24px;position:relative;"><svg viewBox="0 0 120 120" style="width:100%;height:100%"><circle cx="60" cy="60" r="54" fill="none" stroke="rgba(176,158,128,.1)" stroke-width="4"/><circle cx="60" cy="60" r="54" fill="none" stroke="#B09E80" stroke-width="4" stroke-dasharray="${(score/100)*339} 339" transform="rotate(-90 60 60)" style="transition:stroke-dasharray 1.5s cubic-bezier(.16,1,.3,1)"/></svg><div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);font-family:'Fraunces',serif;font-style:italic;font-size:36px;font-weight:200;color:#B09E80">${score}</div></div><div style="font-family:'DM Mono',monospace;font-size:8px;letter-spacing:.25em;color:#7a6e5e;margin-bottom:32px;">OUT OF 100</div><div style="text-align:left;max-width:480px;margin:0 auto;"><div style="font-family:'DM Mono',monospace;font-size:8px;letter-spacing:.25em;color:#B09E80;margin-bottom:12px;">RISK AREAS IDENTIFIED</div>${risks.map(x=>`<div style="font-family:'Inter',sans-serif;font-size:13px;color:#111317;font-weight:300;line-height:1.85;padding:8px 0;border-bottom:1px solid rgba(176,158,128,.1)">— ${x}</div>`).join("")}<div style="font-family:'DM Mono',monospace;font-size:8px;letter-spacing:.25em;color:#B09E80;margin-top:24px;margin-bottom:12px;">OPPORTUNITIES IDENTIFIED</div>${opps.map(x=>`<div style="font-family:'Inter',sans-serif;font-size:13px;color:#111317;font-weight:300;line-height:1.85;padding:8px 0;border-bottom:1px solid rgba(176,158,128,.1)">+ ${x}</div>`).join("")}<div style="margin-top:32px;padding:24px;border:1px solid #B09E80;text-align:center;"><div style="font-family:'DM Mono',monospace;font-size:8px;letter-spacing:.25em;color:#7a6e5e;margin-bottom:8px;">FOR COMPLETE ANALYSIS</div><div style="font-family:'Fraunces',serif;font-style:italic;font-size:18px;font-weight:200;color:#111317">Request a Consultation with CA Sunil Malik</div><a href="/contact" style="display:inline-block;margin-top:16px;padding:12px 32px;background:#B09E80;color:#111317;font-family:'DM Mono',monospace;font-size:9px;letter-spacing:.25em;text-decoration:none;">REQUEST CONSULTATION →</a></div></div></div>`;
}
