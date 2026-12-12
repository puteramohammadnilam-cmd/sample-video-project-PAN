import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {CamPose, Rig, V3, projector} from '../../../components/three/Stage';
import {Body, assertPhysics} from '../../../components/three/physics';
import {FogRig, Ink, InkLines, edgesOf} from '../../inkline/Ink';
import {box, merge} from '../../inkline/kit/geo';
import {AMBER} from '../ui';

// Ink-line 3D of the MRA customs bench at Sir Seewoosagur Ramgoolam airport (RADAR 29 Okt 2026): the checked bag comes out of
// the scanner ("a scan of the passenger's checked luggage revealed anomalies, prompting a physical examination"), the lid opens,
// and the 17 black vacuum-sealed sachets hidden among the clothes light amber one by one (MRA press release, 27 Okt 2026).
// ILUSTRASI: the bench, the bag and where each sachet sits are our drawing. Physics (feedback-3d-physics): the bag is a Body
// that clears the scanner, stays on the belt and the table, and slows to a stop; the lid turns on its hinge as part of the bag.
// Metres, bag stopping at the origin, belt along +x, hinge on the far side (-z). Facts: research/radar_mauritius_ganja_facts.md.

export const CANVAS_TOP = 380;
export const CANVAS_H = 660;
const FADE = 'linear-gradient(to bottom, transparent 0%, black 6%, black 82%, transparent 97%)';
const PAPER = '#D8D6CF';
const SHELL = '#4A4945'; // dark hard-shell case, dimmed into the night palette
const EDGE = '#1A1A18';
const SACHET = '#141413';
const CLOTH = '#9A9890'; // folded clothes, light so the black sachets stand out among them

const BENCH_Y = 0.85; // belt and table top
const BAG = {l: 0.76, h: 0.15, w: 0.5}; // base half of the case, lying flat
const LID_H = 0.11;
/** Story time the 3D take starts. */
export const T0 = 6.0;
const SLIDE: [number, number] = [T0 + 0.2, T0 + 2.6];
const X_FROM = -1.6; // 1.6 m in 2.4 s with sine easing: peak 2.7 m/s², well inside the 8 m/s² rule
const sine = (k: number) => 0.5 - 0.5 * Math.cos(Math.PI * Math.max(0, Math.min(1, k)));
/** Where the bag's centre is along the belt at story time t. */
export const bagX = (t: number) => X_FROM * (1 - sine((t - SLIDE[0]) / (SLIDE[1] - SLIDE[0])));
export const LID: [number, number] = [T0 + 3.0, T0 + 4.0];
/** Sachet i lights at LIT0 + i * LIT_STEP. */
export const LIT0 = T0 + 4.2;
export const LIT_STEP = 0.12;

const TUNNEL: {x: number; l: number; h: number; w: number} = {x: -2.95, l: 1.4, h: 0.95, w: 0.95};
const BODIES: Body[] = [
  {name: 'beg', size: [BAG.l, BAG.h + LID_H, BAG.w], at: (t) => ({p: [bagX(t), BENCH_Y, 0]}), ground: () => BENCH_Y},
  {name: 'pengimbas', size: [TUNNEL.l + 0.2, TUNNEL.h, TUNNEL.w + 0.1], at: () => ({p: [TUNNEL.x, BENCH_Y, 0]})},
];

// ---------- the bench: scanner tunnel, roller belt, inspection table, screen ----------
const Bench: React.FC = () => {
  const g = useMemo(() => {
    const tunnel = merge([
      box(TUNNEL.l, 0.08, TUNNEL.w, BENCH_Y + TUNNEL.h - 0.08, TUNNEL.x, 0), // roof
      box(TUNNEL.l, TUNNEL.h, 0.08, BENCH_Y, TUNNEL.x, -TUNNEL.w / 2 + 0.04),
      box(TUNNEL.l, TUNNEL.h, 0.08, BENCH_Y, TUNNEL.x, TUNNEL.w / 2 - 0.04),
      box(TUNNEL.l + 0.2, BENCH_Y, TUNNEL.w + 0.1, 0, TUNNEL.x, 0), // cabinet under the belt
    ]);
    const table = merge([box(2.2, 0.06, 1.0, BENCH_Y - 0.06, 0.4, 0), ...[-0.6, 1.4].flatMap((x) => [-0.42, 0.42].map((z) => box(0.06, BENCH_Y - 0.06, 0.06, 0, x, z)))]);
    const lines: number[] = [];
    for (let x = -3.6; x < -0.75; x += 0.12) lines.push(x, BENCH_Y + 0.005, -0.4, x, BENCH_Y + 0.005, 0.4); // rollers
    lines.push(-3.65, BENCH_Y, -0.45, -0.7, BENCH_Y, -0.45, -3.65, BENCH_Y, 0.45, -0.7, BENCH_Y, 0.45);
    // lead curtain strips at the tunnel mouth
    const mouth = TUNNEL.x + TUNNEL.l / 2;
    for (let z = -0.38; z <= 0.39; z += 0.095) lines.push(mouth, BENCH_Y + TUNNEL.h - 0.1, z, mouth, BENCH_Y + 0.25, z);
    const screen = merge([box(0.05, 0.6, 0.05, BENCH_Y, -1.7, -0.75), box(0.7, 0.42, 0.04, BENCH_Y + 0.6, -1.7, -0.75)]);
    return {tunnel, table, screen, lines: new Float32Array(lines)};
  }, []);
  return (
    <>
      <Ink geo={g.tunnel} tone={0.3} outline={1.3} width={1} />
      <Ink geo={g.table} tone={0.4} outline={1.2} width={0.9} />
      <Ink geo={g.screen} tone={0.25} outline={1.2} width={0.9} />
      <InkLines segs={g.lines} width={1.2} opacity={0.6} />
    </>
  );
};

// ---------- the bag: open-top base, hinged lid, wheels and handle at one end ----------
const wallT = 0.025;
const Bag: React.FC<{lid: number}> = ({lid}) => {
  const g = useMemo(() => {
    const {l, h, w} = BAG;
    const base = merge([
      box(l, 0.02, w, 0),
      box(l, h, wallT, 0, 0, -w / 2 + wallT / 2),
      box(l, h, wallT, 0, 0, w / 2 - wallT / 2),
      box(wallT, h, w, 0, -l / 2 + wallT / 2, 0),
      box(wallT, h, w, 0, l / 2 - wallT / 2, 0),
    ]);
    const wheels = merge([-0.17, 0.17].map((z) => box(0.05, 0.07, 0.05, 0.02, -l / 2 - 0.025, z))); // spinner wheels at the bottom end
    const handle = merge([box(0.04, 0.05, 0.22, h * 0.45, -l / 2 - 0.02, 0), box(0.03, 0.03, 0.03, 0.02, -l / 2 - 0.02, -0.09), box(0.03, 0.03, 0.03, 0.02, -l / 2 - 0.02, 0.09)]);
    // telescopic trolley handle along the base, the case's tell-tale shape
    const trolley = merge([box(0.5, 0.02, 0.02, 0.005, -0.1, -0.08), box(0.5, 0.02, 0.02, 0.005, -0.1, 0.08), box(0.03, 0.025, 0.2, 0.005, 0.15, 0)]);
    // shell ribs on the lid, the case's look
    const ribs: number[] = [];
    for (const z of [-0.12, 0, 0.12]) ribs.push(-l / 2 + 0.04, LID_H + 0.002, z + w / 2, l / 2 - 0.04, LID_H + 0.002, z + w / 2);
    const lidGeo = merge([box(l, 0.02, w, LID_H - 0.02, 0, w / 2), box(l, LID_H, wallT, 0, 0, wallT / 2), box(l, LID_H, wallT, 0, 0, w - wallT / 2), box(wallT, LID_H, w, 0, -l / 2 + wallT / 2, w / 2), box(wallT, LID_H, w, 0, l / 2 - wallT / 2, w / 2)]);
    return {base, wheels, handle, trolley, lidGeo, ribs: new Float32Array(ribs)};
  }, []);
  const a = (Math.PI * 0.6) * sine(lid); // opens to 108°
  return (
    <>
      <Ink geo={g.base} tone={0.3} outline={1.5} width={1} color={SHELL} />
      <Ink geo={g.wheels} tone={0.2} outline={1.2} width={0.8} />
      <Ink geo={g.handle} tone={0.25} outline={1.2} width={0.8} />
      <Ink geo={g.trolley} tone={0.25} outline={1} width={0.8} pos={[0, -0.03, 0]} />
      <group position={[0, BAG.h, -BAG.w / 2]} rotation={[-a, 0, 0]}>
        <Ink geo={g.lidGeo} tone={0.3} outline={1.5} width={1} color={SHELL} />
        <InkLines segs={g.ribs} width={1.2} color={EDGE} fog={false} />
      </group>
    </>
  );
};

// ---------- inside: clothes, and the 17 sachets among them ----------
const COLS = 5;
const ROWS = 4;
const SKIP = new Set([6, 13, 17]); // three grid spots are clothes, so 17 sachets
export const SACHETS: V3[] = Array.from({length: COLS * ROWS}, (_, i) => i)
  .filter((i) => !SKIP.has(i))
  .map((i) => [-0.29 + (i % COLS) * 0.145, 0.03, -0.165 + Math.floor(i / COLS) * 0.11] as V3);
const Contents: React.FC<{lit: (i: number) => number}> = ({lit}) => {
  const g = useMemo(() => {
    const clothes = merge([
      box(0.7, 0.03, 0.44, 0.02), // folded layer under everything
      ...[...SKIP].map((i) => box(0.135, 0.05, 0.1, 0.03, -0.29 + (i % COLS) * 0.145, -0.165 + Math.floor(i / COLS) * 0.11)),
      box(0.12, 0.05, 0.44, 0.09, 0.33, 0).rotateZ(0.05), // a rolled shirt along the end wall
    ]);
    // fold creases on the folded clothes, so they read as fabric and not as more packets
    const folds: number[] = [];
    for (const i of SKIP) {
      const cx = -0.29 + (i % COLS) * 0.145;
      const cz = -0.165 + Math.floor(i / COLS) * 0.11;
      folds.push(cx - 0.06, 0.081, cz, cx + 0.06, 0.081, cz, cx - 0.06, 0.081, cz + 0.025, cx + 0.06, 0.081, cz + 0.025);
    }
    for (let z = -0.18; z <= 0.19; z += 0.06) folds.push(0.28, 0.141, z, 0.38, 0.141, z);
    const one = box(0.125, 0.05, 0.095, 0);
    return {clothes, one, oneEdges: edgesOf(one), folds: new Float32Array(folds)};
  }, []);
  return (
    <>
      <Ink geo={g.clothes} tone={0.85} outline={0.8} width={0.7} color={CLOTH} opacity={1} />
      <InkLines segs={g.folds} width={1} color={EDGE} fog={false} />
      {SACHETS.map((p, i) => {
        const k = lit(i);
        // black sachets as MRA describes them; a found one keeps its black fill and gets an amber outline
        return (
          <group key={i}>
            <Ink geo={g.one} pos={p} tone={0.12} outline={k > 0 ? 0 : 1.2} width={1} color={SACHET} />
            {k > 0 ? (
              <group position={p}>
                <InkLines segs={g.oneEdges} color={AMBER} width={2.6} fog={false} />
              </group>
            ) : null}
          </group>
        );
      })}
    </>
  );
};

// ---------- scene ----------
export type BegState = {pose: CamPose; t: number};

const Scene: React.FC<BegState> = ({pose, t}) => {
  assertPhysics('RADAR Mauritius bag bench', BODIES, [SLIDE[0], SLIDE[1] + 0.5], {clearance: 0.15});
  const lid = Math.max(0, Math.min(1, (t - LID[0]) / (LID[1] - LID[0])));
  const lit = (i: number) => (t >= LIT0 + i * LIT_STEP ? 1 : 0);
  return (
    <>
      <Rig pose={pose} />
      <FogRig pose={pose} />
      <Bench />
      <group position={[bagX(t), BENCH_Y, 0]}>
        <Bag lid={lid} />
        <Contents lit={lit} />
      </group>
    </>
  );
};

export const BegCanvas: React.FC<BegState> = (s) => (
  <ThreeCanvas width={1080} height={CANVAS_H} dpr={2} camera={{near: 0.05, far: 200}} style={{position: 'absolute', left: 0, top: CANVAS_TOP, maskImage: FADE, WebkitMaskImage: FADE}}>
    <Scene {...s} />
  </ThreeCanvas>
);

export const begProj = (pose: CamPose) => projector(pose, 1080, CANVAS_H, CANVAS_TOP);

// ---------- one take: out of the scanner, onto the table, the lid opens, the camera looks in ----------
type Key = {t: number} & CamPose;
export const BEG_KEYS: Key[] = [
  {t: T0, pos: [0.9, 2.1, 2.9], target: [-1.3, 0.95, 0], fov: 40}, // the scanner and the belt, bag inside the mouth
  {t: SLIDE[1], pos: [0.9, 1.95, 2.2], target: [-0.1, 0.95, 0], fov: 40}, // follows it onto the table (2.4 s)
  {t: LIT0 - 0.2, pos: [0.35, 2.05, 1.25], target: [0.0, 0.9, -0.02], fov: 40}, // over the open case (2.2 s)
  {t: T0 + 10.0, pos: [-0.25, 2.15, 1.05], target: [0.02, 0.88, 0.0], fov: 40},
];
const lerp = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
export const begPose = (t: number): CamPose => {
  const next = BEG_KEYS.findIndex((k) => k.t > t);
  const i = next < 0 ? BEG_KEYS.length - 1 : Math.max(0, next - 1);
  const a = BEG_KEYS[i];
  const b = BEG_KEYS[Math.min(i + 1, BEG_KEYS.length - 1)];
  const k = b.t > a.t ? sine((t - a.t) / (b.t - a.t)) : 0;
  return {pos: lerp(a.pos, b.pos, k), target: lerp(a.target, b.target, k), fov: a.fov + (b.fov - a.fov) * k};
};
