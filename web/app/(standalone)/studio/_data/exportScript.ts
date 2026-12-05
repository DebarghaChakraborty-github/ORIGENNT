/*
 * The old download embedded these engine functions with Function.prototype.toString(). Bundled code can't do
 * that (identifiers are minified), so their original source text is kept here, verbatim.
 */
export const EXPORT_FN_SOURCES = {
  applyHeroMode:
    "function applyHeroMode(frameEl){\n  const hero = frameEl.querySelector('.s-hero');\n  if(!hero) return;\n  hero.classList.remove('hero-mode-animated','hero-mode-particles','hero-mode-parallax');\n  const oldCanvas = hero.querySelector('.hero-particles-canvas'); if(oldCanvas) oldCanvas.remove();\n  hero.onmousemove = null; hero.style.setProperty('--px','0px'); \n  const innerEl = hero.querySelector('.s-hero-inner');\n  if(innerEl) innerEl.style.transform = '';\n\n  if(state.heroMode==='animated'){\n    hero.classList.add('hero-mode-animated');\n  } else if(state.heroMode==='particles'){\n    hero.classList.add('hero-mode-particles');\n    const canvas = document.createElement('canvas'); canvas.className='hero-particles-canvas';\n    hero.insertBefore(canvas, hero.firstChild);\n    initParticles(canvas);\n  } else if(state.heroMode==='parallax'){\n    hero.classList.add('hero-mode-parallax');\n    hero.onmousemove = (e)=>{\n      if(!state.animation) return;\n      const r = hero.getBoundingClientRect();\n      const px = ((e.clientX-r.left)/r.width - .5) * 24;\n      const py = ((e.clientY-r.top)/r.height - .5) * 16;\n      if(innerEl) innerEl.style.transform = `translate(${px}px, ${py}px)`;\n    };\n    hero.onmouseleave = ()=>{ if(innerEl) innerEl.style.transform=''; };\n  }\n}",
  initParticles: String.raw`function initParticles(canvas){
  if(particleAnimId) cancelAnimationFrame(particleAnimId);
  const ctx = canvas.getContext('2d');
  function resize(){ canvas.width = canvas.parentElement.clientWidth; canvas.height = canvas.parentElement.clientHeight; }
  resize();
  const N = 46;
  const pts = Array.from({length:N},()=>({x:Math.random()*canvas.width,y:Math.random()*canvas.height,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35}));
  const accent = getComputedStyle(canvas.parentElement).getPropertyValue('--accent') || '#c9a24b';
  function frame(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    pts.forEach(p=>{
      if(state.animation){ p.x+=p.vx; p.y+=p.vy; }
      if(p.x<0||p.x>canvas.width) p.vx*=-1;
      if(p.y<0||p.y>canvas.height) p.vy*=-1;
      ctx.beginPath(); ctx.arc(p.x,p.y,2,0,Math.PI*2); ctx.fillStyle=accent; ctx.globalAlpha=.6; ctx.fill();
    });
    ctx.globalAlpha=.18;
    for(let i=0;i<N;i++) for(let j=i+1;j<N;j++){
      const dx=pts[i].x-pts[j].x, dy=pts[i].y-pts[j].y, d=Math.sqrt(dx*dx+dy*dy);
      if(d<120){ ctx.beginPath(); ctx.moveTo(pts[i].x,pts[i].y); ctx.lineTo(pts[j].x,pts[j].y); ctx.strokeStyle=accent; ctx.lineWidth=1; ctx.stroke(); }
    }
    particleAnimId = requestAnimationFrame(frame);
  }
  frame();
}`,
  initInteractive:
    "function initInteractive(frameEl, t){\n  if(t.family!=='fam-interactive') return;\n  const spotlight = frameEl.querySelector('#spotlightEl');\n  frameEl.onmousemove = (e)=>{\n    if(spotlight){ spotlight.style.left = e.clientX+'px'; spotlight.style.top = e.clientY+'px'; }\n    const card = e.target.closest('[data-tilt]');\n    frameEl.querySelectorAll('[data-tilt]').forEach(c=>{ if(c!==card) c.style.transform=''; });\n    if(card){\n      const r = card.getBoundingClientRect();\n      const rx = ((e.clientY-r.top)/r.height - .5) * -10;\n      const ry = ((e.clientX-r.left)/r.width - .5) * 10;\n      card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateY(-2px)`;\n    }\n  };\n  frameEl.onmouseleave = ()=>{ frameEl.querySelectorAll('[data-tilt]').forEach(c=>c.style.transform=''); };\n}",
  applyBgAnim: String.raw`function applyBgAnim(frameEl, frameKey){
  const site = frameEl.querySelector('.site'); if(!site) return;
  const old = site.querySelector('.bg-anim-layer'); if(old) old.remove();
  site.classList.remove('bg-anim-on');
  if(state.bgAnim==='none') return;
  site.classList.add('bg-anim-on');
  const layer = document.createElement('div');
  layer.className = 'bg-anim-layer bg-anim-'+state.bgAnim;
  site.insertBefore(layer, site.firstChild);
  if(state.bgAnim==='particle-drift'){
    const canvas = document.createElement('canvas');
    layer.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    canvas.width = frameEl.clientWidth; canvas.height = Math.max(frameEl.scrollHeight, frameEl.clientHeight);
    const accent = getComputedStyle(site).getPropertyValue('--accent') || '#c9a24b';
    const N = 70;
    for(let i=0;i<N;i++){
      const x=Math.random()*canvas.width, y=Math.random()*canvas.height, r=Math.random()*2+.8;
      ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fillStyle=accent; ctx.globalAlpha=Math.random()*.5+.2; ctx.fill();
    }
  } else if(state.bgAnim==='morph-blobs'){
    layer.innerHTML = '<div class="blob b1"></div><div class="blob b2"></div><div class="blob b3"></div>';
  }
  const handler = scrollHandlers[frameKey];
  if(handler) handler();
}`,
  setupScrollBehaviors: String.raw`function setupScrollBehaviors(frameEl, frameKey, t){
  if(scrollHandlers[frameKey]) frameEl.removeEventListener('scroll', scrollHandlers[frameKey]);
  function handler(){
    const s = frameEl.scrollTop;
    const nav = frameEl.querySelector('.s-nav');
    if(nav && t.family==='fam-dynamic') nav.classList.toggle('scrolled', s>40);
    const bgLayer = frameEl.querySelector('.bg-anim-layer');
    if(bgLayer){
      if(state.bgAnim==='gradient-scroll'){ bgLayer.style.filter='hue-rotate('+(s*0.15)+'deg)'; bgLayer.style.backgroundPosition=(s*0.15)+'px '+(s*0.08)+'px'; }
      else if(state.bgAnim==='grid-parallax' || state.bgAnim==='morph-blobs' || state.bgAnim==='particle-drift'){ bgLayer.style.transform='translateY('+(-s*0.12)+'px)'; }
    }
  }
  scrollHandlers[frameKey] = handler;
  frameEl.addEventListener('scroll', handler);
  handler();
}`,
  initScrollReveal: String.raw`function initScrollReveal(frameEl, t){
  const site = frameEl.querySelector('.site'); if(!site) return;
  site.querySelectorAll('.reveal').forEach(el=>el.classList.remove('reveal','in-view'));
  if(t.family!=='fam-dynamic') return;
  const targets = site.querySelectorAll('.s-section, .practice-card, .card, .case-card, .price-card, .quote-card');
  targets.forEach(el=>el.classList.add('reveal'));
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(en=>{ if(en.isIntersecting) en.target.classList.add('in-view'); });
  }, {root:frameEl, threshold:0.12});
  targets.forEach(el=>obs.observe(el));
}`,
  initCursor: String.raw`function initCursor(frameEl, t){
  const key = frameEl.id==='frameB' ? 'B' : 'A';
  const cs = cursorState[key];
  const site = frameEl.querySelector('.site');
  if(site){ site.querySelectorAll('.cursor-dot,.cursor-ring').forEach(el=>el.remove()); }
  if(cs.move) frameEl.removeEventListener('mousemove', cs.move);
  if(cs.leave) frameEl.removeEventListener('mouseleave', cs.leave);
  if(cs.raf) cancelAnimationFrame(cs.raf);
  if(!site) return;
  const dot = document.createElement('div'); dot.className='cursor-dot';
  const ring = document.createElement('div'); ring.className='cursor-ring';
  site.appendChild(dot); site.appendChild(ring);
  let mx=0,my=0,rx=0,ry=0;
  cs.move = (e)=>{
    mx=e.clientX; my=e.clientY;
    dot.style.left=mx+'px'; dot.style.top=my+'px'; dot.style.opacity=1; ring.style.opacity=1;
    const hoverEl = e.target.closest ? e.target.closest('.btn,.card,.case-card,.practice-card,.price-card,.quote-card,a,.product-card,.chip,li') : null;
    ring.classList.toggle('cursor-hover', !!hoverEl);
  };
  cs.leave = ()=>{ dot.style.opacity=0; ring.style.opacity=0; };
  frameEl.addEventListener('mousemove', cs.move);
  frameEl.addEventListener('mouseleave', cs.leave);
  (function loop(){
    rx += (mx-rx)*0.18; ry += (my-ry)*0.18;
    ring.style.left=rx+'px'; ring.style.top=ry+'px';
    cs.raf = requestAnimationFrame(loop);
  })();
}`,
};
