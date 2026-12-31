(() => {
  // Украшения сами пропадут 15 января 2027
  if (window.dsdNewYear || window.top !== window || new Date() >= new Date(2027, 0, 15)) return;
  window.dsdNewYear = true;
  let on = true;
  try { on = localStorage.getItem('dsd-ny') !== 'off'; } catch {}

  const colors = ['#ff4d6d', '#ffd166', '#06d6a0', '#4cc9f0', '#c77dff'];
  const bulbs = Array.from({ length: 48 }, (_, i) =>
    `<i style="--c:${colors[i % 5]};animation-delay:${(i % 3) * 0.5}s;margin-top:${Math.round(8 * Math.sin(i % 6 / 5 * Math.PI))}px"></i>`).join('');
  const tree = `<svg viewBox="0 0 100 130"><rect x="43" y="108" width="14" height="18" fill="#6b4226"/>
    <path fill="#14794a" d="M50 12 78 52H64l24 32H70l26 28H4l26-28H12l24-32H22z"/>
    <path fill="#ffd166" d="m50 1 4 9h10l-8 6 3 10-9-6-9 6 3-10-8-6h10z"/>
    ${[[42,42],[60,50],[34,74],[55,70],[68,80],[24,102],[48,96],[74,103]].map(([x, y], i) =>
      `<circle class="ny-ball" cx="${x}" cy="${y}" r="4" fill="${colors[i % 5]}" style="animation-delay:${i % 3 * 0.4}s"/>`).join('')}</svg>`;

  const style = document.createElement('style');
  style.textContent = `
  .ny{position:fixed;pointer-events:none;z-index:9998}
  .ny-snow{inset:0;width:100%;height:100%}
  .ny-garland{top:env(safe-area-inset-top,0px);left:0;right:0;height:22px;display:flex;justify-content:space-between;overflow:hidden;border-top:2px solid #1f5c3a}
  .ny-garland i{flex:none;width:7px;height:10px;border-radius:50%;background:var(--c);box-shadow:0 0 6px 1px var(--c);animation:ny 1.5s infinite}
  .ny-tree{bottom:0;width:clamp(60px,11vw,140px);opacity:.9}
  .ny-drift{left:0;right:0;bottom:0;height:14px;background:radial-gradient(ellipse 60px 14px at 50% 100%,#eef6ff 98%,#0000) repeat-x;background-size:90px 14px}
  .ny-ball{animation:ny 1.5s infinite}
  .ny-btn{position:fixed;right:12px;bottom:90px;z-index:9999;width:40px;height:40px;border-radius:50%;border:1px solid #fff5;background:#1a0a2ecc;font-size:20px;cursor:pointer}
  @keyframes ny{50%{opacity:.3}}
  @media(max-width:600px){.ny-tree{opacity:.55}}
  @media(prefers-reduced-motion:reduce){.ny-garland i,.ny-ball{animation:none}}`;
  document.head.append(style);

  const el = (tag, cls, html = '') => {
    const e = document.createElement(tag);
    e.className = cls; e.innerHTML = html; e.setAttribute('aria-hidden', 'true');
    document.body.append(e);
    return e;
  };
  const snow = el('canvas', 'ny ny-snow');
  const parts = [snow, el('div', 'ny ny-garland', bulbs), el('div', 'ny ny-drift'),
    el('div', 'ny ny-tree', tree), el('div', 'ny ny-tree', tree)];
  parts[3].style.left = '4px';
  parts[4].style.right = '4px';

  const ctx = snow.getContext('2d');
  let w, h, flakes, frame;
  const resize = () => {
    w = snow.width = innerWidth; h = snow.height = innerHeight;
    flakes = Array.from({ length: Math.min(160, Math.round(w / 8)) }, () =>
      ({ x: Math.random() * w, y: Math.random() * h, r: 1 + Math.random() * 2.5, p: Math.random() * 6 }));
  };
  const draw = t => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(160,200,255,.9)';
    for (const f of flakes) {
      f.y += f.r * 0.4; f.x += Math.sin(t / 1200 + f.p) * 0.4;
      if (f.y > h) { f.y = -5; f.x = Math.random() * w; }
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 7); ctx.fill();
    }
    frame = requestAnimationFrame(draw);
  };
  addEventListener('resize', resize);
  resize();

  const btn = document.createElement('button');
  btn.className = 'ny-btn'; btn.textContent = '❄️'; btn.title = 'Украшения вкл/выкл';
  document.body.append(btn);
  const apply = () => {
    parts.forEach(p => { p.style.display = on ? '' : 'none'; });
    cancelAnimationFrame(frame);
    if (on) frame = requestAnimationFrame(draw);
  };
  btn.onclick = () => {
    on = !on;
    try { localStorage.setItem('dsd-ny', on ? 'on' : 'off'); } catch {}
    apply();
  };
  apply();
})();
