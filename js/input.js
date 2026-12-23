// ---------- Input ----------
const keys = {};
let locked = false, sel = 0;
const menu = document.getElementById('menu');
const playBtn = document.getElementById('play');
playBtn.addEventListener('click', () => {
  if (touch) {
    locked = true; menu.style.display = 'none'; document.body.classList.add('playing');
    Promise.resolve(document.documentElement.requestFullscreen?.()).catch(() => {});
  } else renderer.domElement.requestPointerLock();
  playBtn.textContent = 'Resume';
  if (!introDone && !cine) startIntro();
});
document.addEventListener('pointerlockchange', () => {
  locked = document.pointerLockElement === renderer.domElement;
  menu.style.display = locked ? 'none' : 'flex';
  document.body.classList.toggle('playing', locked);
});
['selectstart', 'dragstart'].forEach(ev => addEventListener(ev, e => e.preventDefault()));
addEventListener('keydown', e => {
  keys[e.code] = true;
  if (e.code.startsWith('Digit')) { const n = +e.code.slice(5); if (n >= 1 && n <= 7) select(n - 1); }
  if (e.code === 'Space') e.preventDefault();
});
addEventListener('keyup', e => keys[e.code] = false);
addEventListener('mousemove', e => {
  if (!locked || touch) return;
  p.yaw -= e.movementX * .0022;
  p.pitch = Math.max(-1.55, Math.min(1.55, p.pitch - e.movementY * .0022));
});
addEventListener('wheel', e => { if (locked) select((sel + (e.deltaY > 0 ? 1 : 6)) % 7); });
addEventListener('contextmenu', e => e.preventDefault());
