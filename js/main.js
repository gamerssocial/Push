// ---------- Game loop ----------
updateQueue(); pump(600);                 // build the area around spawn before the first frame
let last = performance.now(), fc = 0;
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(.05, (now - last) / 1000); last = now;

  if (locked && !cine) {
    const f = (keys.KeyW ? 1 : 0) - (keys.KeyS ? 1 : 0) - jy, s = (keys.KeyD ? 1 : 0) - (keys.KeyA ? 1 : 0) + jx;
    const sp = keys.ShiftLeft || keys.ShiftRight ? 7 : (Math.hypot(jx, jy) > .95 ? 6 : 4.5);
    const l = Math.max(1, Math.hypot(f, s)), sy = Math.sin(p.yaw), cy = Math.cos(p.yaw);
    p.vx = ((-sy) * f + cy * s) / l * sp;
    p.vz = ((-cy) * f + (-sy) * s) / l * sp;
    if (keys.Space && p.ground) { p.vy = 8.5; p.ground = false; }
  } else { p.vx = p.vz = 0; p.yaw += dt * .06; }

  p.vy = Math.max(p.vy - 25 * dt, -50);
  let nx = p.x + p.vx * dt; if (!hit(nx, p.y, p.z)) p.x = nx;
  let nz = p.z + p.vz * dt; if (!hit(p.x, p.y, nz)) p.z = nz;
  const ny = p.y + p.vy * dt;
  if (hit(p.x, ny, p.z)) {
    if (p.vy < 0) { p.ground = true; p.y = Math.floor(ny) + 1; }
    p.vy = 0;
  } else { p.y = ny; p.ground = false; }

  updateQueue(); pump(5); U.uTime.value = now / 1000; updateAnimals(dt);

  camera.position.set(p.x, p.y + EYE, p.z);
  camera.rotation.set(p.pitch, p.yaw, 0);

  const r = locked && !cine ? ray() : null;
  outline.visible = !!r;
  if (r) outline.position.set(r.hit[0] + .5, r.hit[1] + .5, r.hit[2] + .5);

  renderer.render(scene, camera);
}
requestAnimationFrame(frame);
