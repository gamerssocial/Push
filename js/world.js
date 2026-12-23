// ---------- Infinite world: chunks are generated on demand ----------
const chunks = new Map();
const ck = (cx, cz) => (cx + 32768) * 65536 + cz + 32768;

function genChunk(cx, cz) {
  const data = new Uint8Array(CS * H * CS), ox = cx * CS, oz = cz * CS;
  let maxY = 0;
  const put = (wx, y, wz, v, soft) => {            // writes only inside this chunk
    const lx = wx - ox, lz = wz - oz;
    if (lx < 0 || lz < 0 || lx >= CS || lz >= CS || y >= H) return;
    const i = lx + lz * CS + y * CS * CS;
    if (soft && data[i]) return;
    data[i] = v; if (y > maxY) maxY = y;
  };
  for (let lz = 0; lz < CS; lz++) for (let lx = 0; lx < CS; lx++) {
    const h = heightAt(ox + lx, oz + lz), beach = h <= SEA;
    for (let y = 0; y <= h; y++)
      data[lx + lz * CS + y * CS * CS] = y === h ? (beach ? 4 : biome(ox + lx, oz + lz) === 2 ? 8 : 1) : y >= h - 3 ? (beach ? 4 : 2) : 3;
    if (h > maxY) maxY = h;
  }
  // Trees: decided per world column, so trees that cross chunk borders stay whole. Density/shape depend on biome.
  const TH = [.9985, .985, .955, .985];
  for (let tz = -4; tz < CS + 4; tz++) for (let tx = -4; tx < CS + 4; tx++) {
    const wx = ox + tx, wz = oz + tz, bi = biome(wx, wz);
    if (hash(wx * 7 + 1, wz * 13 + 5) < TH[bi]) continue;
    const h = heightAt(wx, wz); if (h <= SEA) continue;
    const jg = bi === 2, t = jg ? 8 + (hash(wx, wz + 77) * 5 | 0) : 4 + (hash(wx, wz + 77) * 2 | 0);
    const leaf = jg ? 9 : bi === 3 ? 10 : 6, r0 = jg || bi === 3 ? 3 : 2;
    for (let i = 1; i <= t; i++) put(wx, h + i, wz, 5);
    for (let dy = t - 2; dy <= t + 1; dy++) {
      const r = dy >= t ? r0 - 1 : r0;
      for (let dx = -r; dx <= r; dx++) for (let dz = -r; dz <= r; dz++) {
        if (Math.abs(dx) === r && Math.abs(dz) === r && hash(wx + dx, wz + dz + dy) < .5) continue;
        put(wx + dx, h + dy, wz + dz, leaf, true);
      }
    }
  }
  return { cx, cz, data, maxY, mesh: null, mod: false };
}
function chunk(cx, cz) {
  const k = ck(cx, cz); let c = chunks.get(k);
  if (!c) { c = genChunk(cx, cz); chunks.set(k, c); }
  return c;
}
let lc = null;
function get(x, y, z) {
  if (y < 0) return 1;
  if (y >= H) return 0;
  const cx = x >> 4, cz = z >> 4;
  if (!lc || lc.cx !== cx || lc.cz !== cz) lc = chunk(cx, cz);
  return lc.data[(x & 15) + ((z & 15) << 4) + (y << 8)];
}
