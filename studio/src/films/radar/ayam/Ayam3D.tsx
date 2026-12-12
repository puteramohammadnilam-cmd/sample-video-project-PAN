import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {BufferGeometry, SphereGeometry} from 'three';
import {CamPose, Rig, V3, projector} from '../../../components/three/Stage';
import {assertPhysics, Body} from '../../../components/three/physics';
import {FogRig, Ink, InkLines} from '../../inkline/Ink';
import {box, cyl, merge} from '../../inkline/kit/geo';
import {AMBER} from '../ui';

// Ink-line 3D of a chicken slaughter and processing premises (RADAR ayam Puchong, 31 Okt 2026). MAIS via Bernama: JAIS raid at
// about 12.40 am, over 6.5 tonnes of raw chicken seized (RM85,400), initial checks found the electrical stunning voltage too
// high so the birds died before slaughter; run since 2004 without a valid halal certificate. ILUSTRASI: the layout, the line
// and the chiller are drawn from how a water-bath stunning line works, not from the premises (its location is not public).
// Moving parts: only the shackle line, at a constant speed and well above the bath (checked with assertPhysics).
// Metres, hall centred on the origin, open front +z. Facts: research/radar_ayam_puchong_facts.md.

const FADE = 'linear-gradient(to bottom, transparent 0%, black 6%, black 80%, transparent 97%)';

const HALL = {w: 18, d: 10, wall: 3.4};
/** Overhead shackle rail along x, over the stunning bath, to the slaughter point. */
const RAIL_Y = 2.4;
const RAIL_Z = 1.2;
const RAIL: [number, number] = [-8.4, 0.6];
/** Water-bath stunner: the tank the birds' heads pass through. */
export const BATH: V3 = [-3.6, 0, RAIL_Z];
const BATH_SIZE: V3 = [2.6, 0.9, 0.7];
/** Slaughter point at the end of the rail. */
export const KNIFE: V3 = [0.2, 0, RAIL_Z];
/** Chiller room: crates of processed chicken. */
export const CHILLER: V3 = [5.2, 0, -0.6];
const CH = {w: 5.6, d: 6.4, h: 3.0};

const seg = (pts: V3[]) => new Float32Array(pts.slice(1).flatMap((p, i) => [...pts[i], ...p]));

// ---------- the hall: back and side walls, open front (cutaway), roof drawn as a rim ----------
const Hall: React.FC = () => {
  const g = useMemo(() => {
    const {w, d, wall} = HALL;
    const walls = merge([box(w, wall, 0.08, 0, 0, -d / 2), box(0.08, wall, d, 0, -w / 2, 0), box(0.08, wall, d, 0, w / 2, 0)]);
    const rim = seg([[-w / 2, wall, d / 2], [-w / 2, wall, -d / 2], [w / 2, wall, -d / 2], [w / 2, wall, d / 2], [-w / 2, wall, d / 2]]);
    const floor = seg([[-w / 2, 0.01, d / 2], [w / 2, 0.01, d / 2]]);
    // panel joints on the back wall
    const joints: number[] = [];
    for (let x = -w / 2 + 1.5; x < w / 2; x += 1.5) joints.push(x, 0, -d / 2 + 0.05, x, wall, -d / 2 + 0.05);
    return {walls, rim, floor, joints: new Float32Array(joints)};
  }, []);
  return (
    <>
      <Ink geo={g.walls} tone={0.35} outline={3.0} width={1.6} opacity={0.9} />
      <InkLines segs={g.joints} width={0.8} opacity={0.4} />
      <InkLines segs={g.rim} width={2.8} opacity={0.9} />
      <InkLines segs={g.floor} width={2.2} opacity={0.7} />
    </>
  );
};

// ---------- the line: rail, bath, slaughter point ----------
const Line: React.FC<{zap: number}> = ({zap}) => {
  const g = useMemo(() => {
    const rail = seg([[RAIL[0], RAIL_Y, RAIL_Z], [RAIL[1], RAIL_Y, RAIL_Z]]);
    const hangers = seg([[RAIL[0] + 0.4, RAIL_Y, RAIL_Z], [RAIL[0] + 0.4, HALL.wall, RAIL_Z]]);
    const hang2 = seg([[RAIL[1] - 0.4, RAIL_Y, RAIL_Z], [RAIL[1] - 0.4, HALL.wall, RAIL_Z]]);
    const bath = box(BATH_SIZE[0], BATH_SIZE[1], BATH_SIZE[2], 0.1, BATH[0], BATH[2]);
    const legs = merge([-1, 1].flatMap((sx) => [-1, 1].map((sz) => box(0.08, 0.1, 0.08, 0, BATH[0] + sx * 1.15, BATH[2] + sz * 0.28))));
    const water = seg([[BATH[0] - 1.25, 0.95, BATH[2]], [BATH[0] + 1.25, 0.95, BATH[2]]]);
    const panel = box(0.5, 0.7, 0.3, 0.6, BATH[0] - 1.9, BATH[2] - 0.6); // control box with the voltage setting
    const station = box(1.2, 0.9, 0.9, 0, KNIFE[0], KNIFE[2] + 1.0);
    const trough = box(2.0, 0.3, 0.6, 0.1, KNIFE[0], KNIFE[2]);
    return {rail, hangers, hang2, bath, legs, water, panel, station, trough};
  }, []);
  return (
    <>
      <InkLines segs={g.rail} width={3.4} />
      <InkLines segs={g.hangers} width={1.4} opacity={0.6} />
      <InkLines segs={g.hang2} width={1.4} opacity={0.6} />
      <Ink geo={g.bath} tone={0.5} outline={zap > 0 ? 3.2 : 2.4} width={1.4} color={zap > 0 ? AMBER : undefined} />
      <Ink geo={g.legs} tone={0.4} outline={1} width={0.8} />
      <InkLines segs={g.water} width={2} color={zap > 0 ? AMBER : '#8A8880'} opacity={0.5 + 0.5 * zap} />
      <Ink geo={g.panel} tone={0.6} outline={1.8} width={1} color={zap > 0 ? AMBER : undefined} />
      <Ink geo={g.station} tone={0.45} outline={1.6} width={1} />
      <Ink geo={g.trough} tone={0.45} outline={1.4} width={1} />
    </>
  );
};

// ---------- shackles with birds, moving along the rail at a constant speed ----------
const SPACING = 0.55;
const SPEED = 0.3; // m/s
const N_SHACKLES = 24;
/** x of shackle i at story time t; the chain starts with its first shackle at the rail's far end. */
export const shackleX = (i: number, t: number) => RAIL[1] - i * SPACING + SPEED * (t - T_LINE0);
export const T_LINE0 = 6.6;
const BIRD_TOP = RAIL_Y - 0.5; // the shackle bar, where the legs hang from
const BIRD_LEN = 0.82; // shackle bar to the tip of the hanging head
/** A plucked bird hung head-down by its feet: drumsticks up into the shackle, a teardrop body (broad at the thighs), wings
 * drooping out and down, neck and head at the bottom. Outline only, no gore. */
const birdGeo = (x: number): BufferGeometry => {
  const y = BIRD_TOP;
  const z = RAIL_Z;
  const wing = (side: number) =>
    new SphereGeometry(0.15, 10, 8).scale(0.22, 1.15, 0.7).rotateZ(side * 0.45).translate(x + side * 0.2, y - 0.42, z);
  return merge([
    cyl(0.03, 0.2, y - 0.14, x - 0.055, z, 8, 0.022), // shanks up into the shackle
    cyl(0.03, 0.2, y - 0.14, x + 0.055, z, 8, 0.022),
    new SphereGeometry(0.085, 10, 8).scale(1, 1.4, 1).translate(x - 0.07, y - 0.2, z), // drumsticks
    new SphereGeometry(0.085, 10, 8).scale(1, 1.4, 1).translate(x + 0.07, y - 0.2, z),
    new SphereGeometry(0.17, 12, 10).scale(1.0, 1.2, 0.8).translate(x, y - 0.36, z), // body
    wing(-1),
    wing(1),
    cyl(0.032, 0.2, y - 0.72, x, z, 8), // neck
    new SphereGeometry(0.06, 10, 8).translate(x, y - 0.76, z), // head
  ]);
};
const hookSegs = (x: number) => [
  x, RAIL_Y, RAIL_Z, x, BIRD_TOP + 0.06, RAIL_Z, // hanger
  x - 0.11, BIRD_TOP + 0.06, RAIL_Z, x + 0.11, BIRD_TOP + 0.06, RAIL_Z, // shackle bar
  x - 0.11, BIRD_TOP + 0.06, RAIL_Z, x - 0.08, BIRD_TOP - 0.04, RAIL_Z, // shackle loops round the feet
  x + 0.11, BIRD_TOP + 0.06, RAIL_Z, x + 0.08, BIRD_TOP - 0.04, RAIL_Z,
];
const onRail = (x: number) => x > RAIL[0] + 0.3 && x < RAIL[1] - 0.2;

const Shackles: React.FC<{t: number}> = ({t}) => {
  const xs = Array.from({length: N_SHACKLES}, (_, i) => shackleX(i, t)).filter(onRail);
  const birds = useMemo(() => (xs.length ? merge(xs.map(birdGeo)) : null), [xs.map((x) => x.toFixed(3)).join()]);
  const hooks = new Float32Array(xs.flatMap(hookSegs));
  return (
    <>
      <InkLines segs={hooks} width={1.4} opacity={0.8} />
      {birds ? <Ink geo={birds} edges={false} tone={0.75} outline={1.4} /> : null}
    </>
  );
};

// the line runs over the bath, never into it: lowest bird point vs the tank top
const BODIES: Body[] = [
  {name: 'bath', size: [BATH_SIZE[0], BATH_SIZE[1] + 0.1, BATH_SIZE[2]], at: () => ({p: BATH})},
  ...Array.from({length: N_SHACKLES}, (_, i): Body => ({
    name: `shackle${i}`,
    size: [0.36, RAIL_Y - (BIRD_TOP - BIRD_LEN), 0.3],
    at: (t) => ({p: [shackleX(i, t), BIRD_TOP - BIRD_LEN, RAIL_Z]}),
  })),
];

// ---------- chiller room and crates ----------
const CRATE: V3 = [0.6, 0.3, 0.42];
type Crate = {x: number; y: number; z: number};
/** Crate stacks in the chiller: a drawn grid, not a count of what was seized (only the weight is given). */
export const CRATES: Crate[] = (() => {
  const out: Crate[] = [];
  for (let layer = 0; layer < 5; layer++)
    for (let r = 0; r < 6; r++) for (let c = 0; c < 7; c++) out.push({x: CHILLER[0] - 2.1 + c * 0.66, y: layer * 0.32, z: CHILLER[2] - 2.6 + r * 0.6 + (r > 2 ? 0.5 : 0)});
  return out.sort((a, b) => a.y - b.y || a.x - b.x || a.z - b.z);
})();
const crateGeo = (c: Crate) => box(CRATE[0], CRATE[1], CRATE[2], c.y, c.x, c.z);

const Chiller: React.FC<{lit: number}> = ({lit}) => {
  const g = useMemo(() => {
    const {w, d, h} = CH;
    const [cx, , cz] = CHILLER;
    const walls = merge([box(w, h, 0.08, 0, cx, cz - d / 2), box(0.08, h, d, 0, cx + w / 2, cz)]); // cutaway: no wall on the camera side
    const rim = seg([[cx - w / 2, h, cz + d / 2], [cx - w / 2, h, cz - d / 2], [cx + w / 2, h, cz - d / 2], [cx + w / 2, h, cz + d / 2], [cx - w / 2, h, cz + d / 2]]);
    const all = merge(CRATES.map(crateGeo));
    return {walls, rim, all};
  }, []);
  const n = Math.round(Math.max(0, Math.min(1, lit)) * CRATES.length);
  const litGeo = useMemo<BufferGeometry | null>(() => (n > 0 ? merge(CRATES.slice(0, n).map(crateGeo)) : null), [n]);
  return (
    <>
      <Ink geo={g.walls} tone={0.4} outline={2} width={1.2} opacity={0.85} />
      <InkLines segs={g.rim} width={2} opacity={0.8} />
      <Ink geo={g.all} tone={0.55} outline={1} width={0.7} angle={30} />
      {litGeo ? <Ink geo={litGeo} tone={0.9} outline={1.5} width={0.9} angle={30} color={AMBER} /> : null}
    </>
  );
};

// ---------- scene ----------
export type AyamState = {pose: CamPose; t: number; zap: number; lit: number};
const Scene: React.FC<AyamState> = ({pose, t, zap, lit}) => (
  <>
    <Rig pose={pose} />
    <FogRig pose={pose} />
    <Hall />
    <Line zap={zap} />
    <Shackles t={t} />
    <Chiller lit={lit} />
  </>
);

export type AyamBox = {top: number; h: number};
export const AyamCanvas: React.FC<AyamState & {box: AyamBox}> = ({box: b, ...s}) => (
  <ThreeCanvas width={1080} height={b.h} dpr={2} camera={{near: 0.2, far: 600}} style={{position: 'absolute', left: 0, top: b.top, maskImage: FADE, WebkitMaskImage: FADE}}>
    <Scene {...s} />
  </ThreeCanvas>
);
export const ayamProj = (pose: CamPose, b: AyamBox) => projector(pose, 1080, b.h, b.top);

// ---------- one take: the hall, dive to the bath, then up over the chiller ----------
export type Key = {t: number} & CamPose;
export const AYAM_KEYS: Key[] = [
  {t: 6.6, pos: [-15, 13, 19], target: [0, 0.5, 0], fov: 44}, // the whole hall: line, bath, chiller
  {t: 12.0, pos: [-11, 8, 13], target: [-1.5, 0.8, 0.5], fov: 44}, // slow push in
  {t: 14.4, pos: [-6.4, 2.6, 5.6], target: [-3.4, 1.2, 1.1], fov: 42}, // dive to the bath (2.4 s)
  {t: 22.8, pos: [-1.6, 2.8, 5.8], target: [-3.0, 1.1, 1.1], fov: 42}, // slow orbit while the needle swings and the quote reads
  {t: 25.2, pos: [-2.5, 9.5, 12.5], target: [4.6, 0.4, -0.6], fov: 44}, // up over the chiller (2.4 s)
  {t: 27.6, pos: [-4, 11, 14], target: [4.8, 0.4, -0.6], fov: 44},
];
const lerp = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const sine = (k: number) => 0.5 - 0.5 * Math.cos(Math.PI * k);
export const ayamPose = (t: number, keys: Key[] = AYAM_KEYS): CamPose => {
  const next = keys.findIndex((k) => k.t > t);
  const i = next < 0 ? keys.length - 1 : Math.max(0, next - 1);
  const a = keys[i];
  const b = keys[Math.min(i + 1, keys.length - 1)];
  const k = b.t > a.t ? sine(Math.max(0, Math.min(1, (t - a.t) / (b.t - a.t)))) : 0;
  return {pos: lerp(a.pos, b.pos, k), target: lerp(a.target, b.target, k), fov: a.fov + (b.fov - a.fov) * k};
};

assertPhysics('RADAR ayam Puchong line', BODIES, [T_LINE0, 27.6], {clearance: 0.05});
