// Self-check for true-scale dive relief (run: tools/check_moverule.sh). A synthetic three-level dive: ground is bilinear-exact at
// grid centres from the finest grid holding the point, lift follows the ~2 km grid, a lifted pose frames its target at TARGET_Y,
// sea-level poses project exactly as before, and mapRule flags a camera too close to the ground.
import assert from 'node:assert/strict';
import {CamPose, TARGET_Y, camGround, projector} from './globe';
import {DiveSpec, GroundGrid, diveRelief, divePatches} from './states';
import {Story, mapRule} from './Radar';

const grid = (box: number[], w: number, h: number, f: (i: number, j: number) => number): GroundGrid => ({box, w, h, m: Array.from({length: w * h}, (_, n) => f(n % w, Math.floor(n / w)))});
const centre = ({box: [lo0, la0, lo1, la1], w, h}: GroundGrid, i: number, j: number) => [la1 - ((j + 0.5) * (la1 - la0)) / h, lo0 + ((i + 0.5) * (lo1 - lo0)) / w];
const BOXES = [[100, 0, 104, 4], [101, 1, 102, 2], [101.4, 1.4, 101.6, 1.6]];
const G = [
  grid(BOXES[0], 4, 4, (i, j) => 100 * i + 10 * j), // 1° cells: too coarse for the camera
  grid(BOXES[1], 50, 50, (i, j) => 1000 + 7 * i + 3 * j), // 0.02° ≈ 2.2 km cells: the smooth grid
  grid(BOXES[2], 4, 4, (i, j) => 2000 + 50 * i - 20 * j), // last = finest by order (0.05° cells: order decides, not cell size)
];
const spec: DiveSpec = {state: 'Test', target: [1.5, 101.5], reliefKm: 4, patches: BOXES.map((box, i) => ({tex: `t${i}.jpg`, box, height: `t${i}_h.png`})), ground: G};
const {ground, lift} = diveRelief(spec);
const near = (a: number, b: number, eps = 1e-9) => assert.ok(Math.abs(a - b) <= eps, `${a} vs ${b}`);
const inside = (b: number[], [la, lo]: number[]) => lo >= b[0] && lo <= b[2] && la >= b[1] && la <= b[3];

// ground: exact at every centre of the finest grid holding it, bilinear between, 0 outside every grid
G.forEach((g, n) => {
  for (let j = 0; j < g.h; j++)
    for (let i = 0; i < g.w; i++) {
      const c = centre(g, i, j);
      if (G.slice(n + 1).some((f) => inside(f.box, c))) continue; // a finer grid owns this point
      near(ground(c[0], c[1]), g.m[j * g.w + i] / 1000);
    }
});
const [a, b] = [centre(G[2], 1, 2), centre(G[2], 2, 2)];
near(ground(a[0], (a[1] + b[1]) / 2), (G[2].m[9] + G[2].m[10]) / 2000);
const [c, d] = [centre(G[2], 1, 1), centre(G[2], 2, 2)];
near(ground((c[0] + d[0]) / 2, (c[1] + d[1]) / 2), (G[2].m[5] + G[2].m[6] + G[2].m[9] + G[2].m[10]) / 4000);
near(ground(1.5, 101.5), (G[2].m[5] + G[2].m[6] + G[2].m[9] + G[2].m[10]) / 4000); // the box centre is the finest grid's, not the 2 km one
assert.equal(ground(10, 120), 0);
// lift: the 2 km grid inside it (even under the finest grid), the coarse grid outside it
const e = centre(G[1], 25, 25);
near(lift(e[0], e[1]), G[1].m[25 * 50 + 25] / 1000);
assert.notEqual(lift(1.5, 101.5), ground(1.5, 101.5)); // not the finest grid's ground
assert.ok(Math.abs(lift(1.5, 101.5) - (1000 + 7 * 24.5 + 3 * 24.5) / 1000) < 1e-9, `lift ${lift(1.5, 101.5)}`);
near(lift(3.5, 103.5), G[0].m[3] / 1000);
assert.equal(lift(10, 120), 0);
// flat dive.json: no grids, no relief; bad grids fail loudly
assert.equal(diveRelief({...spec, ground: undefined}).ground(1.5, 101.5), 0);
assert.throws(() => diveRelief({...spec, ground: G.slice(1)}), /2 ground grids for 3 patches/);
assert.throws(() => diveRelief({...spec, ground: [G[0], {...G[1], m: [1]}, G[2]]}), /ground\[1\] has 1 heights/);
// patches: every level but the last cuts out the next one; heighted ones carry reliefKm
const P = divePatches(spec);
assert.deepEqual(P.map((p) => p.hole), [BOXES[1], BOXES[2], undefined]);
assert.deepEqual(P.map((p) => p.reliefKm), [4, 4, 4]);
assert.equal(divePatches({...spec, patches: spec.patches.map(({tex, box}) => ({tex, box}))})[0].reliefKm, undefined);

// a lifted pose frames its lifted target at the target point of the frame
const KBL: CamPose = {lat: 6.0657, lon: 116.5655, alt: 9, tilt: 52, head: -30};
[0.4, 3.2, 4.09].forEach((h) => {
  const p = projector({...KBL, lift: h})(KBL.lat, KBL.lon, h);
  assert.ok(Math.abs(p.y - TARGET_Y * 1920) <= 1 && Math.abs(p.x - 540) <= 1 && p.visible, `lift ${h}: ${p.x}, ${p.y}`);
});
// ... and a sea-level pose projects exactly as before relief (values from the engine before this change)
const OLD: [CamPose, [number, number, number][], [number, number, boolean][]][] = [
  [KBL, [[6.0657, 116.5655, 0], [6.08, 116.55, 0], [6.0, 116.6, 2]], [[540, 633.5999999996396, true], [-327.79713721644896, 511.8004956765467, true], [6353.601148672269, 1594.0500331001276, true]]],
  [{lat: 5.3, lon: 117.2, alt: 2144, tilt: 0, head: 0}, [[6.0657, 116.5655, 0], [5.0, 117.0, 0], [3.2, 101.6, 0.5]], [[422.8155754859957, 491.3297344901895, true], [502.9808175334925, 689.3347749663687, true], [-2034.0923391708736, 952.3297282011121, true]]],
];
OLD.forEach(([pose, pts, want]) => assert.deepEqual(pts.map(([la, lo, h]) => { const r = projector(pose)(la, lo, h); return [r.x, r.y, r.visible]; }), want));

// the camera sits alt back from the lifted target, opposite its heading: top-down straight up, tilted behind
const up = camGround({...KBL, tilt: 0, lift: 3});
near(up.km, 12, 1e-6);
near(up.lat, KBL.lat, 1e-7);
near(up.lon, KBL.lon, 1e-7);
const behind = camGround({...KBL, tilt: 60, head: 0, lift: 3});
near(behind.km, 3 + 9 * Math.cos(Math.PI / 3), 0.01);
near((KBL.lat - behind.lat) * 111.2, 9 * Math.sin(Math.PI / 3), 0.05); // heading north: the camera is south of the target

// mapRule: on a 3 km plateau a 0.8 km, 60° tilted hold is 0.4 km clear (fails); 2 km is 1 km clear (passes)
const plateau = {ground: () => 3, lift: () => 3};
const story = (alt: number) => ({cam: [{t: 0, ...KBL, alt, tilt: 60}, {t: 3, ...KBL, alt, tilt: 60}], patches: [], hl: {}, relief: plateau}) as unknown as Story;
const low = mapRule(story(0.8));
assert.equal(low.length, 1, low.join('\n'));
assert.match(low[0], /^t 0\.00 s \(alt 0\.8 km, tilt 60°\): camera is 3\.40 km up over 3\.00 km of ground, 0\.40 km clear \(needs ≥0\.5\)/);
assert.deepEqual(mapRule(story(2)), []);
assert.deepEqual(mapRule({...story(0.8), relief: undefined}), []);
console.log('relief ok:', low[0]);
