import React, {useMemo} from 'react';
import {staticFile} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useLoader, useThree} from '@react-three/fiber';
import {Fog, SRGBColorSpace, TextureLoader, TorusGeometry} from 'three';
import {CamPose, Rig, V3, projector} from '../../../components/three/Stage';
import {Body, assertPhysics} from '../../../components/three/physics';
import {Box, LabelSample, TakeKey, assertCamera, assertLabels, poseAt, takeStamp} from '../../../components/three/takeRules';
import {Ink, InkLines} from '../../inkline/Ink';
import {Figure, HEAD_DOWN, POINT, Pose, STAND, mixPose, runBy} from '../../inkline/Figure';
import {Road} from '../../inkline/kit/Ground';
import {box, gable, profile, wheel} from '../../inkline/kit/geo';
import {HERO, PAPER, Painted, STRUCT, boothGeo, useInkFonts} from '../../inkline/kit/SetKit';
import {ARRIVE, LEAVE, prog} from '../../../lib/motion';
import {C} from '../../../lib/theme';
import {SANS} from '../../../lib/fonts';
import {AMBER, MONO} from '../ui';

// RADAR Wisma Darul Aman (16 Nov 2026): one ink-line 3D take that rises out of the real satellite frame of the entrance.
// ILUSTRASI of the police statement (Kota Setar police chief, 15 Nov): a man rode in on a scooter without stopping at the guard
// post, a security assistant and a colleague chased and stopped him to ask his purpose, a few minutes later he pulled a knife
// (about 15 cm) and pointed it at both, tried to flee, and was held. Layout from Esri World Imagery z18 (research/darulaman_src):
// the complex fronts a road on its north side; a driveway crosses the tree verge to an inner road along the building, with a
// roofed hut beside the lane (the guard post). The viral video frames (Sinar, 15 Nov) show the hut with a pyramid tile roof
// and an open gate on pillars next to it; the gate is not drawn (the camera passes there), no boom gate is seen anywhere.
// Police did not say which driveway or where he was stopped: this is the east driveway, stop point on the inner road.
// No knife model (word only), no bike model. Guards are drawn grey, the man white. Metres: x east, z south, origin at the hut's
// latitude on the driveway's centre line, ground y = 0. Time T = seconds since the hero beat started.

export const CANVAS_TOP = 380;
export const CANVAS_H = 740; // to y 1120; the story's text block starts below
const ILLUS_TOP = CANVAS_TOP + CANVAS_H - 92;
const FADE = 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.15) 8%, rgba(0,0,0,0.45) 20%, black 32%, black 92%, transparent 100%)';
const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const GUARD_INK = '#8F8D87'; // the guards' figures: grey, so the white man reads as the one held
const ROAD_TONE = '#2E2D2A';

// ---------- the real frame: Esri z18 crop (506 x 337 px at 0.5937 m, upscaled 2x), centred on the driveway ----------
const SAT = {w: 300.4, d: 200.1, z: -0.3};

// ---------- set ----------
const ROAD_Z = -24; // centre of the public road north of the complex
const DRIVE = {x: 0, w: 6, z0: -20.5, z1: 5}; // driveway across the verge
const INNER = {z0: 5, z1: 11}; // inner road along the building
const FACE_Z = 12.5; // building's north face
const BUILD = {len: 70, d: 20, h: 12};
const BOOTH: V3 = [3.5, 0, 0]; // the hut, east side of the lane, window facing the lane
const LANE_X = 0.9; // the scooter keeps left (east) going in; leaves room for the guard to run past the hut

// ---------- motion ----------
const V = 7; // m/s along the driveway (about 25 km/h)
const Z_START = -21.5; // at T 0 it has just turned in off the road
const BRAKE_Z = 2;
const STOP_Z = 9.0;
const A_BRAKE = (V * V) / (2 * (STOP_Z - BRAKE_Z));
const T_BRAKE = (BRAKE_Z - Z_START) / V;
export const T_STOP = T_BRAKE + V / A_BRAKE;
export const T_PASS = (BOOTH[2] - Z_START) / V; // passes the hut without stopping
const scooterZ = (T: number): number => {
  if (T < T_BRAKE) return Z_START + V * T;
  if (T < T_STOP) return BRAKE_Z + V * (T - T_BRAKE) - 0.5 * A_BRAKE * (T - T_BRAKE) ** 2;
  return STOP_Z;
};

/** Hero-relative times of the action (the story keys its lines to these). */
export const ACT = {show: 2.45, chase: [3.3, 6.2], mateRun: [3.3, 6.3], dismount: [5.4, 6.4], aim: [6.45, 6.85], flee: [7.3, 9.2], close: [7.4, 9.3], held: 9.2, stamp: 9.3} as const;

const smooth = (k: number) => k * k * (3 - 2 * k);
const along = (T: number, [a, b]: readonly [number, number], p: V3, q: V3): V3 => {
  const k = smooth(Math.max(0, Math.min(1, (T - a) / (b - a))));
  return [p[0] + (q[0] - p[0]) * k, 0, p[2] + (q[2] - p[2]) * k];
};
const dist = (p: V3, q: V3) => Math.hypot(q[0] - p[0], q[2] - p[2]);
const yawTo = (p: V3, q: V3) => Math.atan2(q[0] - p[0], q[2] - p[2]); // Figure faces +z at yaw 0

const SEAT_BACK = 0.42;
const OFF: V3 = [-0.3, 0, 8.8]; // where he stands after getting off (west of the scooter)
const RUN_TO: V3 = [-2.4, 0, 10.6];
const GUARD_0: V3 = [2.05, 0, -2.0]; // beside the hut, lane side
const GUARD_1: V3 = [0.0, 0, 6.6]; // stops him, about 2 m away
const GUARD_2: V3 = [-1.5, 0, 10.0];
const MATE_0: V3 = [2.1, 0, -3.2];
const MATE_1: V3 = [-2.1, 0, 7.4]; // the colleague, also about 2 m away, before the knife comes out
const MATE_2: V3 = [-3.1, 0, 10.2];

const manAt = (T: number): V3 => {
  if (T < ACT.dismount[0]) return [LANE_X, 0, scooterZ(T) - SEAT_BACK];
  if (T < ACT.flee[0]) return along(T, ACT.dismount, [LANE_X, 0, STOP_Z - SEAT_BACK], OFF);
  return along(T, ACT.flee, OFF, RUN_TO);
};
const guardAt = (T: number): V3 => (T < ACT.close[0] ? along(T, ACT.chase, GUARD_0, GUARD_1) : along(T, ACT.close, GUARD_1, GUARD_2));
const mateAt = (T: number): V3 => (T < ACT.close[0] ? along(T, ACT.mateRun, MATE_0, MATE_1) : along(T, ACT.close, MATE_1, MATE_2));

// ---------- poses ----------
const RIDE: Pose = {sh: [-1.25, -1.25], el: [-0.25, -0.25], hip: [-1.45, -1.45], kn: [1.25, 1.25], spine: [0.22, 0], head: [-0.1, 0]};
const HANDS_UP: Pose = {sh: [-0.7, -0.7], el: [-1.6, -1.6], hip: [0, 0], kn: [0.05, 0.05], out: [0.2, 0.2], head: [0.05, 0]};
const GRIP: Pose = {sh: [-1.0, -1.0], el: [-0.5, -0.5], hip: [-0.15, -0.15], kn: [0.25, 0.25], spine: [0.2, 0], head: [0.15, 0]};
const k01 = (T: number, a: number, b: number) => Math.max(0, Math.min(1, (T - a) / (b - a)));

type Fig = {pos: V3; yaw: number; pose: Pose};
const manFig = (T: number): Fig => {
  const p = manAt(T);
  if (T < ACT.dismount[0]) return {pos: p, yaw: 0, pose: RIDE};
  const face = yawTo(OFF, GUARD_1);
  const d = k01(T, ACT.dismount[0], ACT.dismount[1]);
  if (T < ACT.aim[0]) return {pos: p, yaw: face * d, pose: mixPose(RIDE, STAND, d)};
  if (T < ACT.flee[0]) return {pos: p, yaw: face, pose: mixPose(STAND, POINT, prog(T, ACT.aim[0], ACT.aim[1], ARRIVE))};
  const run = yawTo(OFF, RUN_TO);
  if (T < ACT.held) return {pos: p, yaw: face + (run - face) * k01(T, ACT.flee[0], ACT.flee[0] + 0.35), pose: runBy(dist(OFF, p))};
  return {pos: p, yaw: run, pose: mixPose(runBy(dist(OFF, RUN_TO)), HEAD_DOWN, k01(T, ACT.held, ACT.held + 0.5))};
};
/** A guard: stands, runs to his first stop, faces the man (hands up once the knife is out), then closes in and grips. */
const guardFig = (T: number, at: (T: number) => V3, p0: V3, p1: V3, p2: V3, run: readonly [number, number]): Fig => {
  const p = at(T);
  if (T < run[0]) return {pos: p, yaw: Math.PI * 0.85, pose: STAND}; // watching the lane
  if (T < run[1]) return {pos: p, yaw: yawTo(p0, p1), pose: runBy(dist(p0, p))};
  if (T < ACT.close[0]) return {pos: p, yaw: yawTo(p1, OFF), pose: mixPose(STAND, HANDS_UP, k01(T, ACT.aim[0], ACT.aim[1]))};
  if (T < ACT.held) return {pos: p, yaw: yawTo(p1, p2), pose: runBy(dist(p1, p))};
  return {pos: p, yaw: yawTo(p2, RUN_TO), pose: mixPose(runBy(dist(p1, p2)), GRIP, k01(T, ACT.held, ACT.held + 0.4))};
};

// ---------- physics: drawn sizes ----------
const SCOOTER: V3 = [1.8, 1.2, 0.65];
const FIG: V3 = [0.6, 1.8, 0.6];
const BOOTH_SIZE: V3 = [1.4, 2.6, 1.2];
const ground = () => 0;
const FIGURES = ['lelaki', 'pengawal', 'rakan sekerja'];
export const BODIES: Body[] = [
  {name: 'skuter', size: SCOOTER, ground, at: (T) => ({p: [LANE_X, 0, scooterZ(T)], yaw: -Math.PI / 2})},
  {name: 'lelaki', size: FIG, ground, at: (T) => ({p: manAt(T)})},
  {name: 'pengawal', size: FIG, ground, at: (T) => ({p: guardAt(T)})},
  {name: 'rakan sekerja', size: FIG, ground, at: (T) => ({p: mateAt(T)})},
  {name: 'pondok', size: BOOTH_SIZE, at: () => ({p: BOOTH, yaw: -Math.PI / 2})},
  {name: 'bangunan', size: [BUILD.len, BUILD.h, BUILD.d], at: () => ({p: [0, 0, FACE_Z + BUILD.d / 2]})},
];
// he rides on the scooter; the hold at the end is the story's contact
const CONTACTS: [string, string][] = [
  ['lelaki', 'skuter'],
  ['lelaki', 'pengawal'],
  ['lelaki', 'rakan sekerja'],
  ['pengawal', 'rakan sekerja'],
  ['pondok', 'bangunan'],
];

// ---------- camera: one take, out of the satellite frame down to rider height behind the scooter, then along it ----------
export const HERO_S = 10.8;
const KEYS: TakeKey[] = [
  {T: 0, pos: [0, 230, 26], target: [0, 0, -2], fov: 40, name: 'satellite frame'},
  {T: 2.7, pos: [-2.6, 2.4, -12.5], target: [1.0, 1.1, 0], fov: 46, name: 'rider height behind the scooter'},
  {T: 5.6, pos: [-3.4, 2.5, -2.6], target: [0.4, 1.0, 8.6], fov: 44, name: 'past the hut, to where he is stopped'},
  {T: 8.2, pos: [-5.0, 3.2, 1.0], target: [-1.0, 1.0, 9.2], fov: 44, name: 'the knife and the run'},
  {T: HERO_S, pos: [-9.0, 3.4, -2.5], target: [-1.6, 2.0, 10.0], fov: 44, name: 'pull back on the hold, the building and its name behind'},
];
export const heroPose = (T: number): CamPose => poseAt(T, KEYS);
export const heroProj = (T: number) => projector(heroPose(T), 1080, CANVAS_H, CANVAS_TOP);

// ---------- framing rules for this take (on top of takeRules): figures stay 4 m from the camera, and nothing of them is drawn
// over the ILUSTRASI chip corner (x < 560, y > 1020) ----------
const FIG_CLEAR = 4;
const frameErrors = (): string | null => {
  for (let T = ACT.show; T <= HERO_S; T += 0.1) {
    const pose = heroPose(T);
    const pt = heroProj(T);
    for (const b of BODIES.filter((x) => FIGURES.includes(x.name))) {
      const {p} = b.at(T);
      const [dx, dz] = [Math.max(0, Math.abs(pose.pos[0] - p[0]) - 0.3), Math.max(0, Math.abs(pose.pos[2] - p[2]) - 0.3)];
      const dy = Math.max(0, pose.pos[1] - 1.8, -pose.pos[1]);
      const d = Math.hypot(dx, dy, dz);
      if (d < FIG_CLEAR) return `camera is ${d.toFixed(1)} m from ${b.name} at ${T.toFixed(1)} s (min ${FIG_CLEAR} m)`;
      for (const q of [pt([p[0], 0, p[2]]), pt([p[0], 1.8, p[2]])]) {
        if (!q.behind && q.x < 560 && q.y > 1020) return `${b.name} is drawn at (${Math.round(q.x)}, ${Math.round(q.y)}) over the ILUSTRASI corner at ${T.toFixed(1)} s`;
      }
    }
    // the painted name keeps clear of the story's lines (two lines end near y 560; 36 px gap or more)
    const quad = T >= PLATE_IN ? plateQuad(pt) : null;
    const top = quad ? Math.min(...quad.map((q) => q.y)) : Infinity;
    if (top < PLATE_MIN_Y) return `the WISMA DARUL AMAN plate's top is at y ${Math.round(top)} at ${T.toFixed(1)} s (min ${PLATE_MIN_Y}, under the lines)`;
  }
  return null;
};
const PLATE_MIN_Y = 600;
let frameChecked: string | null | undefined;
const assertFrame = () => {
  if (frameChecked === undefined) frameChecked = frameErrors();
  if (frameChecked) throw new Error(`darulaman pintu masuk, frame rule: ${frameChecked}. Move the camera or the path.`);
};

// ---------- geometry ----------
const scooterGeo = () => ({
  // step-through body: rear over the back wheel, low floorboard, front shield tapering up to the bar
  body: profile(
    [
      [-0.92, 0.52],
      [-0.22, 0.5],
      [-0.18, 0.36],
      [0.36, 0.36],
      [0.42, 0.48],
      [0.72, 0.56],
      [0.58, 1.12],
      [0.45, 1.12],
      [0.33, 0.6],
      [-0.08, 0.62],
      [-0.16, 0.84],
      [-0.92, 0.88],
    ],
    0.36,
  ),
  seat: box(0.7, 0.12, 0.32, 0.88, -0.5),
  bar: box(0.06, 0.06, 0.66, 1.12, 0.5),
  tyre: new TorusGeometry(0.24, 0.06, 10, 32),
  hub: wheel(0.09, 0.14),
});
const buildingGeo = () => ({
  body: box(BUILD.len, BUILD.h, BUILD.d, 0, 0, FACE_Z + BUILD.d / 2),
  roof: gable(BUILD.len, BUILD.d + 1.2, 4.2, BUILD.h).translate(0, 0, FACE_Z + BUILD.d / 2),
  floors: new Float32Array([4, 8].flatMap((y) => [-BUILD.len / 2, y, FACE_Z - 0.02, BUILD.len / 2, y, FACE_Z - 0.02])),
});
const surfaces = () => [
  {x: 0, z: ROAD_Z, w: 300, d: 7},
  {x: DRIVE.x, z: (DRIVE.z0 + DRIVE.z1) / 2, w: DRIVE.w, d: DRIVE.z1 - DRIVE.z0},
  {x: 0, z: (INNER.z0 + INNER.z1) / 2, w: BUILD.len, d: INNER.z1 - INNER.z0},
];
const FLAT: V3 = [-Math.PI / 2, 0, 0];
/** Painted name on the facade, low enough to sit inside the canvas under the story's lines (not on the roof line). */
const PLATE = {x: 1.5, y: 2.7, w: 14, h: 1.2}; // low on the facade: its top stays 36 px or more under the story's lines (frame rule)
const PLATE_IN = 9.4; // after the man's tag has gone, behind the hold and the stamp, once the camera has come down past the lines
const ROUTE = new Float32Array([LANE_X, 0.05, -24, LANE_X, 0.05, STOP_Z]);

/** The real photo stays under the whole take (at least half bright, no fog), so the set never floats on black. */
const Satellite: React.FC<{dim: number}> = ({dim}) => {
  const tex = useLoader(TextureLoader, staticFile('radar/darulaman/entrance_z18.jpg'));
  tex.colorSpace = SRGBColorSpace;
  const c = Math.round(255 * (1 - 0.45 * dim));
  return (
    <mesh position={[0, -0.02, SAT.z]} rotation={FLAT}>
      <planeGeometry args={[SAT.w, SAT.d]} />
      <meshBasicMaterial map={tex} color={`rgb(${c},${c},${c})`} toneMapped={false} fog={false} />
    </mesh>
  );
};

const FOG = new Fog(C.bg, 30, 120);
/** Depth fog pushed back past the building (the kit default blacked it out 12 m away): only the far road and roofs fade. */
const FarFog: React.FC<{pose: CamPose}> = ({pose}) => {
  const scene = useThree((s) => s.scene);
  const d = Math.hypot(pose.pos[0] - pose.target[0], pose.pos[1] - pose.target[1], pose.pos[2] - pose.target[2]);
  FOG.near = Math.max(d * 1.5, 26);
  FOG.far = Math.max(d * 4, 90);
  scene.fog = FOG;
  return null;
};

const Scooter: React.FC<{g: ReturnType<typeof scooterGeo>}> = ({g}) => (
  <>
    <Ink geo={g.body} {...HERO} />
    <Ink geo={g.seat} tone={0.35} outline={HERO.outline} width={HERO.width} />
    <Ink geo={g.bar} tone={0} width={HERO.width} />
    {[-0.62, 0.62].map((x) => (
      <group key={x} position={[x, 0.3, 0]}>
        <Ink geo={g.tyre} edges={false} tone={0.3} outline={HERO.outline} />
        <Ink geo={g.hub} edges={false} tone={0.45} outline={1.4} />
      </group>
    ))}
  </>
);

type SceneProps = {T: number; pose: CamPose};
const Scene: React.FC<SceneProps> = ({T, pose}) => {
  const ready = useInkFonts();
  const g = useMemo(() => ({scooter: scooterGeo(), building: buildingGeo(), booth: boothGeo()}), []);
  const rise = (a: number, b: number) => Math.max(0.001, prog(T, a, b, ARRIVE)); // parts rise out of the photo
  const dim = prog(T, 0.4, 2.0);
  const actors = rise(ACT.show, ACT.show + 0.45); // scooter and people only once they are big enough to read
  const booth = rise(0.7, 2.1);
  const building = rise(2.0, 3.4);
  const plate = prog(T, PLATE_IN, PLATE_IN + 0.8); // the building's name comes up behind the stop and the hold
  const figs = [
    {f: manFig(T), color: INK},
    {f: guardFig(T, guardAt, GUARD_0, GUARD_1, GUARD_2, ACT.chase), color: GUARD_INK},
    {f: guardFig(T, mateAt, MATE_0, MATE_1, MATE_2, ACT.mateRun), color: GUARD_INK},
  ];
  return (
    <>
      <Rig pose={pose} />
      <FarFog pose={pose} />
      <Satellite dim={dim} />
      {surfaces().map((s, i) => (
        <mesh key={i} position={[s.x, 0, s.z]} rotation={FLAT}>
          <planeGeometry args={[s.w, s.d]} />
          <meshBasicMaterial color={ROAD_TONE} transparent opacity={0.45 * dim} toneMapped={false} depthWrite={false} fog={false} />
        </mesh>
      ))}
      <group position={[0, 0.01, ROAD_Z]}>{dim > 0.3 ? <Road length={300} lanes={2} kerb={false} /> : null}</group>
      {/* the route on the photo first; the scooter comes in on it once it is big enough to read */}
      <InkLines segs={ROUTE} color={AMBER} width={4} draw={prog(T, 0.2, 1.6)} dash={0.12} fog={false} opacity={0.9 * (1 - prog(T, ACT.held + 0.4, ACT.held + 1.2))} />
      {building > 0.02 ? (
        <group scale={[1, building, 1]}>
          <Ink geo={g.building.body} {...STRUCT} tone={0.7} />
          <Ink geo={g.building.roof} {...STRUCT} tone={0.6} />
          <InkLines segs={g.building.floors} width={1} opacity={0.55} color={STRUCT.color} />
          <Painted w={PLATE.w} h={PLATE.h} rows={[{text: 'WISMA DARUL AMAN', size: 1.0, y: PLATE.h / 2, track: 0.08, color: PAPER}]} pos={[PLATE.x, PLATE.y, FACE_Z - 0.04]} rot={[0, Math.PI, 0]} ready={ready} opacity={0.85 * plate} />
        </group>
      ) : null}
      {booth > 0.02 ? (
        <group position={BOOTH} rotation={[0, -Math.PI / 2, 0]} scale={[1, booth, 1]}>
          <Ink geo={g.booth.body} {...STRUCT} tone={0.5} outline={2.2} />
          <Ink geo={g.booth.window} tone={0} width={1.2} color={STRUCT.color} />
          <InkLines segs={g.booth.lines} width={1.2} color={STRUCT.color} />
        </group>
      ) : null}
      {actors > 0.02 ? (
        <group scale={[1, actors, 1]}>
          <group position={[LANE_X, 0, scooterZ(T)]} rotation={[0, -Math.PI / 2, 0]}>
            <Scooter g={g.scooter} />
          </group>
          {figs.map(({f, color}, i) => (
            <Figure key={i} pose={f.pose} pos={f.pos} yaw={f.yaw} idle={0} color={color} />
          ))}
        </group>
      ) : null}
    </>
  );
};

// ---------- labels: one list, drawn and checked ----------
type Px = {x: number; y: number; behind?: boolean};
type Label = {id: string; at: Px; dx: number; dy: number; w: number; k: number; text: string; amber?: boolean};
const TAG_H = 52;
const TOP_MIN = 600;
const FLOOR = 1100;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const tagBox = (l: Label): Box => {
  const top = clamp(l.dy < 0 ? l.at.y + l.dy - TAG_H : l.at.y + l.dy, TOP_MIN, FLOOR - TAG_H);
  const right = top + TAG_H > 900 ? 900 : 1032; // TikTok rail from y 900
  return {left: clamp(l.at.x + l.dx - l.w / 2, 48, right - l.w), top, w: l.w, h: TAG_H};
};
const lifeOf = (T: number) => (a: number, b: number) => prog(T, a, a + 0.35, ARRIVE) * (1 - prog(T, b - 0.3, b, LEAVE));
const head = (p: V3): V3 => [p[0], 1.95, p[2]];
const hand = (T: number): V3 => {
  const p = manAt(T);
  const y = yawTo(OFF, GUARD_1);
  return [p[0] + 0.62 * Math.sin(y), 1.45, p[2] + 0.62 * Math.cos(y)]; // right hand, arm out towards the guard
};
const labelsAt = (T: number, pt: (p: V3) => Px): Label[] => {
  const life = lifeOf(T);
  return [
    {id: 'lelaki', at: pt(head(manAt(T))), dx: 130, dy: -50, w: 300, k: life(ACT.show + 0.1, ACT.stamp), text: 'LELAKI 45 TAHUN'},
    {id: 'pos', at: pt([BOOTH[0], 2.7, BOOTH[2]]), dx: -150, dy: -40, w: 280, k: life(2.7, 4.3), text: 'POS PENGAWAL'},
    {id: 'pengawal', at: pt(head(guardAt(T))), dx: -120, dy: -46, w: 220, k: life(4.4, 6.4), text: 'PENGAWAL'},
    {id: 'pisau', at: pt(hand(T)), dx: 230, dy: -10, w: 380, k: life(ACT.aim[0] + 0.05, ACT.flee[0]), text: 'PISAU KIRA-KIRA 15 CM', amber: true},
  ];
};
export const STAMP_AT: V3 = [-2.4, 0, 10.4]; // on the ground where he was held: the stamp sits just below their feet
const STAMP_W = 520;
const STAMP_H = 84;
const stampBox = (p: Px): Box => ({left: clamp(p.x - STAMP_W / 2, 48, 900 - STAMP_W), top: clamp(p.y + 46, TOP_MIN, ILLUS_TOP - 14 - STAMP_H), w: STAMP_W, h: STAMP_H});
export const ILLUS_BOX: Box = {left: 112, top: ILLUS_TOP, w: 520, h: 40};
const LINES_BOX: Box = {left: 100, top: 396, w: 820, h: 190}; // the story's kicker and line over the canvas
const SHOWN = 0.5;
/** The facade plate's corners on screen, in order round it (null when behind the camera). */
const plateQuad = (pt: (p: V3) => Px): Px[] | null => {
  const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => pt([PLATE.x + (u * PLATE.w) / 2, PLATE.y + (v * PLATE.h) / 2, FACE_Z - 0.04]));
  return c.some((p) => p.behind) ? null : c;
};
const sample = (T: number): LabelSample => {
  const pt = heroProj(T);
  return {
    tags: labelsAt(T, pt)
      .filter((l) => !l.at.behind && l.k > SHOWN)
      .map((l) => ({id: l.id, box: tagBox(l)})),
    chips: [{id: 'ilustrasi', box: ILLUS_BOX}, {id: 'garis', box: LINES_BOX}, ...(T >= ACT.stamp + 0.1 ? [{id: 'stamp', box: stampBox(pt(STAMP_AT))}] : [])],
    plates: [{id: 'plate WISMA', quad: T >= PLATE_IN + 0.4 ? plateQuad(pt) : null}], // counts once it is half up
  };
};

const Tag: React.FC<{l: Label}> = ({l}) => {
  const o = l.k * clamp(Math.min(l.at.x, 1080 - l.at.x) / 80, 0, 1);
  if (o <= 0 || l.at.behind) return null;
  const b = tagBox(l);
  const ex = clamp(l.at.x, b.left + 14, b.left + b.w - 14);
  const ey = l.at.y < b.top ? b.top : l.at.y > b.top + b.h ? b.top + b.h : l.at.y; // leader meets the box edge nearest the dot
  const sx = l.at.x < b.left ? b.left : l.at.x > b.left + b.w ? b.left + b.w : ex;
  const ink = l.amber ? AMBER : INK;
  return (
    <>
      {Math.hypot(sx - l.at.x, ey - l.at.y) > 12 ? (
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
          <line x1={sx} y1={ey} x2={l.at.x} y2={l.at.y} stroke={LBL} strokeWidth={2} />
          <circle cx={l.at.x} cy={l.at.y} r={6} fill={l.amber ? AMBER : LBL} />
        </svg>
      ) : null}
      <div
        style={{
          position: 'absolute',
          left: b.left,
          top: b.top,
          width: b.w,
          height: b.h,
          boxSizing: 'border-box',
          display: 'flex',
          alignItems: 'center',
          padding: '0 14px',
          background: 'rgba(5,5,5,0.86)',
          borderLeft: `5px solid ${ink}`,
          fontFamily: SANS,
          fontWeight: 800,
          fontSize: 28,
          letterSpacing: 0.5,
          color: ink,
          whiteSpace: 'nowrap',
          opacity: o,
          transform: `translateY(${(1 - o) * 8}px)`,
        }}
      >
        {l.text}
      </div>
    </>
  );
};

/** The hero beat: canvas, tags, the DITAHAN stamp and the ILUSTRASI line. k = fade of the whole beat. */
export const Pintu: React.FC<{T: number; k: number}> = ({T, k}) => {
  assertPhysics('darulaman pintu masuk', BODIES, [-0.3, HERO_S + 0.3], {contacts: CONTACTS});
  assertCamera('darulaman pintu masuk', KEYS, BODIES, [0, HERO_S]);
  assertLabels('darulaman pintu masuk', takeStamp(KEYS), [0, HERO_S], sample);
  assertFrame();
  if (k <= 0) return null;
  const pose = heroPose(T);
  const pt = heroProj(T);
  const stamp = prog(T, ACT.stamp, ACT.stamp + 0.28);
  const sb = stampBox(pt(STAMP_AT));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <ThreeCanvas width={1080} height={CANVAS_H} dpr={2} camera={{near: 0.2, far: 800}} style={{position: 'absolute', left: 0, top: CANVAS_TOP, maskImage: FADE, WebkitMaskImage: FADE}}>
        <Scene T={T} pose={pose} />
      </ThreeCanvas>
      {labelsAt(T, pt).map((l) => (
        <Tag key={l.id} l={l} />
      ))}
      {stamp > 0 ? (
        <div
          style={{
            position: 'absolute',
            left: sb.left,
            top: sb.top,
            width: sb.w,
            height: sb.h,
            boxSizing: 'border-box',
            border: `5px solid ${AMBER}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: SANS,
            fontWeight: 800,
            fontSize: 40,
            whiteSpace: 'nowrap',
            letterSpacing: 1,
            color: AMBER,
            background: 'rgba(5,5,5,0.78)',
            opacity: Math.min(1, stamp * 1.6),
            transform: `rotate(-4deg) scale(${1.35 - 0.35 * stamp})`,
          }}
        >
          DITAHAN PENGAWAL
        </div>
      ) : null}
      <div style={{position: 'absolute', left: ILLUS_BOX.left, top: ILLUS_BOX.top, height: ILLUS_BOX.h, display: 'flex', alignItems: 'center', padding: '0 10px', background: 'rgba(5,5,5,0.78)', fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: LBL}}>
        ILUSTRASI, IKUT KENYATAAN POLIS
      </div>
    </div>
  );
};
