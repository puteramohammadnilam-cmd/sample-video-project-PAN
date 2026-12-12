import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {C} from '../../../lib/theme';
import {CamPose, Rig, V3, projector} from '../../../components/three/Stage';
import {FogRig, Ink, InkLines, edgesOf} from '../../inkline/Ink';
import {Figure, HEAD_DOWN, ON_PHONE, STAND} from '../../inkline/Figure';
import {Flats, Office, Shophouses} from '../../inkline/kit/Buildings';
import {Cash, Phone} from '../../inkline/kit/Props';
import {box} from '../../inkline/kit/geo';
import {AMBER} from '../ui';

// Ink-line 3D for RADAR Geng Yunaa (22 Okt 2026). Three sets far apart in one world, one camera per beat:
// A (x 0): a night town with a giant phone standing in the street (the Telegram ads). B (x 200): the 10 members as
// faceless figures; 7 get drawn cages (SOSMA), 2 already held elsewhere, 1 still wanted. C (x 400): 100 cash bundles
// drop into a 10 x 10 block, one per customer a day. ILUSTRASI; no victims are drawn. Facts: research/radar_yunaa_facts.md.

export const CANVAS_TOP = 300;
export const CANVAS_H = 720;

// ---------- set A: the town and the phone ----------
const PHONE_SCALE = 46; // 7.5 x 15.5 cm phone -> about 3.5 x 7 m
const Town: React.FC = () => {
  const ground = useMemo(() => edgesOf(box(120, 0.05, 120, -0.05, 0, -20), 30), []);
  return (
    <>
      <InkLines segs={ground} width={1} opacity={0.25} />
      <group position={[-42, 0, -48]}>
        <Flats />
      </group>
      <group position={[44, 0, -52]} rotation={[0, -0.25, 0]}>
        <Flats />
      </group>
      <group position={[0, 0, -26]}>
        <Shophouses />
      </group>
      <group position={[-30, 0, -6]} rotation={[0, 0.5, 0]}>
        <Office />
      </group>
      <group position={[0, 0, 0]} scale={PHONE_SCALE} rotation={[0.35, 0, 0]}>
        <Phone color={AMBER} />
      </group>
    </>
  );
};
export const PHONE_SCREEN: V3[] = [[-1.5, 6.6, 0.4], [1.5, 6.6, 0.4], [1.5, 0.6, 0.4], [-1.5, 0.6, 0.4]];

// ---------- set B: the gang ----------
export const GANG_X = 200;
// 10 members: the leader in front (one of the 7 held under SOSMA), 6 more SOSMA detainees, 2 already in custody on other
// cases (Kajang Prison, Henry Gurney School), 1 identified and still wanted
export const GANG: {p: V3; role: 'leader' | 'sosma' | 'held' | 'wanted'}[] = [
  {p: [GANG_X, 0, 4], role: 'leader'},
  ...[-4.5, -1.5, 1.5, 4.5].map((x) => ({p: [GANG_X + x, 0, 1.2] as V3, role: 'sosma' as const})),
  ...[-4.5, -1.5].map((x) => ({p: [GANG_X + x, 0, -1.8] as V3, role: 'sosma' as const})),
  ...[1.5, 4.5].map((x) => ({p: [GANG_X + x, 0, -1.8] as V3, role: 'held' as const})),
  {p: [GANG_X + 3.6, 0, 3.6], role: 'wanted'},
];
const CAGED = GANG.map((g) => g.role === 'leader' || g.role === 'sosma');
const cageSegs = (p: V3) => edgesOf(box(1.7, 2.4, 1.7, 0, p[0], p[2]), 20);

// ---------- set C: the money ----------
export const CASH_X = 400;
const CASH_SCALE = 5;
const cashAt = (i: number): V3 => [CASH_X + (i % 10) * 1.8 - 8.1, 0, Math.floor(i / 10) * 1.1 - 5];

export type YunaaState = {t: number; pose: CamPose; set: 'A' | 'B' | 'C'; cages: number; cash: number; phoneGlow: number};

const Scene: React.FC<YunaaState> = ({pose, set, cages, cash}) => (
  <>
    <Rig pose={pose} />
    <FogRig pose={pose} />
    {set === 'A' ? (
      <>
        <Town />
        {[[-9, 0, 9], [10, 0, 7]].map((p, i) => (
          <Figure key={i} pose={i === 0 ? ON_PHONE : HEAD_DOWN} pos={p as V3} yaw={i === 0 ? 0.6 : -0.5} status="unknown" color={C.ink} hold={i === 0 ? <Phone /> : undefined} />
        ))}
      </>
    ) : null}
    {set === 'B'
      ? GANG.map((g, i) => {
          const color = g.role === 'leader' ? AMBER : C.ink;
          const status = g.role === 'wanted' ? 'alleged' : g.role === 'held' ? 'unknown' : 'confirmed';
          const k = Math.max(0, Math.min(1, cages * 10 - i));
          return (
            <React.Fragment key={i}>
              <Figure pose={g.role === 'leader' ? STAND : HEAD_DOWN} pos={g.p} yaw={0} status={status} color={color} idle={0.6} />
              {CAGED[i] && k > 0 ? <InkLines segs={cageSegs(g.p)} color={AMBER} width={3} draw={k} /> : null}
            </React.Fragment>
          );
        })
      : null}
    {set === 'C'
      ? Array.from({length: 100}, (_, i) => {
          const k = Math.max(0, Math.min(1, cash * 100 - i));
          if (k <= 0) return null;
          const [x, , z] = cashAt(i);
          const drop = (1 - k) * 6;
          return (
            <group key={i} position={[x, drop, z]} scale={CASH_SCALE}>
              <Cash color={i % 10 === 0 ? AMBER : C.ink} />
            </group>
          );
        })
      : null}
  </>
);

export const YunaaCanvas: React.FC<YunaaState> = (s) => (
  <ThreeCanvas width={1080} height={CANVAS_H} dpr={2} camera={{near: 0.2, far: 400}} style={{position: 'absolute', left: 0, top: CANVAS_TOP}}>
    <Scene {...s} />
  </ThreeCanvas>
);

const lerp = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
export const mixPose = (a: CamPose, b: CamPose, k: number): CamPose => ({pos: lerp(a.pos, b.pos, k), target: lerp(a.target, b.target, k), fov: a.fov + (b.fov - a.fov) * k});
export const yunaaProj = (pose: CamPose) => projector(pose, 1080, CANVAS_H, CANVAS_TOP);

// camera poses: A pushes in on the phone, B dollies along the line-up, C rises over the cash block
export const A0: CamPose = {pos: [12, 8, 25], target: [3, 4.6, 0], fov: 42};
export const A1: CamPose = {pos: [8, 5, 15], target: [2.6, 4.4, 0], fov: 40};
export const B0: CamPose = {pos: [GANG_X + 6, 3.4, 11.5], target: [GANG_X + 1.5, 2.0, 0.5], fov: 40};
export const B1: CamPose = {pos: [GANG_X + 2.5, 3.0, 10], target: [GANG_X + 1.5, 2.0, 0.5], fov: 38};
export const C0: CamPose = {pos: [CASH_X + 8, 8, 16], target: [CASH_X, 0.5, -1], fov: 44};
export const C1: CamPose = {pos: [CASH_X + 4, 13, 13], target: [CASH_X, 0.5, -1], fov: 44};
