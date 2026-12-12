import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {BufferGeometry} from 'three';
import {CamPose, Rig, V3, projector} from '../../components/three/Stage';
import {Body, assertPhysics} from '../../components/three/physics';
import {FogRig, Ink, InkLines, edgesOf} from '../inkline/Ink';
import {box, merge, profile, wheel} from '../inkline/kit/geo';
import {Shed} from '../inkline/kit/Buildings';
import {Crate, Servers} from '../radar/cip/Cip3D';
import {BRAND} from '../../lib/theme';
import {useBeat} from '../../lib/timeline';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {Ask, Chip, GroundWord, IllustrationTag, Px, Tag} from './GateLabels';

// FOKUS cip (14 Nov 2026): the one-take "dua pintu" set under C06 to C11. ILUSTRASI, our drawing of the rule, not a real site.
// Bringing AI chips IN needs no permit (open gantry, lane MASUK); export, transshipment and transit of US-origin AI chips has
// needed a permit since 14 Jul 2025 (barrier down, lane KELUAR, TRANSIT). The KLIA crate of the RADAR of 28 Okt waits at the
// barrier; a lorry of racks drives in to a rented data hall. C11 asks (does not find) whether the chips are still there: the
// racks go dashed row by row, a dashed arrow points from the hall to the exit gate, and nothing moves.
// World in metres: x < 0 LUAR NEGARA, x > 0 MALAYSIA, border at x = 0; lane MASUK at z = +3.5, lane KELUAR at z = -3.5.

const AMBER = BRAND.accent;
const PAPER = '#D8D6CF';
const CANVAS_TOP = 620;
const CANVAS_H = 880;
const FADE = 'linear-gradient(to bottom, transparent 0%, black 7%, black 90%, transparent 100%)';

const LANE_IN = 3.5;
const LANE_OUT = -3.5;
const LANE_HALF = 1.8;
const POST_OFF = 2.4; // gantry posts either side of the lane centre
const BEAM_Y = 5.0;
const SIGN: V3 = [0, 6.05, 0]; // sign plate centre above the beam (z set per lane)
const HALL = {x0: 21, x1: 30, z0: -2, z1: 9}; // open front faces +z (the camera side); lane MASUK ends at its -x wall
const ROW_Z = [6.8, 4.7, 2.6, 0.5]; // rack rows, front row (nearest the camera) first
const RACK_X = Array.from({length: 6}, (_, i) => 23.9 + i * 0.66);
const CRATE_AT: V3 = [3.3, 0.4, LANE_OUT]; // on a cargo dolly, stopped 1 m short of the barrier arm
const BARRIER_X = 0.6;
const BOOTH: V3 = [2.4, 0, -7.0]; // on the far side of the exit lane, clear of the view onto the crate
const LORRY_STOP = [15, 5]; // origins where lorry 1 (at the hall) and lorry 2 (behind it) stop
const LORRY_SIZE: V3 = [9.1, 3.1, 2.72];

// ---------- motion (story seconds from the start of C06; T9 = start of C09) ----------
/** Lorry 1: passes the gantry at 3 s, brakes from 3.5 s, stops 1.3 m short of the hall at 7 s. */
const lorry1X = (T: number): number => {
  const v = LORRY_STOP[0] / 2.25;
  if (T < 3.5) return v * (T - 3);
  if (T < 7) return v * 0.5 + v * (T - 3.5) - (0.5 * v * (T - 3.5) ** 2) / 3.5;
  return LORRY_STOP[0];
};
/** Lorry 2 (C09): passes the open gantry at 2.2 s, brakes from 2.5 s, stops behind lorry 1 at 5.5 s. */
const lorry2X = (T: number, T9: number): number => {
  const t = T - T9;
  const v = LORRY_STOP[1] / 1.8;
  if (t < 2.5) return v * (t - 2.2);
  if (t < 5.5) return v * 0.3 + v * (t - 2.5) - (0.5 * v * (t - 2.5) ** 2) / 3;
  return LORRY_STOP[1];
};

// ---------- geometry ----------
const dashes = (pts: V3[], dash: number, gap: number): Float32Array => {
  const out: number[] = [];
  pts.slice(1).forEach((b, i) => {
    const a = pts[i];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    for (let s = 0; s < len; s += dash + gap) {
      const e = Math.min(len, s + dash);
      const p = (u: number) => a.map((v, j) => v + ((b[j] - v) * u) / len);
      out.push(...p(s), ...p(e));
    }
  });
  return new Float32Array(out);
};
const line = (pts: V3[]): Float32Array => new Float32Array(pts.slice(1).flatMap((p, i) => [...pts[i], ...p]));

const groundSegs = (): {lanes: Float32Array; border: Float32Array; grid: Float32Array} => {
  const lanes: number[] = [];
  [LANE_IN - LANE_HALF, LANE_IN + LANE_HALF].forEach((z) => lanes.push(-60, 0.01, z, HALL.x0, 0.01, z));
  [LANE_OUT - LANE_HALF, LANE_OUT + LANE_HALF].forEach((z) => lanes.push(-60, 0.01, z, 14, 0.01, z));
  const grid: number[] = [];
  for (let x = -60; x <= 44; x += 4) grid.push(x, 0, -16, x, 0, 18);
  for (let z = -16; z <= 18; z += 4) grid.push(-60, 0, z, 44, 0, z);
  return {lanes: new Float32Array(lanes), border: dashes([[0, 0.02, -16], [0, 0.02, 18]], 0.7, 0.5), grid: new Float32Array(grid)};
};

const gantryGeo = (): BufferGeometry =>
  merge([
    ...[-POST_OFF, POST_OFF].map((dz) => box(0.3, BEAM_Y + 0.4, 0.3, 0, 0, dz)),
    box(0.4, 0.4, 2 * POST_OFF + 0.3, BEAM_Y),
    box(0.12, 1.1, 3.4, BEAM_Y + 0.5), // sign plate on top of the beam
  ]);

const fenceGeo = (): BufferGeometry => {
  const runs: [number, number][] = [[-0.8, 0.8], [6.2, 16], [-16, -6.2]];
  return merge(
    runs.flatMap(([a, b]) => [
      box(0.06, 0.06, b - a, 0.95, 0, (a + b) / 2),
      box(0.06, 0.06, b - a, 0.5, 0, (a + b) / 2),
      ...Array.from({length: Math.round((b - a) / 1.6) + 1}, (_, i) => box(0.08, 1.0, 0.08, 0, 0, a + ((b - a) * i) / Math.round((b - a) / 1.6))),
    ]),
  );
};

const cabinet = (x: number, y: number, z: number): BufferGeometry => box(0.6, 2.0, 1.0, y, x, z);
const lightOf = (x: number, y: number, z: number): BufferGeometry => box(0.22, 0.05, 0.02, y + 1.7, x - 0.1, z + 0.51);

const flatLorryGeo = () => ({
  cab: profile([[3.0, 0.6], [5.1, 0.6], [5.2, 1.9], [4.9, 2.95], [3.0, 2.95]], 2.4),
  chassis: box(8.4, 0.3, 1.6, 0.6, 0.6),
  deck: merge([box(6.6, 0.15, 2.5, 0.95, -0.6), box(0.1, 1.5, 2.5, 1.1, 2.75)]),
  window: box(0.55, 0.8, 2.44, 1.95, 4.6),
  racks: merge([-3.2, -1.9, -0.6, 0.7].flatMap((x) => [-0.58, 0.58].map((z) => cabinet(x, 1.1, z)))),
  straps: merge([-2.55, -1.25, 0.05].map((x) => box(0.05, 2.04, 2.36, 1.08, x))),
  wheel: wheel(0.5, 0.32),
});

// ---------- parts ----------
const FlatLorry: React.FC<{x: number; g: ReturnType<typeof flatLorryGeo>}> = ({x, g}) => (
  <group position={[x, 0, LANE_IN]}>
    <Ink geo={g.chassis} tone={0.2} outline={0} />
    <Ink geo={g.deck} tone={0.45} outline={2} width={1.2} />
    <Ink geo={g.cab} tone={0.55} outline={2.5} />
    <Ink geo={g.window} tone={0} width={1.6} />
    <Ink geo={g.racks} tone={0.5} outline={1.6} width={1.1} />
    <Ink geo={g.straps} tone={0} width={1} opacity={0.6} />
    {[-3.0, -1.8, 4.1].flatMap((wx) => [-1.2, 1.2].map((dz) => <Ink key={`${wx}${dz}`} geo={g.wheel} pos={[wx, 0.5, dz]} tone={0.15} edges={false} outline={2} />))}
  </group>
);

type Row = {body: BufferGeometry; segs: Float32Array; lights: BufferGeometry};
/** One rack row: solid ink with lit lights, crossfading to a dashed outline with the light off (k = 0..1). */
const RackRow: React.FC<{row: Row; k: number}> = ({row, k}) => (
  <>
    <Ink geo={row.body} tone={0.5 * (1 - k)} edges={false} outline={0} />
    {k < 1 ? <InkLines segs={row.segs} width={1.3} opacity={1 - k} /> : null}
    {k > 0 ? <InkLines segs={row.segs} width={1.6} opacity={0.9 * k} dash={0.14} /> : null}
    {k < 1 ? <Ink geo={row.lights} edges={false} tone={1} outline={1.4} color={AMBER} opacity={1 - k} /> : null}
  </>
);

export type GateState = {pose: CamPose; T: number; T9: number; rows: number[]; arrow: number};

const Scene: React.FC<GateState> = ({pose, T, T9, rows, arrow}) => {
  const g = useMemo(() => {
    const ground = groundSegs();
    const rowGeo = ROW_Z.map((z): Row => {
      const body = merge(RACK_X.map((x) => cabinet(x, 0, z)));
      return {body, segs: edgesOf(body), lights: merge(RACK_X.map((x) => lightOf(x, 0, z)))};
    });
    const arm = Array.from({length: 7}, (_, i) => box(0.12, 0.12, 0.55, 0.95, 0, -1.75 - 0.275 - i * 0.55));
    const dollyWheels = merge([-1.3, 1.3].flatMap((x) => [-0.5, 0.5].map((z) => wheel(0.14, 0.1).translate(x, 0.14, z))));
    return {
      ...ground,
      gantry: gantryGeo(),
      fence: fenceGeo(),
      armA: merge(arm.filter((_, i) => i % 2 === 0)),
      armP: merge(arm.filter((_, i) => i % 2 === 1)),
      armPost: box(0.45, 1.15, 0.45),
      booth: merge([box(1.4, 2.4, 1.2, 0), box(1.7, 0.12, 1.5, 2.4)]),
      boothWin: box(1.42, 0.7, 0.8, 1.2),
      dolly: merge([box(3.4, 0.12, 1.4, 0.28), dollyWheels]),
      lorry: flatLorryGeo(),
      rows: rowGeo,
      arrow: dashes([[HALL.x0 - 0.4, 0.04, -0.6], [16, 0.04, LANE_OUT], [6.4, 0.04, LANE_OUT]], 0.5, 0.35),
      head: line([[7.3, 0.04, LANE_OUT - 0.7], [6.3, 0.04, LANE_OUT], [7.3, 0.04, LANE_OUT + 0.7]]),
    };
  }, []);
  return (
    <>
      <Rig pose={pose} />
      <FogRig pose={pose} />
      <InkLines segs={g.grid} width={1} opacity={0.16} />
      <InkLines segs={g.lanes} width={1.6} opacity={0.6} />
      <InkLines segs={g.border} width={2.4} opacity={0.85} color={PAPER} />
      <Ink geo={g.fence} tone={0.3} width={1} opacity={0.7} />
      {/* lane MASUK: open gantry, no arm */}
      <Ink geo={g.gantry} pos={[0, 0, LANE_IN]} tone={0.55} outline={2.4} width={1.3} />
      {/* lane KELUAR, TRANSIT: gantry, barrier arm down across the lane, booth */}
      <Ink geo={g.gantry} pos={[0, 0, LANE_OUT]} tone={0.55} outline={2.4} width={1.3} />
      <Ink geo={g.armPost} pos={[BARRIER_X, 0, -1.45]} tone={0.55} outline={2} />
      <Ink geo={g.armA} pos={[BARRIER_X, 0, 0]} tone={1} outline={1.6} width={1} color={AMBER} />
      <Ink geo={g.armP} pos={[BARRIER_X, 0, 0]} tone={0.9} outline={1.6} width={1} />
      <Ink geo={g.booth} pos={BOOTH} tone={0.45} outline={2} width={1.1} />
      <Ink geo={g.boothWin} pos={BOOTH} tone={0} width={1.2} />
      {/* the KLIA crate of 28 Okt, cut open: 30 servers, one amber light each */}
      <Ink geo={g.dolly} pos={[CRATE_AT[0], 0, CRATE_AT[2]]} tone={0.35} outline={1.6} width={1} />
      <group position={CRATE_AT}>
        <Servers k={1} />
        <Crate sweep={1} />
      </group>
      {/* the rented data hall: lane MASUK ends at its side wall; open front towards the camera, rim only so the racks show from above */}
      <group position={[(HALL.x0 + HALL.x1) / 2, 0, (HALL.z0 + HALL.z1) / 2]} >
        <Shed w={HALL.x1 - HALL.x0} d={HALL.z1 - HALL.z0} wall={3.4} roof="rim" front="open" />
      </group>
      {g.rows.map((r, i) => (
        <RackRow key={i} row={r} k={rows[i]} />
      ))}
      <FlatLorry x={lorry1X(T)} g={g.lorry} />
      <FlatLorry x={lorry2X(T, T9)} g={g.lorry} />
      {arrow > 0 ? <InkLines segs={g.arrow} width={3} color={PAPER} draw={arrow} fog={false} /> : null}
      {arrow > 0.98 ? <InkLines segs={g.head} width={3} color={PAPER} fog={false} /> : null}
    </>
  );
};

// ---------- physics: lorries keep the lane, clear the posts, stop short of the hall and of each other ----------
const STATIC: Body[] = [
  ...[LANE_IN, LANE_OUT].flatMap((lz) => [-POST_OFF, POST_OFF].map((dz, i): Body => ({name: `post ${lz > 0 ? 'MASUK' : 'KELUAR'} ${i}`, size: [0.3, BEAM_Y + 0.4, 0.3], at: () => ({p: [0, 0, lz + dz]})}))),
  {name: 'fence', size: [0.1, 1.0, 1.6], at: () => ({p: [0, 0, 0]})},
  {name: 'booth', size: [1.4, 2.5, 1.2], at: () => ({p: BOOTH})},
  {name: 'barrier', size: [0.45, 1.15, 4.3], at: () => ({p: [BARRIER_X, 0, -3.65]})},
  {name: 'crate', size: [3.4, 2.5, 1.4], at: () => ({p: CRATE_AT.map((v, i) => (i === 1 ? 0 : v)) as V3})},
  {name: 'hall', size: [HALL.x1 - HALL.x0, 3.4, HALL.z1 - HALL.z0], at: () => ({p: [(HALL.x0 + HALL.x1) / 2, 0, (HALL.z0 + HALL.z1) / 2]})},
];
const staticPairs = STATIC.flatMap((a, i) => STATIC.slice(i + 1).map((b): [string, string] => [a.name, b.name]));
const lorryBody = (name: string, x: (T: number) => number): Body => ({name, size: LORRY_SIZE, centre: [0.65, LORRY_SIZE[1] / 2, 0], ground: () => 0, at: (T) => ({p: [x(T), 0, LANE_IN]})});

// ---------- camera: one take, keyed to line starts, every move at least 2.4 s, sine eased ----------
type Key = {line: string; t: number} & CamPose;
const KEYS: Key[] = [
  {line: 'C06', t: -0.5, pos: [12, 2.2, 20], target: [-4, 2.8, 3.5], fov: 42}, // low 3/4 on the MASUK gate, lorry coming in
  {line: 'C06', t: 2.6, pos: [10, 2.8, 20], target: [2, 2.6, 3.5], fov: 42}, // lorry under the open gantry
  {line: 'C06', t: 6.6, pos: [22, 8, 32], target: [19, 1.5, 3], fov: 46}, // tracking it to the hall
  {line: 'C07', t: 0.4, pos: [21.5, 8.3, 32.5], target: [18.5, 1.5, 2.8], fov: 46},
  {line: 'C08', t: 0, pos: [18, 9.5, 34], target: [15, 1.5, 2], fov: 46}, // slow drift behind the document card
  {line: 'C08', t: 3.2, pos: [10.5, 3.4, 3.0], target: [2.6, 1.2, LANE_OUT], fov: 42}, // across to the crate at the barrier
  {line: 'C09', t: 0, pos: [9.5, 3.2, 2.2], target: [2.4, 1.2, LANE_OUT], fov: 42},
  {line: 'C09', t: 3.0, pos: [24, 13, 4], target: [2, 0, 0], fov: 42}, // crane up: both gates in one frame
  {line: 'C10', t: 0, pos: [25, 14, 5], target: [3, 0, 0], fov: 42},
  {line: 'C11', t: 0, pos: [36, 16, 13], target: [25.5, 0, 3], fov: 42}, // slow push round to above the hall
  {line: 'C11', t: 3.2, pos: [35, 17, 12], target: [25.5, 0, 3.2], fov: 42}, // looking down into the racks
  {line: 'C11', t: 8.6, pos: [50, 38, 10], target: [18, -2, 2], fov: 44}, // pull back: the arrow reaches the exit gate
];
const sine = (k: number) => 0.5 - 0.5 * Math.cos(Math.PI * k);
const mix = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const poseAt = (T: number, keys: (CamPose & {T: number})[]): CamPose => {
  const n = keys.findIndex((k) => k.T > T);
  const i = n < 0 ? keys.length - 1 : Math.max(0, n - 1);
  const a = keys[i];
  const b = keys[Math.min(i + 1, keys.length - 1)];
  const k = b.T > a.T ? sine(Math.max(0, Math.min(1, (T - a.T) / (b.T - a.T)))) : 0;
  return {pos: mix(a.pos, b.pos, k), target: mix(a.target, b.target, k), fov: a.fov + (b.fov - a.fov) * k};
};

const ROW_STEPS = [1.4, 1.9, 2.4, 2.9];

export const GateStage: React.FC = () => {
  const {frame, fps, at, end} = useBeat();
  const L = (id: string) => (at(id) - at('C06')) / fps;
  const T = (frame - at('C06')) / fps;
  const E = (end('C11') - at('C06')) / fps;
  const k = prog(T, 0, 0.35) * (1 - prog(T, E - 0.4, E)); // in behind the chapter wipe, fully gone before C12 starts (one scene at a time)
  const L7 = L('C07');
  const L8 = L('C08');
  const T9 = L('C09');
  const L10 = L('C10');
  const L11 = L('C11');
  const keys = useMemo(() => KEYS.map((q) => ({...q, T: L(q.line) + q.t})), [at('C06')]); // eslint-disable-line react-hooks/exhaustive-deps
  assertPhysics('cipfokus dua pintu', [...STATIC, lorryBody('lorry 1', lorry1X), lorryBody('lorry 2', (t) => lorry2X(t, T9))], [-0.5, E + 0.5], {contacts: staticPairs});
  if (k <= 0) return null;

  const pose = poseAt(T, keys);
  const P = projector(pose, 1080, CANVAS_H, CANVAS_TOP);
  const pt = (p: V3): Px => P(p);
  const life = (a: number, b: number) => prog(T, a, a + 0.4, ARRIVE) * (1 - prog(T, b - 0.3, b, LEAVE));
  const rows = ROW_STEPS.map((s) => prog(T, L11 + s, L11 + s + 0.3));
  const arrow = prog(T, L11 + 3.2, L11 + 5.6);
  const signIn = pt([SIGN[0], SIGN[1] + 0.5, LANE_IN]);
  const signOut = pt([SIGN[0], SIGN[1] + 0.5, LANE_OUT]);
  const x1 = lorry1X(T);

  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <ThreeCanvas width={1080} height={CANVAS_H} dpr={2} camera={{near: 0.2, far: 400}} style={{position: 'absolute', left: 0, top: CANVAS_TOP, maskImage: FADE, WebkitMaskImage: FADE}}>
        <Scene pose={pose} T={T} T9={T9} rows={rows} arrow={arrow} />
      </ThreeCanvas>
      {/* C06: the way in */}
      <GroundWord at={pt([-4, 0, 7])} k={life(0.6, L7)} text="LUAR NEGARA" />
      <GroundWord at={pt([3.5, 0, 7])} k={life(0.6, L7)} text="MALAYSIA" />
      <Tag at={signIn} dy={-30} w={330} k={life(0.3, L7)} big="MASUK" small="TAK PERLU PERMIT" sign />
      <Tag at={pt([x1 - 0.6, 3.2, LANE_IN])} dy={-40} w={520} k={life(1.0, L7)} big="SERVER DAN CIP AI SPEEDMATRIX" />
      <Tag at={pt([HALL.x0 + 2, 3.4, HALL.z0])} dx={60} dy={-130} w={560} k={life(4.6, L7)} big="PUSAT DATA DI MALAYSIA" small="RUANG SEWA" />
      {/* C08: the way out, and the crate stopped at it */}
      <Tag at={signOut} dy={-30} w={560} k={life(L8 + 2.6, T9)} big="KELUAR, TRANSIT" small="PERMIT WAJIB SEJAK 14 JUL 2025" sign />
      <Tag at={pt([CRATE_AT[0] + 0.6, 2.4, CRATE_AT[2]])} dy={-40} w={520} k={life(L8 + 3.4, T9)} big="KASTAM KLIA, DISITA 15 OKT" small="hampir RM49.5 juta" />
      <Chip left={64} top={1290} w={840} k={life(L8 + 5.5, T9)} mono="SETAKAT INI, TIADA KENYATAAN RASMI YANG KAITKAN KES KLIA DENGAN MEGASPEED" />
      {/* C09: both gates in one frame */}
      <Tag at={signIn} dx={-110} dy={-30} w={330} k={life(T9 + 2.4, L10)} big="MASUK" small="TAK PERLU PERMIT" sign />
      <Tag at={signOut} dx={80} dy={-30} w={560} k={life(T9 + 2.4, L10)} big="KELUAR, TRANSIT" small="PERMIT WAJIB SEJAK 14 JUL 2025" sign />
      {/* C11: the question over the racks */}
      {ROW_Z.map((z, i) => (
        <Ask key={z} at={pt([RACK_X[5] + 0.9, 2.3, z])} k={prog(T, L11 + ROW_STEPS[i], L11 + ROW_STEPS[i] + 0.4, ARRIVE)} />
      ))}
      <Chip left={64} top={1272} w={840} bigSize={32} k={life(L11 + 4.0, E + 0.5)} big="MASIH DI SINI, ATAU SUDAH DIEKSPORT SEMULA?" small="MITI DAN KASTAM SEDANG SEMAK" />
      <IllustrationTag k={1} />
    </div>
  );
};
