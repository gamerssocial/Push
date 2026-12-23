// ---------- Player ----------
const R = .3, PH = 1.8, EYE = 1.62;
const p = { x: 8.5, y: 0, z: 8.5, vx: 0, vy: 0, vz: 0, yaw: 0, pitch: 0, ground: false };
{ let y = H - 1; while (y > 0 && !get(8, y, 8)) y--; p.y = y + 1; }

function hit(x, y, z) {
  for (let i = Math.floor(x - R); i <= Math.floor(x + R); i++)
    for (let j = Math.floor(y); j <= Math.floor(y + PH); j++)
      for (let k = Math.floor(z - R); k <= Math.floor(z + R); k++)
        if (get(i, j, k)) return true;
  return false;
}
