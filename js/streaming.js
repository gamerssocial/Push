// ---------- Chunk streaming ----------
let pcx = null, pcz = null, queue = [];
function updateQueue() {
  const cx = Math.floor(p.x / CS), cz = Math.floor(p.z / CS);
  if (cx === pcx && cz === pcz) return;
  pcx = cx; pcz = cz; queue = [];
  for (let dz = -RD; dz <= RD; dz++) for (let dx = -RD; dx <= RD; dx++) {
    const d = dx * dx + dz * dz;
    if (d > RD * RD + RD) continue;
    const c = chunks.get(ck(cx + dx, cz + dz));
    if (!c || !c.mesh) queue.push([d, cx + dx, cz + dz]);
  }
  queue.sort((a, b) => a[0] - b[0]);
  for (const [k, c] of chunks) {                       // unload far chunks (edited ones keep their data)
    const dx = c.cx - cx, dz = c.cz - cz;
    if (dx * dx + dz * dz > (RD + 2) * (RD + 2)) {
      if (c.mesh) { scene.remove(c.mesh); c.mesh.geometry.dispose(); c.mesh = null; }
      if (!c.mod) chunks.delete(k);
    }
  }
  lc = null;
}
function pump(ms) {
  const t0 = performance.now();
  while (queue.length && performance.now() - t0 < ms) {
    const [, x, z] = queue.shift(), c = chunk(x, z);
    if (!c.mesh) build(c);
  }
}
