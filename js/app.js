// Abhishek Portfolio — Vanilla JS — Desktop OS — 0xAbhi13

// Safety: if the Lucide CDN fails, stub it so init and icons never crash
window.lucide = window.lucide || { createIcons: function(){} };

/* ---------- Boot ---------- */
(function(){
  const boot = document.getElementById('bootScreen');
  const text = document.getElementById('bootText');
  const bar = document.getElementById('bootBar');
  const steps = ['Initializing workspace...','Loading portfolio...','Loading projects...','Initializing Ask Abhi...','Ready.'];
  if(sessionStorage.getItem('booted')){ boot.classList.add('hide'); setTimeout(()=>boot.remove(),500); return; }
  let i=0;
  const iv=setInterval(()=>{ if(i<steps.length){ text.textContent=steps[i]; bar.style.width=((i+1)/steps.length*100)+'%'; i++; } else { clearInterval(iv); } }, 420);
  setTimeout(()=>{ boot.classList.add('hide'); sessionStorage.setItem('booted','1'); setTimeout(()=>boot.remove(),500); }, 3000);
})();

/* ---------- Time ---------- */
function tickTime(){
  const d=new Date();
  const menuEl=document.getElementById('menuTime');
  if(menuEl) menuEl.textContent=d.toLocaleString('en-US',{weekday:'short', month:'short', day:'numeric', hour:'numeric', minute:'2-digit'});
  const phoneEl=document.getElementById('phoneTime');
  if(phoneEl) phoneEl.textContent=d.toLocaleTimeString('en-US',{hour:'numeric', minute:'2-digit', hour12:true});
  const taskEl=document.getElementById('taskbarTime');
  if(taskEl) taskEl.textContent=d.toLocaleTimeString('en-US',{hour:'numeric', minute:'2-digit'});
  const widgetTime=document.getElementById('phoneWidgetTime');
  if(widgetTime) widgetTime.textContent=d.toLocaleTimeString('en-US',{hour:'numeric', minute:'2-digit', hour12:true});
  const widgetDate=document.getElementById('phoneWidgetDate');
  if(widgetDate) widgetDate.textContent=d.toLocaleDateString('en-US',{weekday:'long', day:'numeric', month:'short'});
}
tickTime(); setInterval(tickTime,10000);

/* ---------- Online Graphics — Particles + GSAP Parallax (Desktop + Phone) ---------- */
(function initOnlineGraphics(){
  // Desktop Particle canvas — subtle floating dots with connections (online feel, no external lib)
  const cvs=document.getElementById('particleCanvas');
  if(cvs){
    const ctx=cvs.getContext('2d'); let w,h, pts=[];
    const DPR=Math.min(2, window.devicePixelRatio||1);
    function resize(){ w=cvs.width=window.innerWidth*DPR; h=cvs.height=window.innerHeight*DPR; cvs.style.width=window.innerWidth+'px'; cvs.style.height=window.innerHeight+'px'; ctx.setTransform(DPR,0,0,DPR,0,0); const n=Math.min(56, Math.floor(window.innerWidth*window.innerHeight/26000)); pts=Array.from({length:n},()=>({x:Math.random()*window.innerWidth,y:Math.random()*window.innerHeight,vx:(Math.random()-0.5)*0.25,vy:(Math.random()-0.5)*0.25,r:Math.random()*1.1+0.3})); }
    function tick(){
      ctx.clearRect(0,0,window.innerWidth,window.innerHeight);
      pts.forEach(p=>{ p.x+=p.vx; p.y+=p.vy; if(p.x<0||p.x>window.innerWidth) p.vx*=-1; if(p.y<0||p.y>window.innerHeight) p.vy*=-1; ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fillStyle='rgba(255,255,255,0.18)'; ctx.fill(); });
      for(let i=0;i<pts.length;i++) for(let j=i+1;j<pts.length;j++){ const a=pts[i],b=pts[j],dx=a.x-b.x,dy=a.y-b.y,d=Math.hypot(dx,dy); if(d<120){ ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.strokeStyle=`rgba(139,92,246,${0.08*(1-d/120)})`; ctx.lineWidth=0.6; ctx.stroke(); } }
      requestAnimationFrame(tick);
    }
    resize(); window.addEventListener('resize', resize); tick();
  }
  // Phone Particle canvas — mirrors desktop but sized to phoneWallpaper (390×~740)
  (function initPhoneParticles(){
    const pcvs=document.getElementById('phoneParticleCanvas');
    const wall=document.getElementById('phoneWallpaper');
    const device=document.querySelector('.phone-device');
    if(!pcvs || !wall) return;
    const ctx=pcvs.getContext('2d');
    const DPR=Math.min(2, window.devicePixelRatio||1);
    let pts=[], rafId, running=true;
    function getSize(){
      const r=wall.getBoundingClientRect();
      return {w:Math.max(1, Math.round(r.width)), h:Math.max(1, Math.round(r.height))};
    }
    function resize(){
      const {w,h}=getSize();
      pcvs.width=w*DPR; pcvs.height=h*DPR;
      pcvs.style.width=w+'px'; pcvs.style.height=h+'px';
      ctx.setTransform(DPR,0,0,DPR,0,0);
      const n=Math.min(28, Math.max(16, Math.floor(w*h/18000)));
      pts=Array.from({length:n},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-0.5)*0.32,vy:(Math.random()-0.5)*0.32,r:Math.random()*1.1+0.4}));
    }
    function tick(){
      if(!running) return;
      const {w,h}=getSize();
      // skip if hidden (mobile layout display:none on desktop)
      if(w<10||h<10){ rafId=requestAnimationFrame(tick); return; }
      ctx.clearRect(0,0,w,h);
      pts.forEach(p=>{
        p.x+=p.vx; p.y+=p.vy;
        if(p.x<0||p.x>w) p.vx*=-1; if(p.y<0||p.y>h) p.vy*=-1;
        ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fillStyle='rgba(255,255,255,0.22)'; ctx.fill();
      });
      for(let i=0;i<pts.length;i++) for(let j=i+1;j<pts.length;j++){
        const a=pts[i],b=pts[j],dx=a.x-b.x,dy=a.y-b.y,d=Math.hypot(dx,dy);
        if(d<90){ ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.strokeStyle=`rgba(139,92,246,${0.10*(1-d/90)})`; ctx.lineWidth=0.7; ctx.stroke(); }
      }
      rafId=requestAnimationFrame(tick);
    }
    resize(); tick();
    window.addEventListener('resize', resize);
    window.addEventListener('orientationchange', ()=>setTimeout(resize, 200));
    if(window.ResizeObserver){
      const ro=new ResizeObserver(()=>resize());
      ro.observe(wall);
      if(device) ro.observe(device);
    }
    // pause when phone not visible to save battery
    document.addEventListener('visibilitychange', ()=>{ running=!document.hidden; if(running) tick(); });
  })();
  // GSAP wallpaper parallax — desktop + phone (touch/mouse)
  if(window.gsap){
    const wallpaper=document.getElementById('wallpaper');
    if(wallpaper){
      window.addEventListener('mousemove', (e)=>{
        const x=(e.clientX/window.innerWidth-0.5), y=(e.clientY/window.innerHeight-0.5);
        gsap.to(wallpaper, {x:x*-6, y:y*-4, duration:1.2, ease:'power2.out'});
      });
    }
    // Phone floating removed per request — phoneWall stays static (no tilt / no auto-drift)
    // keep wallpaper and particles only, no GSAP transform on #phoneWallpaper
  }
})();

/* ---------- Icons config ---------- */
const APPS = [
  {id:'finder', label:'Portfolio', icon:'folder', color:'#5b9dff', accent:'#5b9dff'},
  {id:'projects', label:'Projects', icon:'code', color:'#10b981', accent:'#45c99a'},
  {id:'resume', label:'Resume.pdf', icon:'file-text', color:'#ef4444', accent:'#ef746d'},
  {id:'about', label:'About Abhi', icon:'user', color:'#a78bfa', accent:'#ad83e8'},
  {id:'certifications', label:'Certifications', icon:'award', color:'#fb923c', accent:'#e89b59'},
  {id:'events', label:'Events', icon:'calendar', color:'#f59e0b', accent:'#e8a33d'},
  {id:'terminal', label:'Terminal', icon:'terminal', color:'#94a3b8', accent:'#9ca8b8'},
  {id:'askabhi', label:'Ask Abhi', icon:'sparkles', color:'#f472b6', accent:'#e783b7', special:true},
];

const DOCK_APPS = [
  {id:'finder', label:'Finder', icon:'folder', accent:'#5b9dff'},
  {id:'about', label:'About', icon:'user', accent:'#ad83e8'},
  {id:'projects', label:'Projects', icon:'code', accent:'#45c99a'},
  {id:'skills', label:'Skills', icon:'cpu', accent:'#61b9d0'},
  {id:'certifications', label:'Certs', icon:'award', accent:'#e89b59'},
  {id:'events', label:'Events', icon:'calendar', accent:'#e8a33d'},
  {id:'resume', label:'Resume', icon:'file-text', accent:'#ef746d'},
  {id:'terminal', label:'Terminal', icon:'terminal', accent:'#9ca8b8'},
  {id:'askabhi', label:'Ask Abhi', icon:'sparkles', accent:'#8b5cf6', special:true},
];

const WINDOW_DEFS = {
  finder:{title:'0xAbhi13 Portfolio', w:860, h:520},
  about:{title:'About Abhishek', w:780, h:560},
  projects:{title:'Projects', w:880, h:580},
  skills:{title:'Skills', w:780, h:520},
  certifications:{title:'Certifications', w:860, h:560},
  events:{title:'Events', w:880, h:580},
  resume:{title:'Resume', w:780, h:600},
  contact:{title:'Contact', w:560, h:420},
  terminal:{title:'Terminal', w:700, h:460},
  askabhi:{title:'Ask Abhi', w:680, h:540},
};

/* ---------- Render Desktop & Dock ---------- */
let selectedIcon=null; // single-click selects, double-click opens (PC paradigm)
function renderIcons(){
  const c=document.getElementById('desktopIcons');
  if(!c) return;
  c.innerHTML = APPS.map(a=>`
    <div class="desktop-icon ${windows[a.id]?.isOpen?'is-open':''} ${selectedIcon===a.id?'is-selected':''}" ondblclick="openApp('${a.id}')" onclick="handleIconClick('${a.id}', this)">
      <div class="desktop-icon-img" style="background:transparent;border:none;box-shadow:none;padding:0;width:56px;height:56px;display:grid;place-items:center;">
        <img src="assets/icons/${a.id}.svg" alt="${a.label}" class="w-[56px] h-[56px] object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.35)]" loading="eager" onerror="this.outerHTML='<i data-lucide=&quot;${a.icon}&quot; class=&quot;w-6 h-6&quot; style=&quot;color:${a.accent}&quot;></i>'">
      </div>
      <span class="desktop-icon-label">${a.label}</span>
    </div>
  `).join('');
  lucide.createIcons();
}
function renderDock(){
  const d=document.getElementById('dock');
  if(!d) return; // dock removed — replaced by music bar
  d.innerHTML = DOCK_APPS.map(a=>`
    <div class="dock-item">
      <button class="dock-btn ${a.special?'is-special':''} ${windows[a.id]?.isOpen?'is-open':''}" onclick="openApp('${a.id}')" title="${a.label}" style="background:transparent;border:none;padding:0;">
        <img src="assets/icons/${a.id}.svg" alt="${a.label}" class="${a.special?'w-[110px] h-[44px] object-contain':'w-[48px] h-[48px] object-contain'} drop-shadow-lg" loading="eager" onerror="this.outerHTML='<i data-lucide=&quot;${a.icon}&quot; class=&quot;w-5 h-5&quot;></i>'">
        ${a.special?`<span class="hidden">${a.label}</span>`:''}
      </button>
      <div class="dock-dot ${windows[a.id]?.isOpen?'on':''}"></div>
    </div>
  `).join('');
  lucide.createIcons();
}
function handleIconClick(id, el){
  // single click = select only (bounce + highlight); double-click opens
  selectedIcon=id;
  document.querySelectorAll('.desktop-icon.is-selected').forEach(d=>d.classList.remove('is-selected'));
  if(el){ el.classList.add('is-selected','icon-bounce'); setTimeout(()=>el.classList.remove('icon-bounce'), 400); }
}
function renderTaskbar(){
  const bar=document.getElementById('taskbarApps');
  if(!bar) return;
  const open=Object.values(windows).filter(w=>w.isOpen);
  // sort by z then opened order
  open.sort((a,b)=>a.z-b.z);
  if(open.length===0){
    bar.innerHTML='<span class="text-[11px] opacity-30 px-2 hidden sm:block">No windows open — double-click icons to launch</span>';
    lucide.createIcons();
    return;
  }
  bar.innerHTML = open.map(w=>{
    const isFocused = w.isFocused && !w.isMinimized;
    const isMin = w.isMinimized;
    return `
      <button onclick="handleTaskbarClick('${w.id}')" title="${w.title} ${isMin?'(Minimized)':''}" class="taskbar-item group flex items-center gap-2 px-2.5 py-1.5 rounded-md border transition-all duration-200 ${isFocused?'bg-white/15 border-violet-500/30 text-white shadow-md shadow-violet-500/10':'bg-white/[0.04] border-white/10 hover:bg-white/10 hover:border-white/15 text-white/80'} ${isMin?'opacity-60':''} min-w-0 max-w-[160px]">
        <img src="assets/icons/${w.id}.svg" alt="" class="w-5 h-5 object-contain shrink-0" onerror="this.style.display='none'">
        <span class="text-xs font-medium truncate pr-1 hidden sm:block">${w.title}</span>
        <span class="w-1.5 h-1.5 rounded-full ${isFocused?'bg-violet-400 shadow shadow-violet-400/50': isMin?'bg-white/20':'bg-emerald-400/60'} shrink-0"></span>
      </button>
    `;
  }).join('');
  lucide.createIcons();
}
function handleTaskbarClick(id){
  const w=windows[id];
  if(!w || !w.isOpen) return;
  if(w.isMinimized){
    w.isMinimized=false;
    w._animDone=false; // restored windows replay the entrance animation
    focusApp(id);
    renderWindows();
    renderTaskbar();
    return;
  }
  if(w.isFocused){
    minimizeApp(id);
  } else {
    focusApp(id);
    // bring to front visually without full re-render
    const el=document.querySelector(`.window[data-id="${id}"]`);
    if(el){ zCounter++; w.z=zCounter; el.style.zIndex=w.z; }
    renderTaskbar();
  }
}
function renderMobileGrid(){
  const g=document.getElementById('mobileGrid');
  if(!g) return;
  const list=[{id:'about',label:'About',icon:'user'},{id:'projects',label:'Projects',icon:'code'},{id:'skills',label:'Skills',icon:'cpu'},{id:'certifications',label:'Certs',icon:'award'},{id:'events',label:'Events',icon:'calendar'},{id:'resume',label:'Resume',icon:'file-text'},{id:'contact',label:'Contact',icon:'mail'},{id:'terminal',label:'Terminal',icon:'terminal'}];
  g.innerHTML = list.map(a=>`
    <button onclick="openMobileApp('${a.id}')" class="flex flex-col items-center gap-1.5 active:scale-95 transition-transform min-w-0">
      <img src="assets/icons/${a.id}.svg" alt="${a.label}" class="w-[52px] h-[52px] object-contain drop-shadow-lg" loading="lazy" onerror="this.outerHTML='<span class=&quot;w-[52px] h-[52px] rounded-2xl bg-white/10 border border-white/10 grid place-items:center&quot;><i data-lucide=&quot;${a.icon}&quot; class=&quot;w-6 h-6 opacity-70&quot;></i></span>'">
      <span class="text-[11px] text-white/70 leading-none">${a.label}</span>
    </button>
  `).join('');
  lucide.createIcons();
}

/* ---------- Window Manager ---------- */
let zCounter=10;
const windows={};
Object.keys(WINDOW_DEFS).forEach(id=>{
  windows[id]={id, ...WINDOW_DEFS[id], isOpen:false, isMinimized:false, isMaximized:false, isFocused:false, z:0, x:0,y:0,w:WINDOW_DEFS[id].w,h:WINDOW_DEFS[id].h, prev:null, hasOpened:false};
});
// Finder Explorer navigation — like Windows Explorer, opens inside same window
let finderNav = { view: 'grid', sub: null, stack: [] };
function navigateFinder(view, sub){
  if(view==='photos') view='events'; // backward alias — Photos was replaced by Events
  if(view === finderNav.view && sub === finderNav.sub) {
    // just focus finder
    const fw = windows['finder'];
    if(fw && fw.isOpen && !fw.isMinimized) { focusApp('finder'); return; }
  }
  finderNav.stack.push({view: finderNav.view, sub: finderNav.sub});
  finderNav.view = view;
  finderNav.sub = sub || null;
  const fw = windows['finder'];
  if(!fw.isOpen || fw.isMinimized){
    // open finder (will render with new view)
    if(!fw.hasOpened){ const p=initialPos('finder'); fw.x=p.x; fw.y=p.y; fw.w=p.w; fw.h=p.h; fw.prev={...p}; fw.hasOpened=true; }
    fw.isOpen=true; fw.isMinimized=false; zCounter++; fw.z=zCounter;
    Object.values(windows).forEach(v=>{ v.isFocused = (v.id==='finder'); });
    document.getElementById('mobileAppView')?.classList.add('hidden');
    renderWindows(); renderDock(); renderTaskbar(); renderIcons();
    focusApp('finder');
  } else {
    renderWindows();
    lucide.createIcons();
    focusApp('finder');
    renderTaskbar();
  }
}
function finderBack(){
  if(finderNav.stack.length===0) return;
  const prev = finderNav.stack.pop();
  finderNav.view = prev.view;
  finderNav.sub = prev.sub;
  renderWindows();
  lucide.createIcons();
  renderTaskbar();
}
function finderReset(){
  finderNav = {view:'grid', sub:null, stack:[]};
}
function handleWindowBack(id){
  if(id==='finder'){
    if(finderNav.stack.length>0) finderBack();
    else closeApp('finder');
    return;
  }
  const win=windows[id];
  if(win && win.sub){
    win.sub=null;
    renderWindows();
    renderTaskbar();
    return;
  }
  // for other windows, back goes to Finder explorer
  navigateFinder(id, null);
}

function getWorkArea(){
  const menu=28, taskbar=52, m=8;
  return {left:m, top:menu+m, right:window.innerWidth-m, bottom:window.innerHeight-taskbar, w:window.innerWidth-2*m, h:window.innerHeight-menu-taskbar-2*m};
}
function initialPos(id){
  const wa=getWorkArea(); const idx=Object.keys(WINDOW_DEFS).indexOf(id); const win=windows[id];
  const w=Math.min(win.w, wa.w), h=Math.min(win.h, wa.h);
  const cascade=(idx%5)*20;
  const x=Math.min(wa.right-w, Math.max(wa.left, (wa.left+wa.right-w)/2 + cascade -40));
  const y=Math.min(wa.bottom-h, Math.max(wa.top, (wa.top+wa.bottom-h)/2 + cascade -20));
  return {x,y,w,h};
}
function openApp(id, sub){
  // mobile: project detail opens in the phone sheet instead of a hidden desktop window
  if(typeof window!=='undefined' && window.innerWidth<768 && id==='projects' && sub){
    openMobileProject(sub);
    return;
  }
  if(id==='photos') id='events'; // backward alias — Photos was replaced by Events
  const win=windows[id]; if(!win) return;
  selectedIcon=id; // keep opened icon highlighted
  if(win.isOpen && !win.isMinimized){ focusApp(id); win.sub = sub || null; renderWindows(); renderTaskbar(); return; }
  if(win.isMinimized){ win.isMinimized=false; win._animDone=false; }
  if(!win.hasOpened){ const p=initialPos(id); win.x=p.x; win.y=p.y; win.w=p.w; win.h=p.h; win.prev={...p}; win.hasOpened=true; }
  win.isOpen=true; win.isMinimized=false; win.sub=sub||null;
  zCounter++; win.z=zCounter;
  Object.values(windows).forEach(v=>{ v.isFocused = (v.id===id && v.isOpen && !v.isMinimized); });
  // hide mobile if open
  document.getElementById('mobileAppView')?.classList.add('hidden');
  renderWindows(); renderDock(); renderTaskbar(); renderIcons();
  if(window.innerWidth<768 && !['finder','askabhi'].includes(id) && !win.isMaximized){
    // optional: maximize on mobile for better UX? currently keep as window but also allow mobile sheet
  }
}
function closeApp(id){
  const w=windows[id]; if(!w || !w.isOpen || w._closeAnim) return;
  if(id==='finder') finderReset();
  const el=document.querySelector(`.window[data-id="${id}"]`);
  w._closeAnim=true;
  const commit=()=>{ w._closeAnim=false; w.isOpen=false; w.isMinimized=false; w.isMaximized=false; w.snap=null; w.isFocused=false; w.sub=null; w._animDone=false; renderWindows(); renderDock(); renderTaskbar(); renderIcons(); };
  if(el){ el.classList.remove('mobile-pop-in'); el.classList.add('is-closing'); setTimeout(commit, 175); }
  else commit();
}
function minimizeApp(id){
  const w=windows[id]; if(!w || !w.isOpen || w.isMinimized || w._minAnim) return;
  const el=document.querySelector(`.window[data-id="${id}"]`);
  w._minAnim=true;
  const commit=()=>{ w._minAnim=false; w.isMinimized=true; w.isFocused=false; const next=Object.values(windows).filter(v=>v.isOpen&&!v.isMinimized).sort((a,b)=>b.z-a.z)[0]; if(next) next.isFocused=true; renderWindows(); renderDock(); renderTaskbar(); };
  if(el){ el.classList.add('is-minimizing'); setTimeout(commit, 250); }
  else commit();
}
function maximizeApp(id){
  const w=windows[id]; if(!w) return;
  if(w.isMaximized){ // restore
    Object.assign(w, w.prev); w.isMaximized=false; w.snap=null;
  } else {
    if(!w.snap) w.prev={x:w.x,y:w.y,w:w.w,h:w.h}; // snapped windows already hold the windowed rect
    const wa=getWorkArea(); w.x=wa.left; w.y=wa.top; w.w=wa.w; w.h=wa.h; w.isMaximized=true; w.snap=null;
  }
  w._animDone=false; // replay the pure-CSS entrance so the switch feels smooth
  renderWindows();
  renderTaskbar();
  renderDock();
}
function focusApp(id){
  const win=windows[id]; if(!win || win.isFocused) {
    // still bring to front if already focused but not on top
    if(win && win.z !== zCounter){
      zCounter++; win.z=zCounter;
      const el=document.querySelector(`.window[data-id="${id}"]`);
      if(el) el.style.zIndex=win.z;
      renderTaskbar();
    }
    return;
  }
  zCounter++; win.z=zCounter;
  Object.values(windows).forEach(v=>v.isFocused=v.id===id);
  // update DOM without full re-render to avoid destroying clicked button before click fires
  document.querySelectorAll('.window').forEach(el=>{
    const wid=el.dataset.id; const w=windows[wid];
    if(!w) return;
    el.classList.toggle('is-focused', w.isFocused);
    el.style.zIndex=w.z;
  });
  // update dock highlight
  renderDock();
  renderTaskbar();
}

function renderWindows(){
  const layer=document.getElementById('windowLayer');
  layer.innerHTML='';
  const open=Object.values(windows).filter(w=>w.isOpen).sort((a,b)=>a.z-b.z);
  open.forEach(win=>{
    const el=document.createElement('div');
    // only freshly opened / restored windows play the entrance animation —
    // sibling windows must not replay it on every re-render
    el.className=`window ${win.isFocused?'is-focused':''} ${win.isMinimized?'is-minimized':''} ${win.isMaximized?'is-maximized':''} ${win._animDone?'no-anim':''}`;
    win._animDone=true;
    el.style.left=win.x+'px'; el.style.top=win.y+'px'; el.style.width=win.w+'px'; el.style.height=win.h+'px'; el.style.zIndex=win.z;
    el.dataset.id=win.id;
    el.innerHTML=`
      <div class="window-header" data-drag="${win.id}">
        ${win.id==='finder' ? `<button class="back-btn" onmousedown="event.stopPropagation()" onclick="closeApp('finder'); event.stopPropagation()" title="Back">
          <i data-lucide="arrow-left" class="w-4 h-4"></i>
        </button>` : ``}
        <div class="window-title">${win.title}</div>
        <div class="flex items-center gap-0 ml-auto">
          <button class="traffic min" onmousedown="event.stopPropagation()" onclick="minimizeApp('${win.id}'); event.stopPropagation()" title="Minimize">−</button>
          <button class="traffic max" onmousedown="event.stopPropagation()" onclick="maximizeApp('${win.id}'); event.stopPropagation()" title="${win.isMaximized?'Restore':'Maximize'}">${win.isMaximized?'❐':'□'}</button>
          <button class="traffic close" onmousedown="event.stopPropagation()" onclick="closeApp('${win.id}'); event.stopPropagation()" title="Close">×</button>
        </div>
      </div>
      <div class="window-content" id="win-${win.id}">${getAppHTML(win.id, win.sub)}</div>
      <div class="window-resize-handle window-resize-n" data-resize="${win.id}" data-dir="n" title="Resize"></div>
      <div class="window-resize-handle window-resize-s" data-resize="${win.id}" data-dir="s" title="Resize"></div>
      <div class="window-resize-handle window-resize-e" data-resize="${win.id}" data-dir="e" title="Resize"></div>
      <div class="window-resize-handle window-resize-w" data-resize="${win.id}" data-dir="w" title="Resize"></div>
      <div class="window-resize-handle window-resize-ne" data-resize="${win.id}" data-dir="ne" title="Resize"></div>
      <div class="window-resize-handle window-resize-nw" data-resize="${win.id}" data-dir="nw" title="Resize"></div>
      <div class="window-resize-handle window-resize-se" data-resize="${win.id}" data-dir="se" title="Resize"></div>
      <div class="window-resize-handle window-resize-sw" data-resize="${win.id}" data-dir="sw" title="Resize"></div>
      <div class="window-resize window-resize-se" data-resize="${win.id}" data-dir="se" style="opacity:0.6"><svg width="10" height="10" viewBox="0 0 10 10" class="absolute right-1 bottom-1 opacity-40"><path d="M7 2 L9 2 L9 4 M5 4 L9 4 L9 8 M3 6 L9 6 L9 9" stroke="white" stroke-width="0.9" fill="none" stroke-linecap="round"/></svg></div>
    `;
    el.addEventListener('mousedown',()=>focusApp(win.id));
    layer.appendChild(el);
  });
  // bind drag & resize
  bindDrag(); bindResize();
  lucide.createIcons();
  // after render hook for apps that need JS
  setTimeout(bindAppEvents,0);
}

/* ---------- Drag & Resize (Windows-accurate: snap, restore-on-drag) ---------- */
let drag=null, resize=null;
function snapRect(kind){
  const wa=getWorkArea();
  if(kind==='max') return {x:wa.left, y:wa.top, w:wa.w, h:wa.h};
  const hw=Math.floor(wa.w/2);
  if(kind==='left') return {x:wa.left, y:wa.top, w:hw, h:wa.h};
  return {x:wa.left+wa.w-hw, y:wa.top, w:wa.w-hw, h:wa.h};
}
function showSnapPreview(kind){
  const pv=document.getElementById('snapPreview'); if(!pv) return;
  if(!kind){ pv.classList.add('hidden'); return; }
  const r=snapRect(kind);
  pv.style.left=r.x+'px'; pv.style.top=r.y+'px'; pv.style.width=r.w+'px'; pv.style.height=r.h+'px';
  pv.classList.remove('hidden');
}
function hideSnapPreview(){ const pv=document.getElementById('snapPreview'); if(pv) pv.classList.add('hidden'); }
function applySnap(id, kind){
  const w=windows[id]; if(!w) return;
  if(!w.snap && !w.isMaximized) w.prev={x:w.x, y:w.y, w:w.w, h:w.h};
  const r=snapRect(kind);
  w.isMaximized=false;
  if(kind==='max'){ w.x=r.x; w.y=r.y; w.w=r.w; w.h=r.h; w.isMaximized=true; w.snap=null; }
  else { w.x=r.x; w.y=r.y; w.w=r.w; w.h=r.h; w.snap=kind; }
  renderWindows(); renderTaskbar();
}
function bindDrag(){
  document.querySelectorAll('[data-drag]').forEach(h=>{
    h.onmousedown=(e)=>{
      if(e.target.closest('button')) return;
      const id=h.dataset.drag, win=windows[id];
      focusApp(id);
      // Windows: a maximized/snapped window restores only once you actually
      // MOVE the mouse (a plain click must NOT un-maximize it)
      const host=h.closest ? h.closest('.window') : null;
      const r=host && host.getBoundingClientRect ? host.getBoundingClientRect() : null;
      drag={id, sx:e.clientX, sy:e.clientY, ox:win.x, oy:win.y, preview:null,
            pendingRestore:(win.isMaximized || !!win.snap), restoreRect:r};
      document.addEventListener('mousemove', onDragMove);
      document.addEventListener('mouseup', onDragEnd);
      e.preventDefault();
    };
    h.ondblclick=(e)=>{
      if(e.target.closest('button')) return;
      const id=h.dataset.drag;
      maximizeApp(id);
      e.preventDefault();
    };
  });
}
function onDragMove(e){
  if(!drag) return;
  const win=windows[drag.id];
  if(drag.pendingRestore){
    // ignore tiny jitter: only a real drag restores (plain clicks keep fullscreen)
    if(Math.hypot(e.clientX-drag.sx, e.clientY-drag.sy)<4) return;
    const wa0=getWorkArea(), r=drag.restoreRect;
    const pw=Math.min((win.prev && win.prev.w) || 700, wa0.w);
    const ph=Math.min((win.prev && win.prev.h) || 480, wa0.h);
    let relX=0.5;
    if(r && r.width>1) relX=Math.min(0.95, Math.max(0.05, (e.clientX-r.left)/r.width));
    win.isMaximized=false; win.snap=null;
    win.w=pw; win.h=ph;
    win.x=Math.max(wa0.left, Math.min(wa0.right-win.w, e.clientX-win.w*relX));
    win.y=Math.max(wa0.top, Math.min(e.clientY-18, wa0.bottom-win.h));
    renderWindows(); renderTaskbar();
    // restart the drag origin post-restore so the window never jumps
    drag.ox=win.x; drag.oy=win.y; drag.sx=e.clientX; drag.sy=e.clientY;
    drag.pendingRestore=false;
    return;
  }
  win.x=drag.ox + (e.clientX-drag.sx);
  win.y=drag.oy + (e.clientY-drag.sy);
  // clamp
  const wa=getWorkArea();
  win.x=Math.max(wa.left, Math.min(wa.right-win.w, win.x));
  win.y=Math.max(wa.top, Math.min(wa.bottom-win.h, win.y));
  const el=document.querySelector(`.window[data-id="${drag.id}"]`);
  if(el){ el.style.left=win.x+'px'; el.style.top=win.y+'px'; }
  // Aero Snap preview: top = maximize, left/right = half
  const m=8;
  let pv=null;
  if(e.clientY<=wa.top+m) pv='max';
  else if(e.clientX<=wa.left+m) pv='left';
  else if(e.clientX>=wa.right-m) pv='right';
  drag.preview=pv;
  showSnapPreview(pv);
}
function onDragEnd(){
  document.removeEventListener('mousemove', onDragMove);
  document.removeEventListener('mouseup', onDragEnd);
  hideSnapPreview();
  if(drag && drag.preview){
    const id=drag.id, pv=drag.preview;
    drag=null;
    applySnap(id, pv);
    return;
  }
  drag=null;
}

function bindResize(){
  document.querySelectorAll('[data-resize]').forEach(h=>{
    const start = (e)=>{
      const id=h.dataset.resize, win=windows[id];
      if(!win || win.isMaximized) return;
      if(win.snap) win.snap=null; // resizing a snapped half frees it (restore target kept in prev)
      const dir=h.dataset.dir || 'se';
      const cx = e.touches ? e.touches[0].clientX : e.clientX;
      const cy = e.touches ? e.touches[0].clientY : e.clientY;
      focusApp(id);
      resize={id, dir, sx:cx, sy:cy, ox:win.x, oy:win.y, ow:win.w, oh:win.h};
      const el=document.querySelector(`.window[data-id="${id}"]`);
      if(el) el.classList.add('is-resizing');
      document.addEventListener('mousemove', onResizeMove);
      document.addEventListener('mouseup', onResizeEnd);
      document.addEventListener('touchmove', onResizeMove, {passive:false});
      document.addEventListener('touchend', onResizeEnd);
      e.preventDefault();
      e.stopPropagation();
    };
    h.addEventListener('mousedown', start);
    h.addEventListener('touchstart', start, {passive:false});
  });
}
function onResizeMove(e){
  if(!resize) return;
  if(e.touches) e.preventDefault();
  const win=windows[resize.id];
  const cx = e.touches ? e.touches[0].clientX : e.clientX;
  const cy = e.touches ? e.touches[0].clientY : e.clientY;
  const dx = cx - resize.sx;
  const dy = cy - resize.sy;
  const dir = resize.dir || 'se';
  const wa=getWorkArea();
  const minW = window.innerWidth < 640 ? 280 : 360;
  const minH = window.innerWidth < 640 ? 200 : 260;
  let nx = resize.ox, ny = resize.oy, nw = resize.ow, nh = resize.oh;
  if(dir.includes('e')) nw = resize.ow + dx;
  if(dir.includes('w')) { nw = resize.ow - dx; nx = resize.ox + dx; }
  if(dir.includes('s')) nh = resize.oh + dy;
  if(dir.includes('n')) { nh = resize.oh - dy; ny = resize.oy + dy; }
  // clamp size
  if(nw < minW){ if(dir.includes('w')) nx -= (minW - nw); nw = minW; }
  if(nh < minH){ if(dir.includes('n')) ny -= (minH - nh); nh = minH; }
  // clamp to work area
  nw = Math.min(nw, wa.w);
  nh = Math.min(nh, wa.h);
  // clamp position for w/n
  if(dir.includes('w')){ nx = Math.max(wa.left, Math.min(wa.right - nw, nx)); }
  else { nx = Math.max(wa.left, Math.min(wa.right - nw, nx)); if(dir==='e' || dir==='se' || dir==='ne') nx = resize.ox; }
  if(dir.includes('n')){ ny = Math.max(wa.top, Math.min(wa.bottom - nh, ny)); }
  else { ny = Math.max(wa.top, Math.min(wa.bottom - nh, ny)); if(dir==='s' || dir==='se' || dir==='sw') ny = resize.oy; }
  // if only e/s, keep original xy
  if(dir==='e' || dir==='se' || dir==='s'){ nx = resize.ox; if(dir==='e') ny = resize.oy; }
  if(dir==='se'){ nx = resize.ox; ny = resize.oy; }
  win.x = nx; win.y = ny; win.w = nw; win.h = nh;
  const el=document.querySelector(`.window[data-id="${resize.id}"]`);
  if(el){ el.style.left=win.x+'px'; el.style.top=win.y+'px'; el.style.width=win.w+'px'; el.style.height=win.h+'px';}
}
function onResizeEnd(){
  if(resize){
    const el=document.querySelector(`.window[data-id="${resize.id}"]`);
    if(el) el.classList.remove('is-resizing');
  }
  resize=null;
  document.removeEventListener('mousemove', onResizeMove);
  document.removeEventListener('mouseup', onResizeEnd);
  document.removeEventListener('touchmove', onResizeMove);
  document.removeEventListener('touchend', onResizeEnd);
}

/* ---------- App HTML Generators ---------- */
function getAppHTML(id, sub){
  switch(id){
    case 'finder': return appFinder();
    case 'about': return appAbout();
    case 'projects': return sub? appProjectDetail(sub) : appProjects();
    case 'skills': return appSkills();
    case 'certifications': return appCertifications();
    case 'events': return appEvents(sub);
    case 'photos': return appEvents(sub); // backward alias — Photos was replaced by Events
    case 'resume': return appResume();
    case 'contact': return appContact();
    case 'terminal': return appTerminal();
    case 'askabhi': return appAskAbhi();
    default: return `<div class="p-6">App ${id}</div>`;
  }
}

function appFinder(){
  const items=[
    {id:'about', label:'About Abhishek', icon:'user'},
    {id:'projects', label:'Projects', icon:'code'},
    {id:'skills', label:'Skills', icon:'cpu'},
    {id:'certifications', label:'Certifications', icon:'award'},
    {id:'events', label:'Events', icon:'calendar'},
    {id:'resume', label:'Resume', icon:'file-text'},
    {id:'contact', label:'Contact', icon:'mail'},
  ];
  const current = finderNav.view;
  const subtitleMap = {
    grid: '0xAbhi13 Portfolio',
    about: 'About Abhishek',
    projects: 'Projects',
    skills: 'Skills',
    certifications: 'Certifications',
    events: 'Events',
    resume: 'Resume',
    contact: 'Contact',
    terminal: 'Terminal',
    askabhi: 'Ask Abhi'
  };
  const titleCrumb = subtitleMap[current] || current;
  const isGrid = current === 'grid';
  // content for sub view — render inside same window like Explorer
  let inner = '';
  if(isGrid){
    inner = `<div class="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
        ${items.map(i=>`
          <button onclick="navigateFinder('${i.id}')" class="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-white/10 group">
            <img src="assets/icons/${i.id}.svg" class="w-14 h-14 object-contain group-hover:scale-105 transition-transform drop-shadow-lg" alt="${i.label}" onerror="this.outerHTML='<span class=&quot;w-14 h-14 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-500 grid place-items:center&quot;><i data-lucide=&quot;${i.icon}&quot; class=&quot;w-6 h-6&quot;></i></span>'">
            <span class="text-xs">${i.label}</span>
          </button>
        `).join('')}
      </div>`;
  } else {
    // render the selected section inside Finder
    const view = current;
    const sub = finderNav.sub;
    let html = '';
    if(view==='projects') html = sub ? appProjectDetail(sub) : appProjects();
    else if(view==='about') html = appAbout();
    else if(view==='skills') html = appSkills();
    else if(view==='certifications') html = appCertifications();
    else if(view==='events') html = appEvents(sub);
    else if(view==='resume') html = appResume();
    else if(view==='contact') html = appContact();
    else if(view==='terminal') html = appTerminal();
    else if(view==='askabhi') html = appAskAbhi();
    else html = `<div class="p-6 text-sm opacity-60">Unknown section: ${view}</div>`;
    // wrap with scroll
    inner = `<div class="h-full overflow-auto">${html}</div>`;
    // for projects detail, sub navigation is handled via navigateFinder('projects', id) — override openApp for projects inside finder
    // patch project clicks to stay inside finder
    setTimeout(()=>{
      document.querySelectorAll('#win-finder .card').forEach(card=>{
        const onclick = card.getAttribute('onclick');
        if(onclick && onclick.includes("openApp('projects'")){
          const m = onclick.match(/openApp\('projects','([^']+)'\)/);
          if(m){
            card.setAttribute('onclick', `navigateFinder('projects','${m[1]}')`);
            card.onclick = () => navigateFinder('projects', m[1]);
          } else {
            card.setAttribute('onclick', `navigateFinder('projects')`);
          }
        }
      });
      // also handle View buttons inside
      document.querySelectorAll('#win-finder [onclick*="openApp"]').forEach(el=>{
        const oc = el.getAttribute('onclick');
        if(oc && oc.includes("openApp('projects')") && !oc.includes('navigateFinder')){
          el.setAttribute('onclick', oc.replace(/openApp\('projects'\)/, "navigateFinder('projects')"));
        }
      });
    }, 0);
  }
  return `
  <div class="flex h-full">
    <div class="w-[200px] bg-black/30 border-r border-white/10 p-2 hidden sm:flex flex-col gap-1 shrink-0">
      <div class="text-[11px] opacity-50 px-2 py-1">Favorites</div>
      ${items.map(i=>`<button onclick="navigateFinder('${i.id}')" class="flex items-center gap-2 px-2 py-1.5 rounded-md ${current===i.id?'bg-white/10 text-white':'hover:bg-white/10 text-white/80'} text-sm text-left w-full"><img src="assets/icons/${i.id}.svg" class="w-5 h-5 object-contain shrink-0" alt="${i.label}" onerror="this.outerHTML='<i data-lucide=&quot;${i.icon}&quot; class=&quot;w-4 h-4 text-violet-300&quot;></i>'"> ${i.label}</button>`).join('')}
    </div>
    <div class="flex-1 flex flex-col min-w-0 bg-[#0a0a1a]/20">
      <div class="h-9 flex items-center gap-2 px-3 border-b border-white/10 bg-white/[0.03] shrink-0">
        <button onclick="finderBack()" class="w-7 h-7 rounded-md hover:bg-white/10 flex items-center justify-center ${finderNav.stack.length? 'opacity-100' : 'opacity-30 pointer-events-none'}" title="Back">
          <i data-lucide="arrow-left" class="w-4 h-4"></i>
        </button>
        <span class="text-xs opacity-50 hidden sm:block">0xAbhi13 Portfolio</span>
        <span class="opacity-20 hidden sm:block">›</span>
        <span class="text-xs font-medium truncate">${titleCrumb}${finderNav.sub ? ' › ' + finderNav.sub : ''}</span>
      </div>
      <div class="flex-1 overflow-auto p-4 min-h-0" id="finderContent">
        ${inner}
      </div>
    </div>
  </div>`;
}

function appAbout(){
  const p=profile;
  return `
  <div class="p-6 space-y-6 max-w-3xl mx-auto">
    <div class="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
      <button onclick="openProfileViewer()" title="View fullscreen" aria-label="View profile picture fullscreen" class="cursor-pointer group active:scale-95 transition-transform">
        <img src="${p.avatar}" alt="${p.name} — click for fullscreen" class="w-28 h-28 rounded-2xl object-cover border border-white/15 bg-white/5 group-hover:border-violet-400/60 transition-colors pointer-events-none"/>
      </button>
      <div class="flex-1 text-center sm:text-left">
        <h1 class="text-2xl font-bold">${p.name} <span class="text-violet-300 text-sm font-mono">${p.alias}</span></h1>
        <p class="text-sm text-white/60 mt-1">${p.headline}</p>
        <p class="text-sm text-white/70 mt-3 leading-relaxed">${p.summary}</p>
        <div class="flex flex-wrap gap-2 mt-4 justify-center sm:justify-start">
          <a href="${p.github}" target="_blank" class="chip flex items-center gap-1"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.1 18.3 4.4 18.3 4.4c.6 1.6.2 2.8.1 3.1.7.8 1.2 1.8 1.2 3.1 0 4.5-2.7 5.5-5.3 5.8.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6 4.6-1.5 7.9-5.8 7.9-10.9C23.5 5.7 18.3.5 12 .5z"/></svg> GitHub</a>
          <a href="${p.linkedin}" target="_blank" class="chip flex items-center gap-1"><i data-lucide="linkedin" class="w-3 h-3"></i> LinkedIn</a>
          <a href="mailto:${p.email}" class="chip flex items-center gap-1"><i data-lucide="mail" class="w-3 h-3"></i> ${p.email}</a>
        </div>
      </div>
    </div>
    <div class="card">
      <h3 class="font-semibold mb-2 flex items-center gap-2"><span class="w-1.5 h-1.5 bg-violet-400 rounded-full"></span> Education</h3>
      <div class="text-sm">
        <div class="font-medium">${p.education.degree}</div>
        <div class="text-white/70">${p.education.institution}</div>
        <div class="text-white/50 text-xs mt-1">${p.education.affiliation}</div>
        <div class="flex gap-2 mt-2"><span class="chip">${p.education.graduation}</span><span class="chip">${p.education.cgpa}</span><span class="chip">${p.location}</span></div>
      </div>
    </div>
    <div class="card bg-gradient-to-r from-violet-600/15 to-indigo-600/15">
      <h3 class="font-semibold">Focus</h3>
      <p class="text-sm text-white/70 mt-1">Building practical products with C++, Python, JavaScript, OpenCV, MediaPipe, Flask — shipping in public as <b class="text-white">@0xAbhi13</b>.</p>
    </div>
  </div>`;
}

function projectCard(p){
  const cover = (p.screenshots && p.screenshots[0] && p.screenshots[0].src)
    ? `<img src="${p.screenshots[0].src}" alt="${p.name} — thumbnail" loading="lazy" decoding="async" sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw" class="proj-thumb" style="width:100%;height:100%;object-fit:cover;object-position:top center;display:block;" onerror="this.style.display='none'">`
    : `<div class="w-full h-full grid place-items-center bg-gradient-to-br from-violet-900/60 via-indigo-900/40 to-black"><span class="text-4xl font-extrabold text-white/25">${(p.name||'?')[0]}</span></div>`;
  const viewHref = p.github || p.demo || '';
  return `
    <div class="card card-hover cursor-pointer flex flex-col overflow-hidden p-0" onclick="openApp('projects','${p.id}')">
      <div class="proj-cover relative overflow-hidden bg-gradient-to-br from-gray-800 to-black" style="width:100%;aspect-ratio:16/10;max-height:220px;">
        ${cover}
        <span class="absolute top-2 right-2 chip chip-live text-[10px]">${p.status}</span>
        <span class="absolute bottom-2 left-2 chip text-[10px]">${p.category}</span>
      </div>
      <div class="p-3 flex-1 flex flex-col">
        <h3 class="font-bold text-sm">${p.name}</h3>
        <p class="text-xs text-white/60 line-clamp-2 mt-1 flex-1">${p.purpose}</p>
        <div class="flex flex-wrap gap-1 mt-2">${(p.stack||[]).slice(0,3).map(s=>`<span class="chip text-[9px]">${s}</span>`).join('')}${(p.stack||[]).length>3?`<span class="chip text-[9px]">+${p.stack.length-3}</span>`:''}</div>
        <div class="flex gap-2 mt-2 items-center">
          ${p.github?`<a href="${p.github}" target="_blank" onclick="event.stopPropagation()" class="p-1.5 bg-white/10 rounded hover:bg-white/20"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.1 18.3 4.4 18.3 4.4c.6 1.6.2 2.8.1 3.1.7.8 1.2 1.8 1.2 3.1 0 4.5-2.7 5.5-5.3 5.8.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6 4.6-1.5 7.9-5.8 7.9-10.9C23.5 5.7 18.3.5 12 .5z"/></svg></a>`:''}
          ${p.demo?`<a href="${p.demo}" target="_blank" onclick="event.stopPropagation()" class="p-1.5 bg-white/10 rounded hover:bg-white/20" title="Open live demo"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg></a>`:''}
          ${viewHref?`<a href="${viewHref}" target="_blank" onclick="event.stopPropagation()" class="ml-auto text-[11px] text-violet-300 hover:text-violet-200 hover:underline">View →</a>`:`<span class="ml-auto text-[11px] text-violet-300">View →</span>`}
        </div>
      </div>
    </div>`;
}
function appProjects(){
  const veda = projects.filter(p=>p.folder==='veda');
  const py = projects.filter(p=>p.folder==='python');
  const web = projects.filter(p=>!p.folder || p.folder==='web');
  const svgWrap = (inner)=>`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c4b5fd" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;display:block;">${inner}</svg>`;
  const ICONS = {
    briefcase: svgWrap('<rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>'),
    terminal: svgWrap('<path d="m4 17 6-6-6-6"/><path d="M12 19h8"/>'),
    code: svgWrap('<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>')
  };
  const folderHead = (key, title, count, desc)=>`
    <div style="display:flex;align-items:center;gap:10px;margin:8px 0 12px;min-width:0;">
      <span style="width:36px;height:36px;min-width:36px;min-height:36px;max-width:36px;max-height:36px;border-radius:12px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);display:flex;align-items:center;justify-content:center;flex-shrink:0;">${ICONS[key]||''}</span>
      <div style="min-width:0;flex:1;">
        <h2 style="font-weight:700;font-size:14px;display:flex;align-items:center;gap:8px;margin:0;">${title} <span style="font-size:10px;padding:2px 8px;background:rgba(255,255,255,0.1);border-radius:9999px;font-family:monospace;">${count}</span></h2>
        <p style="font-size:11px;color:rgba(255,255,255,0.5);margin:2px 0 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${desc}</p>
      </div>
    </div>`;
  return `
  <div class="p-4 space-y-6">
    <div class="flex items-center justify-between">
      <p class="text-xs text-white/50"><b class="text-white">${projects.length} projects</b> in <b class="text-white">3 folders</b> — pick a folder</p>
      <span class="text-[10px] px-2 py-1 bg-white/5 border border-white/10 rounded-full opacity-60 hidden sm:block">Ctrl+K to search</span>
    </div>
    <section>
      ${folderHead('briefcase', 'VEDA Technology Internship', veda.length, 'Web Development internship tasks Day 1–30 — live on GitHub Pages')}
      <div class="grid-projects">${veda.map(projectCard).join('') || '<p class="text-xs opacity-50">No VEDA tasks yet.</p>'}</div>
    </section>
    <section>
      ${folderHead('terminal', 'Python Projects', py.length, 'Flask • OpenCV • AI/CV — offline, no cloud')}
      <div class="grid-projects">${py.map(projectCard).join('')}</div>
    </section>
    <section>
      ${folderHead('code', 'Web & Creative', web.length, 'Portfolio OS • Audio • PDF — vanilla JS')}
      <div class="grid-projects">${web.map(projectCard).join('')}</div>
    </section>
  </div>`;
}
function appProjectDetail(id){
  const p=projects.find(x=>x.id===id); if(!p) return appProjects();
  const folderLabel = p.folder==='veda' ? 'VEDA Technology Internship' : (p.folder==='python' ? 'Python Projects' : 'Web & Creative');
  const shots = Array.isArray(p.screenshots) ? p.screenshots : [];
  const stack = Array.isArray(p.stack) ? p.stack : [];
  const facts = Array.isArray(p.facts) ? p.facts : [];
  return `
  <div class="h-full overflow-auto">
    <button onclick="openApp('projects')" class="m-3 text-xs px-2 py-1 bg-white/10 rounded hover:bg-white/20 flex items-center gap-1"><i data-lucide="arrow-left" class="w-3 h-3"></i> Back</button>
    <div class="px-4 pb-6 space-y-4">
      <div class="rounded-xl overflow-hidden border border-white/10 bg-black/20">
        ${shots[0] && shots[0].src ?`<img src="${shots[0].src}" alt="${p.name} — hero" loading="lazy" decoding="async" sizes="(max-width:640px) 100vw, 800px" style="width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;object-position:top center;display:block;" onerror="this.style.display='none'">`:`<div class="h-48 grid place-items-center bg-gradient-to-br from-violet-900/30 to-indigo-900/30 text-3xl">${p.name}</div>`}
      </div>
      <div>
        <h2 class="text-xl font-bold">${p.name} <span class="chip chip-live ml-2 align-middle">${p.status}</span></h2>
        <p class="text-xs opacity-60">${p.category} • 📁 ${folderLabel}</p>
        <p class="text-sm text-white/70 mt-2">${p.purpose}</p>
      </div>
      <div>
        <h3 class="text-xs font-semibold opacity-60 uppercase tracking-wide">Stack</h3>
        <div class="flex flex-wrap gap-1.5 mt-1">${stack.map(s=>`<span class="chip">${s}</span>`).join('')}</div>
      </div>
      <div>
        <h3 class="text-xs font-semibold opacity-60 uppercase tracking-wide">Facts</h3>
        <ul class="list-disc list-inside text-sm text-white/70 mt-1 space-y-0.5">${facts.map(f=>`<li>${f}</li>`).join('')}</ul>
      </div>
      ${p.limitations?`<div class="text-xs p-2 bg-amber-500/10 border border-amber-500/20 rounded text-amber-200">⚠ ${p.limitations}</div>`:''}
      <div class="flex gap-2">
        ${p.github?`<a href="${p.github}" target="_blank" class="flex-1 text-center py-2 bg-white text-black rounded-full text-sm font-medium">GitHub ↗</a>`:''}
        ${p.demo?`<a href="${p.demo}" target="_blank" class="flex-1 text-center py-2 ${p.github?'bg-white/10':'bg-white text-black'} rounded-full text-sm font-medium">Live Demo ↗</a>`:''}
      </div>
      ${shots.length>1?`<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">${shots.slice(1).map(s=>`<img src="${s.src}" alt="${s.label||p.name}" loading="lazy" decoding="async" sizes="(max-width:640px) 100vw, 400px" style="width:100%;height:auto;aspect-ratio:16/10;object-fit:cover;object-position:top center;display:block;" class="rounded-lg border border-white/10">`).join('')}</div>`:''}
    </div>
  </div>`;
}

function appSkills(){
  return `
  <div class="p-4 grid gap-3">
    ${skills.map(s=>`
      <div class="card">
        <h3 class="font-semibold text-sm flex items-center gap-2"><span>${s.icon}</span> ${s.category}</h3>
        <div class="flex flex-wrap gap-1.5 mt-2">${s.items.map(it=>`<span class="chip">${it}</span>`).join('')}</div>
      </div>
    `).join('')}
  </div>`;
}

function appCertifications(){
  return `
  <div class="p-4 grid gap-3 max-w-3xl mx-auto">
    ${certifications.map(c=>`
      <div class="card flex gap-3 min-w-0 overflow-hidden">
        <img src="${c.image}" class="w-24 h-16 min-w-[96px] min-h-[64px] max-w-[96px] max-h-[64px] rounded-lg object-cover border border-white/10 bg-white/5 flex-none shrink-0">
        <div class="flex-1 min-w-0">
          <h3 class="font-semibold text-sm leading-tight">${c.title}</h3>
          <p class="text-xs text-violet-300">${c.issuer} • ${c.issued}</p>
          ${c.credentialId?`<p class="text-[11px] opacity-50 font-mono truncate">${c.credentialId}</p>`:''}
          <div class="flex gap-2 mt-2">
            <button onclick="window.open('${c.image}','_blank')" class="flex-1 text-xs px-3 py-1.5 bg-white/10 border border-white/10 rounded-full hover:bg-white/20 flex items-center justify-center gap-1.5 font-medium transition">
              <i data-lucide="eye" class="w-3.5 h-3.5"></i> View
            </button>
            ${c.verifyUrl ? `<a href="${c.verifyUrl}" target="_blank" rel="noopener" class="flex-1 text-xs px-3 py-1.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white rounded-full flex items-center justify-center gap-1.5 font-semibold shadow-md shadow-emerald-500/20 transition text-center"> <i data-lucide="badge-check" class="w-3.5 h-3.5"></i> Verify</a>` : `<span class="flex-1 text-xs px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-white/30 text-center">No verify</span>`}
          </div>
        </div>
      </div>
    `).join('')}
  </div>`;
}

/* ---------- Events.app — OS-native event browser ---------- */
let eventsState = { selectedId: null };
function getEvents(){ return (typeof events !== 'undefined' && Array.isArray(events)) ? events : []; }
function getEventById(id){ const list=getEvents(); if(!list.length) return null; return list.find(e=>e.id===id) || list[0]; }
function eventYears(){ const ys=[]; getEvents().forEach(e=>{ if(!ys.includes(e.year)) ys.push(e.year); }); return ys.sort((a,b)=>b-a); }
function eventsByYear(y){ return getEvents().filter(e=>e.year===y); }
function reducedMotion(){ return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; }
function animateEventSwitch(){
  if(reducedMotion()) return;
  const mains=document.querySelectorAll('[data-event-main]');
  if(!mains.length) return;
  if(window.gsap){
    try{ gsap.fromTo(mains, {opacity:0, y:8}, {opacity:1, y:0, duration:0.22, ease:'power2.out', overwrite:true}); }catch(e){}
  } else {
    mains.forEach(m=>{ m.classList.remove('event-switch'); void m.offsetWidth; m.classList.add('event-switch'); });
  }
}
function handleEventSelect(id, el){
  eventsState.selectedId=id;
  const scope = el && el.closest ? el.closest('[id]') : null;
  const scopeId = scope ? scope.id : '';
  if(scopeId==='win-finder'){ navigateFinder('events', id); animateEventSwitch(); return; }
  if(scopeId==='mobileAppContent'){ renderMobileEvents(); animateEventSwitch(); return; }
  openApp('events', id);
  animateEventSwitch();
}
function renderMobileEvents(){
  const content=document.getElementById('mobileAppContent');
  if(!content) return;
  content.innerHTML=getAppHTML('events', eventsState.selectedId);
  lucide.createIcons();
}
function appEvents(sub){
  const list=getEvents();
  if(!list.length){
    return `<div class="p-6 text-center text-sm opacity-60">No events yet — add one in <span class="font-mono">js/data.js</span> → <span class="font-mono">events</span>.</div>`;
  }
  const ev=getEventById(sub || eventsState.selectedId);
  eventsState.selectedId=ev.id;
  const photos=Array.isArray(ev.photos)?ev.photos:[];
  const personRow = p=>`<div class="event-person"><div class="event-person-name">${p.name}</div><div class="event-person-role">${p.role}</div></div>`;
  const navBtn = e2=>{
    const sel=e2.id===ev.id;
    return `<button onclick="handleEventSelect('${e2.id}', this)" class="flex items-center gap-2 px-2 py-1.5 rounded-md ${sel?'bg-white/10 text-white':'hover:bg-white/10 text-white/80'} text-sm text-left w-full transition-colors"><span class="event-dot ${sel?'on':''}">${sel?'●':'○'}</span><span class="truncate">${e2.title}</span></button>`;
  };
  return `
  <div class="flex h-full events-app">
    <div class="w-[200px] bg-black/30 border-r border-white/10 p-2 hidden sm:flex flex-col gap-1 shrink-0 overflow-auto">
      <div class="text-[11px] opacity-50 px-2 py-1 uppercase tracking-wider">Events</div>
      ${eventYears().map(y=>`
        <div class="text-[11px] opacity-50 px-2 pt-2 font-mono">${y}</div>
        ${eventsByYear(y).map(navBtn).join('')}
      `).join('')}
    </div>
    <div class="flex-1 flex flex-col min-w-0 min-h-0 bg-[#0a0a1a]/20">
      <div class="sm:hidden flex items-center gap-2 px-3 py-2 border-b border-white/10 bg-white/[0.03] shrink-0 overflow-x-auto">
        <span class="text-[10px] uppercase tracking-wider opacity-50 shrink-0 font-mono">Events</span>
        ${list.map(e2=>`<button onclick="handleEventSelect('${e2.id}', this)" class="shrink-0 text-xs px-3 py-1.5 rounded-full border transition-colors ${e2.id===ev.id?'bg-white text-black border-white font-semibold':'bg-white/[0.06] border-white/10 text-white/80'}">${e2.year} · ${e2.title}</button>`).join('')}
      </div>
      <div class="flex-1 overflow-auto min-h-0" data-event-main>
        <div class="p-4 sm:p-6 max-w-3xl mx-auto">
          <p class="text-[11px] font-mono opacity-50">${ev.year} · ${ev.location}</p>
          <h2 class="text-xl font-bold mt-0.5">${ev.title}</h2>
          <p class="text-sm text-white/70 mt-0.5">${ev.subtitle}</p>
          <p class="text-xs opacity-60 mt-0.5">${ev.venue ? ev.venue + ' · ' : ''}${ev.year}</p>
          ${ev.cover?`<button onclick="openEventGallery('${ev.id}', 0)" class="event-cover group block w-full mt-4 rounded-xl overflow-hidden border border-white/10 bg-black/20 text-left" title="Open gallery">
            <img src="${ev.cover}" alt="${ev.title} — cover photo" class="w-full h-56 sm:h-72 md:h-80 object-cover group-hover:scale-[1.01] transition-transform duration-300" loading="eager" onerror="this.style.display='none'">
          </button>`:''}
          <h3 class="text-sm font-semibold mt-5">${ev.journeyTitle || 'About this event'}</h3>
          <p class="text-sm text-white/70 mt-1.5 leading-relaxed">${ev.description}</p>
          <div class="flex items-center gap-3 mt-4">
            <button onclick="openEventGallery('${ev.id}', 0)" ${photos.length?'':'disabled'} class="px-5 py-2.5 ${photos.length?'bg-white text-black hover:bg-white/90':'bg-white/10 text-white/40 cursor-not-allowed'} rounded-full text-sm font-semibold flex items-center gap-2 transition">
              <i data-lucide="images" class="w-4 h-4"></i> View Gallery
            </button>
            <span class="text-xs opacity-50">${photos.length} photo${photos.length===1?'':'s'}</span>
          </div>
          <div class="mt-5 space-y-2">
            ${(ev.speakers&&ev.speakers.length)?`<details class="event-info" open>
              <summary>Guest Speakers <span class="opacity-50">(${ev.speakers.length})</span></summary>
              <div class="event-info-body">${ev.speakers.map(personRow).join('')}</div>
            </details>`:''}
            ${(ev.representatives&&ev.representatives.length)?`<details class="event-info">
              <summary>VIIT Baramati Representatives <span class="opacity-50">(${ev.representatives.length})</span></summary>
              <div class="event-info-body">${ev.representatives.map(personRow).join('')}</div>
            </details>`:''}
          </div>
        </div>
      </div>
    </div>
  </div>`;
}

/* ---------- Events photo viewer — OS-style modal ---------- */
let eventViewer = { eventId:null, index:0, touchX:null };
function openEventGallery(eventId, idx){
  const ev=getEventById(eventId);
  if(!ev || !ev.photos || !ev.photos.length) return;
  eventViewer.eventId=ev.id;
  eventViewer.index=Math.max(0, Math.min(idx||0, ev.photos.length-1));
  renderEventViewer(true);
}
function closeEventGallery(){
  const v=document.getElementById('eventViewer');
  if(!v || v.classList.contains('hidden')) return;
  const done=()=>{ v.classList.add('hidden'); v.innerHTML=''; };
  if(!reducedMotion() && window.gsap){
    try{
      const card=v.querySelector('.event-viewer');
      if(card){ gsap.to(card, {opacity:0, scale:0.97, y:8, duration:0.16, ease:'power2.in', onComplete:done}); return; }
    }catch(e){}
  }
  done();
}
function stepEventGallery(dir){
  const ev=getEventById(eventViewer.eventId);
  if(!ev || !ev.photos) return;
  const n=ev.photos.length;
  showEventPhoto((eventViewer.index+dir+n)%n);
}
function showEventPhoto(i){
  const ev=getEventById(eventViewer.eventId);
  if(!ev || !ev.photos || !ev.photos.length) return;
  eventViewer.index=Math.max(0, Math.min(i, ev.photos.length-1));
  renderEventViewer(false);
}
function toggleEventFullscreen(){
  const card=document.querySelector('#eventViewer .event-viewer');
  if(!card) return;
  try{
    if(document.fullscreenElement){ document.exitFullscreen(); }
    else if(card.requestFullscreen){ card.requestFullscreen(); }
  }catch(e){}
}
function renderEventViewer(firstOpen){
  const ev=getEventById(eventViewer.eventId);
  if(!ev) return;
  const photos=ev.photos, i=eventViewer.index, ph=photos[i];
  let v=document.getElementById('eventViewer');
  if(!v){
    v=document.createElement('div');
    v.id='eventViewer';
    document.body.appendChild(v);
    v.addEventListener('touchstart', e=>{ if(e.touches && e.touches.length===1) eventViewer.touchX=e.touches[0].clientX; }, {passive:true});
    v.addEventListener('touchend', e=>{
      if(eventViewer.touchX==null || !e.changedTouches || !e.changedTouches.length) return;
      const dx=e.changedTouches[0].clientX-eventViewer.touchX;
      eventViewer.touchX=null;
      if(Math.abs(dx)>40) stepEventGallery(dx<0?1:-1);
    }, {passive:true});
  }
  const pad=n=>String(n).padStart(2,'0');
  v.classList.remove('hidden');
  v.innerHTML=`
    <div class="event-viewer-backdrop" onclick="closeEventGallery()"></div>
    <div class="event-viewer" role="dialog" aria-modal="true" aria-label="${ev.title} photo viewer">
      <div class="window-header">
        <div class="window-title">${ev.title} <span class="opacity-50 font-normal">— ${pad(i+1)} / ${pad(photos.length)}</span></div>
        <div class="flex items-center gap-0 ml-auto">
          <button class="traffic max" onmousedown="event.stopPropagation()" onclick="toggleEventFullscreen(); event.stopPropagation()" title="Fullscreen"><i data-lucide="maximize" class="w-3.5 h-3.5 pointer-events-none"></i></button>
          <button class="traffic close" onmousedown="event.stopPropagation()" onclick="closeEventGallery(); event.stopPropagation()" title="Close">×</button>
        </div>
      </div>
      <div class="event-viewer-body">
        <button onclick="stepEventGallery(-1)" aria-label="Previous photo" class="event-nav-arrow"><i data-lucide="chevron-left" class="w-5 h-5 pointer-events-none"></i></button>
        <img id="eventViewerImg" src="${ph.src}" alt="${ph.label || (ev.title + ' photo ' + (i+1))}" class="event-viewer-img" draggable="false" onerror="this.alt='Photo missing: ${ph.src}'">
        <button onclick="stepEventGallery(1)" aria-label="Next photo" class="event-nav-arrow"><i data-lucide="chevron-right" class="w-5 h-5 pointer-events-none"></i></button>
      </div>
      <div class="event-viewer-footer">
        <div class="event-thumbs">
          ${photos.map((p2,k)=>`<button onclick="showEventPhoto(${k})" aria-label="Photo ${k+1}" class="event-thumb ${k===i?'active':''}"><img src="${p2.src}" alt="" loading="lazy" draggable="false" onerror="this.style.display='none'"></button>`).join('')}
        </div>
      </div>
    </div>`;
  lucide.createIcons();
  if(!reducedMotion()){
    const img=v.querySelector('.event-viewer-img');
    if(window.gsap && img && !firstOpen){
      try{ gsap.fromTo(img, {opacity:0, x:14}, {opacity:1, x:0, duration:0.18, ease:'power2.out', overwrite:true}); }catch(e){}
    }
    if(window.gsap && firstOpen){
      const card=v.querySelector('.event-viewer');
      try{ gsap.fromTo(card, {opacity:0, scale:0.97, y:10}, {opacity:1, scale:1, y:0, duration:0.22, ease:'power2.out', overwrite:true}); }catch(e){}
    }
  }
}
if(!window.__eventViewerKeys){
  window.__eventViewerKeys=true;
  document.addEventListener('keydown', e=>{
    const v=document.getElementById('eventViewer');
    if(!v || v.classList.contains('hidden')) return;
    const tag=(document.activeElement && document.activeElement.tagName)||'';
    if(e.key==='Escape'){ e.preventDefault(); closeEventGallery(); }
    else if((e.key==='ArrowRight'||e.key==='ArrowLeft') && tag!=='INPUT' && tag!=='TEXTAREA'){ e.preventDefault(); stepEventGallery(e.key==='ArrowRight'?1:-1); }
  });
}

/* ---------- Profile picture zoom viewer ---------- */
function openProfileViewer(){
  const v=document.getElementById('profileViewer');
  if(!v) return;
  v.classList.remove('hidden');
  v.classList.add('flex');
  document.body.style.overflow='hidden';
}
function closeProfileViewer(){
  const v=document.getElementById('profileViewer');
  if(!v) return;
  v.classList.add('hidden');
  v.classList.remove('flex');
  document.body.style.overflow='';
}

function appResume(){
  return `
  <div class="h-full flex flex-col bg-[#0f0f1e] relative overflow-hidden">
    <!-- subtle background -->
    <div class="absolute inset-0 bg-gradient-to-br from-violet-600/10 via-transparent to-indigo-600/10 pointer-events-none"></div>
    <div class="absolute inset-0 opacity-[0.04] pointer-events-none" style="background-image: radial-gradient(circle at 1px 1px, white 1px, transparent 0); background-size: 24px 24px;"></div>

    <!-- header -->
    <div class="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-black/20 backdrop-blur shrink-0">
      <div class="flex items-center gap-2 text-sm font-medium">
        <span class="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></span>
        Abhishek_Resume.pdf
        <span class="hidden sm:inline-flex ml-2 text-[10px] px-2 py-0.5 bg-amber-500/20 text-amber-300 rounded-full border border-amber-500/20">Coming Soon</span>
      </div>
      <span class="text-[11px] px-2.5 py-1 bg-white/5 border border-white/10 rounded-full opacity-60">v1.0 • Updating</span>
    </div>

    <!-- coming soon center -->
    <div class="flex-1 flex flex-col items-center justify-center p-6 md:p-10 text-center relative">
      <div class="w-20 h-20 md:w-24 md:h-24 rounded-3xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-2xl shadow-violet-600/30 mb-6 animate-[windowIn_0.6s_cubic-bezier(0.16,1,0.3,1)]">
        <i data-lucide="file-text" class="w-10 h-10 md:w-12 md:h-12 text-white"></i>
      </div>
      <h2 class="text-2xl md:text-3xl font-extrabold tracking-tight">Resume — Coming Soon</h2>
      <p class="text-sm md:text-base text-white/60 max-w-md mt-2 leading-relaxed">
        Abhishek is crafting a professional, ATS-friendly resume.<br>
        Stay tuned — it will be available for view & download shortly.
      </p>

      <!-- progress -->
      <div class="w-full max-w-sm mt-6">
        <div class="flex justify-between text-[11px] opacity-60 mb-1.5">
          <span>Progress</span><span class="text-amber-300">85% • Final review</span>
        </div>
        <div class="h-2 bg-white/10 rounded-full overflow-hidden p-1">
          <div class="h-full w-[85%] bg-gradient-to-r from-violet-600 to-indigo-600 rounded-full animate-pulse"></div>
        </div>
      </div>

      <div class="flex flex-col sm:flex-row gap-3 mt-8 w-full max-w-sm">
        <button disabled class="flex-1 py-3 px-4 bg-white/10 border border-white/10 rounded-full text-sm font-medium flex items-center justify-center gap-2 opacity-50 cursor-not-allowed">
          <i data-lucide="download" class="w-4 h-4"></i> Download — Soon
        </button>
        <button onclick="openApp('contact')" class="flex-1 py-3 px-4 bg-white text-black rounded-full text-sm font-bold flex items-center justify-center gap-2 hover:bg-white/90 transition">
          <i data-lucide="mail" class="w-4 h-4"></i> Contact Instead
        </button>
      </div>

      <p class="text-[11px] opacity-30 mt-6">Need it urgently? Reach out via Email • GitHub • LinkedIn</p>
      <div class="flex gap-2 mt-3 text-[11px]">
        <a href="mailto:${profile.email}" class="px-3 py-1.5 bg-white/5 border border-white/10 rounded-full hover:bg-white/10">Email</a>
        <a href="${profile.github}" target="_blank" class="px-3 py-1.5 bg-white/5 border border-white/10 rounded-full hover:bg-white/10">GitHub</a>
        <a href="${profile.linkedin}" target="_blank" class="px-3 py-1.5 bg-white/5 border border-white/10 rounded-full hover:bg-white/10">LinkedIn</a>
      </div>
    </div>
  </div>`;
}

function appContact(){
  const p=profile;
  return `
  <div class="p-6 flex flex-col items-center gap-4 max-w-md mx-auto w-full">
    <h2 class="text-xl font-bold flex items-center gap-2"><i data-lucide="message-circle" class="w-5 h-5 text-violet-400"></i> Get in touch</h2>
    <p class="text-sm opacity-60 text-center">Open to internships, junior roles & collaboration — replies within 24h.</p>
    <a href="https://contact.0xabhi13.bond" class="w-full py-3 px-4 bg-gradient-to-r from-violet-600 to-indigo-600 hover:opacity-90 active:scale-[0.99] text-white rounded-2xl text-sm font-bold flex items-center justify-center gap-2 transition shadow-lg shadow-violet-600/25">
      <i data-lucide="send" class="w-4 h-4 shrink-0"></i> Open full contact form
      <i data-lucide="arrow-right" class="w-4 h-4 shrink-0"></i>
    </a>
    <div class="w-full space-y-3">
      <a href="mailto:${p.email}" class="group flex items-center gap-3 p-3.5 bg-white/[0.06] border border-white/10 rounded-2xl hover:bg-white/[0.09] hover:border-violet-500/20 transition-all">
        <span class="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/20 flex items-center justify-center shrink-0 shadow-inner group-hover:scale-105 transition-transform"><i data-lucide="mail" class="w-5 h-5 text-blue-300 shrink-0"></i></span>
        <span class="flex-1 min-w-0"><span class="text-xs opacity-60">Email</span><br><b class="text-sm truncate">${p.email}</b></span>
        <span class="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-violet-500/20 group-hover:border-violet-500/30 transition"><i data-lucide="arrow-up-right" class="w-4 h-4 opacity-60 group-hover:opacity-100 shrink-0"></i></span>
      </a>
      <a href="${p.github}" target="_blank" class="group flex items-center gap-3 p-3.5 bg-white/[0.06] border border-white/10 rounded-2xl hover:bg-white/[0.09] hover:border-white/20 transition-all">
        <span class="w-11 h-11 rounded-xl bg-gradient-to-br from-zinc-800 to-zinc-900 border border-white/10 flex items-center justify-center shrink-0 shadow-inner group-hover:scale-105 transition-transform"><svg class="w-5 h-5 text-white shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg></span>
        <span class="flex-1 min-w-0"><span class="text-xs opacity-60">GitHub</span><br><b class="text-sm">github.com/0xAbhi13</b></span>
        <span class="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-white/10 transition"><i data-lucide="external-link" class="w-4 h-4 opacity-60 shrink-0"></i></span>
      </a>
      <a href="${p.linkedin}" target="_blank" class="group flex items-center gap-3 p-3.5 bg-white/[0.06] border border-white/10 rounded-2xl hover:bg-white/[0.09] hover:border-sky-500/20 transition-all">
        <span class="w-11 h-11 rounded-xl bg-gradient-to-br from-sky-500/20 to-blue-600/20 border border-sky-500/20 flex items-center justify-center shrink-0 shadow-inner group-hover:scale-105 transition-transform"><svg class="w-5 h-5 text-sky-300 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.777 13.019H3.56V9h3.554v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.454C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg></span>
        <span class="flex-1 min-w-0"><span class="text-xs opacity-60">LinkedIn</span><br><b class="text-sm">linkedin.com/in/0xAbhi13</b></span>
        <span class="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-sky-500/20 group-hover:border-sky-500/30 transition"><i data-lucide="arrow-up-right" class="w-4 h-4 opacity-60 group-hover:opacity-100 shrink-0"></i></span>
      </a>
      <div class="flex items-center gap-3 p-3.5 bg-white/[0.04] border border-white/10 rounded-2xl">
        <span class="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-600/20 to-indigo-600/20 border border-violet-500/20 flex items-center justify-center shrink-0"><i data-lucide="map-pin" class="w-5 h-5 text-violet-300 shrink-0"></i></span>
        <span class="flex-1 min-w-0"><span class="text-xs opacity-60">Location</span><br><b class="text-sm">${p.location}</b></span>
        <span class="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 opacity-40"><i data-lucide="navigation" class="w-4 h-4 shrink-0"></i></span>
      </div>
    </div>
    <button onclick="openApp('resume')" class="mt-2 px-6 py-2.5 bg-white/10 border border-white/10 text-white/70 rounded-full text-sm font-semibold flex items-center justify-center gap-2 hover:bg-white/15 hover:text-white transition">
      <i data-lucide="clock" class="w-4 h-4 shrink-0"></i> Resume — Coming Soon
    </button>
  </div>`;
}

function appTerminal(){
  return `
  <div class="h-full bg-[#0a0a1a] font-mono text-sm flex flex-col p-3 overflow-hidden" onclick="document.getElementById('termInput')?.focus()">
    <div id="termOut" class="flex-1 overflow-auto space-y-2 text-green-300">
      <div>Welcome to Abhi's Terminal — 0xAbhi13<br>Type <b>help</b> for commands.</div>
    </div>
    <form onsubmit="return termCmd(event)" class="flex gap-2 mt-2 text-blue-400">
      <span>0xAbhi13@portfolio ~ $</span>
      <input id="termInput" autocomplete="off" spellcheck="false" class="flex-1 bg-transparent outline-none text-white">
    </form>
  </div>`;
}
function termCmd(e){
  e.preventDefault();
  const inp=document.getElementById('termInput'), out=document.getElementById('termOut');
  const cmd=inp.value.trim(); if(!cmd) return false;
  let html='';
  const lc=cmd.toLowerCase();
  if(lc==='help') html='<div class="text-green-400">help, about, projects, skills, certifications, events, contact, resume, clear</div>';
  else if(lc==='about') html=`<div>${profile.summary}</div>`;
  else if(lc==='projects') html='<div>'+projects.map(p=>`<div><b class="text-cyan-400">${p.name}</b> — ${p.status}</div>`).join('')+'</div>';
  else if(lc==='skills') html='<div>'+skills.map(s=>`<div><b class="text-yellow-300">${s.category}:</b> ${s.items.join(', ')}</div>`).join('')+'</div>';
  else if(lc==='certifications') html='<div>'+certifications.map(c=>`<div>• ${c.title} — ${c.issuer}</div>`).join('')+'</div>';
  else if(lc==='events') html='<div>'+((typeof events!=='undefined'&&Array.isArray(events))?events:[]).map(e=>`<div><b class="text-amber-300">${e.title}</b> — ${e.subtitle} (${e.location} · ${e.year})</div>`).join('')+'</div>';
  else if(lc==='contact') html=`<div>Email: ${profile.email}<br>GitHub: ${profile.github}<br>LinkedIn: ${profile.linkedin}</div>`;
  else if(lc==='resume') html='<span class="text-amber-300">Resume — Coming Soon</span> <span class="opacity-60">• 85% final review • Use <b>contact</b> for latest</span> <button onclick="openApp(&quot;resume&quot;)" class="ml-2 px-2 py-0.5 bg-white/10 rounded text-xs">Open</button>';
  else if(lc==='clear'){ out.innerHTML='<div>Welcome to Abhi\'s Terminal — 0xAbhi13<br>Type <b>help</b> for commands.</div>'; inp.value=''; return false; }
  else html='<div class="text-red-400">Command not found. Try help</div>';
  out.innerHTML+=`<div class="mt-3"><div class="text-blue-400">0xAbhi13@portfolio ~ $ <span class="text-white">${cmd}</span></div><div class="mt-1">${html}</div></div>`;
  inp.value=''; out.scrollTop=out.scrollHeight;
  return false;
}

function appAskAbhi(){
  return `
  <div class="h-full min-h-0 flex flex-col bg-[#0a0a1f] overflow-hidden">
    <!-- Professional Header — compact, premium — fixed collapsing -->
    <div class="px-3 md:px-4 py-3 border-b border-white/[0.07] flex items-center gap-3 bg-gradient-to-r from-violet-600/[0.08] via-indigo-600/[0.07] to-transparent backdrop-blur-xl shrink-0 min-w-0">
      <div class="relative shrink-0 flex-none">
        <div onclick="openProfileViewer()" title="View fullscreen" class="w-10 h-10 md:w-11 md:h-11 min-w-[40px] min-h-[40px] max-w-[44px] max-h-[44px] rounded-xl overflow-hidden border border-white/10 shadow-lg bg-gradient-to-br from-violet-600 to-indigo-600 p-[1.5px] flex-none cursor-pointer active:scale-95 transition-transform">
          <img src="assets/profile/profilepic.jpg" alt="Abhishek" class="w-full h-full object-cover rounded-[10px] border-2 border-[#0a0a1f] pointer-events-none">
        </div>
        <span class="absolute -bottom-[7px] -right-[7px] w-3.5 h-3.5 min-w-[14px] min-h-[14px] bg-emerald-500 rounded-full border-2 border-[#0a0a1f] flex items-center justify-center shadow-sm flex-none">
          <span class="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
        </span>
      </div>
      <div class="flex-1 min-w-0">
        <div class="flex items-center gap-2 flex-wrap">
          <h3 class="font-bold text-[13px] md:text-sm tracking-tight">Ask Abhi</h3>
          <span class="inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 bg-emerald-500/12 text-emerald-400 rounded-full border border-emerald-500/20 font-medium"><span class="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span> Online</span>
          <span class="hidden sm:inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 bg-violet-500/12 text-violet-300 rounded-full border border-violet-500/20">Professional</span>
          <span class="hidden lg:inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 bg-white/5 text-white/60 rounded-full border border-white/10">Offline AI</span>
        </div>
        <p class="text-[11px] leading-none text-white/50 mt-0.5 truncate hidden sm:block">${(typeof ASK_ABHI_KNOWLEDGE !== 'undefined' ? ASK_ABHI_KNOWLEDGE.projects.length : 37)} projects • ${(typeof ASK_ABHI_KNOWLEDGE !== 'undefined' ? ASK_ABHI_KNOWLEDGE.certificates.length : 11)} certs • skills • verified data • private</p>
        <p class="text-[11px] leading-none text-white/50 mt-0.5 sm:hidden">0xAbhi13 • ${(typeof ASK_ABHI_KNOWLEDGE !== 'undefined' ? ASK_ABHI_KNOWLEDGE.projects.length : 37)} projects • ${(typeof ASK_ABHI_KNOWLEDGE !== 'undefined' ? ASK_ABHI_KNOWLEDGE.certificates.length : 11)} certs</p>
      </div>
      <div class="flex items-center gap-1.5 shrink-0">
        <span class="hidden md:inline-flex items-center gap-1.5 text-[10px] px-2 py-1 bg-white/[0.04] border border-white/10 rounded-full text-white/60"><i data-lucide="shield-check" class="w-3 h-3 text-violet-400"></i> No data stored</span>
        <button onclick="clearAskChat()" title="Clear chat" class="inline-flex items-center gap-1 text-[11px] px-2 py-1 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition"><i data-lucide="trash-2" class="w-3 h-3 min-w-[12px] min-h-[12px] shrink-0"></i> Clear</button>
        <span class="hidden sm:block px-2.5 py-1 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-full text-[11px] font-bold text-white shadow-md shadow-violet-600/20">0xAbhi13</span>
      </div>
    </div>

    <!-- Messages — subtle mesh + scrollbar — fixed min-h-0 so input stays visible -->
    <div id="askMsgs" class="flex-1 min-h-0 overflow-auto p-3 md:p-4 space-y-3.5 scroll-smooth bg-[radial-gradient(600px_200px_at_20%_0%,rgba(139,92,246,0.07),transparent_70%),radial-gradient(500px_200px_at_90%_10%,rgba(6,182,212,0.06),transparent_70%)] [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.12)_transparent]">
      <!-- Welcome — premium card — fixed collapsing icon -->
      <div class="flex gap-2.5 min-w-0">
        <div class="w-8 h-8 min-w-[32px] min-h-[32px] max-w-[32px] max-h-[32px] rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 border border-white/10 hidden sm:flex items-center justify-center flex-none shrink-0 mt-0.5 shadow-md overflow-hidden">
          <i data-lucide="sparkles" class="w-4 h-4 min-w-[16px] min-h-[16px] text-white shrink-0"></i>
        </div>
        <div class="flex-1 min-w-0 max-w-[90%] sm:max-w-[78%]">
          <div class="px-4 py-3.5 rounded-2xl rounded-tl-sm bg-white/[0.06] border border-white/[0.08] backdrop-blur-xl text-sm leading-relaxed shadow-sm">
            <div class="flex items-center gap-2 mb-1.5">
              <span class="text-xs font-bold tracking-wide text-violet-300">Ask Abhi</span>
              <span class="text-[10px] px-1.5 py-0.5 bg-white/5 border border-white/10 rounded-full opacity-60">Professional</span>
              <span class="text-[10px] opacity-40">• Just now</span>
            </div>
            <p class="font-medium"><span class="text-violet-300">Ask Abhi</span> — Portfolio Assistant for <span class="text-white font-semibold">Abhishek Jadhav (0xAbhi13)</span>.</p>
            <p class="opacity-70 mt-1.5 text-[13px] leading-relaxed">Direct answers from this portfolio: <b>${(typeof ASK_ABHI_KNOWLEDGE !== 'undefined' ? ASK_ABHI_KNOWLEDGE.projects.length : 37)} projects</b> (incl. 30 VEDA Day 1–30) with stacks and GitHub, <b>11 verified certifications</b>, 5 skill categories, education, and contact. Ask a question below.</p>
            <div class="flex flex-wrap gap-1.5 mt-3">
              <span class="inline-flex items-center gap-1 text-[10px] px-2 py-1 bg-violet-500/12 text-violet-300 rounded-full border border-violet-500/20 font-medium"><i data-lucide="code-2" class="w-3 h-3"></i> ${(typeof ASK_ABHI_KNOWLEDGE !== 'undefined' ? ASK_ABHI_KNOWLEDGE.projects.length : 37)} projects</span>
              <span class="inline-flex items-center gap-1 text-[10px] px-2 py-1 bg-emerald-500/12 text-emerald-300 rounded-full border border-emerald-500/20 font-medium"><i data-lucide="award" class="w-3 h-3"></i> 11 certs verified</span>
              <span class="inline-flex items-center gap-1 text-[10px] px-2 py-1 bg-white/[0.04] rounded-full border border-white/10 opacity-70"><i data-lucide="lock" class="w-3 h-3"></i> Offline • Private</span>
            </div>
          </div>
          <p class="text-[10px] opacity-30 mt-1.5 ml-1 hidden sm:block">Tip: try “Verify Jio AI” or “What is CS301?”</p>
        </div>
      </div>

      <!-- Starters — 2-col premium cards — dynamic from knowledge -->
      <div id="askStarters" class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        ${(() => {
          const K = (typeof window !== 'undefined' && window.ASK_ABHI_KNOWLEDGE) ? window.ASK_ABHI_KNOWLEDGE : null;
          const qs = K ? K.getSuggestedQuestions() : ["Who is Abhishek Jadhav?","What are Abhishek's skills?","Show me his 37 projects","What VEDA internship tasks (30 tasks, Day 1–30) has he done?","Which project uses Flask?","Tell me about Countdown Timer"];
          const meta = [
            {icon:"user", desc:"Owner • BCA 2026 • Baramati", grad:"from-violet-600/20 to-indigo-600/20", border:"border-violet-500/20"},
            {icon:"cpu", desc:"5 areas • C++/Python/JS", grad:"from-amber-500/15 to-orange-500/15", border:"border-amber-500/20"},
            {icon:"code-2", desc:`${K ? K.projects.length : 37} shipped • 30 VEDA • stacks • GitHub`, grad:"from-violet-600/20 to-indigo-600/20", border:"border-violet-500/20"},
            {icon:"award", desc:"11 verified • IBM • Saylor • Jio", grad:"from-emerald-500/15 to-teal-500/15", border:"border-emerald-500/20"},
            {icon:"github", desc:"@0xAbhi13 • Source", grad:"from-zinc-700/20 to-zinc-800/20", border:"border-white/10"},
            {icon:"music", desc:"Web Audio • BeatForge", grad:"from-blue-500/15 to-cyan-500/15", border:"border-blue-500/20"},
          ];
          return qs.map((q,i)=> {
            const m = meta[i % meta.length];
            return `<button onclick="askSend('${q.replace(/'/g,"\\'")}')" class="group text-left p-3.5 bg-white/[0.04] hover:bg-white/[0.07] active:bg-white/[0.08] border border-white/[0.06] hover:border-white/10 rounded-2xl flex items-start gap-3 transition-all hover:translate-y-[-1px] hover:shadow-lg hover:shadow-black/20 active:scale-[0.98] overflow-hidden">
              <span class="w-9 h-9 min-w-[36px] min-h-[36px] max-w-[36px] max-h-[36px] rounded-xl bg-gradient-to-br ${m.grad} border ${m.border} flex items-center justify-center flex-none shrink-0 mt-0.5 group-hover:scale-105 transition-transform overflow-hidden"><i data-lucide="${m.icon}" class="w-[16px] h-[16px] min-w-[16px] min-h-[16px] text-white/90 shrink-0"></i></span>
              <span class="flex-1 min-w-0 overflow-hidden">
                <span class="block text-[13px] font-semibold leading-tight text-white group-hover:text-white break-words">${q}</span>
                <span class="block text-[11px] opacity-55 mt-1 leading-none">${m.desc}</span>
              </span>
              <span class="hidden sm:flex w-7 h-7 min-w-[28px] min-h-[28px] max-w-[28px] max-h-[28px] rounded-full bg-white/[0.04] border border-white/10 items-center justify-center flex-none shrink-0 group-hover:bg-white/10 group-hover:border-white/15 transition mt-1"><i data-lucide="arrow-up-right" class="w-3.5 h-3.5 min-w-[14px] min-h-[14px] opacity-50 group-hover:opacity-100 shrink-0"></i></span>
            </button>`;
          }).join('');
        })()}
      </div>
    </div>

    <!-- Input — pill, premium — fixed collapsing -->
    <div class="p-3 border-t border-white/[0.06] bg-[#0a0a1f]/80 backdrop-blur-xl shrink-0">
      <form onsubmit="return askForm(event)" class="flex gap-2 items-end max-w-3xl mx-auto min-w-0">
        <div class="flex-1 min-w-0 relative group">
          <input id="askInput" placeholder="Ask anything: projects, 11 certs, verify links, skills, contact..." autocomplete="off" class="w-full min-w-0 pl-4 pr-11 py-3 rounded-2xl bg-white/[0.05] border border-white/10 group-hover:border-white/15 focus:border-violet-500/30 focus:bg-white/[0.07] focus:ring-2 focus:ring-violet-500/20 outline-none text-[13px] placeholder-white/35 transition-all">
          <span class="absolute right-1.5 top-1/2 -translate-y-1/2 hidden sm:flex items-center justify-center w-7 h-7 min-w-[28px] min-h-[28px] bg-white/5 border border-white/10 rounded-full opacity-60 group-focus-within:opacity-100 transition flex-none shrink-0">
            <i data-lucide="corner-down-left" class="w-3.5 h-3.5 opacity-60 shrink-0"></i>
          </span>
        </div>
        <button type="submit" aria-label="Send" class="w-11 h-11 min-w-[44px] min-h-[44px] max-w-[44px] max-h-[44px] rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 active:scale-95 flex items-center justify-center flex-none shrink-0 shadow-lg shadow-violet-600/20 hover:shadow-violet-600/30 transition-all border border-white/10 overflow-hidden">
          <i data-lucide="send" class="w-4 h-4 min-w-[16px] min-h-[16px] text-white translate-x-[1px] shrink-0"></i>
        </button>
      </form>
      <p class="text-[10px] opacity-25 text-center mt-2 hidden sm:block tracking-wide">Professional • Offline • No API • Answers from portfolio data • Verify via app buttons</p>
    </div>
  </div>`;
}
function askSend(q){
  const inp=document.getElementById('askInput');
  if(inp) inp.value=q;
  askForm(new Event('submit'));
}
function askForm(e){
  if(e) e.preventDefault();
  const inp=document.getElementById('askInput'), box=document.getElementById('askMsgs');
  const q=(inp.value||'').trim(); if(!q) return false;
  inp.value='';
  const starters=document.getElementById('askStarters'); if(starters) starters.style.display='none';
  const esc = s=> s.replace(/[&<>"']/g, m=> ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
  box.innerHTML+=`<div class="flex justify-end msg-user min-w-0"><div class="max-w-[80%] px-3.5 py-2.5 rounded-2xl rounded-br-sm bg-gradient-to-br from-violet-600 to-indigo-600 text-white text-sm shadow-md border border-violet-500/20 break-words">${esc(q)}</div></div>`;
  const botId='bot-'+Date.now();
  box.innerHTML+=`<div id="${botId}" class="flex gap-2 msg-user min-w-0"><div class="w-6 h-6 min-w-[24px] min-h-[24px] max-w-[24px] max-h-[24px] rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center flex-none shrink-0 mt-0.5 overflow-hidden"><i data-lucide="bot" class="w-3 h-3 min-w-[12px] min-h-[12px] text-violet-400 shrink-0"></i></div><div class="flex-1 min-w-0 px-3.5 py-2.5 rounded-2xl rounded-tl-sm bg-white/[0.05] border border-white/[0.07] text-sm backdrop-blur break-words overflow-hidden flex items-center gap-2"><span class="flex items-center gap-1"><span class="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce" style="animation-delay:0ms"></span><span class="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce" style="animation-delay:150ms"></span><span class="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce" style="animation-delay:300ms"></span></span><span class="opacity-60 text-xs">Ask Abhi is typing…</span></div></div>`;
  box.scrollTop=box.scrollHeight;
  lucide.createIcons();
  setTimeout(()=>{
    const ans=getLocalAnswer(q);
    const el=document.getElementById(botId);
    if(el){
      const content=renderAskContent(ans);
      // store raw text for copy
      const rawForCopy = ans.replace(/<[^>]*>/g,'').replace(/\[OPEN_[^\]]+\]/g,'').trim().slice(0,4000);
      const escCopy = rawForCopy.replace(/'/g,"\\'").replace(/"/g,'&quot;');
       el.outerHTML=`<div class="flex gap-2 msg-user min-w-0 group/msg"><div class="w-6 h-6 min-w-[24px] min-h-[24px] max-w-[24px] max-h-[24px] rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center flex-none shrink-0 mt-0.5 overflow-hidden"><i data-lucide="bot" class="w-3 h-3 min-w-[12px] min-h-[12px] text-violet-400 shrink-0"></i></div><div class="flex-1 min-w-0 relative px-3.5 py-2.5 rounded-2xl rounded-tl-sm bg-white/[0.06] border border-white/[0.08] text-sm whitespace-pre-wrap leading-relaxed backdrop-blur shadow-sm break-words overflow-hidden"><button onclick="copyAskResponse(this, '${escCopy.replace(/\n/g,'\\n')}')" title="Copy response" class="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center opacity-60 hover:opacity-100 transition flex"><i data-lucide="copy" class="w-3.5 h-3.5"></i></button><div class="flex items-center gap-1.5 mb-1.5 pr-8"><span class="text-[11px] font-bold tracking-wide text-violet-300">Ask Abhi</span><span class="text-[9px] px-1.5 py-px bg-violet-500/15 text-violet-300/90 rounded-full border border-violet-500/20 font-medium">Assistant</span></div><div class="pr-8">${content}</div></div></div>`;
      lucide.createIcons();
      box.scrollTop=box.scrollHeight;
      // update context with assistant answer
      if(typeof askAbhiContext !== 'undefined'){ askAbhiContext.history.push({role:'assistant', text: rawForCopy}); if(askAbhiContext.history.length>20) askAbhiContext.history.shift(); }
    }
  }, 380);
  return false;
}
function copyAskResponse(btn, text){
  const clean = text.replace(/\\n/g, '\n');
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(clean).then(()=>{
      const orig = btn.innerHTML;
      btn.innerHTML = '<i data-lucide="check" class="w-3.5 h-3.5 text-emerald-400"></i>';
      lucide.createIcons();
      btn.classList.add('bg-emerald-500/20','border-emerald-500/30');
      setTimeout(()=>{ btn.innerHTML = orig; lucide.createIcons(); btn.classList.remove('bg-emerald-500/20','border-emerald-500/30'); }, 1400);
    }).catch(()=>{ fallbackCopy(clean, btn); });
  } else fallbackCopy(clean, btn);
  function fallbackCopy(t, b){
    const ta=document.createElement('textarea'); ta.value=t; ta.style.position='fixed'; ta.style.opacity='0'; document.body.appendChild(ta); ta.select(); try{ document.execCommand('copy'); b.innerHTML='<i data-lucide="check" class="w-3.5 h-3.5 text-emerald-400"></i>'; lucide.createIcons(); setTimeout(()=>{ b.innerHTML='<i data-lucide="copy" class="w-3.5 h-3.5"></i>'; lucide.createIcons(); },1200);}catch(e){} ta.remove();
  }
}
function clearAskChat(){
  const box=document.getElementById('askMsgs');
  const starters=document.getElementById('askStarters');
  if(!box) return;
  // keep first welcome bubble, remove rest
  const kids=Array.from(box.children);
  kids.forEach((el,i)=>{ if(i>0) el.remove(); });
  if(starters) starters.style.display='';
  box.scrollTop=0;
  if(typeof askAbhiContext !== 'undefined'){ askAbhiContext.history=[]; askAbhiContext.lastProject=null; askAbhiContext.lastCert=null; askAbhiContext.lastQuery=""; }
  const inp=document.getElementById('askInput');
  if(inp){ inp.value=''; inp.focus(); }
  // error state clear
  const err=document.getElementById('askError'); if(err) err.remove();
  lucide.createIcons();
}
// keyboard support: Esc clears, Ctrl+K already handled for spotlight
document.addEventListener('keydown', (e)=>{
  const active = document.activeElement && document.activeElement.id==='askInput';
  if(e.key==='Escape' && active && document.getElementById('mobileAppView') && !document.getElementById('mobileAppView').classList.contains('hidden')){
    // if ask input focused in mobile, let mobileAppView handle? still allow clear on Esc when input has text
  }
});
// ── Ask Abhi — Centralized Knowledge + Context ──
let askAbhiContext = { lastProject: null, lastCert: null, lastQuery: "", history: [] };
function getLocalAnswer(q){
  const K = (typeof window !== 'undefined' && window.ASK_ABHI_KNOWLEDGE) ? window.ASK_ABHI_KNOWLEDGE : null;
  // fallbacks to raw globals if knowledge not loaded
  const _profile = K ? K.owner : (typeof profile !== 'undefined' ? profile : {name:"Abhishek Jadhav", alias:"0xAbhi13", headline:"Creative Developer | C++ • Python • JavaScript | BCA Student — Baramati, Maharashtra", summary:"BCA student from Baramati learning the craft from the ground up — C++ for fundamentals, Python for shipping, JavaScript for the web.", location:"Baramati, Maharashtra, India", email:"contact@0xabhi13.bond", github:"https://github.com/0xAbhi13", linkedin:"https://linkedin.com/in/0xAbhi13", education:{degree:"Bachelor of Computer Applications (BCA)", institution:"BCA Program — Baramati, Maharashtra", graduation:"2026", cgpa:"Currently Pursuing", affiliation:"Computer Science Fundamentals"}});
  const _education = K ? K.education : (_profile.education || {degree:"Bachelor of Computer Applications (BCA)", institution:"BCA Program — Baramati, Maharashtra", graduation:"2026", cgpa:"Currently Pursuing", affiliation:"Computer Science Fundamentals"});
  const _projects = K ? K.projects : (typeof projects !== 'undefined' ? projects : []);
  const _certs = K ? K.certificates : (typeof certifications !== 'undefined' ? certifications : []);
  const _skills = K ? K.skills : (typeof skills !== 'undefined' ? skills : []);
  const _links = K ? K.links : { github:"https://github.com/0xAbhi13", linkedin:"https://linkedin.com/in/0xAbhi13", portfolioWebsite:"https://0xabhi13.bond/", githubPortfolio:"https://github.com/0xAbhi13/MyPortfolio", portfolioUrl:"https://0xabhi13.bond/", email:_profile.email };
  const _website = K ? K.website : { hosting:"GitHub Pages", url:"https://0xabhi13.bond/", repo:"https://github.com/0xAbhi13/MyPortfolio", builtWith:["HTML5","CSS3","JavaScript"] };
  const _identity = K ? K.identity : { assistantName:"Ask Abhi", ownerName:"Abhishek Jadhav", githubUsername:"0xAbhi13", creator:"Abhishek Jadhav" };
  const _contact = K ? K.contact : { email:_profile.email, github:_profile.github, linkedin:_profile.linkedin, location:_profile.location };

  const raw = (q||"").trim();
  const lower = raw.toLowerCase();
  const clean = lower.replace(/[^a-z0-9\u0900-\u097F\s]/g,' ').replace(/\s+/g,' ').trim();
  const tokens = clean.split(' ').filter(Boolean);
  const has = (...ks) => ks.some(k=> {
    const lk = k.toLowerCase();
    // check both clean and raw lower for Devanagari
    return clean.includes(lk) || lower.includes(lk);
  });
  const hasAny = (...ks) => has(...ks);
  const hasAll = (...ks) => ks.every(k=> clean.includes(k.toLowerCase()) || lower.includes(k.toLowerCase()));
  // strict word matcher for Indian-language detection — avoids English collisions
  // (e.g. 'ho' inside 'who'/'how'/'show' must NOT count as Hindi)
  const hasWord = (...ks) => ks.some(k=> {
    const lk = k.toLowerCase();
    if(lk.includes(' ') || /[\u0900-\u097F]/.test(lk)) return clean.includes(lk) || lower.includes(lk);
    return tokens.includes(lk);
  });
  // casual Indian English normalization: bhai, bro, yaar, abhi, abhishek
  const isCasual = has('bhai','bro','yaar','abhi','abhishek');
  // track history
  askAbhiContext.lastQuery = raw;
  askAbhiContext.history.push({role:'user', text: raw});
  if(askAbhiContext.history.length>20) askAbhiContext.history.shift();

  // ── 0. Greeting — respectful, professional (handles hi, hello, namaste, good morning etc.) ──
  const greetingWords = ["hi","hello","hey","hola","namaste","नमस्ते","namaskar","नमस्कार","pranam","प्रणाम","helo","greetings","good morning","good afternoon","good evening","good night","hey there","hi there","hello there","hi hello","hello hi","hey abhi","hi abhi","hello abhi","namaste bhai","नमस्ते भाई","hello bhai","hi bhai","hey bhai"];
  const isPureGreeting = (()=> {
    const c = clean;
    if(greetingWords.includes(c)) return true;
    if(["hi","hello","hey","hola","namaste","helo","greetings"].includes(c)) return true;
    if(c === "hi hello" || c === "hello hi" || c === "hey hi" || c === "hi hey") return true;
    // tokens 1-2 and all are greeting related
    if(tokens.length <= 2 && tokens.length>0 && tokens.every(t=> ["hi","hello","hey","hola","namaste","namaskar","pranam","helo","greetings","good","morning","afternoon","evening","night","there","abhi","bhai","bro","yaar"].includes(t)) && c.length < 20) return true;
    // good morning/afternoon/evening exact
    if(["good morning","good afternoon","good evening","good night"].includes(c)) return true;
    return false;
  })();
  if(isPureGreeting){
    const hour = new Date().getHours();
    let timeGreet = "Hello";
    if(clean.includes("good morning")) timeGreet = "Good morning";
    else if(clean.includes("good afternoon")) timeGreet = "Good afternoon";
    else if(clean.includes("good evening")) timeGreet = "Good evening";
    else if(clean.includes("good night")) timeGreet = "Good night";
    else if(hour < 12) timeGreet = "Good morning";
    else if(hour < 17) timeGreet = "Good afternoon";
    else timeGreet = "Good evening";
    // professional greeting — no emojis, no filler
    return `${timeGreet}. I'm <b>Ask Abhi</b> — portfolio assistant for <b>${_identity.ownerName} (${_identity.ownerAlias})</b>.<br><br>Coverage: <b>${_projects.length} projects</b> (stacks, GitHub) • <b>${_certs.length} verified certifications</b> • skills • education (BCA 2026, Baramati) • contact.<br><br>Ask:<br>• <i>Who is Abhishek?</i><br>• <i>What projects has he built?</i><br>• <i>List all 11 certifications</i><br>• <i>Where is his GitHub?</i><br>[OPEN_ABOUT] [OPEN_PROJECTS] [OPEN_CERTIFICATIONS]`;
  }
  // if greeting + question (e.g., "hi who is abhishek"), strip greeting prefix and continue to other intents
  // (we let it fall through — the other handlers will answer the question, but we still greet respectfully as prefix if needed)
  // For combined like "hello who is abhishek", the specific handlers below will catch "who is abhishek" and answer correctly.

  // ── English only: Hindi/Marathi queries are understood but always answered in English ──
  const wantsHindi = hasWord('hindi me','hindi mai','in hindi','hindi mein','hindi bolo','hindi bol','hindi language','hindi main bolo');
  const wantsMarathi = hasWord('marathi me','marathi mai','marathi mein','in marathi','marathi bolo','marathi sang','marathi bol','marathi main sang');
  const isDevanagari = /[\u0900-\u097F]/.test(raw);
  const hasHindiTokens = hasWord('kaun','kya','kahan','kaise','hai','hain','aap','apka','aapka','mera','tumhara','tum','kya karta','kya padhta','kaunse','uske','usne','uska','batao','hai','ho','kya hai','kaun hai','hame','bhai ye','कौन','क्या','कहाँ','कैसे','है','हैं','आप','आपका','मेरा','तुम्हारा','क्या करता','कौन है','कौन हैं','क्या है');
  const hasMarathiTokens = hasWord('kon','ahe','aahe','kay','kuthe','kontya','kuthun','kasa','kashi','tyache','tyane','tyacha','majha','tumcha','sang','ahet','kuthe','ahe','mala','tula','kon ahe','kay karto','kuthe shikto','konti','कोण','आहे','काय','कुठे','कोणत्या','माझे','तुमचे','त्याचे','त्याने','त्याचा','कोण आहे','काय करतो','कुठे शिकतो','कोणती');
  const nonEnglish = wantsHindi || wantsMarathi || isDevanagari || hasHindiTokens || hasMarathiTokens;
  if(nonEnglish){
    // who is abhishek (Hindi/Marathi understood, answered in English)
    if(has('kaun hai','कौन है','kon ahe','कोण आहे','abhishek kaun','अभिषेक कौन','abhishek kon','अभिषेक कोण','अभिषेक कौन है','अभिषेक कोण आहे')){
      return `<b>Abhishek Jadhav — ${_profile.headline}</b><br><br>${_profile.summary || 'BCA student from Baramati, building web experiences with C++, Python, JavaScript.'}<br><br><b>Alias:</b> ${_identity.ownerAlias} • <b>Location:</b> ${_profile.location} • <b>GitHub:</b> <a href="${_links.github}" target="_blank" class="text-violet-300 underline">${_links.github}</a><br>[OPEN_ABOUT] [OPEN_CONTACT]`;
    }
    if(has('kya karta hai','क्या करता है','kay karto','काय करतो') && has('abhishek')){
      return `<b>${_profile.name} — ${_profile.headline}</b><br><br>${_profile.summary || ''}<br><br><b>Focus:</b> C++ fundamentals, Python shipping, JavaScript web, DSA, React.<br>[OPEN_ABOUT]`;
    }
    if(has('kya padhta hai','kahan padhta','kuthe shikto','shikshan') && (has('abhishek') || has('padhta') || has('shikto'))){
      return `<b>Education:</b> ${_education.degree} — ${_education.institution} (${_education.graduation})<br><span class="opacity-60">${_education.affiliation}</span><br>Location: ${_profile.location}<br>[OPEN_ABOUT]`;
    }
    if(has('skills kya hai','skills kay','takneek','technologies','kya aata hai','kay yeta')){
      return `<b>Tech Stack — ${_skills.length} Categories</b><br>${_skills.map(s=> `• <b>${s.category}</b>: ${s.items.join(' • ')}`).join('<br>')}<br>[OPEN_SKILLS]`;
    }
    if(has('projects kaunse','projects kaun','konte projects','projects kay','projects kya')){
      return `<b>${_projects.length} Projects — ${_identity.githubUsername}</b><br>${_projects.map(p=> `• <b>${p.name}</b> — ${p.category}`).join('<br>')}<br>[OPEN_PROJECTS]`;
    }
    if(has('certificates kaunse','certificates kaun','konti cert','certificates kay','pramanpatra')){
      return `<b>${_certs.length} Certificates — All Verified</b><br>${_certs.map(c=> `• <b>${c.title}</b> — ${c.issuer} (${c.issued})`).join('<br>')}<br>[OPEN_CERTIFICATIONS]`;
    }
    if(has('contact kaise','contact kasa','kaise contact','kasa contact','sampark kaise','sampark kasa','github kahan','github kuthe','linkedin kahan')){
      return `<b>Contact:</b><br>Email: <a href="mailto:${_contact.email}" class="text-violet-300 underline">${_contact.email}</a><br>GitHub: <a href="${_contact.github}" target="_blank" class="text-violet-300 underline">${_contact.github}</a><br>LinkedIn: <a href="${_contact.linkedin}" target="_blank" class="text-violet-300 underline">${_contact.linkedin}</a><br>[OPEN_CONTACT]`;
    }
    // anything else falls through to the main English handlers below
  }

  const fmtCert = c => `• <b>${c.title}</b> — <span class="text-violet-300">${c.issuer}</span> <span class="opacity-60">(${c.issued})</span><br><span class="text-[11px] opacity-60">ID: <span class="font-mono">${c.credentialId||'—'}</span> • <a href="${c.verifyUrl}" target="_blank" rel="noopener" class="text-violet-300 underline">Verify →</a></span>`;
  const fmtProj = p => {
    const shot = (p.screenshots && p.screenshots[0] && p.screenshots[0].src) || "";
    const thumb = shot
      ? `<img src="${shot}" alt="${p.name} screenshot" loading="lazy" onerror="this.style.display='none'" class="w-20 h-14 min-w-[80px] min-h-[56px] max-w-[80px] max-h-[56px] rounded-lg object-cover border border-white/10 bg-white/5 flex-none">`
      : `<span class="w-20 h-14 min-w-[80px] min-h-[56px] max-w-[80px] max-h-[56px] rounded-lg bg-gradient-to-br from-violet-600/30 to-indigo-600/30 border border-white/10 grid place-items:center text-lg font-bold text-white/70 flex-none">${(p.name || "?")[0]}</span>`;
    return `<div class="flex gap-2.5 items-start min-w-0 mb-3 p-2 rounded-xl bg-white/[0.03] border border-white/[0.06]">${thumb}<div class="flex-1 min-w-0"><b>${p.name}</b> <span class="text-[11px] px-1.5 py-0.5 bg-emerald-500/12 text-emerald-300 rounded-full border border-emerald-500/20 ml-1">${p.status}</span><br><span class="opacity-60 text-xs">— ${p.category}</span><br><span class="opacity-70 text-xs">${p.purpose}</span><br><span class="text-[11px] opacity-60">Stack: ${p.stack.join(' • ')} • <a href="${p.github}" target="_blank" class="text-violet-300 underline">GitHub →</a></span></div></div>`;
  };
  const allCertsList = _certs.map(c=> fmtCert(c)).join('<br><br>');
  const allProjsList = _projects.map(p=> fmtProj(p)).join('');
  const skillsList = _skills.map(s=> `<b>${s.category}</b> ${s.icon||''}: ${s.items.join(' • ')}`).join('<br>');
  const topLangs = (()=>{ const cats=_skills.find(s=> s.category.toLowerCase().includes('programming')); return cats? cats.items.join(', ') : 'C++, Python, JavaScript'; })();

  // ── 1. Identity: who is abhishek / who owns / who is ask abhi / who created ──
  if( has('who is abhishek') || has('who is abhishek jadhav') || has('who is abhi') && !has('ask abhi') || (has('bhai who is abhishek')) ){
    // distinguish Ask Abhi vs Abhishek
    if(has('ask abhi') || has('who are you')){
      return `<b>Ask Abhi — Portfolio AI Assistant</b><br><br>I am <b>Ask Abhi</b>, the official AI assistant for <b>${_identity.ownerName} (${_identity.ownerAlias})</b>'s portfolio. I was created by <b>${_identity.creator}</b> to help visitors learn about his portfolio, projects, skills, education, certificates and website features. I run 100% offline in this site — no API, no backend, no data stored.<br><br><b>Status:</b> ${K ? K.getAssistantStatus() : 'online'} and available to answer. I know <b>${_projects.length} projects</b> and <b>${_certs.length} certifications</b> with full details.<br>[OPEN_ABOUT]`;
    }
    return `<b>Abhishek Jadhav — ${_profile.headline}</b><br><br>${_profile.summary || 'BCA student from Baramati, building web experiences with C++, Python, JavaScript. Loves practical products, DSA and shipping in public as @0xAbhi13.'}<br><br><b>Alias:</b> ${_identity.ownerAlias} • <b>Location:</b> ${_profile.location} • <b>Education:</b> ${_education.degree} (${_education.graduation}) • <b>GitHub:</b> <a href="${_links.github}" target="_blank" class="text-violet-300 underline">${_links.github}</a><br>[OPEN_ABOUT] [OPEN_CONTACT]`;
  }
  if( has('who owns this portfolio') || has('who owns this website') || has('owner of this portfolio') || has('who is the owner')){
    return `<b>This portfolio belongs to ${_identity.ownerName}</b> and is maintained under his GitHub identity <b>${_identity.githubUsername}</b>.<br><br>Owner: <b>${_identity.ownerName} (${_identity.ownerAlias})</b><br>GitHub: <a href="${_links.github}" target="_blank" class="text-violet-300 underline">${_links.github}</a><br>Portfolio: <a href="${_links.portfolioWebsite}" target="_blank" class="text-violet-300 underline">${_links.portfolioWebsite}</a><br>Repository: <a href="${_links.githubPortfolio}" target="_blank" class="text-violet-300 underline">${_links.githubPortfolio}</a><br>[OPEN_ABOUT]`;
  }
  if( has('who created this portfolio') || has('who made this website') || has('who made this portfolio') || has('who created this website') || has('who built this portfolio')){
    return `<b>${_identity.ownerName} created and owns this portfolio.</b><br>It is his personal portfolio website (repository <code>${_identity.portfolioRepository}</code>) built with vanilla HTML/CSS/JS and deployed to <b>${_website.hosting}</b>.<br>Source: <a href="${_links.githubPortfolio}" target="_blank" class="text-violet-300 underline">${_links.githubPortfolio}</a> • Live: <a href="${_links.portfolioWebsite}" target="_blank" class="text-violet-300 underline">${_links.portfolioWebsite}</a><br>[OPEN_ABOUT]`;
  }
  if( has('who is ask abhi') || has('what is ask abhi') || has('who created ask abhi') || has('why was ask abhi created') || has('what can ask abhi do') ){
    return `<b>Ask Abhi</b> is the official AI assistant for <b>${_identity.ownerName}'s</b> portfolio.<br><br><b>Created by:</b> ${_identity.creator}<br><b>Purpose:</b> ${(K && K.assistant && K.assistant.purpose) || 'Help visitors learn about Abhishek, his portfolio, projects, skills, education, certificates and website features'}<br><b>What I can do:</b> ${(K && K.assistant && K.assistant.capabilities) ? K.assistant.capabilities.map(c=> `• ${c}`).join('<br>') : '• Answer about projects, skills, certificates, education, contact, architecture, navigation'}<br><br>I understand natural-language questions, including short queries, and keep context from previous messages. All answers come from the centralized knowledge at <code>js/askAbhiKnowledge.js</code> + live portfolio data.<br>[OPEN_ABOUT]`;
  }

  // ── 2. Online / Offline awareness ──
  if( has('is ask abhi online') || has('is ask abhi available') || has('are you online') || has('are you available')){
    const st = K ? K.getAssistantStatus() : 'online';
    return st === 'online' ? `Yes — <b>Ask Abhi is currently online and available</b> to answer questions. I am running locally in this portfolio (offline AI, no API) and ready to help.<br><span class="text-[11px] opacity-60">Status: online • Version ${K ? K.version : '2.2.0'} • Last update ${K ? K.lastUpdate : '2026-11-08'}</span>` : `Ask Abhi is currently <b>offline</b> because the AI service is unavailable. Please try again shortly.`;
  }
  if( has('is abhishek online') || has('is abhishek available') || has('is abhishek here') || has('is abhi online') && !has('ask abhi')){
    return K ? K.getOwnerPresence() : `I can't confirm Abhishek's personal real-time availability unless a live presence system is connected. Ask Abhi being online does not mean Abhishek is online. For urgent contact, use email <a href="mailto:${_contact.email}" class="text-violet-300 underline">${_contact.email}</a> or LinkedIn.`;
  }

  // ── 3. Host / Ownership ──
  if( has('who hosts this website') || has('where is this portfolio hosted') || has('hosting') || has('where is this portfolio hosted') ){
    return `<b>Hosting:</b> ${ _website.hosting || 'GitHub Pages'}<br><span class="opacity-70">${_website.hostingNote || 'Deployed statically — no backend. Source: '+_links.githubPortfolio}</span><br><br>Repo: <a href="${_links.githubPortfolio}" target="_blank" class="text-violet-300 underline">${_links.githubPortfolio}</a><br>URL: <a href="${_links.portfolioWebsite}" target="_blank" class="text-violet-300 underline">${_links.portfolioWebsite}</a>`;
  }
  if( has('what is the github repository') || has('what is the portfolio url') || has('where is the source code') || has('what technology is this website built with') || has('what is the github repository') || has('where is the source code')){
    return `<b>Portfolio:</b> <a href="${_links.portfolioWebsite}" target="_blank" class="text-violet-300 underline">${_links.portfolioWebsite}</a><br><b>Repository:</b> <a href="${_links.githubPortfolio}" target="_blank" class="text-violet-300 underline">${_links.githubPortfolio}</a><br><b>Owner:</b> ${_identity.ownerName} (${_identity.githubUsername})<br><b>Built with:</b> ${_website.builtWith.join(' • ')}<br><b>Hosting:</b> ${_website.hosting}<br>[OPEN_ABOUT]`;
  }

  // ── 4. Navigation intents ──
  if( has('take me to') || has('open github') || has('open linkedin') || has('show certificates') || has('show projects') || has('where is the skills section') || has('contact abhishek') || has('show me the projects') || has('take me to about') ){
    if(has('project')) return `Opening <b>Projects</b> for you — ${_projects.length} shipped in 3 folders (VEDA • Python • Web). You can also press <code>Ctrl+K</code> → search.<br>[OPEN_PROJECTS]`;
    if(has('certif')) return `Opening <b>Certifications — 11 verified</b>.<br>[OPEN_CERTIFICATIONS]`;
    if(has('skill')) return `Opening <b>Skills — 5 categories</b>.<br>[OPEN_SKILLS]`;
    if(has('about')) return `Opening <b>About — Abhishek</b>.<br>[OPEN_ABOUT]`;
    if(has('contact')) return `Opening <b>Contact</b> — email, GitHub, LinkedIn.<br>[OPEN_CONTACT]`;
    if(has('github') && !has('project')){ return `<b>GitHub — ${_identity.githubUsername}</b>: <a href="${_links.github}" target="_blank" class="text-violet-300 underline">${_links.github}</a> • Repo: <a href="${_links.githubPortfolio}" target="_blank" class="text-violet-300 underline">${_links.githubPortfolio}</a>`; }
    if(has('linkedin')){ return `<b>LinkedIn:</b> <a href="${_links.linkedin}" target="_blank" class="text-violet-300 underline">${_links.linkedin}</a>`; }
  }

  // ── 5. Project intelligence — natural language ──
  // context-aware: "which one uses flask" after listing
  const flaskProjects = _projects.filter(p=> p.stack.join(' ').toLowerCase().includes('flask'));
  const jsProjects = _projects.filter(p=> p.stack.join(' ').toLowerCase().includes('javascript'));
  const pyProjects = _projects.filter(p=> p.stack.join(' ').toLowerCase().includes('python'));
  const phpProjects = _projects.filter(p=> p.stack.join(' ').toLowerCase().includes('php'));
  const sqliteProjects = _projects.filter(p=> p.stack.join(' ').toLowerCase().includes('sqlite'));
  const mysqlProjects = _projects.filter(p=> p.stack.join(' ').toLowerCase().includes('mysql'));
  const vedaProjects = _projects.filter(p=> p.folder==='veda');
  const vedaDay = (()=>{ const m = clean.match(/day[\s-]*(\d+)/) || clean.match(/task[\s-]*(\d+)/); return m ? m[1] : null; })();
  if( vedaDay && (has('day') || has('task') || has('veda') || has('internship')) ){
    const hit = vedaProjects.filter(p=> (p.purpose||'').toLowerCase().includes(`task ${vedaDay}`) || (p.purpose||'').toLowerCase().includes(`day ${vedaDay} of 45`) || (p.purpose||'').toLowerCase().includes(`day ${vedaDay} —`));
    if(hit.length){
      askAbhiContext.lastProject = hit[0];
      return `<b>VEDA Technology — Day/Task ${vedaDay} — ${vedaProjects.length} tasks total (Day 1–30)</b><br><br>${hit.map(p=> fmtProj(p)).join('')}<br>Facts: ${hit[0].facts.join(' • ')}<br>GitHub: <a href="${hit[0].github}" target="_blank" class="text-violet-300 underline">${hit[0].github}</a>${hit[0].demo?` • Live: <a href="${hit[0].demo}" target="_blank" class="text-violet-300 underline">${hit[0].demo}</a>`:''}<br>[OPEN_PROJECTS]`;
    }
  }
  if( has('veda') || has('internship') ){
    const list = vedaProjects.map(p=> `• <b>${p.name}</b> — ${p.category}<br><span class="text-[11px] opacity-60">${p.purpose}</span><br><span class="text-[11px]"><a href="${p.github}" target="_blank" class="text-violet-300 underline">GitHub →</a>${p.demo?` • <a href="${p.demo}" target="_blank" class="text-violet-300 underline">Live →</a>`:''}</span>`).join('<br><br>');
    if(vedaProjects[0]) askAbhiContext.lastProject = vedaProjects[0];
    return `<b>VEDA Technology Internship — ${vedaProjects.length} tasks (Day 1–30) — Web Development</b><br><br>${list}<br><br>All are vanilla HTML/CSS/JS, no frameworks, live on GitHub Pages. Ask “Tell me about Countdown Timer” or “Day 14” for any task.<br>[OPEN_PROJECTS]`;
  }
  if( has('which project uses flask') || has('what projects use flask') || (has('flask') && !has('project') && askAbhiContext.lastProject) || (has('which one uses flask')) ){
    if(flaskProjects.length){
      askAbhiContext.lastProject = flaskProjects[0];
      return `<b>Projects using Flask — ${flaskProjects.length}</b><br><br>${flaskProjects.map(p=> fmtProj(p)).join('')}<br>[OPEN_PROJECTS]`;
    } else return `I don't have information about Flask projects in my portfolio knowledge base yet. Current stacks: ${[...new Set(_projects.flatMap(p=> p.stack))].join(', ')}`;
  }
  if( has('which project uses javascript') || has('what projects use javascript') || has('javascript project')){
    return `<b>Projects using JavaScript — ${jsProjects.length}</b><br><br>${jsProjects.map(p=> fmtProj(p)).join('')}<br>[OPEN_PROJECTS]`;
  }
  if( has('which project uses python') || has('what projects use python') || has('python project')){
    return `<b>Projects using Python — ${pyProjects.length}</b><br><br>${pyProjects.map(p=> fmtProj(p)).join('')}<br>[OPEN_PROJECTS]`;
  }
  if( has('sqlite') ){
    if(sqliteProjects.length) return `<b>Projects using SQLite — ${sqliteProjects.length}</b><br><br>${sqliteProjects.map(p=> fmtProj(p)).join('')}<br>[OPEN_PROJECTS]`;
    return `I don't have that information in my portfolio knowledge base yet — no project currently lists <b>SQLite</b> in its stack. Known stacks: ${[...new Set(_projects.flatMap(p=> p.stack))].join(', ')}`;
  }
  if( has('php') ){
    if(phpProjects.length) return `<b>Projects using PHP — ${phpProjects.length}</b><br><br>${phpProjects.map(p=> fmtProj(p)).join('')}<br>[OPEN_PROJECTS]`;
    return `I don't have that information in my portfolio knowledge base yet — no project currently lists <b>PHP</b> in its stack. Known stacks: ${[...new Set(_projects.flatMap(p=> p.stack))].join(', ')}`;
  }
  if( has('mysql') ){
    if(mysqlProjects.length) return `<b>Projects using MySQL — ${mysqlProjects.length}</b><br><br>${mysqlProjects.map(p=> fmtProj(p)).join('')}<br>[OPEN_PROJECTS]`;
    return `I don't have that information in my portfolio knowledge base yet — no project currently lists <b>MySQL</b> in its stack. Known stacks: ${[...new Set(_projects.flatMap(p=> p.stack))].join(', ')}`;
  }
  if( has('which project is related to music') || has('music project') || (has('music') && !has('wavecont')) ){
    const m = _projects.filter(p=> (p.category||'').toLowerCase().includes('audio') || p.id.includes('beat'));
    if(m.length) return `<b>Music Project — ${m[0].name}</b><br>${fmtProj(m[0])}<br><br>Facts: ${m[0].facts.join(' • ')}<br>[OPEN_PROJECTS]`;
  }
  if( has('source code library') || has('library project')){
    return `I don't have a project explicitly labeled as a source code library in my portfolio knowledge base yet. Available projects are: ${_projects.map(p=> p.name).join(', ')}.`;
  }
  if( has('what is abhisheks best project') || has('best project')){
    return `My knowledge base doesn't rank a single “best” project — ${_identity.ownerName} hasn't designated one. Here are all <b>${_projects.length} projects</b> by category:<br><br>${_projects.map(p=> `• <b>${p.name}</b> — ${p.category} [${p.status}]`).join('<br>')}<br><br>Tell me a preference (e.g., “which uses Flask?” or “music”) and I'll recommend.<br>[OPEN_PROJECTS]`;
  }
  // specific project by name (natural)
  const projByName = _projects.find(p=> {
    const n=p.name.toLowerCase(), id=p.id.toLowerCase();
    return clean.includes(id) || clean.includes(n) || lower.includes(p.name.toLowerCase());
  });
  if(projByName && (has(projByName.name.toLowerCase()) || has(projByName.id) || has('tell me about') && has(projByName.name.split(' ')[0].toLowerCase())) ){
    askAbhiContext.lastProject = projByName;
    return `<b>${projByName.name} — ${projByName.category}</b> <span class="chip chip-live">${projByName.status}</span><br>${fmtProj(projByName)}<br><br>Facts: ${projByName.facts.join(' • ')}<br>GitHub: <a href="${projByName.github}" target="_blank" class="text-violet-300 underline">${projByName.github}</a>${projByName.demo?` • Live: <a href="${projByName.demo}" target="_blank" class="text-violet-300 underline">${projByName.demo}</a>`:''}<br>[OPEN_PROJECTS]`;
  }
  // context: "which one uses flask" -> already handled, "give me its github" -> use lastProject
  if( (has('give me its github') || has('its github') || has('github of that') || has('send github')) && askAbhiContext.lastProject){
    const p=askAbhiContext.lastProject;
    return `<b>${p.name} — GitHub:</b> <a href="${p.github}" target="_blank" class="text-violet-300 underline">${p.github}</a>`;
  }
  if( has('project','projects','shipped') && !has('certif') && !has('skill')){
    // general project list (covers "what projects has abhishek built", "tell me about abhisheks projects", "show me his projects")
    const list = _projects.map(p=> fmtProj(p)).join('');
    // remember first as last
    if(_projects[0]) askAbhiContext.lastProject = _projects[0];
    return `<b>${_projects.length} Projects Shipped — ${_identity.githubUsername}</b><br><br>${list}<br><br>All have View → GitHub and are searchable via <b>Ctrl+K</b>.<br>[OPEN_PROJECTS]`;
  }

  // ── 6. Certificate intelligence ──
  const certByQuery = _certs.find(c=> clean.includes(c.title.toLowerCase()) || clean.includes(c.issuer.toLowerCase()) || clean.includes((c.credentialId||'').toLowerCase()));
  if(certByQuery && (has(certByQuery.title.toLowerCase().split(' ')[0]) || has(certByQuery.issuer.toLowerCase().split(' ')[0]) || has(certByQuery.credentialId?.toLowerCase()))){
    askAbhiContext.lastCert = certByQuery;
    return `<b>${certByQuery.title} — ${certByQuery.issuer}</b><br>${fmtCert(certByQuery)}<br><br>Skills covered: see issuer details. Image: <code>${certByQuery.image}</code>.<br>[OPEN_CERTIFICATIONS]`;
  }
  // general cert list covers "what certificates does abhishek have", "show me certificates", "which organization issued", "when did he receive"
  if(has('certificate','certificates','certs','certified') || has('which organization issued') || has('when did abhishek receive')){
    return `<b>Abhishek — ${_certs.length} Certifications — All Verified</b><br><br>${allCertsList}<br><br>All ${_certs.length} certificates are verified — each has a <b>Verify →</b> link above and View + Verify on its portfolio card. Ask “Verify Jio AI” or “What is CS301?” for details.<br>[OPEN_CERTIFICATIONS]`;
  }
  if(has('what certificates does abhishek have') || has('show me abhisheks certificates')){
    return `<b>${_certs.length} Certificates — All Verified</b><br><br>${allCertsList}<br>[OPEN_CERTIFICATIONS]`;
  }

  // ── 7. Skills ──
  if(has('what are abhisheks skills') || has('what are his skills') || has('what programming languages does abhishek know') || has('what technologies does abhishek use') || has('what tech does he know') || has('skill') || has('stack')){
    return `<b>Tech Stack — ${_skills.length} Categories</b><br><br>${skillsList}<br><br>Currently levelling up: ${_skills.find(s=> s.category.toLowerCase().includes('levelling'))?.items.join(' • ')||'React • GSAP Advanced • Node.js'}<br><br>Ask “which project uses Flask?” to see applied skills.<br>[OPEN_SKILLS]`;
  }
  if(has('what does abhishek do') || has('what does abhishek study') || has('what does abhi do')){
    return `<b>${_profile.name} — ${_profile.headline}</b><br><br>${_profile.summary}<br><br><b>Studies:</b> ${_education.degree} — ${_education.institution} (${_education.graduation})<br><b>Focus:</b> C++ fundamentals, Python shipping, JavaScript web, DSA, React.<br>[OPEN_ABOUT]`;
  }

  // ── 8. Links / Contact ──
  if(has('where can i see abhisheks github') || has('where can i find abhishek on github') || has('github') && !has('project') && !has('certif')){
    return `<b>GitHub — ${_identity.githubUsername}:</b> <a href="${_links.github}" target="_blank" class="text-violet-300 underline">${_links.github}</a><br>Portfolio repo: <a href="${_links.githubPortfolio}" target="_blank" class="text-violet-300 underline">${_links.githubPortfolio}</a>`;
  }
  if(has('where can i find abhishek on linkedin') || has('linkedin') ){
    return `<b>LinkedIn:</b> <a href="${_links.linkedin}" target="_blank" class="text-violet-300 underline">${_links.linkedin}</a>`;
  }
  if(has('how can i contact abhishek') || has('contact') || has('how to reach')){
    return `<b>Contact — ${_identity.ownerName}</b><br><br><b>Email:</b> <a href="mailto:${_contact.email}" class="text-violet-300 underline">${_contact.email}</a><br><b>GitHub:</b> <a href="${_contact.github}" target="_blank" class="text-violet-300 underline">${_contact.github}</a><br><b>LinkedIn:</b> <a href="${_contact.linkedin}" target="_blank" class="text-violet-300 underline">${_contact.linkedin}</a><br><b>Location:</b> ${_contact.location}<br><span class="opacity-60">Open to internships, junior roles & collaboration — replies within 24h.</span><br>[OPEN_CONTACT]`;
  }
  if(has('what is abhisheks portfolio') || has('what is this portfolio about') || has('portfolio about')){
    return `<b>Portfolio — ${_website.title}</b><br><br>Interactive desktop OS portfolio for <b>${_identity.ownerName}</b>. ${(_website.features||[]).slice(0,5).join(' • ')}.<br><br>Hosted on <b>${_website.hosting}</b> • Repo: <a href="${_links.githubPortfolio}" target="_blank" class="text-violet-300 underline">${_links.githubPortfolio}</a> • Live: <a href="${_links.portfolioWebsite}" target="_blank" class="text-violet-300 underline">${_links.portfolioWebsite}</a><br>Built with: ${_website.builtWith.slice(0,5).join(' • ')}<br>[OPEN_ABOUT]`;
  }
  if(has('what technologies does he use') || has('what technologies does abhishek use') || has('tech stack')){
    return `<b>Technologies — ${_identity.ownerName} uses:</b><br><br>${_website.builtWith.join(' • ')}<br><br>Skills:<br>${skillsList}<br>[OPEN_SKILLS]`;
  }

  // ── 9. Resume / Events / Music ──
  if(has('resume','cv')){
    return `📄 <b>Resume — Coming Soon</b> (85% final review, v1.0 Updating)<br><br>Professional ATS-friendly resume in final review. Use <b>Contact Instead</b> or open Resume app.<br>[OPEN_RESUME] [OPEN_CONTACT]`;
  }
  if(has('photo','photos','gallery') || hasWord('event','events','evolve')){
    const evs=(typeof events!=='undefined'&&Array.isArray(events))?events:[];
    if(evs.length) return `<b>Events — ${evs.length} so far</b><br>${evs.map(e=>`• <b>${e.title}</b> — ${e.subtitle} (${e.location} · ${e.year})`).join('<br>')}<br><br>Open Events to read the story and launch the photo viewer.<br>[OPEN_EVENTS]`;
    return `<b>Events</b> — no events published yet. Check back soon.<br>[OPEN_EVENTS]`;
  }
  if(has('music','wavecont','playlist')){
    const pl= (typeof playlist !== 'undefined' && playlist[0]) ? playlist[0] : {title:'Wavecont', artist:'Pro Tunes', duration:'2:24', src:'assets/audio/wavecont.mp3'};
    return `<b>Music — ${pl.title}</b> (${pl.duration}) — ${pl.artist}<br>Local MP3 <code>${pl.src}</code> (5.7MB) • Works on <b>file://</b> + <b>http://</b> • Original YouTube yNXkRYhcH3c<br>`;
  }

  // ── 10. System status ──
  if(has('system status') || has('assistant status') || has('website status') || has('backend status')){
    const aSt = K ? K.getAssistantStatus() : 'online';
    const wSt = K ? K.getWebsiteStatus() : _website.hosting;
    return `<b>System Status</b><br>• Assistant (Ask Abhi): <b>${aSt}</b> (v${K?K.version:'2.2.0'})<br>• Website: ${_website.url} — hosted on <b>${wSt}</b><br>• Last knowledge update: ${K?K.lastUpdate:'2026-11-08'}<br>• Backend: offline (no API, local knowledge at <code>js/askAbhiKnowledge.js</code>)<br><span class="opacity-60 text-xs">No secrets exposed — no API keys, no env vars.</span>`;
  }

  // ── 11. Search fallback — dynamic ──
  const hits = (typeof searchIndex !== 'undefined' ? searchIndex : []).filter(it=> tokens.some(w=> w.length>2 && it.keywords.includes(w))).slice(0,4);
  if(hits.length) return `<b>Found related to “${raw.replace(/</g,'&lt;')}”:</b><br>${hits.map(h=>`• <b>${h.title}</b> <span class="opacity-60">(${h.category})</span>`).join('<br>')}<br><br>Try: <i>List all 11 certifications</i> • <i>Verify Jio AI</i> • <i>What is CS301?</i>`;
  // ── 12. Unknown — no hallucination ──
  return `I don't have that information in my portfolio knowledge base yet.<br><br>I can help with: <b>who is Abhishek</b>, <b>11 certifications</b> with verify, <b>${_projects.length} projects</b> incl. <b>30 VEDA tasks Day 1–30</b> (try “veda internship” or “which uses Flask?”), <b>skills</b>, <b>education</b>, <b>contact</b>, <b>hosting</b> (${_website.hosting}), and <b>navigation</b> (say “take me to projects”).<br><span class="opacity-60 text-xs">Knowledge: <code>js/askAbhiKnowledge.js</code> v${K?K.version:'2.2.0'} • ${K?K.lastUpdate:'2026-11-08'} • Never invent — only portfolio data.</span>`;
}
function renderAskContent(txt){
  const map={"[OPEN_PROJECTS]":["projects","Open Projects"],"[OPEN_SKILLS]":["skills","Open Skills"],"[OPEN_CERTIFICATIONS]":["certifications","Open Certifications"],"[OPEN_PHOTOS]":["events","Open Events"],"[OPEN_EVENTS]":["events","Open Events"],"[OPEN_RESUME]":["resume","Open Resume"],"[OPEN_ABOUT]":["about","Open About"],"[OPEN_CONTACT]":["contact","Open Contact"]};
  // mobile must open the phone sheet, not a hidden desktop window
  const opener = (typeof window !== 'undefined' && window.innerWidth < 768) ? 'openMobileApp' : 'openApp';
  let html=txt.replace(/\[OPEN_[A-Z_]+\]/g,m=>{
    const v=map[m]; if(!v) return '';
    return `<button onclick="${opener}('${v[0]}')" class="mt-2 mr-2 px-2.5 py-1 bg-violet-500/20 text-violet-300 rounded-full text-xs border border-violet-500/20 hover:bg-violet-500/30 transition">${v[1]}</button>`;
  });
  // keep <br> and <b> etc, convert \n
  html = html.replace(/\n/g,'<br>');
  // auto-link verify URLs already in <a> from fmtCert
  return html;
}

/* ---------- Spotlight ---------- */
let spotlightOpen=false;
function toggleSpotlight(force){
  const el=document.getElementById('spotlight');
  spotlightOpen= typeof force==='boolean'?force:!spotlightOpen;
  el.classList.toggle('hidden', !spotlightOpen);
  if(spotlightOpen){ document.getElementById('spotlightInput').value=''; renderSpotlight(''); document.getElementById('spotlightInput').focus(); }
}
function renderSpotlight(q){
  const res=document.getElementById('spotlightResults');
  const lower=q.toLowerCase().trim();
  if(!lower){ res.innerHTML='<div class="p-4 text-center text-sm opacity-40">Search projects, skills, certifications…</div>'; return; }
  const hits=searchIndex.filter(it=> it.title.toLowerCase().includes(lower) || it.keywords.includes(lower)).slice(0,12);
  if(!hits.length){ res.innerHTML=`<div class="p-4 text-center text-sm opacity-40">No results for “${q}”</div>`; return; }
  const grouped={}; hits.forEach(h=>{ (grouped[h.category]=grouped[h.category]||[]).push(h); });
  res.innerHTML=Object.entries(grouped).map(([cat,items])=>`
    <div class="cat">${cat}</div>
    ${items.map(it=>`<button class="item w-full text-left hover:bg-white/5" onclick="openApp('${it.appId}','${it.subRoute||''}'); toggleSpotlight(false)"><span>${it.title}</span><span class="text-[10px] px-1.5 py-0.5 bg-white/10 rounded">Open</span></button>`).join('')}
  `).join('');
}
document.getElementById('spotlightInput')?.addEventListener('input',e=>renderSpotlight(e.target.value));
document.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&& e.key.toLowerCase()==='k'){ e.preventDefault(); toggleSpotlight(); }
  if(e.key==='Escape' && spotlightOpen) toggleSpotlight(false);
  if(e.key==='Escape'){ const v=document.getElementById('profileViewer'); if(v && !v.classList.contains('hidden')) closeProfileViewer(); }
});

/* ---------- Mobile — popup sheet with pop animation ---------- */
function openMobileApp(id){
  if(id==='photos') id='events'; // backward alias — Photos was replaced by Events
  const view=document.getElementById('mobileAppView'), title=document.getElementById('mobileAppTitle'), content=document.getElementById('mobileAppContent');
  if(!view || !title || !content) return;
  const isHidden = view.classList.contains('hidden');
  title.textContent = (WINDOW_DEFS[id]?.title || id);
  content.innerHTML = getAppHTML(id);
  lucide.createIcons();
  bindAppEvents();
  if(isHidden){
    view.classList.remove('hidden','mobile-pop-out');
    view.classList.add('flex');
    // restart pop-in
    view.classList.remove('mobile-pop-in');
    void view.offsetWidth;
    view.classList.add('mobile-pop-in');
    const onEnd = (e)=>{
      if(e.target===view && e.animationName==='mobilePopIn'){
        view.classList.remove('mobile-pop-in');
        view.removeEventListener('animationend', onEnd);
      }
    };
    view.addEventListener('animationend', onEnd);
  } else {
    // already open — pop content for section switch
    content.style.animation='none';
    void content.offsetHeight;
    content.style.animation='mobilePopInContent 0.34s cubic-bezier(0.16,1,0.3,1) both';
    setTimeout(()=>{ content.style.animation=''; }, 400);
  }
}
function openMobileProject(id){
  const view=document.getElementById('mobileAppView'), title=document.getElementById('mobileAppTitle'), content=document.getElementById('mobileAppContent');
  if(!view || !title || !content) return;
  const p=(typeof projects!=='undefined'?projects:[]).find(x=>x.id===id);
  title.textContent = (p && p.name) ? p.name : 'Project';
  let html = getAppHTML('projects', id);
  html = html.replace(/openApp\('projects'\)/g, "openMobileApp('projects')");
  content.innerHTML = html;
  lucide.createIcons();
  bindAppEvents();
  if(view.classList.contains('hidden')){
    view.classList.remove('hidden','mobile-pop-out');
    view.classList.add('flex');
    view.classList.remove('mobile-pop-in');
    void view.offsetWidth;
    view.classList.add('mobile-pop-in');
    const onEnd=(e)=>{ if(e.target===view && e.animationName==='mobilePopIn'){ view.classList.remove('mobile-pop-in'); view.removeEventListener('animationend',onEnd); } };
    view.addEventListener('animationend', onEnd);
  } else {
    content.style.animation='none';
    void content.offsetHeight;
    content.style.animation='mobilePopInContent 0.34s cubic-bezier(0.16,1,0.3,1) both';
    setTimeout(()=>{ content.style.animation=''; }, 400);
  }
}
function closeMobileApp(){
  const view=document.getElementById('mobileAppView');
  if(!view || view.classList.contains('hidden')) return;
  view.classList.remove('mobile-pop-in');
  view.classList.add('mobile-pop-out');
  const finish = ()=>{
    view.classList.add('hidden');
    view.classList.remove('flex','mobile-pop-out');
  };
  const handler = (e)=>{
    if(e.target===view && e.animationName==='mobilePopOut'){
      finish();
      view.removeEventListener('animationend', handler);
    }
  };
  view.addEventListener('animationend', handler);
  setTimeout(()=>{ // fallback
    if(!view.classList.contains('hidden')) finish();
  }, 300);
}

/* ---------- App events hook ---------- */
function bindAppEvents(){
  // nothing now, but placeholder for future
}

/* ---------- Init ---------- */
renderIcons(); renderDock(); renderMobileGrid(); renderWindows(); renderTaskbar(); lucide.createIcons();
window.openApp=openApp; window.closeApp=closeApp; window.minimizeApp=minimizeApp; window.maximizeApp=maximizeApp; window.focusApp=focusApp; window.toggleSpotlight=toggleSpotlight; window.openMobileApp=openMobileApp; window.closeMobileApp=closeMobileApp; window.handleEventSelect=handleEventSelect; window.openEventGallery=openEventGallery; window.closeEventGallery=closeEventGallery; window.stepEventGallery=stepEventGallery; window.showEventPhoto=showEventPhoto; window.toggleEventFullscreen=toggleEventFullscreen; window.renderMobileEvents=renderMobileEvents; window.openProfileViewer=openProfileViewer; window.closeProfileViewer=closeProfileViewer; window.askSend=askSend; window.askForm=askForm; window.termCmd=termCmd; window.handleIconClick=handleIconClick;
window.copyAskResponse=typeof copyAskResponse!=='undefined'?copyAskResponse:()=>{}; window.clearAskChat=typeof clearAskChat!=='undefined'?clearAskChat:()=>{}; window.askAbhiContext=typeof askAbhiContext!=='undefined'?askAbhiContext:null;
window.handleWindowBack=typeof handleWindowBack!=='undefined'?handleWindowBack:()=>{}; window.handleTaskbarClick=typeof handleTaskbarClick!=='undefined'?handleTaskbarClick:()=>{}; window.renderTaskbar=typeof renderTaskbar!=='undefined'?renderTaskbar:()=>{};

// no auto-open — user must double-click icon/dock
// setTimeout(()=>{ if(window.innerWidth>=768) openApp('finder'); }, 2200);

// click empty desktop = clear icon selection
document.getElementById('desktop')?.addEventListener('click', e=>{
  if(!e.target.closest('.desktop-icon') && selectedIcon){
    selectedIcon=null;
    document.querySelectorAll('.desktop-icon.is-selected').forEach(d=>d.classList.remove('is-selected'));
  }
});

// universal responsive — clamp windows on resize for any device
window.addEventListener('resize',()=>{
  if(window.innerWidth<768){ document.getElementById('mobileLayout')?.classList.remove('hidden'); }
  else { document.getElementById('mobileLayout')?.classList.add('hidden'); document.getElementById('mobileAppView')?.classList.add('hidden'); }
  // clamp open windows to new work area (tablet rotation, phone resize, desktop resize)
  const wa=getWorkArea();
  Object.values(windows).forEach(w=>{
    if(!w.isOpen || w.isMinimized) return;
    if(w.isMaximized){ w.x=wa.left; w.y=wa.top; w.w=wa.w; w.h=wa.h; }
    else {
      w.w=Math.min(w.w, wa.w); w.h=Math.min(w.h, wa.h);
      w.x=Math.max(wa.left, Math.min(wa.right-w.w, w.x));
      w.y=Math.max(wa.top, Math.min(wa.bottom-w.h, w.y));
    }
  });
  renderWindows();
});
