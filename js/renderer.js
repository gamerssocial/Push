// ---------- Three.js setup ----------
const scene = new THREE.Scene();
const FOG = 0xc9e1f0, SKY = FOG;
{ const c = document.createElement('canvas'); c.width = 2; c.height = 256; const g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, '#4f93de'); gr.addColorStop(.55, '#a9d3f0'); gr.addColorStop(1, '#f1e6d0'); g.fillStyle = gr; g.fillRect(0, 0, 2, 256);
  scene.background = new THREE.CanvasTexture(c); }
scene.add(new THREE.AmbientLight(0xbcd0ff, .75)); const sun = new THREE.DirectionalLight(0xfff1d0, .85); sun.position.set(30, 60, 20); scene.add(sun);
scene.fog = new THREE.Fog(SKY, RD * CS * .45, RD * CS * .95);
const camera = new THREE.PerspectiveCamera(75, innerWidth / innerHeight, 0.05, RD * CS * 1.2 + 20);
camera.rotation.order = 'YXZ';
const renderer = new THREE.WebGLRenderer({ antialias: !touch });
renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio, touch ? 1.5 : 2));
document.body.appendChild(renderer.domElement);
addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});
