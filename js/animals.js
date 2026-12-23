// ---------- Original creatures: Mossback stag (forest/grove), Pufftail (meadow), Sunwing (jungle) ----------
const animals = []; let spawnT = 0;
const top = (x, z) => { let y = H - 1; const ix = Math.floor(x), iz = Math.floor(z); while (y > 0 && !get(ix, y, iz)) y--; return y + 1; };
function mk(parts) {
  const g = new THREE.Group(), legs = [];
  for (const [w, h, d, x, y, z, c, k] of parts) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshLambertMaterial({ color: c }));
    if (k) { const v = new THREE.Group(); v.position.set(x, y, z); m.position.y = k === 1 ? -h / 2 : 0; m.position.x = k === 2 ? Math.sign(x) * w / 2 : 0; v.add(m); g.add(v); legs.push([v, k, legs.length]); }
    else { m.position.set(x, y, z); g.add(m); }
  }
  return { g, legs };
}
const DEF = [
  [[.5, .5, 1, 0, 1.1, 0, 0xa86f45], [.3, .35, .4, 0, 1.55, .6, 0xb9794a], [.18, .18, .2, 0, 1.5, .85, 0x3b2a20], [.05, .45, .05, -.1, 1.95, .6, 0xf0e2b8], [.05, .45, .05, .1, 1.95, .6, 0xf0e2b8], [.12, .12, .1, 0, 1.3, -.55, 0xffffff],
   ...[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => [.12, .8, .12, a * .17, .8, b * .4, 0x8a5a38, 1])],
  [[.3, .28, .4, 0, .3, 0, 0xf2e8da], [.2, .2, .2, 0, .42, .25, 0xf2e8da], [.05, .25, .05, -.05, .65, .25, 0xe6b8a8], [.05, .25, .05, .05, .65, .25, 0xe6b8a8], [.1, .1, .1, 0, .35, -.24, 0xffffff],
   ...[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => [.08, .2, .08, a * .1, .2, b * .14, 0xd9c8b4, 1])],
  [[.2, .2, .45, 0, .3, 0, 0xe63946], [.15, .15, .15, 0, .42, .26, 0x2a9d8f], [.06, .06, .12, 0, .4, .38, 0xffb703], [.1, .04, .4, 0, .3, -.4, 0xf4a261],
   [.5, .04, .3, -.1, .35, 0, 0x1d6fd8, 2], [.5, .04, .3, .1, .35, 0, 0x1d6fd8, 2]],
];
const SPD = [.9, 1.3, 2.2];
function spawn() {
  const a = Math.random() * 6.28, d = 14 + Math.random() * 26, x = p.x + Math.cos(a) * d, z = p.z + Math.sin(a) * d, y = top(x, z);
  if (y <= SEA + 1) return;
  const b = biome(Math.floor(x), Math.floor(z)), k = b === 2 ? 2 : b === 0 ? 1 : 0, A = mk(DEF[k]);
  A.g.position.set(x, y, z); scene.add(A.g);
  animals.push({ ...A, k, x, y, z, h: Math.random() * 6.28, t: Math.random() * 9, w: 0 });
}
function updateAnimals(dt) {
  if ((spawnT -= dt) < 0) { spawnT = 1.2; if (animals.length < 14) spawn(); }
  for (let i = animals.length - 1; i >= 0; i--) {
    const A = animals[i], dx = A.x - p.x, dz = A.z - p.z;
    if (dx * dx + dz * dz > 3600) { scene.remove(A.g); animals.splice(i, 1); continue; }
    A.t += dt;
    if ((A.w -= dt) < 0) { A.w = 2 + Math.random() * 4; A.h += (Math.random() - .5) * 2.5; A.idle = Math.random() < .35 && A.k !== 2; }
    let moving = !A.idle;
    if (moving) {
      const s = SPD[A.k] * dt, nx = A.x + Math.sin(A.h) * s, nz = A.z + Math.cos(A.h) * s;
      if (A.k === 2) { A.x = nx; A.z = nz; } else {
        const ny = top(nx, nz);
        if (ny > A.y + 1.2 || ny <= SEA) { A.h += 2 + Math.random() * 2; } else { A.x = nx; A.z = nz; }
      }
    }
    const gy = top(A.x, A.z), ty = A.k === 2 ? gy + 5 + Math.sin(A.t * .8) * 1.5 : gy + (A.k === 1 && moving ? Math.abs(Math.sin(A.t * 7)) * .25 : 0);
    A.y += (ty - A.y) * Math.min(1, dt * 6);
    A.g.position.set(A.x, A.y, A.z); A.g.rotation.y = A.h;
    for (const [v, k, n] of A.legs) {
      if (k === 1) v.rotation.x = moving ? Math.sin(A.t * (A.k === 1 ? 7 : 5) + (n % 3 ? 0 : Math.PI)) * .6 : 0;
      else v.rotation.z = Math.sign(v.position.x || (n ? 1 : -1)) * Math.sin(A.t * 12) * .7;
    }
  }
}
