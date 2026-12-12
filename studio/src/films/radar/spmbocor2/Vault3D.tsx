// Ink-line 3D take for FOKUS 'SPM 2026 bocor' (Dis 2026): ILUSTRASI of the strongroom (bilik kebal) in Ipoh as described in the account.
// SOP: the door key and the combination code are held by two different people and two supervisors enter together. The CCTV shows one man
// entering alone, cutting the bottom of the security sack (outer + inner), taking the envelope, resealing with tape of nearly the same colour
// and suspected of photographing the paper on his own phone. Nothing here is a recording: no readable exam text, faceless figures only.
// World in metres: the front wall is the plane z = 0 (door in it), the corridor is +z, the strongroom runs to -z. Camera looks from +z.
import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {BufferGeometry, CatmullRomCurve3, Vector3} from 'three';
import {CamPose, Rig, V3} from '../../../components/three/Stage';
import {Body, assertPhysics} from '../../../components/three/physics';
import {Box, LabelSample, TakeKey, assertCamera, assertLabels, poseAt, takeStamp} from '../../../components/three/takeRules';
import {FogRig, Ink, InkLines} from '../../inkline/Ink';
import {Figure, Pose, STAND, fitStride, mixPose, walkBy} from '../../inkline/Figure';
import {box, cyl, merge, wheel} from '../../inkline/kit/geo';
import {PAPER, Painted, Pool, STRUCT, useInkFonts} from '../../inkline/kit/SetKit';
import {Cctv, Phone, Rack} from '../../inkline/kit/Props';
import {C} from '../../../lib/theme';
import {MONO, SANS} from '../../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../../lib/motion';
import {AMBER} from '../ui';

const LBL = '#A9A8A2';
const EDGE = '#3A3A37';
export const CANVAS_TOP = 330;
export const CANVAS_H = 640;
const FADE = 'linear-gradient(to bottom, transparent 0%, black 7%, black 92%, transparent 100%)';

export type VaultChip = {text: string; src: string; from: number; to: number; amber?: boolean};
export const VAULT_LEN = 25.75;
/** Seconds into the take: for the caller's SFX. */
export const VAULT_CUES = {two: 0.5, one: 6.0, open: 6.6, cut: 14.9, tape: 16.8, phone: 20.3};

const CHIP: Box = {left: 112, top: 978, w: 856, h: 140};
const ILL: Box = {left: 112, top: CANVAS_TOP + 6, w: 620, h: 34};
const ILL_TEXT = 'ILUSTRASI. BUKAN RAKAMAN CCTV SEBENAR';
const life = (T: number, a: number, b: number) => prog(T, a, a + 0.35, ARRIVE) * (1 - prog(T, b - 0.3, b, LEAVE));
const sine = (k: number) => 0.5 - 0.5 * Math.cos(Math.PI * Math.min(1, Math.max(0, k)));
const span01 = (T: number, a: number, b: number) => sine((T - a) / (b - a));

// ---------- layout ----------
const BACK_Z = -5.2;
const SIDE_X = 3.4;
const DOOR_W = 1.3;
const DOOR_H = 2.2;
const HINGE: V3 = [-DOOR_W / 2, 0, 0.36];
const OPEN_MAX = 1.75; // rad, swings outward (+z)
const TABLE: V3 = [1.5, 0, -2.5]; // centre
const TABLE_TOP = 0.75;
const SACK: V3 = [1.15, TABLE_TOP, -2.5]; // hero sack, standing, base on the table
const SACK_FRONT = SACK[2] + 0.2;
const SHEET: V3 = [1.75, TABLE_TOP + 0.003, -2.45];
const RACKS: {at: V3; yaw: number}[] = [
  {at: [-1.8, 0, -4.7], yaw: 0},
  {at: [1.9, 0, -4.7], yaw: 0},
  {at: [-2.9, 0, -2.2], yaw: Math.PI / 2},
];
const RACK = {bayW: 2.4, depth: 0.7, height: 2.6, tiers: 2};

// ---------- people ----------
const GUARD = '#B4B2AB';
const BG = '#050505';
const B_AT: V3 = [-1.6, 0, 2.6];
const A_PATH = new CatmullRomCurve3([[1.0, 0, 2.6], [0.7, 0, 1.6], [0.3, 0, 0.6], [0.1, 0, -0.5], [0.7, 0, -1.2], [1.95, 0, -1.75]].map(([x, y, z]) => new Vector3(x, y, z)));
const A_LEN = A_PATH.getLength();
const WALK_T0 = 8.8;
const WALK_D = 4.0;
const WALK_E = 0.7;
const A_STRIDE = fitStride(A_LEN);
const PHOTO: Pose = {sh: [0.04, -1.25], el: [-0.12, -0.6], hip: [0, 0], kn: [0.02, 0.02], out: [0, 0.1], head: [0.4, 0], spine: [0.06, 0]};

/** Trapezoid speed: ease in over WALK_E, cruise, ease out; returns metres walked. */
const walked = (T: number) => {
  const t = Math.min(WALK_D, Math.max(0, T - WALK_T0));
  const v = A_LEN / (WALK_D - WALK_E);
  if (t < WALK_E) return (v * t * t) / (2 * WALK_E);
  if (t > WALK_D - WALK_E) return A_LEN - (v * (WALK_D - t) ** 2) / (2 * WALK_E);
  return v * (t - WALK_E / 2);
};
const figureA = (T: number) => {
  const d = walked(T);
  const u = Math.min(1, Math.max(0, d / A_LEN));
  const p = A_PATH.getPointAt(u);
  const tg = A_PATH.getTangentAt(u);
  const walkYaw = Math.atan2(tg.x, tg.z);
  const start = Math.atan2(A_PATH.getTangentAt(0).x, A_PATH.getTangentAt(0).z);
  const turn = span01(T, WALK_T0 + WALK_D - 0.5, WALK_T0 + WALK_D + 0.5);
  const yaw = (T < WALK_T0 ? start : walkYaw) + (Math.PI - (T < WALK_T0 ? start : walkYaw)) * turn;
  const moving = d > 0.02 && d < A_LEN - 0.02;
  const photo = span01(T, 18.8, 19.9) * (1 - span01(T, 23.0, 24.0));
  const pose = mixPose(mixPose(STAND, walkBy(d, A_STRIDE), prog(T, WALK_T0, WALK_T0 + 0.3) * (moving ? 1 : 0)), PHOTO, photo);
  return {p: [p.x, 0, p.z] as V3, yaw, pose, moving};
};
const kB = (T: number) => 1 - span01(T, VAULT_CUES.one, VAULT_CUES.one + 0.8);
const mixHex = (a: string, b: string, k: number) => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return `#${pa.map((v, i) => Math.round(v + (pb[i] - v) * k).toString(16).padStart(2, '0')).join('')}`;
};

// ---------- camera ----------
const KEYS: TakeKey[] = [
  {T: 0, pos: [0.6, 3.6, 10.6], target: [0, 1.1, 1.0], fov: 38, name: 'wide'},
  {T: 6.6, pos: [0.3, 3.0, 8.6], target: [0, 1.1, 0.8], fov: 35, name: 'push'},
  {T: 9.8, pos: [0.0, 2.3, 5.0], target: [0.1, 1.2, -0.5], fov: 38, name: 'follow'},
  {T: 12.8, pos: [0.35, 1.15, 0.9], target: [1.25, 0.95, -2.5], fov: 32, name: 'dive'},
  {T: 15.4, pos: [0.5, 1.0, 1.2], target: [1.2, 0.85, -2.5], fov: 28, name: 'cut'},
  {T: 19.0, pos: [0.4, 1.75, 0.7], target: [1.6, 1.0, -2.4], fov: 32, name: 'rise'},
  {T: 22.0, pos: [0.45, 1.8, 0.9], target: [1.6, 1.0, -2.4], fov: 33, name: 'rise hold'},
  {T: 25.75, pos: [0.2, 2.9, 8.2], target: [0.9, 1.0, -2.0], fov: 42, name: 'pull back'},
];

// ---------- physics ----------
const BODIES: Body[] = [
  {name: 'penyelia A', size: [0.55, 1.8, 0.45], at: (T) => {
    const a = figureA(T);
    return {p: a.p, yaw: a.yaw};
  }},
  {name: 'penyelia B', size: [0.55, 1.8, 0.45], maxAccel: Infinity, at: (T) => ({p: T > 6.9 ? [0, -50, 0] : B_AT, yaw: Math.PI})},
  {name: 'meja', size: [1.4, TABLE_TOP, 0.7], at: () => ({p: TABLE})},
  {name: 'guni', size: [0.6, 0.9, 0.4], at: () => ({p: SACK})},
  ...RACKS.map((r, i): Body => ({name: `rak ${i + 1}`, size: [RACK.bayW, RACK.height, RACK.depth], at: () => ({p: r.at, yaw: r.yaw})})),
];
const CONTACTS: [string, string][] = [['penyelia A', 'meja'], ['penyelia A', 'guni']];

// ---------- geometry ----------
const sackGeo = (w: number, h: number, d: number) => new RoundedBoxGeometry(w, h, d, 3, 0.07).translate(0, h / 2, 0);
const BARCODE = [0.012, 0.02, 0.012, 0.03, 0.012, 0.02, 0.012];
/** Barcode tag on a sack's front face: thin vertical stripes. */
const stripes = (x: number, y: number, z: number): BufferGeometry[] => {
  let cx = x - 0.1;
  return BARCODE.map((w, i) => {
    const g = box(w, 0.12, 0.004, y, cx + w / 2, z);
    cx += w + 0.014;
    return i % 2 === 0 ? g : g.translate(0, 0, 0);
  });
};
const rackSacks = () => {
  const sacks: BufferGeometry[] = [];
  const tags: BufferGeometry[] = [];
  [0, 1.35 + 0.0].forEach((y, row) =>
    [-0.8, 0, 0.8].forEach((x, i) => {
      if (row === 1 && i === 1) return;
      sacks.push(sackGeo(0.6, 0.9, 0.4).translate(x, y + (row ? 0.0 : 0.0), 0));
      tags.push(...stripes(x, y + 0.5, 0.203));
    }),
  );
  return {sacks: merge(sacks), tags: merge(tags)};
};
const dialTicks = (): Float32Array => {
  const out: number[] = [];
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    const [r0, r1] = [i % 6 === 0 ? 0.15 : 0.17, 0.205];
    out.push(0.7 + r0 * Math.cos(a), 1.35 + r0 * Math.sin(a), 0.14, 0.7 + r1 * Math.cos(a), 1.35 + r1 * Math.sin(a), 0.14);
  }
  return new Float32Array(out);
};
const geoSet = () => ({
  floor: box(SIDE_X * 2 + 6, 0.04, 22, -0.04, 0, -4),
  back: box(SIDE_X * 2, 3.2, 0.3, 0, 0, BACK_Z),
  sideL: box(0.3, 1.3, -BACK_Z, 0, -SIDE_X, BACK_Z / 2),
  sideR: box(0.3, 1.3, -BACK_Z, 0, SIDE_X, BACK_Z / 2),
  frontL: box(SIDE_X - DOOR_W / 2, 2.6, 0.5, 0, -(SIDE_X + DOOR_W / 2) / 2, 0),
  frontR: box(SIDE_X - DOOR_W / 2, 0.9, 0.5, 0, (SIDE_X + DOOR_W / 2) / 2, 0),
  lintel: box(DOOR_W, 2.6 - DOOR_H, 0.5, DOOR_H, 0, 0),
  leaf: box(DOOR_W, DOOR_H, 0.22, 0, DOOR_W / 2, 0),
  dial: wheel(0.22, 0.06).translate(0.7, 1.35, 0.13),
  dialHub: wheel(0.06, 0.1).translate(0.7, 1.35, 0.17),
  keyPlate: box(0.18, 0.26, 0.03, 0.62, 0.7, 0.115),
  bars: merge([0.45, 1.0, 1.75].map((y) => box(0.5, 0.1, 0.05, y, 1.0, 0.125))),
  ticks: dialTicks(),
  tabletop: box(1.4, 0.05, 0.7, TABLE_TOP - 0.05, TABLE[0], TABLE[2]),
  legs: merge([[-0.62, -0.27], [0.62, -0.27], [-0.62, 0.27], [0.62, 0.27]].map(([x, z]) => box(0.06, TABLE_TOP - 0.05, 0.06, 0, TABLE[0] + x, TABLE[2] + z))),
  apron: box(1.32, 0.3, 0.03, 0.4, TABLE[0], TABLE[2] + 0.31),
  heroSack: sackGeo(0.6, 0.9, 0.4),
  heroTag: merge(stripes(0, 0.45, 0.203)),
  tape: box(0.64, 0.09, 0.016, -0.045, 0.32, 0.0),
  sheet: box(0.48, 0.003, 0.34),
  sheetFrame: new Float32Array([-0.34, 0.004, -0.25, 0.34, 0.004, -0.25, 0.34, 0.004, -0.25, 0.34, 0.004, 0.25, 0.34, 0.004, 0.25, -0.34, 0.004, 0.25, -0.34, 0.004, 0.25, -0.34, 0.004, -0.25]),
  cutOuter: new Float32Array([SACK[0] - 0.32, SACK[1] + 0.09, SACK_FRONT + 0.014, SACK[0] + 0.32, SACK[1] + 0.09, SACK_FRONT + 0.014]),
  cutInner: new Float32Array([SACK[0] - 0.3, SACK[1] + 0.15, SACK_FRONT + 0.014, SACK[0] + 0.3, SACK[1] + 0.15, SACK_FRONT + 0.014]),
});
const SLANT = 0.9; // sign plates lean back from the floor so the high camera can read them
const plateRot: V3 = [-SLANT, 0, 0];
const plateY = (h: number) => (h / 2) * Math.cos(SLANT) + 0.03;

const Scene: React.FC<{pose: CamPose; T: number}> = ({pose, T}) => {
  const ready = useInkFonts();
  const g = useMemo(geoSet, []);
  const rs = useMemo(rackSacks, []);
  const a = figureA(T);
  const b = kB(T);
  const open = OPEN_MAX * span01(T, VAULT_CUES.open, VAULT_CUES.open + 2.2);
  const cut = prog(T, VAULT_CUES.cut, VAULT_CUES.cut + 1.3);
  const tape = span01(T, VAULT_CUES.tape, VAULT_CUES.tape + 0.8);
  const sheet = span01(T, 18.6, 19.4);
  const flashAge = T - VAULT_CUES.phone;
  const flash = flashAge < 0 ? 0 : Math.max(0, 1 - flashAge / 0.9) * Math.min(1, flashAge / 0.08);
  const phoneK = span01(T, 19.4, 20.0) * (1 - span01(T, 23.0, 23.8));
  const fig = {color: PAPER, tone: 0};
  void fig;
  return (
    <>
      <Rig pose={pose} />
      <FogRig pose={pose} />
      <Ink geo={g.floor} tone={0.13} edges={false} />
      <Pool pos={[0, 0.01, -2.4]} size={[7, 6]} color={PAPER} light opacity={0.05} />
      <Pool pos={[0, 0.01, 1.2]} size={[3, 3.4]} color={PAPER} light opacity={0.05} />
      {/* walls */}
      <Ink geo={g.back} {...STRUCT} tone={0.22} />
      <Ink geo={g.sideL} {...STRUCT} tone={0.22} />
      <Ink geo={g.sideR} {...STRUCT} tone={0.22} />
      <Ink geo={g.frontL} {...STRUCT} tone={0.28} />
      <Ink geo={g.frontR} {...STRUCT} tone={0.28} />
      <Ink geo={g.lintel} {...STRUCT} tone={0.28} />
      {/* vault door: slab, dial, key plate, bolt housings; hinged on the right, swings out */}
      <group position={HINGE} rotation={[0, -open, 0]}>
        <Ink geo={g.leaf} tone={0.55} outline={2.6} width={1.4} color={PAPER} />
        <Ink geo={g.dial} tone={0.7} outline={2} width={1.2} color={PAPER} edges={false} />
        <Ink geo={g.dialHub} tone={0.8} outline={1.6} width={1} color={PAPER} edges={false} />
        <InkLines segs={g.ticks} width={1.2} opacity={0.8} color={STRUCT.color} />
        <Ink geo={g.keyPlate} tone={0.4} outline={1.6} width={1} color={STRUCT.color} />
        <Ink geo={g.bars} {...STRUCT} />
      </group>
      {/* shelves and sacks */}
      {RACKS.map((r, i) => (
        <group key={i} position={r.at} rotation={[0, r.yaw, 0]}>
          <Rack bays={1} bayW={RACK.bayW} depth={RACK.depth} height={RACK.height} tiers={RACK.tiers} boards color={STRUCT.color} />
          <Ink geo={rs.sacks} tone={0.45} outline={1.4} width={1} color={STRUCT.color} edges={false} />
          <Ink geo={rs.tags} tone={0.9} width={1} color={PAPER} edges={false} />
        </group>
      ))}
      <group position={[-3.05, 0, -4.9]} rotation={[0, -1.01, 0]}>
        <Cctv color={STRUCT.color} />
      </group>
      {/* the table and the hero sack */}
      <Ink geo={g.tabletop} tone={0.5} outline={1.8} width={1.1} color={STRUCT.color} />
      <Ink geo={g.legs} {...STRUCT} />
      <Ink geo={g.apron} tone={0.35} outline={1.2} width={1} color={STRUCT.color} />
      <Pool pos={[TABLE[0], 0.012, TABLE[2]]} size={[2.2, 1.6]} opacity={0.4} />
      <group position={SACK}>
        <Ink geo={g.heroSack} tone={0.62} outline={3} width={1.7} color={PAPER} edges={false} />
        <Ink geo={g.heroTag} tone={0.9} width={1} color={PAPER} edges={false} />
      </group>
      <InkLines segs={g.cutInner} width={3} color={AMBER} draw={prog(T, VAULT_CUES.cut + 0.5, VAULT_CUES.cut + 1.7)} opacity={cut > 0 ? 0.8 : 0} />
      <InkLines segs={g.cutOuter} width={4.5} color={AMBER} draw={cut} opacity={cut > 0 ? 1 : 0} />
      {tape > 0.001 ? <Ink geo={g.tape} pos={[SACK[0] - 0.32, SACK[1] + 0.09, SACK_FRONT + 0.012]} scale={[tape, 1, 1]} tone={0.55} outline={1.2} width={1} color="#CBC7B4" /> : null}
      <Painted w={0.84} h={0.28} pos={[TABLE[0] - 0.24, 0.57, TABLE[2] + 0.329]} ready={ready} bg="#141412" rows={[{text: 'PITA WARNA HAMPIR SAMA', size: 0.1, y: 0.14, color: AMBER, track: 0.005}]} opacity={tape} />
      {/* blank sheet, photo frame and flash */}
      {sheet > 0.001 ? <Ink geo={g.sheet} pos={SHEET} rot={[0, 0.2, 0]} tone={0.85} outline={0} width={1.2} color={PAPER} opacity={sheet} /> : null}
      {flash > 0.002 ? (
        <>
          <InkLines segs={g.sheetFrame} width={4} color={AMBER} opacity={flash} />
          <Pool pos={[SHEET[0], TABLE_TOP + 0.01, SHEET[2]]} size={[1.6, 1.3]} light color={AMBER} opacity={0.6 * flash} />
        </>
      ) : null}
      {/* SOP plate swaps to the CCTV plate */}
      <Painted w={2.4} h={0.8} pos={[0, plateY(0.8), 3.6]} rot={plateRot} ready={ready} bg="#141412" rows={[{text: 'SOP: 2 ORANG', size: 0.4, y: 0.4, color: PAPER, track: 0.02}]} opacity={b} />
      <Painted w={2.4} h={0.8} pos={[0, plateY(0.8), 3.6]} rot={plateRot} ready={ready} bg="#141412" rows={[{text: 'CCTV: 1 ORANG', size: 0.4, y: 0.4, color: AMBER, track: 0.02}]} opacity={1 - b} />
      {/* people */}
      {b > 0.01 ? <Figure pose={STAND} pos={B_AT} yaw={Math.PI} color={mixHex(BG, GUARD, b)} shadow={b > 0.99} idle={0.8} /> : null}
      <Figure
        pose={a.pose}
        pos={a.p}
        yaw={a.yaw}
        color={PAPER}
        idle={a.moving || T > 17 ? 0 : 0.8}
        hold={phoneK > 0.01 ? <group scale={1.7 * phoneK} rotation={[Math.PI * 0.5, 0, 0]}><Phone color={PAPER} /></group> : undefined}
      />
    </>
  );
};

const ChipBox: React.FC<{c: VaultChip; k: number}> = ({c, k}) =>
  k <= 0 ? null : (
    <div style={{position: 'absolute', left: CHIP.left, top: CHIP.top, width: CHIP.w, opacity: k, transform: `translateY(${(1 - k) * 10}px)`}}>
      <div style={{boxSizing: 'border-box', height: CHIP.h, background: 'rgba(5,5,5,0.9)', border: `2px solid ${c.amber ? AMBER : EDGE}`, padding: '10px 20px'}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, lineHeight: 1.12, color: c.amber ? AMBER : C.ink}}>{c.text}</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, lineHeight: 1.2, color: LBL, marginTop: 6}}>{c.src}</div>
      </div>
    </div>
  );

/** One take. `T` = seconds since the take started; `k` = beat opacity. */
export const VaultStage: React.FC<{T: number; k: number; chips: VaultChip[]}> = ({T, k, chips}) => {
  assertPhysics('vault3d', BODIES, [0, VAULT_LEN], {contacts: CONTACTS});
  assertCamera('vault3d', KEYS, BODIES, [0, VAULT_LEN]);
  const sample = (t: number): LabelSample => ({
    tags: [],
    chips: [...chips.filter((c) => life(t, c.from, c.to) > 0.5).map((c) => ({id: c.text.slice(0, 12), box: CHIP})), {id: 'ill', box: ILL}],
    plates: [],
  });
  assertLabels('vault3d', `${takeStamp(KEYS)}|${chips.map((c) => `${c.from}-${c.to}`).join()}`, [0, VAULT_LEN], sample);
  if (k <= 0) return null;
  const pose = poseAt(T, KEYS);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <ThreeCanvas width={1080} height={CANVAS_H} dpr={2} camera={{near: 0.2, far: 300}} style={{position: 'absolute', left: 0, top: CANVAS_TOP, maskImage: FADE, WebkitMaskImage: FADE}}>
        <Scene pose={pose} T={T} />
      </ThreeCanvas>
      {chips.map((c) => (
        <ChipBox key={c.text} c={c} k={life(T, c.from, c.to)} />
      ))}
      <div style={{position: 'absolute', left: ILL.left, top: ILL.top, fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, color: LBL, whiteSpace: 'nowrap'}}>
        <span style={{background: 'rgba(5,5,5,0.82)', padding: '0 8px'}}>{ILL_TEXT}</span>
      </div>
    </div>
  );
};

/** Full-canvas still (cover plate). Default keys: door half open, amber cut line visible, figure inside. */
const COVER_KEYS: TakeKey[] = [{T: 0, pos: [0.9, 2.1, 6.2], target: [-0.1, 1.0, 0.4], fov: 48}];
export const VaultStill: React.FC<{T: number; keys?: TakeKey[]}> = ({T, keys = COVER_KEYS}) => (
  <div style={{position: 'absolute', inset: 0, background: C.bg}}>
    <ThreeCanvas width={1080} height={1920} dpr={2} camera={{near: 0.2, far: 300}} style={{position: 'absolute', left: 0, top: 0}}>
      <Scene pose={poseAt(T, keys)} T={T} />
    </ThreeCanvas>
  </div>
);
