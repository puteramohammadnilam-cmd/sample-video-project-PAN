// Export a film's R3F camera path (takeRules poseAt keys) per frame for a Blender hero shot, so both renders share it.
//   cd studio && npx esbuild ../tools/blender/campath.ts --bundle --platform=node --outfile=/tmp/campath.cjs
//   node /tmp/campath.cjs <keys.json> <T0> <frames> <out.json> [fps=60]
// keys.json: [{T, pos: [x, y, z], target: [x, y, z], fov}] in three.js metres, T in seconds from the scene start.
// out.json: [{T, pos, target, fov}] one per frame from T0, read by the hero scripts in tools/blender/hero/.
import {readFileSync, writeFileSync} from 'fs';
import {poseAt} from '../../studio/src/components/three/takeRules';

const [keysPath, t0, n, out, fps = '60'] = process.argv.slice(2);
if (!keysPath || !out) {
  throw new Error('usage: node campath.cjs <keys.json> <T0> <frames> <out.json> [fps]');
}
const keys = JSON.parse(readFileSync(keysPath, 'utf8')).map((k: object, i: number) => ({...k, name: `k${i}`}));
const frames = Array.from({length: Number(n)}, (_, i) => {
  const T = Number(t0) + i / Number(fps);
  return {T, ...poseAt(T, keys)};
});
writeFileSync(out, JSON.stringify(frames));
process.stdout.write(`wrote ${frames.length} frames to ${out}\n`);
