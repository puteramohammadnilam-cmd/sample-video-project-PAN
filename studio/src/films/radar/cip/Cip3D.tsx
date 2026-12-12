import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {CamPose, Rig, V3, projector} from '../../../components/three/Stage';
import {FogRig, Ink, InkLines, edgesOf} from '../../inkline/Ink';
import {box, merge} from '../../inkline/kit/geo';
import {AMBER} from '../ui';

// Ink-line 3D of the KLIA Free Trade Zone seizure (RADAR 28 Okt 2026): one air-cargo crate on a pallet in a warehouse,
// declared as "komponen elektronik" on a single air waybill; a cutaway slides along the crate and shows the 30 servers
// inside, each with one amber status light (30 lights = the 30 servers counted). ILUSTRASI: the 6 x 5 stack and the racks are
// our drawing. Customs found them by a "pemeriksaan rapi" of the warehouse, so there is no scanner in the scene: the cutaway
// is a drawing convention (v2, double check 28 Okt: an amber scan plane read as an X-ray machine, the 240 amber chip blocks
// read as gold bars). Nothing moves but the camera and the cut line, so there are no physics bodies.
// Metres, crate centred on the origin, front face +z. Facts: research/radar_cip_ai_klia_facts.md.

export const CANVAS_TOP = 380;
export const CANVAS_H = 640;
const FADE = 'linear-gradient(to bottom, transparent 0%, black 6%, black 80%, transparent 97%)';

const PALLET_H = 0.15;
export const CRATE = {l: 3.0, h: 1.95, w: 1.1};
const CRATE_Y0 = PALLET_H;
const X0 = -CRATE.l / 2;
const X1 = CRATE.l / 2;
const PAPER = '#D8D6CF';

// 30 servers: 6 along the crate, 5 high, each 0.44 m wide, 0.32 m tall, 0.9 m deep (an 8-GPU AI server is about this size).
export const COLS = 6;
export const ROWS = 5;
const SW = 0.44;
const SH = 0.32;
const SD = 0.9;
const colX = (i: number) => X0 + 0.27 + i * 0.49;
const rowY = (j: number) => CRATE_Y0 + 0.08 + j * 0.37;
export const SERVERS: V3[] = Array.from({length: COLS * ROWS}, (_, n) => [colX(n % COLS), rowY(Math.floor(n / COLS)), 0] as V3);
/** The waybill sheet on the crate front (the 2D callout carries its words). */
export const WAYBILL: V3 = [X0 + 0.75, CRATE_Y0 + 1.35, CRATE.w / 2 + 0.01];

const seg = (pts: V3[]) => new Float32Array(pts.slice(1).flatMap((p, i) => [...pts[i], ...p]));

// ---------- the warehouse: floor grid and pallet racks behind ----------
const Warehouse: React.FC = () => {
  const g = useMemo(() => {
    const grid: number[] = [];
    for (let x = -14; x <= 14; x += 2) grid.push(x, 0, -9, x, 0, 9);
    for (let z = -9; z <= 9; z += 2) grid.push(-14, 0, z, 14, 0, z);
    // two bays of pallet racking at the back wall, with a few boxed loads on the beams
    const uprights = merge([-9, -6.3, -3.6, 3.6, 6.3, 9].flatMap((x) => [-4.6, -3.5].map((z) => box(0.08, 4.4, 0.08, 0, x, z))));
    const beams = merge(
      [[-9, -3.6], [3.6, 9]].flatMap(([a, b]) => [1.5, 3.0, 4.3].flatMap((y) => [-4.6, -3.5].map((z) => box(b - a, 0.1, 0.08, y, (a + b) / 2, z)))),
    );
    const loads = merge(
      [[-8.2, 1.6], [-6.9, 3.1], [-4.6, 1.6], [4.4, 3.1], [5.7, 1.6], [7.2, 1.6], [8.3, 3.1], [-5.1, 3.1]].map(([x, y]) => box(1.1, 0.9 + ((x * 7) % 3) * 0.1, 0.9, y, x, -4.05)),
    );
    return {grid: new Float32Array(grid), uprights, beams, loads};
  }, []);
  return (
    <>
      <InkLines segs={g.grid} width={1} opacity={0.35} />
      <Ink geo={g.uprights} tone={0.3} width={0.9} opacity={0.6} />
      <Ink geo={g.beams} tone={0.3} width={0.9} opacity={0.6} />
      <Ink geo={g.loads} tone={0.4} width={0.9} opacity={0.55} />
    </>
  );
};

// ---------- the 30 servers (drawn in full; the solid part of the crate hides what the cut has not reached) ----------
export const Servers: React.FC<{k: number}> = ({k}) => {
  const g = useMemo(() => {
    const shells = merge(SERVERS.map(([x, y, z]) => box(SW, SH, SD, y, x, z)));
    // one amber status light per server on its front panel, so the 30 lights are the 30 servers
    const leds = merge(SERVERS.map(([x, y]) => box(0.12, 0.035, 0.012, y + SH / 2 - 0.02, x - SW / 2 + 0.1, SD / 2 + 0.006)));
    // vent slots on the right of each front panel
    const vents: number[] = [];
    SERVERS.forEach(([x, y]) => {
      for (let v = 0; v < 5; v++) vents.push(x - 0.02, y + 0.07 + v * 0.045, SD / 2 + 0.005, x + SW / 2 - 0.05, y + 0.07 + v * 0.045, SD / 2 + 0.005);
    });
    return {shells, leds, vents: new Float32Array(vents)};
  }, []);
  if (k <= 0.01) return null;
  return (
    <>
      <Ink geo={g.shells} tone={0.5} outline={1.4} width={1} color={PAPER} opacity={k} />
      <InkLines segs={g.vents} width={0.9} opacity={0.7 * k} color={PAPER} />
      <Ink geo={g.leds} edges={false} tone={1} outline={1.4} color={AMBER} opacity={k} />
    </>
  );
};

// ---------- the crate: solid ahead of the sweep, dashed outline behind it ----------
export const Crate: React.FC<{sweep: number}> = ({sweep}) => {
  const sx = X0 + Math.max(0, Math.min(1, sweep)) * CRATE.l;
  const q = Math.round(sx * 40) / 40; // rebuild the solid part only when it changes visibly
  const solid = useMemo(() => (q < X1 - 0.02 ? box(X1 - q, CRATE.h, CRATE.w, CRATE_Y0, (q + X1) / 2, 0) : null), [q]);
  const g = useMemo(() => {
    const whole = box(CRATE.l, CRATE.h, CRATE.w, CRATE_Y0, 0, 0);
    const pallet = merge([box(CRATE.l + 0.2, 0.04, CRATE.w + 0.2, PALLET_H - 0.04), ...[-1, 0, 1].map((i) => box(CRATE.l + 0.2, PALLET_H - 0.04, 0.12, 0, 0, i * (CRATE.w / 2)))]);
    const sheetEdge = seg([[WAYBILL[0] - 0.31, WAYBILL[1] - 0.21, WAYBILL[2] + 0.014], [WAYBILL[0] + 0.31, WAYBILL[1] - 0.21, WAYBILL[2] + 0.014], [WAYBILL[0] + 0.31, WAYBILL[1] + 0.21, WAYBILL[2] + 0.014], [WAYBILL[0] - 0.31, WAYBILL[1] + 0.21, WAYBILL[2] + 0.014], [WAYBILL[0] - 0.31, WAYBILL[1] - 0.21, WAYBILL[2] + 0.014]]);
    const lines: number[] = []; // printed lines on the waybill
    for (let r = 0; r < 5; r++) lines.push(WAYBILL[0] - 0.25, WAYBILL[1] + 0.12 - r * 0.07, WAYBILL[2] + 0.016, WAYBILL[0] + (r === 0 ? 0.25 : 0.1), WAYBILL[1] + 0.12 - r * 0.07, WAYBILL[2] + 0.016);
    return {outline: edgesOf(whole), pallet, sheetEdge, lines: new Float32Array(lines)};
  }, []);
  const seen = sx > WAYBILL[0] + 0.32 ? 0.35 : 1; // the sheet goes faint once the sweep has passed it
  return (
    <>
      <Ink geo={g.pallet} tone={0.4} outline={1.2} width={0.9} />
      <InkLines segs={g.outline} width={1.6} opacity={0.9} dash={0.12} />
      {solid ? <Ink geo={solid} tone={0.55} outline={1.8} width={1.2} /> : null}
      <mesh position={[WAYBILL[0], WAYBILL[1], WAYBILL[2] + 0.012]}>
        <planeGeometry args={[0.62, 0.42]} />
        <meshBasicMaterial color={PAPER} transparent opacity={seen} toneMapped={false} />
      </mesh>
      <InkLines segs={g.sheetEdge} width={1.2} opacity={seen} color={PAPER} />
      <InkLines segs={g.lines} width={1.4} opacity={0.9 * seen} color="#050505" />
    </>
  );
};

/** The cut line: a dashed outline where the cutaway has reached, drawing convention only (no light, no machine). */
const Sweep: React.FC<{sweep: number}> = ({sweep}) => {
  if (sweep <= 0 || sweep >= 1) return null;
  const x = X0 + sweep * CRATE.l;
  const frame = seg([[x, CRATE_Y0, -CRATE.w / 2], [x, CRATE_Y0 + CRATE.h, -CRATE.w / 2], [x, CRATE_Y0 + CRATE.h, CRATE.w / 2], [x, CRATE_Y0, CRATE.w / 2], [x, CRATE_Y0, -CRATE.w / 2]]);
  return <InkLines segs={frame} width={2.6} color={PAPER} dash={0.1} fog={false} />;
};

// ---------- scene ----------
export type CipState = {pose: CamPose; sweep: number};

const Scene: React.FC<CipState> = ({pose, sweep}) => (
  <>
    <Rig pose={pose} />
    <FogRig pose={pose} />
    <Warehouse />
    <Servers k={sweep > 0 ? 1 : 0} />
    <Crate sweep={sweep} />
    <Sweep sweep={sweep} />
  </>
);

export const CipCanvas: React.FC<CipState> = (s) => (
  <ThreeCanvas width={1080} height={CANVAS_H} dpr={2} camera={{near: 0.1, far: 400}} style={{position: 'absolute', left: 0, top: CANVAS_TOP, maskImage: FADE, WebkitMaskImage: FADE}}>
    <Scene {...s} />
  </ThreeCanvas>
);

export const cipProj = (pose: CamPose) => projector(pose, 1080, CANVAS_H, CANVAS_TOP);

// ---------- one take: the crate and its waybill, the sweep, then round to the open side ----------
type Key = {t: number} & CamPose;
export const CIP_KEYS: Key[] = [
  {t: 3.0, pos: [-6.4, 3.4, 7.0], target: [0, 1.0, 0], fov: 42}, // crate on its pallet, racks behind, waybill on the front
  {t: 5.6, pos: [-4.8, 2.8, 5.6], target: [-0.3, 1.1, 0], fov: 42}, // slow push in on the waybill (2.6 s)
  {t: 8.4, pos: [-2.0, 2.9, 5.2], target: [0.75, 1.1, 0], fov: 42}, // drift with the cut, crate easing left of the series tag
  {t: 11.0, pos: [1.6, 5.0, 6.4], target: [1.5, -0.95, 0], fov: 42}, // rise so the crate sits above the count chip and left of the series tag (2.6 s)
  {t: 14.6, pos: [4.0, 5.6, 7.0], target: [1.6, -0.85, 0], fov: 42},
];
const lerp = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const sine = (k: number) => 0.5 - 0.5 * Math.cos(Math.PI * k);
export const cipPose = (t: number): CamPose => {
  const next = CIP_KEYS.findIndex((k) => k.t > t);
  const i = next < 0 ? CIP_KEYS.length - 1 : Math.max(0, next - 1);
  const a = CIP_KEYS[i];
  const b = CIP_KEYS[Math.min(i + 1, CIP_KEYS.length - 1)];
  const k = b.t > a.t ? sine(Math.max(0, Math.min(1, (t - a.t) / (b.t - a.t)))) : 0;
  return {pos: lerp(a.pos, b.pos, k), target: lerp(a.target, b.target, k), fov: a.fov + (b.fov - a.fov) * k};
};
