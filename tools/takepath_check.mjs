// Self-check for the smooth camera path in studio/src/components/three/takeRules.ts. Run: node tools/takepath_check.mjs
import assert from 'node:assert/strict';
import {poseAt, smoothPose} from '../studio/src/components/three/takeRules.ts';

const near = (a, b, eps = 1e-6) => Math.abs(a - b) < eps;
const dist = (p) => Math.hypot(p.pos[0] - p.target[0], p.pos[1] - p.target[1], p.pos[2] - p.target[2]);
const vel = (keys, T, h = 1e-4) => {
  const [a, b] = [smoothPose(T - h, keys).pos, smoothPose(T + h, keys).pos];
  return a.map((v, i) => (b[i] - v) / (2 * h));
};
const speed = (v) => Math.hypot(...v);

// a pan in three keys that keeps going the same way, then a hold
const keys = [
  {T: 0, pos: [0, 5, 20], target: [0, 0, 0], fov: 40},
  {T: 3, pos: [10, 5, 20], target: [10, 0, 0], fov: 40},
  {T: 6, pos: [20, 5, 20], target: [20, 0, 0], fov: 40},
  {T: 9, pos: [20, 5, 20], target: [20, 0, 0], fov: 40},
];
// passes through every key
for (const k of keys) {
  const p = smoothPose(k.T, keys);
  k.pos.forEach((v, i) => assert.ok(near(p.pos[i], v), `pos at key ${k.T}`));
  k.target.forEach((v, i) => assert.ok(near(p.target[i], v), `target at key ${k.T}`));
}
// keeps its speed through the middle key (the sine path stops there)
assert.ok(speed(vel(keys, 3)) > 2, 'moves through the passing key');
const [l, r] = [vel(keys, 3 - 1e-3), vel(keys, 3 + 1e-3)];
assert.ok(speed(l.map((v, i) => v - r[i])) < 0.05, 'velocity is continuous at the passing key');
const sineStop = (T) => poseAt(T, keys).pos[0];
assert.ok(Math.abs(sineStop(3.001) - sineStop(2.999)) < 1e-4, 'default sine path still stops at the key');
// starts at rest, settles into the hold, stays still in it
assert.ok(speed(vel(keys, 0.0002)) < 0.01, 'starts from rest');
assert.ok(speed(vel(keys, 6)) < 0.01, 'lands at rest before the hold');
assert.deepEqual(smoothPose(7.5, keys).pos, smoothPose(8.5, keys).pos, 'still in the hold');
[20, 5, 20].forEach((v, i) => assert.ok(near(smoothPose(7.5, keys).pos[i], v), 'hold at the key'));
// never overshoots a key (monotone)
for (let T = 0; T <= 9; T += 0.01) assert.ok(smoothPose(T, keys).pos[0] <= 20 + 1e-9, 'no overshoot');

// a 10x dive: distance eases in log space, so halfway in time is the geometric mean (sqrt(100 * 10) = 31.6 m), not 55 m
const dive = [
  {T: 0, pos: [0, 0, 100], target: [0, 0, 0], fov: 40},
  {T: 2.4, pos: [0, 0, 10], target: [0, 0, 0], fov: 40},
];
assert.ok(near(dist(smoothPose(1.2, dive)), Math.sqrt(1000), 1e-6), 'log-distance midpoint');
// zoom rate (d log dist / dT) is symmetric: as fast leaving as landing
const rate = (T) => Math.log(dist(smoothPose(T + 1e-4, dive)) / dist(smoothPose(T - 1e-4, dive))) / 2e-4;
assert.ok(near(rate(0.6), rate(1.8), 1e-6), 'zoom rate symmetric');
// sine path on the same dive lands faster in zoom rate than it leaves (the old late rush)
const sineRate = (T) => Math.log(dist(poseAt(T + 1e-4, dive)) / dist(poseAt(T - 1e-4, dive))) / 2e-4;
assert.ok(Math.abs(sineRate(1.8)) > 2 * Math.abs(sineRate(0.6)), 'sine path rushes late');

// a `via` move is drawn exactly as the sine path draws it (the bend the camera rule checked), and rests at both ends
const via = [
  {T: 0, pos: [0, 2, 20], target: [0, 0, 0], fov: 40},
  {T: 3, pos: [0, 2, 10], target: [0, 0, 0], fov: 40},
  {T: 7, via: [10, 2, 10], pos: [10, 2, 0], target: [0, 0, 0], fov: 40},
  {T: 10, pos: [20, 2, 0], target: [0, 0, 0], fov: 40},
];
for (let T = 3; T < 7; T += 0.25) assert.deepEqual(smoothPose(T, via), poseAt(T, via), `via move unchanged at ${T}`);
assert.ok(speed(vel(via, 3)) < 0.01 && speed(vel(via, 7)) < 0.01, 'rests at both ends of the via move');
assert.ok(speed(vel(via, 1.5)) > 1, 'moves before it');

console.log('takepath ok');
