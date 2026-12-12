// Ink-line 3D takes for the PAKSI RADAR bas shorts (Dis 2026). Both are ILUSTRASI: what the reports do not say is not drawn.
//   PERAK: express bus believed to have skidded and overturned into the drain beside the PLUS (KM201, northbound, 3.20 am).
//          Which side it lies on is NOT reported; no skid marks (nobody reported a braking path); nobody inside is drawn.
//   JOHOR: coaster bus and sand trailer collided near GP Mall, Gelang Patah (7.25 pm). Directions and angle NOT reported:
//          the pair stands at an ambiguous ~25 degree corner contact, never head-on or side-on.
// Perak world (m): north = -z, road x -3.5..3.5 (two lanes, dashed line at x 0), paved shoulder x 3.5..6.0, drain 6.0..9.4 (1 m deep).
// Johor world (m): road along x, median z -0.6..0.6, near carriageway z 0.6..7.4.
import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {SphereGeometry} from 'three';
import {CamPose, Rig, V3} from '../../../components/three/Stage';
import {Body, assertPhysics} from '../../../components/three/physics';
import {Box, LabelSample, TakeKey, assertCamera, assertLabels, poseAt, takeStamp} from '../../../components/three/takeRules';
import {FogRig, Ink, InkLines} from '../../inkline/Ink';
import {box, cyl, merge, plan, profile, wheel} from '../../inkline/kit/geo';
import {Bus} from '../../inkline/kit/Vehicles';
import {OilPalm} from '../../inkline/kit/Buildings';
import {PAPER, Painted, Pool, STRUCT, useInkFonts} from '../../inkline/kit/SetKit';
import {C} from '../../../lib/theme';
import {MONO, SANS} from '../../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../../lib/motion';
import {AMBER} from '../ui';

const LBL = '#A9A8A2';
const EDGE = '#3A3A37';
export const CANVAS_TOP = 330;
export const CANVAS_H = 640;
const FADE = 'linear-gradient(to bottom, transparent 0%, black 7%, black 92%, transparent 100%)';

export type CrashChip = {text: string; src: string; from: number; to: number; amber?: boolean};
export const PERAK_LEN = 12.5;
export const JOHOR_LEN = 11.5;

const CHIP: Box = {left: 112, top: 978, w: 856, h: 140};
// Large readable ILUSTRASI tag, on screen the whole take (editorial review 3 Dis 2026).
const ILL: Box = {left: 50, top: CANVAS_TOP + 10, w: 780, h: 52};
const ILL_TEXT = {perak: 'ILUSTRASI. KEDUDUKAN SEBENAR BAS TIDAK DINYATAKAN', johor: 'ILUSTRASI. ARAH KENDERAAN TIDAK DINYATAKAN'};
const life = (T: number, a: number, b: number) => prog(T, a, a + 0.35, ARRIVE) * (1 - prog(T, b - 0.3, b, LEAVE));
const NIGHT_BLUE = '#8FB0C8';
const SODIUM = '#E8B66A';

/** Closed polyline as line segments. */
const loop = (pts: [number, number, number][]): Float32Array => {
  const out: number[] = [];
  pts.forEach((p, i) => out.push(...p, ...pts[(i + 1) % pts.length]));
  return new Float32Array(out);
};
const dashes = (fixed: number, axis: 'x' | 'z', a: number, b: number, dash: number, gap: number, y = 0.03): Float32Array => {
  const out: number[] = [];
  for (let s = a; s < b; s += dash + gap) {
    const e = Math.min(b, s + dash);
    out.push(...(axis === 'z' ? [fixed, y, s, fixed, y, e] : [s, y, fixed, e, y, fixed]));
  }
  return new Float32Array(out);
};
const solid = (fixed: number, axis: 'x' | 'z', a: number, b: number, y = 0.03) => dashes(fixed, axis, a, b, b - a, 0, y);

// =====================================================================================================================
// PERAK
// =====================================================================================================================
const TILT = (14 * Math.PI) / 180; // lying bus tilt about its long axis (roll = 90 - 14 = 76 deg): tyres on the shoulder lip, far corner on the drain slope
const BUS_Z = -4; // bus centre along the road (z -10..2)
const BUS_G: V3 = [6.181, 1.346, BUS_Z]; // origin: tyre face on the near lip (6.0, 0), far body corner on the far slope (8.98, -0.64)
const POST: V3 = [5.7, 0, 14];
const PERAK_BODIES: Body[] = [
  {name: 'bas', size: [12, 3.3, 3.4], at: () => ({p: [7.9, -0.8, BUS_Z], yaw: Math.PI / 2})},
  {name: 'tiang KM', size: [0.3, 2.8, 0.3], at: () => ({p: POST})},
];
const PERAK_KEYS: TakeKey[] = [
  {T: 0, pos: [-3, 12, 27], target: [5, 0, -4], fov: 38, name: 'wide'},
  {T: 2.6, pos: [-2, 6.5, 20], target: [5.5, 0.8, -2], fov: 37, name: 'arc'},
  {T: 5.0, pos: [2.2, 2.6, 8], target: [6.5, 1.0, -2], fov: 36, name: 'past KM'},
  {T: 7.4, pos: [-0.5, 2.8, 7.0], target: [7.0, 0.8, -3], fov: 40, name: 'low close'},
  {T: 9.8, pos: [-0.8, 2.6, 0.5], target: [7.4, 0.7, -6], fov: 40, name: 'low close end'},
  {T: 12.5, pos: [-5, 11, 18], target: [6, 0, -4], fov: 40, name: 'rise wide'},
];
// ground cross-section (x, y), extruded along z: road/shoulder at 0, drain x 6.0 -> 9.4
const perakGeo = () => {
  const ground = profile([[-10, -1.4], [-10, 0], [6.0, 0], [6.5, -1], [8.7, -1], [9.4, 0], [30, 0], [30, -1.4]], 100);
  const slab = (x0: number, x1: number) => box(x1 - x0, 0.02, 100, 0, (x0 + x1) / 2, 0);
  const arrow = plan([[-0.2, 21.8], [-0.2, 19.2], [-0.6, 19.2], [0, 17.4], [0.6, 19.2], [0.2, 19.2], [0.2, 21.8]].map(([x, z]) => [x - 1.75, z] as [number, number]), 0.02);
  return {
    ground,
    road: slab(-3.5, 3.5),
    shoulder: slab(3.5, 6.0),
    barrier: box(0.4, 0.8, 100, 0, -4.3, 0),
    post: cyl(0.1, 2.8, 0, POST[0], POST[2], 10),
    arrow,
    lane: dashes(0, 'z', -48, 46, 3, 6),
    edgeL: solid(-3.3, 'z', -48, 46),
    edgeR: solid(3.3, 'z', -48, 46),
    ring: loop([[4.9, 0.05, 3.6], [10.2, 0.05, 3.6], [10.2, 0.05, -11.6], [4.9, 0.05, -11.6]]),
  };
};
const PALMS: V3[] = [-36, -30, -24, -18, -12, -6, 0, 6, 12, 18, 24].flatMap((z, i): V3[] => [[13 + (i % 3) * 0.6, 0, z], [19, 0, z + 3]]);

const PerakScene: React.FC<{pose: CamPose; T: number}> = ({pose, T}) => {
  const ready = useInkFonts();
  const g = useMemo(perakGeo, []);
  const ring = prog(T, 6.4, 8.0);
  return (
    <>
      <Rig pose={pose} />
      <FogRig pose={pose} />
      <Ink geo={g.ground} tone={0.1} edges={false} />
      <Ink geo={g.road} tone={0.2} edges={false} outline={0} />
      <Ink geo={g.shoulder} tone={0.16} edges={false} outline={0} />
      <Pool pos={[2.5, 0.04, 6]} size={[20, 44]} color={NIGHT_BLUE} light opacity={0.07} />
      <Pool pos={[6, 0.04, 14]} size={[8, 8]} color={NIGHT_BLUE} light opacity={0.1} />
      <Ink geo={g.barrier} {...STRUCT} tone={0.3} />
      <InkLines segs={g.lane} width={3} color={PAPER} opacity={0.75} />
      <InkLines segs={g.edgeL} width={3} color={PAPER} opacity={0.75} />
      <InkLines segs={g.edgeR} width={3} color={PAPER} opacity={0.75} />
      <Ink geo={g.arrow} tone={0.55} outline={0} color={PAPER} edges={false} />
      <Painted w={3.4} h={0.8} pos={[-1.75, 0.04, 24.5]} rot={[-Math.PI / 2, 0, 0]} ready={ready} rows={[{text: 'ARAH UTARA', size: 0.5, y: 0.4, color: PAPER, track: 0.03}]} />
      {/* KM post */}
      <Ink geo={g.post} {...STRUCT} />
      <Painted w={2.1} h={1.05} pos={[POST[0] - 0.05, 2.0, POST[2] + 0.14]} rot={[0, -0.35, 0]} ready={ready} bg={PAPER} rows={[{text: 'KM 201', size: 0.62, y: 0.54, color: '#141412', track: 0.02}]} />
      {/* palm estate beyond the drain */}
      {PALMS.map((p, i) => (
        <group key={i} position={p} scale={0.9 + ((i * 5) % 4) * 0.05}>
          <OilPalm color={STRUCT.color} />
        </group>
      ))}
      {/* the bus on its side: yaw to the road, roll 90 deg onto its side, then tilt about the long axis to rest on lip and slope */}
      <group position={BUS_G} rotation={[0, 0, -TILT]}>
        <group rotation={[0, Math.PI / 2, 0]}>
          <group rotation={[Math.PI / 2, 0, 0]}>
            <Bus color={PAPER} />
          </group>
        </group>
      </group>
      {/* thin low ground ring marks the area, whole bus, no spot */}
      <InkLines segs={g.ring} width={2} color={AMBER} opacity={0.5 * ring} draw={ring} />
    </>
  );
};

// =====================================================================================================================
// JOHOR
// =====================================================================================================================
const TRAILER_AT: V3 = [0, 0, 5.4];
const TRAILER_YAW = Math.PI;
const BUS2_AT: V3 = [-8.99, 0, 3.32]; // front-left corner meets the cab's front-right corner, found by sliding the bus in until the boxes touch
const BUS2_YAW = -0.44; // ~25 deg off the trailer's line
const POLES: V3[] = [[-9, 0, 0], [4.5, 0, 0]];
const JOHOR_BODIES: Body[] = [
  {name: 'treler', size: [12.4, 3.1, 2.5], centre: [-0.8, 1.55, 0], at: () => ({p: TRAILER_AT, yaw: TRAILER_YAW})},
  {name: 'bas coaster', size: [7.2, 2.9, 2.3], at: () => ({p: BUS2_AT, yaw: BUS2_YAW})},
  ...POLES.map((p, i): Body => ({name: `tiang ${i + 1}`, size: [0.3, 7.5, 0.3], at: () => ({p})})),
];
const JOHOR_CONTACTS: [string, string][] = [['treler', 'bas coaster']];
const JOHOR_KEYS: TakeKey[] = [
  {T: 0, pos: [-4, 15, 22], target: [-5.5, 0.5, 4.2], fov: 40, name: 'wide'},
  {T: 2.4, pos: [-18, 7, 15], target: [-5.5, 0.8, 4.2], fov: 38, name: 'orbit 1'},
  {T: 4.8, pos: [-15, 5.5, -4], target: [-5.5, 0.9, 4.2], fov: 36, name: 'orbit 2'},
  {T: 7.2, via: [-21, 5.5, 6], pos: [-8.6, 3.6, 12.0], target: [-6.4, 1.6, 5.4], fov: 32, name: 'push cab'},
  {T: 9.1, pos: [-8.9, 3.7, 12.3], target: [-6.4, 1.6, 5.4], fov: 31, name: 'hold cab'},
  {T: 11.5, pos: [-12, 10, 20], target: [-5.5, 0.6, 4.2], fov: 42, name: 'pull back'},
];

const COASTER = {l: 7.2, w: 2.3};
const johorGeo = () => {
  const sand = new SphereGeometry(1, 22, 12).scale(4.4, 0.8, 1.05).translate(-2.3, 2.1, 0);
  return {
    asphalt: box(110, 0.04, 14.8, -0.04, 0, 0),
    pave: merge([box(110, 0.15, 4, 0, 0, 9.4), box(110, 0.15, 4, 0, 0, -9.4)]),
    median: box(110, 0.15, 1.2, 0, 0, 0),
    laneN: dashes(4.0, 'x', -52, 52, 3, 6),
    laneS: dashes(-4.0, 'x', -52, 52, 3, 6),
    edgeN: solid(7.2, 'x', -52, 52),
    edgeS: solid(-7.2, 'x', -52, 52),
    // coaster bus (local x forward, 7.2 x 2.3 x 2.8)
    cBody: profile([[-3.5, 0.4], [3.4, 0.4], [3.6, 1.0], [3.6, 2.6], [3.3, 2.8], [-3.5, 2.8]], COASTER.w),
    cWin: box(5.6, 0.9, 2.33, 1.5, -0.2, 0),
    cScreen: box(0.05, 1.0, 2.0, 1.6, 3.58),
    cDoor: box(0.9, 2.0, 0.05, 0.6, 1.7, -1.17),
    cWheel: wheel(0.45, 0.28),
    // trailer: tractor cab + tipper with a sand heap
    tChassis: box(12.4, 0.3, 1.6, 0.6, -0.8),
    tCab: profile([[2.8, 0.6], [5.2, 0.6], [5.4, 1.9], [5.1, 3.0], [2.8, 3.0]], 2.4),
    tWin: box(0.55, 0.8, 2.44, 1.95, 4.8),
    tBed: box(9.4, 1.2, 2.4, 0.9, -2.3),
    sand,
    tWheel: wheel(0.5, 0.32),
    pole: cyl(0.12, 7.5, 0, 0, 0, 10),
    arm: box(0.12, 0.12, 3.2, 7.4, 0, 1.5),
    lamp: box(0.7, 0.14, 0.4, 7.25, 0, 3.1),
    // amber outline of the driver's side: windscreen right half and the right front side window
    amber: new Float32Array([
      ...loop([[3.64, 1.25, 0.08], [3.64, 2.55, 0.08], [3.64, 2.55, 1.05], [3.64, 1.25, 1.05]]),
      ...loop([[1.9, 1.5, 1.19], [1.9, 2.4, 1.19], [3.4, 2.4, 1.19], [3.4, 1.5, 1.19]]),
    ]),
  };
};
const J_TONE = (color: string) => ({tone: 0.55, outline: 2.5, color});

const JohorScene: React.FC<{pose: CamPose; T: number}> = ({pose, T}) => {
  const g = useMemo(johorGeo, []);
  const amber = prog(T, 6.4, 8.0);
  return (
    <>
      <Rig pose={pose} />
      <FogRig pose={pose} />
      <Ink geo={g.asphalt} tone={0.13} edges={false} />
      <Ink geo={g.pave} tone={0.2} outline={1} edges={false} />
      <Ink geo={g.median} tone={0.24} outline={1.2} edges={false} />
      <InkLines segs={g.laneN} width={3} color={PAPER} opacity={0.7} />
      <InkLines segs={g.laneS} width={3} color={PAPER} opacity={0.7} />
      <InkLines segs={g.edgeN} width={3} color={PAPER} opacity={0.7} />
      <InkLines segs={g.edgeS} width={3} color={PAPER} opacity={0.7} />
      {POLES.map((p, i) => (
        <group key={i} position={p}>
          <Ink geo={g.pole} {...STRUCT} />
          <Ink geo={g.arm} {...STRUCT} />
          <Ink geo={g.lamp} tone={0.9} outline={1.4} width={1} color={SODIUM} />
          <Pool pos={[0, 0.06, 3.2]} size={[17, 11]} color={SODIUM} light opacity={0.15} />
        </group>
      ))}
      {/* coaster bus */}
      <group position={BUS2_AT} rotation={[0, BUS2_YAW, 0]}>
        <Ink geo={g.cBody} {...J_TONE(PAPER)} />
        <Ink geo={g.cWin} tone={0} width={1.6} color={PAPER} />
        <Ink geo={g.cScreen} tone={0} width={1.6} color={PAPER} />
        <Ink geo={g.cDoor} tone={0} width={1.6} color={PAPER} />
        {[-2.2, 2.4].flatMap((x) => [-1.05, 1.05].map((z) => <Ink key={`${x}${z}`} geo={g.cWheel} pos={[x, 0.45, z]} tone={0.15} edges={false} outline={2} color={PAPER} />))}
        <InkLines segs={g.amber} width={4} color={AMBER} opacity={amber} draw={amber} />
      </group>
      {/* sand trailer */}
      <group position={TRAILER_AT} rotation={[0, TRAILER_YAW, 0]}>
        <Ink geo={g.tChassis} tone={0.2} outline={0} color={STRUCT.color} />
        <Ink geo={g.tBed} {...J_TONE(STRUCT.color)} />
        <Ink geo={g.sand} tone={0.8} outline={1.6} width={1} color={PAPER} edges={false} />
        <Ink geo={g.tCab} {...J_TONE(STRUCT.color)} />
        <Ink geo={g.tWin} tone={0} width={1.6} color={STRUCT.color} />
        {[-5.6, -4.4, -3.2, 0.2, 4.2].flatMap((x) => [-1.2, 1.2].map((z) => <Ink key={`${x}${z}`} geo={g.tWheel} pos={[x, 0.5, z]} tone={0.15} edges={false} outline={2} color={STRUCT.color} />))}
      </group>
    </>
  );
};

// =====================================================================================================================
// stage
// =====================================================================================================================
type Which = 'perak' | 'johor';
const CFG = {
  perak: {id: 'bas2-perak', len: PERAK_LEN, keys: PERAK_KEYS, bodies: PERAK_BODIES, contacts: [] as [string, string][], Scene: PerakScene},
  johor: {id: 'bas2-johor', len: JOHOR_LEN, keys: JOHOR_KEYS, bodies: JOHOR_BODIES, contacts: JOHOR_CONTACTS, Scene: JohorScene},
};

const ChipBox: React.FC<{c: CrashChip; k: number}> = ({c, k}) =>
  k <= 0 ? null : (
    <div style={{position: 'absolute', left: CHIP.left, top: CHIP.top, width: CHIP.w, opacity: k, transform: `translateY(${(1 - k) * 10}px)`}}>
      <div style={{boxSizing: 'border-box', height: CHIP.h, background: 'rgba(5,5,5,0.9)', border: `2px solid ${c.amber ? AMBER : EDGE}`, padding: '10px 20px'}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, lineHeight: 1.12, color: c.amber ? AMBER : C.ink}}>{c.text}</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, lineHeight: 1.2, color: LBL, marginTop: 6}}>{c.src}</div>
      </div>
    </div>
  );

const Stage: React.FC<{which: Which; T: number; k: number; chips: CrashChip[]}> = ({which, T, k, chips}) => {
  const cfg = CFG[which];
  const span: [number, number] = [0, cfg.len];
  assertPhysics(cfg.id, cfg.bodies, span, {contacts: cfg.contacts});
  assertCamera(cfg.id, cfg.keys, cfg.bodies, span);
  const sample = (t: number): LabelSample => ({
    tags: [],
    chips: [...chips.filter((c) => life(t, c.from, c.to) > 0.5).map((c) => ({id: c.text.slice(0, 12), box: CHIP})), {id: 'ill', box: ILL}],
    plates: [],
  });
  assertLabels(cfg.id, `${takeStamp(cfg.keys)}|${chips.map((c) => `${c.from}-${c.to}`).join()}`, span, sample);
  if (k <= 0) return null;
  const pose = poseAt(T, cfg.keys);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <ThreeCanvas width={1080} height={CANVAS_H} dpr={2} camera={{near: 0.2, far: 300}} style={{position: 'absolute', left: 0, top: CANVAS_TOP, maskImage: FADE, WebkitMaskImage: FADE}}>
        <cfg.Scene pose={pose} T={T} />
      </ThreeCanvas>
      {chips.map((c) => (
        <ChipBox key={c.text} c={c} k={life(T, c.from, c.to)} />
      ))}
      <div style={{position: 'absolute', left: ILL.left, top: ILL.top, width: ILL.w, height: ILL.h, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(5,5,5,0.9)', border: `2px solid ${EDGE}`, fontFamily: MONO, fontWeight: 600, fontSize: 24, letterSpacing: 0, color: C.ink, whiteSpace: 'nowrap'}}>
        {ILL_TEXT[which]}
      </div>
    </div>
  );
};

/** One take. `T` = seconds since the take started; `k` = beat opacity. */
export const PerakStage: React.FC<{T: number; k: number; chips: CrashChip[]}> = (p) => <Stage which="perak" {...p} />;
export const JohorStage: React.FC<{T: number; k: number; chips: CrashChip[]}> = (p) => <Stage which="johor" {...p} />;

/** Full-canvas cover plate (1080x1920). */
const COVER = {
  perak: [{T: 0, pos: [-1.2, 3.6, 17], target: [7.4, 0.5, -3], fov: 46}] as TakeKey[],
  johor: [{T: 0, pos: [-14, 5.2, 16], target: [-5.6, 1.4, 4.6], fov: 46}] as TakeKey[],
};
export const CrashStill: React.FC<{which: 'perak' | 'johor'; T: number}> = ({which, T}) => {
  const S = CFG[which].Scene;
  return (
    <div style={{position: 'absolute', inset: 0, background: C.bg}}>
      <ThreeCanvas width={1080} height={1920} dpr={2} camera={{near: 0.2, far: 300}} style={{position: 'absolute', left: 0, top: 0}}>
        <S pose={poseAt(0, COVER[which])} T={T} />
      </ThreeCanvas>
    </div>
  );
};
