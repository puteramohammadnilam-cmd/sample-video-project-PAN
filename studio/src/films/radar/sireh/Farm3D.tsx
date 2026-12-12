import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {C} from '../../../lib/theme';
import {CamPose, Rig, V3, projector} from '../../../components/three/Stage';
import {FogRig, Ink, InkLines, edgesOf} from '../../inkline/Ink';
import {Figure, STAND} from '../../inkline/Figure';
import {KampungHouse} from '../../inkline/kit/Buildings';
import {box, cyl, gable, merge, plan} from '../../inkline/kit/geo';
import {AMBER, MONO} from '../ui';

// Ink-line 3D of the Tanah Merah sireh farm (RADAR 18 Okt 2026): rows of wooden stakes with vines, a half-built structure,
// enforcement tape drawn round the plot, and 4 faceless figures (1 showed a UNHCR card, 3 showed no document).
// ILUSTRASI, not to scale (the real farm is more than 2 ha). Facts: research/radar_sireh_rohingya_facts.md. Metres, front +z.

export const CANVAS_TOP = 300;
export const CANVAS_H = 720;

const ROWS = Array.from({length: 8}, (_, i) => -11 + i * 3); // z of each stake row
const COLS = Array.from({length: 15}, (_, i) => -19 + i * 2.2); // x of each stake
const STAKES: V3[] = ROWS.flatMap((z) => COLS.map((x, j) => [x + ((j * 7 + z * 3) % 5) * 0.06, 0, z] as V3));
const FRAME_AT: V3 = [20, 0, 2]; // half-built structure
// tape posts round the seized plot and the structure (closed loop)
const TAPE: V3[] = [[-21.5, 1, 12.5], [-21.5, 1, -13.5], [27, 1, -13.5], [27, 1, 12.5], [-21.5, 1, 12.5]];
export const FIGS: V3[] = [[16.6, 0, 15.4], [18.6, 0, 16.0], [20.4, 0, 15.2], [22.2, 0, 15.8]];

const seg = (pts: V3[]) => new Float32Array(pts.slice(1).flatMap((p, i) => [...pts[i], ...p]));
const cumLen = (pts: V3[]) => pts.reduce<number[]>((a, p, i) => [...a, i ? a[i - 1] + Math.hypot(p[0] - pts[i - 1][0], p[2] - pts[i - 1][2]) : 0], []);
const TAPE_L = cumLen(TAPE);
/** Tape drawn up to fraction u of its length, plus its post positions so far. */
const tapeTo = (u: number) => {
  const d = Math.min(1, Math.max(0, u)) * TAPE_L[TAPE_L.length - 1];
  const i = Math.max(1, TAPE_L.findIndex((l) => l >= d));
  const k = (d - TAPE_L[i - 1]) / (TAPE_L[i] - TAPE_L[i - 1] || 1);
  const [a, b] = [TAPE[i - 1], TAPE[i]];
  const tip: V3 = [a[0] + (b[0] - a[0]) * k, 1, a[2] + (b[2] - a[2]) * k];
  const pts = [...TAPE.filter((_, j) => TAPE_L[j] <= d), tip];
  return pts.length > 1 ? seg(pts) : new Float32Array(6);
};

/** A vine twisting up one stake (thin line); the leaves are separate plates (leafGeo). */
const vine = ([x, , z]: V3, phase: number): number[] => {
  const out: number[] = [];
  const N = 9;
  for (let i = 0; i < N; i++) {
    const a0 = phase + i * 1.3;
    const a1 = a0 + 1.3;
    out.push(x + Math.cos(a0) * 0.16, 0.25 + (i / N) * 2.2, z + Math.sin(a0) * 0.16, x + Math.cos(a1) * 0.16, 0.25 + ((i + 1) / N) * 2.2, z + Math.sin(a1) * 0.16);
  }
  return out;
};
/** Heart-ish sireh leaves: flat plates hung round each stake, more near the top. */
const leafGeo = () => {
  const leaf = plan([[0, 0], [0.16, 0.12], [0.2, 0.3], [0, 0.42], [-0.2, 0.3], [-0.16, 0.12]], 0.015);
  return merge(
    STAKES.flatMap(([x, , z], s) =>
      Array.from({length: 7}, (_, i) => {
        const a = s * 2.1 + i * 2.4;
        const y = 0.5 + i * 0.32;
        return leaf.clone().rotateX(-Math.PI / 2 + 0.9).rotateY(a).translate(x + Math.cos(a) * 0.2, y, z - Math.sin(a) * 0.2);
      }),
    ),
  );
};

const Farm: React.FC = () => {
  const g = useMemo(() => {
    const stakes = merge(STAKES.map(([x, , z]) => cyl(0.07, 2.7, 0, x, z, 6)));
    const rails = new Float32Array(ROWS.flatMap((z) => [COLS[0], 2.62, z, COLS[COLS.length - 1] + 0.3, 2.62, z]));
    const vines = new Float32Array(STAKES.flatMap((p, i) => vine(p, i * 0.9)));
    const leaves = leafGeo();
    const plot = seg([[-20.5, 0, 11.5], [-20.5, 0, -12.5], [13.5, 0, -12.5], [13.5, 0, 11.5], [-20.5, 0, 11.5]]);
    const track = seg([[-40, 0, 19], [40, 0, 19]]);
    const [fx, , fz] = FRAME_AT;
    const posts = merge([-3.5, 0, 3.5].flatMap((x) => [-2.5, 2.5].map((z) => box(0.3, 4.6, 0.3, 0, fx + x, fz + z))));
    const floor = box(7.6, 0.25, 5.6, 1.4, fx, fz);
    const back = box(7.4, 1.8, 0.15, 1.65, fx, fz - 2.55);
    const roofGhost = edgesOf(gable(7.6, 6.2, 2.2, 4.6).translate(fx, 0, fz), 20);
    const beams = seg([[fx - 3.6, 4.6, fz - 2.6], [fx + 3.6, 4.6, fz - 2.6], [fx + 3.6, 4.6, fz + 2.6], [fx - 3.6, 4.6, fz + 2.6], [fx - 3.6, 4.6, fz - 2.6]]);
    return {stakes, rails, vines, leaves, plot, track, posts, floor, back, roofGhost, beams};
  }, []);
  return (
    <>
      <InkLines segs={g.track} width={1.6} opacity={0.45} />
      <InkLines segs={g.plot} width={1.6} opacity={0.4} dash={0.6} />
      <Ink geo={g.stakes} tone={0.35} width={1.1} outline={1.2} />
      <InkLines segs={g.rails} width={1.3} opacity={0.75} />
      <InkLines segs={g.vines} width={1.1} opacity={0.6} />
      <Ink geo={g.leaves} tone={0.55} width={0.8} opacity={0.75} angle={60} />
      <Ink geo={g.posts} tone={0.45} outline={1.8} width={1.2} />
      <Ink geo={g.floor} tone={0.4} outline={1.8} width={1.2} />
      <Ink geo={g.back} tone={0.5} outline={1.8} width={1.2} />
      <InkLines segs={g.beams} width={1.6} opacity={0.8} />
      <InkLines segs={g.roofGhost} width={1.5} opacity={0.55} dash={0.45} />
      <group position={[-34, 0, -30]}>
        <KampungHouse />
      </group>
      <group position={[-8, 0, -34]} rotation={[0, 0.3, 0]}>
        <KampungHouse />
      </group>
    </>
  );
};

export type FarmState = {t: number; pose: CamPose; tape: number; figs: number};

const Scene: React.FC<FarmState> = ({pose, tape, figs}) => {
  const posts = useMemo(() => merge(TAPE.slice(0, -1).map(([x, , z]) => box(0.14, 1.25, 0.14, 0, x, z))), []);
  return (
    <>
      <Rig pose={pose} />
      <FogRig pose={pose} />
      <Farm />
      {tape > 0 ? <Ink geo={posts} tone={0.5} outline={1.4} width={1} color={AMBER} opacity={Math.min(1, tape * 3)} /> : null}
      <InkLines segs={tapeTo(tape)} color={AMBER} width={6} />
      {figs > 0
        ? FIGS.map((p, i) => (
            <Figure key={i} pose={STAND} pos={p} yaw={-0.35 + i * 0.12} status={i === 0 ? 'confirmed' : 'alleged'} color={i === 0 ? AMBER : C.ink} bob={(1 - Math.min(1, figs * 4 - i * 0.6)) * -2.2} />
          ))
        : null}
    </>
  );
};

export const FarmCanvas: React.FC<FarmState & {top?: number; h?: number}> = ({top = CANVAS_TOP, h = CANVAS_H, ...s}) => (
  <ThreeCanvas width={1080} height={h} dpr={2} camera={{near: 0.2, far: 400}} style={{position: 'absolute', left: 0, top}}>
    <Scene {...s} />
  </ThreeCanvas>
);

export const FARM_WIDE: CamPose = {pos: [-22, 21, 30], target: [-2, 0, -1], fov: 44};
export const FARM_STRUCT: CamPose = {pos: [-6, 13, 34], target: [7, 1.2, 1], fov: 44};
export const FARM_PEOPLE: CamPose = {pos: [15.5, 2.6, 25.5], target: [19.4, 0.7, 15], fov: 40};
const lerp = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
export const mixPose = (a: CamPose, b: CamPose, k: number): CamPose => ({pos: lerp(a.pos, b.pos, k), target: lerp(a.target, b.target, k), fov: a.fov + (b.fov - a.fov) * k});

/** Screen point of a scene point for the current pose (HTML callouts). */
export const farmProj = (pose: CamPose) => projector(pose, 1080, CANVAS_H, CANVAS_TOP);
export const FARM_PTS = {stakes: [-6, 2.0, -2] as V3, frame: [20, 3.4, 2] as V3, tape: [-21.5, 1, 0] as V3, card: [16.6, 1.7, 15.4] as V3, nodoc: [20.4, 1.8, 15.6] as V3};

export const FarmIlus: React.FC<{k: number; y: number}> = ({k, y}) => (
  <div style={{position: 'absolute', left: 64, top: y, opacity: k, fontFamily: MONO, fontSize: 22, letterSpacing: 3, color: '#A9A8A2'}}>ILUSTRASI 3D, BUKAN LOKASI SEBENAR</div>
);
