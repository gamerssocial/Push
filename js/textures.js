// ---------- Textures (procedural 16x16 pixel-art atlas) ----------
const TS = 16, AT = 4;
const ac = document.createElement('canvas'); ac.width = ac.height = TS * AT;
const actx = ac.getContext('2d');
const tn = (t, x, y, k = 0) => hash(t * 977 + x * 31 + k * 7919, y * 57 + t + k * 13);
const dirt = (t, x, y) => { const v = tn(t, x, y), s = tn(t, x, y, 5) > .82 ? -35 : 0; return [122 + v * 30 + s, 90 + v * 22 + s, 58 + v * 16 + s]; };
const grass = (t, x, y) => { const v = tn(t, x, y); return [70 + v * 40, 140 + v * 40, 50 + v * 20]; };
const TILES = [
  (x, y) => grass(0, x, y),
  (x, y) => y < 3 + (tn(1, x, 0) * 3 | 0) ? grass(1, x, y) : dirt(1, x, y),
  (x, y) => dirt(2, x, y),
  (x, y) => { const g = 118 + tn(3, x, y) * 40 - (tn(3, x >> 1, y >> 1, 7) > .78 ? 30 : 0); return [g, g, g + 3]; },
  (x, y) => { const v = tn(4, x, y); return [205 + v * 22, 192 + v * 22, 140 + v * 18]; },
  (x, y) => { const k = .6 + tn(5, x, 0, 3) * .4 + tn(5, x, y) * .15; return [112 * k, 82 * k, 46 * k]; },
  (x, y) => {
    const d = Math.hypot(x - 7.5, y - 7.5);
    if (d > 7.6) return [100, 74, 42];
    const r = (Math.sin(d * 1.7) + 1) / 2;
    return [165 + r * 35, 128 + r * 28, 78 + r * 16];
  },
  (x, y) => { const v = tn(7, x, y), d = v < .3 ? -40 : v > .85 ? 25 : 0; return [45 + v * 40 + d, 120 + v * 50 + d, 40 + v * 25 + d]; },
  (x, y) => {
    const row = y >> 2, k = .85 + tn(8, row, 1) * .2 + tn(8, x, y) * .08;
    if ((y & 3) === 3 || x === ((row & 1) ? 3 : 11)) return [105, 75, 40];
    return [188 * k, 142 * k, 82 * k];
  },
];
TILES.push(
  (x, y) => { const v = tn(9, x, y); return [30 + v * 35, 135 + v * 55, 70 + v * 30]; },                       // moss
  (x, y) => { const v = tn(10, x, y), d = v < .25 ? -35 : v > .8 ? 30 : 0; return [18 + v * 30 + d, 105 + v * 60 + d, 80 + v * 25 + d]; }, // jungle leaf
  (x, y) => { const v = tn(11, x, y), d = v < .2 ? -25 : v > .8 ? 20 : 0; return [235 + v * 20 + d, 150 + v * 35 + d, 185 + v * 25 + d]; }  // blossom
);
TILES.forEach((f, t) => {
  for (let y = 0; y < TS; y++) for (let x = 0; x < TS; x++) {
    const [r, g, b] = f(x, y);
    actx.fillStyle = `rgb(${r | 0},${g | 0},${b | 0})`;
    actx.fillRect((t % AT) * TS + x, ((t / AT) | 0) * TS + y, 1, 1);
  }
});
const tileURL = t => {
  const c = document.createElement('canvas'); c.width = c.height = TS;
  c.getContext('2d').drawImage(ac, (t % AT) * TS, ((t / AT) | 0) * TS, TS, TS, 0, 0, TS, TS);
  return c.toDataURL();
};
const BLOCKS = [null,                    // tt = [top, side, bottom] tiles
  { n: 'Grass',  tt: [0, 1, 2] },
  { n: 'Dirt',   tt: [2, 2, 2] },
  { n: 'Stone',  tt: [3, 3, 3] },
  { n: 'Sand',   tt: [4, 4, 4] },
  { n: 'Wood',   tt: [6, 5, 6] },
  { n: 'Leaves', tt: [7, 7, 7] },
  { n: 'Planks', tt: [8, 8, 8] },
  { n: 'Moss', tt: [9, 1, 2] },
  { n: 'Jungle Leaves', tt: [10, 10, 10] },
  { n: 'Blossom', tt: [11, 11, 11] },
];
