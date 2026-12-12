import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {CamPose, Rig, V3, projector} from '../../../components/three/Stage';
import {Body, assertPhysics, fall} from '../../../components/three/physics';
import {FogRig, Ink, InkLines, edgesOf} from '../../inkline/Ink';
import {box} from '../../inkline/kit/geo';
import {AMBER} from '../ui';

// Ink-line 3D pay slips (RADAR 3 Nov 2026 v2): three stacks in time order on a floor, one slip per month of the minimum wage it
// takes to pay for a wedding. ILUSTRASI; the canvas is transparent over a real pelamin photo. Slips drop a short way onto the pile
// with fall(); nothing passes through anything. Metres, floor at y = 0, camera on +z.
// Facts: RM20,047 at RM900 a decade before the survey (22 months), RM27,332 at RM1,500 in the survey (18), at RM1,700 now (16).

export const CANVAS_TOP = 505;
export const CANVAS_H = 560;
export type StackKey = 'then' | 'study' | 'now';
export const SLIP_GAP = 0.1; // s between slips
export const SLIPS: Record<StackKey, number> = {then: 22, study: 18, now: 16};

const FADE = 'linear-gradient(to bottom, transparent 0%, black 6%, black 88%, transparent 98%)';
const PAPER = '#D8D6CF';

// Pay slips: flat boxes, deliberately thick so the count reads. Stack height is exactly count * STEP.
const SLIP_W = 0.9;
const SLIP_D = 0.6;
const STEP = 0.06;
const DROP = 0.3; // release height above the pile
const BOUNCE = 0.1; // paper barely settles; it must be over before the next slip lands
const BODY_GAP = 0.001; // physics bodies are 1 mm thinner than drawn, so a slip at rest is not read as inside the one below
const LABEL_LIFT = 0.08;
const STACK_X: Record<StackKey, number> = {then: -1.6, study: -0.15, now: 1.3}; // left of centre: TikTok's rail owns the right edge
const STACK_KEYS: StackKey[] = ['then', 'study', 'now'];
const STACK_Z = 1.85;

type Slip = {which: StackKey; i: number; at: number; x: number; color: string; tone: number};
const slipsFrom = (at: Record<StackKey, number>): Slip[] =>
  STACK_KEYS.flatMap((k) =>
    Array.from({length: SLIPS[k]}, (_, i): Slip => ({which: k, i, at: at[k] + i * SLIP_GAP, x: STACK_X[k], color: k === 'now' ? AMBER : PAPER, tone: k === 'now' ? 0.9 : 0.8})),
  );
const yOf = (s: Slip, t: number) => s.i * STEP + fall(t, s.at, DROP, BOUNCE);

const bodiesOf = (slips: Slip[]): Body[] =>
  slips.map(
    (s): Body => ({
      name: `${s.which} slip ${s.i}`,
      size: [SLIP_W, STEP - BODY_GAP, SLIP_D],
      at: (t: number) => ({p: [s.x, yOf(s, t), STACK_Z]}),
      maxAccel: Infinity, // gravity, and the settle on the pile
    }),
  );

const floorSegs = (): Float32Array => {
  const along = [-3, -2, -1, 0, 1, 2, 3].flatMap((x) => [x, 0, 0.5, x, 0, 3]);
  const across = [0.5, 1.5, 2.5, 3].flatMap((z) => [-3, 0, z, 3, 0, z]);
  return new Float32Array([...along, ...across]);
};

const SlipMesh: React.FC<{s: Slip; t: number; geo: ReturnType<typeof box>; segs: Float32Array}> = ({s, t, geo, segs}) => {
  if (t < s.at) return null; // not released yet
  return (
    <group position={[s.x, yOf(s, t), STACK_Z]}>
      <Ink geo={geo} segs={segs} tone={s.tone} outline={2.8} width={2} color={s.color} opacity={1} />
    </group>
  );
};

export type SlipsState = {pose: CamPose; t: number; at: Record<StackKey, number>; span: [number, number]};
const Scene: React.FC<SlipsState> = ({pose, t, at, span}) => {
  const slips = useMemo(() => slipsFrom(at), [at]);
  const geo = useMemo(() => box(SLIP_W, STEP, SLIP_D), []);
  const segs = useMemo(() => edgesOf(geo), [geo]);
  const floor = useMemo(() => floorSegs(), []);
  const bodies = useMemo(() => bodiesOf(slips), [slips]);
  // assertPhysics sweeps all the bodies over the span once per key; the key carries the timings so another take is checked afresh.
  assertPhysics(`RADAR kahwin slips ${at.then} ${at.study} ${at.now} ${span[0]} ${span[1]}`, bodies, span, {clearance: 0.02});
  return (
    <>
      <Rig pose={pose} />
      <FogRig pose={pose} />
      <InkLines segs={floor} width={1.1} opacity={0.4} />
      {slips.map((s) => (
        <SlipMesh key={`${s.which}${s.i}`} s={s} t={t} geo={geo} segs={segs} />
      ))}
    </>
  );
};

export const SlipsCanvas: React.FC<SlipsState> = (s) => (
  <ThreeCanvas width={1080} height={CANVAS_H} dpr={2} camera={{near: 0.1, far: 200}} style={{position: 'absolute', left: 0, top: CANVAS_TOP, maskImage: FADE, WebkitMaskImage: FADE}}>
    <Scene {...s} />
  </ThreeCanvas>
);

/** Slow sine drift; the three stacks stay inside the band and left of TikTok's rail. */
export const slipsPose = (t: number, t0: number, t1: number): CamPose => {
  const k = Math.max(0, Math.min(1, (t - t0) / Math.max(1e-6, t1 - t0)));
  const d = Math.sin((k - 0.5) * Math.PI * 0.8) / Math.sin(0.4 * Math.PI); // -1..1, still moving at both ends
  const pos: V3 = [0.25 * d, 1.85 - 0.05 * d, 6 - 0.15 * d];
  return {pos, target: [0, 0.8, 0.5], fov: 38};
};
export const slipsProj = (pose: CamPose) => projector(pose, 1080, CANVAS_H, CANVAS_TOP);

/** How many slips have been released at time t (0..n); slip i is released at `at + i * step`. */
export const slipsOn = (t: number, at: number, step: number, n: number): number => Array.from({length: n}, (_, i) => at + i * step).filter((a) => a <= t).length;

/** World point just above the top of a stack holding `count` slips (centre of the stack), for HTML labels. */
export const stackTop = (which: StackKey, count: number): V3 => [STACK_X[which], count * STEP + LABEL_LIFT, STACK_Z];
