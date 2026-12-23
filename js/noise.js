// ---------- Noise ----------
const hash = (x, z) => {
  let h = Math.imul(x, 374761393) + Math.imul(z, 668265263) | 0;
  h = Math.imul(h ^ h >>> 13, 1274126177);
  return ((h ^ h >>> 16) >>> 0) / 4294967295;
};
function vn(x, z) {
  const xi = Math.floor(x), zi = Math.floor(z), xf = x - xi, zf = z - zi;
  const s = t => t * t * (3 - 2 * t);
  const a = hash(xi, zi), b = hash(xi + 1, zi), c = hash(xi, zi + 1), d = hash(xi + 1, zi + 1);
  const u = s(xf), v = s(zf);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
const heightAt = (x, z) => Math.min(H - 10, Math.floor(22 + vn(x / 90 + 10, z / 90 + 10) * 22 + vn(x / 28, z / 28) * 9 + vn(x / 9, z / 9) * 2.5));

// 0 meadow, 1 forest, 2 jungle, 3 blossom grove
const biome = (x, z) => { const m = vn(x / 130 + 300, z / 130 + 300), t = vn(x / 170 + 900, z / 170 + 50); return m > .6 ? 2 : m > .42 ? 1 : t > .7 ? 3 : 0; };
