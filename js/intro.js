// ---------- GTACRAFT intro cinematic (2D canvas, ~27s, skippable) ----------
let cine = false, introDone = false;
const LINES = [[1, 4, 'Frank', 'Perfect day for it, huh?'], [4.2, 7.3, 'Girlfriend', 'Best view in the whole city.'], [7.6, 9.8, 'Frank', 'Told you it was worth the wait.'],
  [10.4, 13, 'Girlfriend', 'Frank... where did that storm come from?'], [13.4, 15.2, 'Frank', 'Hold on!'], [16, 18.4, 'Frank', 'No, no, NO\u2014 I\u2019ve lost her!'], [18.6, 20.5, 'Frank', 'Wait\u2014!']];
const mix = (a, b, k) => a + (b - a) * k, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const sm = (a, b, t) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
function drawHeli(g, x, y, L, rot, t) {
  g.save(); g.translate(x, y); g.rotate(rot); const u = L / 10;
  g.fillStyle = '#1b2635'; g.beginPath(); g.ellipse(0, 0, 4 * u, 2.2 * u, 0, 0, 7); g.fill();
  g.fillRect(3 * u, -.5 * u, 6 * u, u); g.fillRect(8.4 * u, -2 * u, .5 * u, 2.4 * u); g.fillRect(-.2 * u, -2.6 * u, .4 * u, .6 * u);
  g.fillStyle = '#e8f4ff99'; g.beginPath(); g.ellipse(-1.5 * u, -.4 * u, 1.9 * u, 1.2 * u, 0, 0, 7); g.fill();
  g.fillStyle = '#ff6f61'; g.fillRect(-3 * u, .9 * u, 6 * u, .25 * u);
  g.fillStyle = '#0d1118'; for (const hx of [-1.9, -.5]) { g.beginPath(); g.arc(hx * u, -.35 * u, .5 * u, 0, 7); g.fill(); }
  g.strokeStyle = '#0d1118'; g.lineWidth = .3 * u; g.beginPath();
  g.moveTo(-3 * u, 3 * u); g.lineTo(3 * u, 3 * u); g.moveTo(-1.5 * u, 2.1 * u); g.lineTo(-1.5 * u, 3 * u); g.moveTo(1.5 * u, 2.1 * u); g.lineTo(1.5 * u, 3 * u); g.stroke();
  const w = Math.abs(Math.cos(t * 40)) * 6.5 * u + u; g.fillStyle = '#0d1118cc'; g.fillRect(-w, -2.8 * u, 2 * w, .18 * u);
  g.restore();
}
function drawIntro(g, W, H, t) {
  const s = H / 720, dark = sm(9, 13, t), fall = sm(14.5, 20, t), sh = (sm(9, 14, t) * 3 + sm(14, 20, t) * 10) * s;
  g.setTransform(1, 0, 0, 1, (Math.random() - .5) * sh, (Math.random() - .5) * sh);
  const gr = g.createLinearGradient(0, 0, 0, H), C = (a, b) => `rgb(${a.map((v, i) => mix(v, b[i], dark) | 0)})`;
  gr.addColorStop(0, C([79, 147, 222], [22, 20, 38])); gr.addColorStop(.6, C([169, 211, 240], [58, 52, 72])); gr.addColorStop(1, C([241, 230, 208], [88, 70, 80]));
  g.fillStyle = gr; g.fillRect(-20, -20, W + 40, H + 40);
  g.globalAlpha = 1 - dark; g.fillStyle = '#fff6d0'; g.beginPath(); g.arc(W * .78, H * .22, 60 * s, 0, 7); g.fill(); g.globalAlpha = 1;
  for (let i = 0; i < 9; i++) {                       // clouds thicken and race by as the storm arrives
    const cx = ((i * 277 + t * (14 + i * 3) * s * (1 + dark * 3)) % (W + 400)) - 200, cy = H * (.12 + (i % 5) * .15), r = (50 + i % 3 * 25) * s * (1 + dark * .8);
    g.fillStyle = `rgba(${mix(255, 40, dark) | 0},${mix(255, 38, dark) | 0},${mix(255, 52, dark) | 0},${.8 * (i < 4 ? 1 : dark + .2)})`;
    for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(cx + k * r * .6, cy + (k % 2) * r * .2, r * (.8 - (k % 3) * .1), 0, 7); g.fill(); }
  }
  let hx = W * .45, hy = H * .45 + Math.sin(t * 1.3) * 8 * s, rot = Math.sin(t * .9) * .04, sc = 1;
  if (t > 14.5) { hx += fall * fall * W * .35; hy -= fall * H * .12; rot = fall * 10 * (1 + fall); sc = 1 - sm(17, 22, t) * .85; }  // spins off into the storm
  drawHeli(g, hx, hy, 230 * s * sc, rot, t);
  if (t > 16.5) { const u = t - 16.5; g.save(); g.translate(W * .47 + u * 20 * s, H * .45 + u * u * H * .22); g.rotate(u * 5);
    g.fillStyle = '#0d1118'; g.fillRect(-8 * s, -14 * s, 16 * s, 28 * s); g.beginPath(); g.arc(0, -20 * s, 8 * s, 0, 7); g.fill(); g.restore(); }  // Frank falls
  const ra = sm(10, 13, t); g.strokeStyle = `rgba(200,215,235,${.5 * ra})`; g.lineWidth = 1.5 * s; g.beginPath();
  for (let i = 0; i < 160 * ra; i++) { const rx = (i * 97 + t * 300 * s) % W, ry = (i * 53 + t * 1600 * s) % H; g.moveTo(rx, ry); g.lineTo(rx - 8 * s, ry + 26 * s); } g.stroke();
  if ((t > 10 && t % 2.3 < .12) || (t > 15 && t % 1.1 < .08)) { g.fillStyle = 'rgba(255,255,255,.6)'; g.fillRect(-20, -20, W + 40, H + 40); }
  if (t > 14 && t < 21 && ((t * 5) | 0) % 2) { g.fillStyle = 'rgba(255,40,40,.18)'; g.fillRect(-20, -20, W + 40, H + 40); }
  g.setTransform(1, 0, 0, 1, 0, 0);
  const bh = H * .1 * Math.min(1, t / 1.2); g.fillStyle = '#000'; g.fillRect(0, 0, W, bh); g.fillRect(0, H - bh, W, bh);
  g.textAlign = 'center'; g.shadowColor = '#000'; g.shadowBlur = 8;
  for (const [a, b, who, tx] of LINES) if (t >= a && t < b) {
    g.font = `700 ${15 * s}px 'Segoe UI',system-ui,sans-serif`; g.fillStyle = '#ffb36b'; g.fillText(who.toUpperCase(), W / 2, H - bh - 62 * s);
    g.font = `600 ${24 * s}px 'Segoe UI',system-ui,sans-serif`; g.fillStyle = '#fff'; g.fillText(tx, W / 2, H - bh - 28 * s);
  }
  g.shadowBlur = 0;
  g.fillStyle = `rgba(255,255,255,${sm(20.5, 22, t)})`; g.fillRect(0, 0, W, H);
  g.fillStyle = `rgba(0,0,0,${sm(22, 23, t)})`; g.fillRect(0, 0, W, H);
  const ya = sm(23.2, 24.5, t) * (1 - sm(26, 27, t));
  if (ya > 0) { g.globalAlpha = ya; g.fillStyle = '#fff'; g.font = `800 ${120 * s}px 'Segoe UI',system-ui,sans-serif`; g.fillText('1995', W / 2, H / 2 + 40 * s); g.globalAlpha = 1; }
}
function startIntro() {
  cine = true;
  const c = document.createElement('canvas'); c.id = 'intro'; document.body.appendChild(c);
  const g = c.getContext('2d'), rs = () => { c.width = innerWidth; c.height = innerHeight; }; rs(); addEventListener('resize', rs);
  const sk = document.createElement('div'); sk.id = 'skip'; sk.textContent = touch ? 'Skip \u203a' : 'Space to skip \u203a'; document.body.appendChild(sk);
  const kd = e => { if (e.code === 'Space' || e.code === 'Enter' || e.code === 'Escape') end(); };
  sk.addEventListener('pointerdown', end); addEventListener('keydown', kd);
  let t = 0, last = performance.now(), raf = 0;
  function end() {
    cancelAnimationFrame(raf); removeEventListener('keydown', kd); removeEventListener('resize', rs); c.remove(); sk.remove();
    cine = false; introDone = true;
    p.y = top(p.x, p.z) + 45; p.vy = 0; p.ground = false; p.pitch = -.35;     // Frank drops into 1995
    const e = document.createElement('div'); e.id = 'era'; e.textContent = '1995'; document.body.appendChild(e); setTimeout(() => e.remove(), 4000);
  }
  (function f(now) { raf = requestAnimationFrame(f); t += Math.min(.05, (now - last) / 1000); last = now; drawIntro(g, c.width, c.height, t); if (t > 27.2) end(); })(last);
}
