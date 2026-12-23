// ---------- Block picking ----------
const outline = new THREE.LineSegments(
  new THREE.EdgesGeometry(new THREE.BoxGeometry(1.005, 1.005, 1.005)),
  new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: .8 }));
outline.visible = false; scene.add(outline);

function ray() {
  const dir = new THREE.Vector3(); camera.getWorldDirection(dir);
  const o = camera.position; let prev = null;
  for (let t = 0; t < 6; t += .03) {
    const x = Math.floor(o.x + dir.x * t), y = Math.floor(o.y + dir.y * t), z = Math.floor(o.z + dir.z * t);
    if (get(x, y, z)) return { hit: [x, y, z], prev };
    prev = [x, y, z];
  }
  return null;
}
function act(btn) {
  const r = ray(); if (!r) return;
  if (btn === 0) {
    const [x, y, z] = r.hit;
    if (y > 0 && y < H) setBlock(x, y, z, 0);
  } else if (btn === 2 && r.prev) {
    const [x, y, z] = r.prev;
    if (y < 0 || y >= H) return;
    setBlock(x, y, z, sel + 1);
    if (hit(p.x, p.y, p.z)) setBlock(x, y, z, 0); // don't trap yourself
  }
}
addEventListener('mousedown', e => { if (locked && !touch && !cine) act(e.button); });
