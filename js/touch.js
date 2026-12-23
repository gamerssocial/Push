// ---------- Touch controls ----------
const stickEl = document.getElementById('stick'), knob = document.getElementById('knob');
let sid = null, sx = 0, sy0 = 0, jx = 0, jy = 0;
function moveStick(t) {
  let dx = (t.clientX - sx) / 50, dy = (t.clientY - sy0) / 50;
  const l = Math.hypot(dx, dy); if (l > 1) { dx /= l; dy /= l; }
  jx = dx; jy = dy; knob.style.transform = `translate(${dx * 40}px,${dy * 40}px)`;
}
stickEl.addEventListener('touchstart', e => {
  const t = e.changedTouches[0]; sid = t.identifier;
  const r = stickEl.getBoundingClientRect(); sx = r.left + r.width / 2; sy0 = r.top + r.height / 2;
  moveStick(t); e.preventDefault();
}, { passive: false });
stickEl.addEventListener('touchmove', e => {
  for (const t of e.changedTouches) if (t.identifier === sid) moveStick(t);
  e.preventDefault();
}, { passive: false });
const endStick = e => { for (const t of e.changedTouches) if (t.identifier === sid) { sid = null; jx = jy = 0; knob.style.transform = ''; } };
stickEl.addEventListener('touchend', endStick); stickEl.addEventListener('touchcancel', endStick);

let lid = null, lx0 = 0, ly0 = 0;
const cv = renderer.domElement;
cv.addEventListener('touchstart', e => {
  if (lid === null) { const t = e.changedTouches[0]; lid = t.identifier; lx0 = t.clientX; ly0 = t.clientY; }
  e.preventDefault();
}, { passive: false });
cv.addEventListener('touchmove', e => {
  for (const t of e.changedTouches) if (t.identifier === lid) {
    p.yaw -= (t.clientX - lx0) * .006;
    p.pitch = Math.max(-1.55, Math.min(1.55, p.pitch - (t.clientY - ly0) * .006));
    lx0 = t.clientX; ly0 = t.clientY;
  }
  e.preventDefault();
}, { passive: false });
const endLook = e => { for (const t of e.changedTouches) if (t.identifier === lid) lid = null; };
cv.addEventListener('touchend', endLook); cv.addEventListener('touchcancel', endLook);

function btn(id, down, up, rep) {
  const el = document.getElementById(id); let tm;
  el.addEventListener('touchstart', e => { e.preventDefault(); down(); if (rep) tm = setInterval(down, rep); }, { passive: false });
  const end = () => { clearInterval(tm); if (up) up(); };
  el.addEventListener('touchend', end); el.addEventListener('touchcancel', end);
}
btn('jump', () => keys.Space = true, () => keys.Space = false);
btn('brk', () => act(0), null, 260);
btn('plc', () => act(2), null, 350);
