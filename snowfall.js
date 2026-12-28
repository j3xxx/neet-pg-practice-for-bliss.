(() => {
  'use strict';
  const header = document.querySelector('.top-actions');
  const dashboard = document.getElementById('blissDashboard');
  const login = document.getElementById('cloudAccount');
  if (!header || !dashboard || !login || document.getElementById('studioSnowToggle')) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const key = 'studio-snow-enabled-v1';
  let enabled = true;
  try { enabled = localStorage.getItem(key) !== 'off'; } catch (_) {}
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:5;display:none';
  document.body.append(canvas);
  const button = document.createElement('button');
  button.type = 'button';
  button.id = 'studioSnowToggle';
  button.style.cssText = 'flex:none;min-width:44px;min-height:44px;border:1px solid var(--line);border-radius:50%;background:var(--panel);color:var(--text);font-size:20px';
  button.textContent = '❄';
  header.insertBefore(button, header.querySelector('#profileDetails'));
  const loginButton = button.cloneNode(true);
  loginButton.id = 'loginSnowToggle';
  loginButton.style.cssText += ';position:fixed;top:calc(env(safe-area-inset-top, 0px) + 12px);right:12px;z-index:6';
  login.append(loginButton);
  const buttons = [button, loginButton];
  let w=0,h=0,flakes=[],frame=0,last=0;
  function resize() {
    w=innerWidth; h=innerHeight;
    const d=Math.min(devicePixelRatio||1,1.5);
    canvas.width=Math.round(w*d); canvas.height=Math.round(h*d);
    ctx.setTransform(d,0,0,d,0,0);
    flakes=Array.from({length:w<700?25:40},()=>({x:Math.random()*w,y:Math.random()*h,r:.7+Math.random()*1.5,v:9+Math.random()*19,a:.18+Math.random()*.42,p:Math.random()*6.28}));
  }
  function allowed() {
    return enabled && !motion.matches && !document.hidden && (login.getClientRects().length>0 || (dashboard.getClientRects().length>0 && !dashboard.classList.contains('hidden') && !(typeof mockStarted !== 'undefined' && mockStarted && !mockSubmitted)));
  }
  function stop() {
    cancelAnimationFrame(frame); frame=0; canvas.style.display='none';
  }
  function draw(t) {
    if (!allowed()) { stop(); return; }
    const dt=Math.min((t-last)/1000,.05); last=t;
    ctx.clearRect(0,0,w,h);
    for (const f of flakes) {
      f.y+=f.v*dt; f.x+=Math.sin(t/1800+f.p)*7*dt;
      if(f.y>h+3){f.y=-3;f.x=Math.random()*w;}
      if(f.x<0)f.x=w; if(f.x>w)f.x=0;
      ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,Math.PI*2);
      ctx.fillStyle='rgba(220,231,255,'+f.a+')';ctx.fill();
    }
    frame=requestAnimationFrame(draw);
  }
  function sync() {
    for (const button of buttons) {
    button.disabled=motion.matches;
    button.setAttribute('aria-pressed',String(enabled&&!motion.matches));
    button.setAttribute('aria-label',motion.matches?'Snow disabled by reduced motion':'Toggle snowfall');
    button.title=motion.matches?'Reduced motion enabled':enabled?'Snow on':'Snow off';
    button.style.opacity=enabled&&!motion.matches?'1':'.5';
    }
    if(!allowed()){stop();return;}
    if(!frame){resize();canvas.style.display='block';last=performance.now();frame=requestAnimationFrame(draw);}
  }
  for (const button of buttons) button.addEventListener('click',()=>{enabled=!enabled;try{localStorage.setItem(key,enabled?'on':'off');}catch(_){}sync();});
  if(motion.addEventListener)motion.addEventListener('change',sync);else motion.addListener(sync);
  document.addEventListener('visibilitychange',sync);
  window.addEventListener('resize',()=>{if(frame)resize();});
  const observer=new MutationObserver(sync);
  for(let el=dashboard;el;el=el.parentElement)observer.observe(el,{attributes:true,attributeFilter:['class','style','hidden']});
  observer.observe(login,{attributes:true,attributeFilter:['class','style','hidden']});
  sync();
})();
