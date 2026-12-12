// Print 1080x1920 screen positions of key flood points for candidate camera poses.
import {createRequire} from 'node:module';
const require = createRequire(process.cwd() + '/package.json');
const {PerspectiveCamera, Vector3} = require('three');
const T = JSON.parse(require('fs').readFileSync('src/films/nepal/terrain.json', 'utf8'));
const N = T.n, EX = 1.3;
const hY = (m) => ((m - T.min) / 1000) * EX;
const hAt = (u, v) => hY(T.h[Math.round(v * (N - 1)) * N + Math.round(u * (N - 1))]);
const w = (u, v) => [(u - 0.5) * T.wKm, hAt(u, v), (v - 0.5) * T.hKm];
const pts = {...T.marks, end: T.river[T.river.length - 1], bend: T.river[Math.round(T.river.length * 0.3)]};
const poses = JSON.parse(process.argv[2]);
for (const p of poses) {
  const cam = new PerspectiveCamera(p.fov, 1080 / 1920, 0.1, 500);
  cam.position.set(...p.pos); cam.lookAt(...p.target); cam.updateMatrixWorld();
  const out = Object.entries(pts).map(([k, [u, v]]) => {
    const q = new Vector3(...w(u, v));
    const d = q.distanceTo(cam.position).toFixed(0);
    const s = q.project(cam);
    return `${k}:(${Math.round((s.x + 1) / 2 * 1080)},${Math.round((1 - s.y) / 2 * 1920)}) d${d}`;
  });
  console.log(JSON.stringify(p.pos), out.join('  '));
}
