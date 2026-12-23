// ---------- Chunk meshing ----------
const F = [ // k: 0 top, 1 side, 2 bottom
  { d: [1, 0, 0],  s: .8, k: 1, c: [[1,0,1],[1,0,0],[1,1,0],[1,1,1]], uv: c => [1 - c[2], c[1]] },
  { d: [-1, 0, 0], s: .8, k: 1, c: [[0,0,0],[0,0,1],[0,1,1],[0,1,0]], uv: c => [c[2], c[1]] },
  { d: [0, 1, 0],  s: 1,  k: 0, c: [[0,1,1],[1,1,1],[1,1,0],[0,1,0]], uv: c => [c[0], 1 - c[2]] },
  { d: [0, -1, 0], s: .5, k: 2, c: [[0,0,0],[1,0,0],[1,0,1],[0,0,1]], uv: c => [c[0], c[2]] },
  { d: [0, 0, 1],  s: .9, k: 1, c: [[0,0,1],[1,0,1],[1,1,1],[0,1,1]], uv: c => [c[0], c[1]] },
  { d: [0, 0, -1], s: .9, k: 1, c: [[1,0,0],[0,0,0],[0,1,0],[1,1,0]], uv: c => [1 - c[0], c[1]] },
];
const atlasTex = new THREE.CanvasTexture(ac);
atlasTex.magFilter = THREE.LinearFilter; atlasTex.minFilter = THREE.NearestFilter;
atlasTex.generateMipmaps = false;
const U = { map: { value: atlasTex }, uTime: { value: 0 }, fogColor: { value: new THREE.Color(FOG) }, fogNear: { value: RD * CS * .4 }, fogFar: { value: RD * CS * .95 } };
const mat = new THREE.ShaderMaterial({ uniforms: U, vertexColors: true,
  vertexShader: `attribute float sway; uniform float uTime; varying vec2 vUv; varying vec3 vC; varying float vD, vH;
void main(){ vUv = uv; vC = color; vec3 p = position; vec4 w = modelMatrix * vec4(p, 1.);
  float s = sway * (sin(uTime * 1.5 + w.x * .6 + w.z * .4) * .07 + sin(uTime * 2.6 + w.z * 1.2) * .03);
  p.x += s; p.z += s * .7; p.y += sway * sin(uTime * 2. + w.x) * .02;
  vec4 mv = modelViewMatrix * vec4(p, 1.); vD = length(mv.xyz); vH = w.y; gl_Position = projectionMatrix * mv; }`,
  fragmentShader: `uniform sampler2D map; uniform vec3 fogColor; uniform float fogNear, fogFar; varying vec2 vUv; varying vec3 vC; varying float vD, vH;
void main(){ vec3 c = texture2D(map, vUv).rgb * vC;
  float l = dot(c, vec3(.3, .6, .1)); c = mix(vec3(l), c, 1.25);                 // richer colour
  c *= vec3(1.08, 1.02, .9) * (.82 + .3 * smoothstep(20., 60., vH));             // warm sun, brighter on peaks
  c = c / (1. + c * .18) * 1.12;                                                 // soft tone curve
  float f = smoothstep(fogNear, fogFar, vD);
  c = mix(c, fogColor, f * f * (3. - 2. * f) + .06 * smoothstep(0., 60., vD));   // sun-lit haze
  gl_FragColor = vec4(c, 1.); }` });

function build(c) {
  if (c.mesh) { scene.remove(c.mesh); c.mesh.geometry.dispose(); c.mesh = null; }
  const ox = c.cx * CS, oz = c.cz * CS;
  const P = [], C = [], I = [], UV = [], SW = [];
  for (let y = 0; y <= c.maxY; y++)
    for (let lz = 0; lz < CS; lz++)
      for (let lx = 0; lx < CS; lx++) {
        const b = c.data[lx + lz * CS + y * CS * CS];
        if (!b) continue;
        const x = ox + lx, z = oz + lz;
        const j = .92 + .08 * hash(x * 3 + y * 5, z * 7 + y);
        for (const f of F) {
          if (get(x + f.d[0], y + f.d[1], z + f.d[2])) continue;
          const t = BLOCKS[b].tt[f.k], n = P.length / 3, sh = f.s * j;
          for (const q of f.c) {
            P.push(lx + q[0], y + q[1], lz + q[2]);
            C.push(sh, sh, sh); SW.push(b === 6 || b >= 9 ? 1 : 0);
            const [uu, vv] = f.uv(q);
            UV.push((t % AT + .005 + uu * .99) / AT, 1 - (((t / AT) | 0) + 1) / AT + (.005 + vv * .99) / AT);
          }
          I.push(n, n + 1, n + 2, n, n + 2, n + 3);
        }
      }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3));
  g.setAttribute('sway', new THREE.Float32BufferAttribute(SW, 1));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2));
  g.setIndex(new THREE.BufferAttribute(new Uint32Array(I), 1));
  const m = new THREE.Mesh(g, mat);
  m.position.set(ox, 0, oz);
  scene.add(m); c.mesh = m;
}

function setBlock(x, y, z, v) {
  const c = chunk(x >> 4, z >> 4);
  c.data[(x & 15) + ((z & 15) << 4) + (y << 8)] = v;
  c.mod = true;
  if (v && y > c.maxY) c.maxY = y;
  build(c);
  const lx = x & 15, lz = z & 15;
  const nb = (dx, dz) => { const n = chunks.get(ck(c.cx + dx, c.cz + dz)); if (n && n.mesh) build(n); };
  if (lx === 0) nb(-1, 0);
  if (lx === CS - 1) nb(1, 0);
  if (lz === 0) nb(0, -1);
  if (lz === CS - 1) nb(0, 1);
}
