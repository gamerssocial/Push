// ---------- Hotbar ----------
const bar = document.getElementById('bar'), nameEl = document.getElementById('name');
for (let i = 0; i < 7; i++) {
  const s = document.createElement('div');
  s.className = 'slot';
  s.innerHTML = `<b>${i + 1}</b><i style="background:url(${tileURL(BLOCKS[i + 1].tt[1])}) center/cover;image-rendering:pixelated"></i>`;
  s.addEventListener('pointerdown', () => select(i));
  bar.appendChild(s);
}
function select(i) {
  sel = i;
  [...bar.children].forEach((s, k) => s.classList.toggle('on', k === i));
  nameEl.textContent = BLOCKS[i + 1].n;
}
select(0);
