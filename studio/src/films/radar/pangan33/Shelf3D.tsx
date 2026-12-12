import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {CamPose, Rig, V3, projector} from '../../../components/three/Stage';
import {Body, assertPhysics, fall} from '../../../components/three/physics';
import {FogRig, Ink, InkLines} from '../../inkline/Ink';
import {box, cyl, merge} from '../../inkline/kit/geo';
import {AMBER} from '../ui';

// Ink-line 3D home shelf (RADAR 2 Nov 2026): one person's 3 days, the UK's Be Ready number: 3 L of water a day (9 L in all), a
// tier per day, tins beside it. ILUSTRASI. Bottles and tins drop a short way onto their tier with fall(); nothing passes through
// a shelf. Metres, shelf centred on x, tiers rising from the floor. Facts: research/radar_pangan33_facts.md.

export const CANVAS_TOP = 400;
export const CANVAS_H = 660;
const FADE = 'linear-gradient(to bottom, transparent 0%, black 6%, black 86%, transparent 98%)';
const PAPER = '#D8D6CF';
export const TIERS = [0.12, 0.9, 1.68];
const DROP = 0.26;
const BOTTLES = [-0.62, -0.34, -0.06];
const TINS = [0.26, 0.54];
const DAY_S = 0.95;

type Item = {tier: number; x: number; at: number; h: number; r: number};
const itemsFrom = (t0: number): Item[] =>
  TIERS.flatMap((_, tier) => [
    ...BOTTLES.map((x, i) => ({tier, x, at: t0 + tier * DAY_S + i * 0.16, h: 0.44, r: 0.095})),
    ...TINS.map((x, i) => ({tier, x, at: t0 + tier * DAY_S + 0.5 + i * 0.12, h: 0.16, r: 0.09})),
  ]);
const yOf = (it: Item, t: number) => TIERS[it.tier] + 0.04 + fall(t, it.at, DROP, 0.18);

const Frame: React.FC = () => {
  const g = useMemo(() => {
    const boards = merge(TIERS.map((y) => box(1.9, 0.04, 0.5, y)));
    const posts = merge([-0.95, 0.95].flatMap((x) => [-0.22, 0.22].map((z) => box(0.05, 2.45, 0.05, 0, x, z))));
    return {boards, posts, floor: new Float32Array([-1.05, 0, 0.5, 1.05, 0, 0.5, -1.05, 0, -0.5, 1.05, 0, -0.5])};
  }, []);
  return (
    <>
      <InkLines segs={g.floor} width={1.2} opacity={0.5} />
      <Ink geo={g.posts} tone={0.4} outline={1.4} width={1} />
      <Ink geo={g.boards} tone={0.5} outline={1.6} width={1.1} />
    </>
  );
};

const Piece: React.FC<{it: Item; t: number}> = ({it, t}) => {
  const bottle = it.h > 0.3;
  const geo = useMemo(() => (bottle ? merge([cyl(it.r, 0.34, 0), cyl(0.04, 0.1, 0.34, 0, 0, 12, 0.03)]) : cyl(it.r, it.h, 0)), [bottle, it.r, it.h]);
  if (t < it.at) return null;
  return (
    <group position={[it.x, yOf(it, t), 0]}>
      <Ink geo={geo} tone={bottle ? 0.9 : 0.55} outline={1.6} width={1} color={bottle ? AMBER : PAPER} opacity={1} />
    </group>
  );
};

export type ShelfState = {pose: CamPose; t: number; t0: number; span: [number, number]};
const Scene: React.FC<ShelfState> = ({pose, t, t0, span}) => {
  const items = useMemo(() => itemsFrom(t0), [t0]);
  const bodies: Body[] = items.map((it, i) => ({
    name: `item ${i}`,
    size: [it.r * 2, it.h, it.r * 2],
    at: (tt: number) => ({p: [it.x, yOf(it, tt), 0]}),
    maxAccel: Infinity, // gravity, and the short bounce off the shelf
  }));
  assertPhysics('RADAR 33 negara shelf', bodies, span, {clearance: 0.02});
  return (
    <>
      <Rig pose={pose} />
      <FogRig pose={pose} />
      <Frame />
      {items.map((it) => (
        <Piece key={`${it.tier}${it.x}`} it={it} t={t} />
      ))}
    </>
  );
};

export const ShelfCanvas: React.FC<ShelfState> = (s) => (
  <ThreeCanvas width={1080} height={CANVAS_H} dpr={2} camera={{near: 0.1, far: 200}} style={{position: 'absolute', left: 0, top: CANVAS_TOP, maskImage: FADE, WebkitMaskImage: FADE}}>
    <Scene {...s} />
  </ThreeCanvas>
);

const sine = (k: number) => 0.5 - 0.5 * Math.cos(Math.PI * Math.max(0, Math.min(1, k)));
/** Slow drift round the shelf; the shelf sits left of centre, the words on the right. */
export const shelfPose = (t: number, t0: number, t1: number): CamPose => {
  const k = sine((t - t0) / (t1 - t0));
  const pos: V3 = [0.95 + 0.9 * k, 1.75 - 0.1 * k, 5.5];
  return {pos, target: [0.95, 1.14, 0], fov: 38};
};
export const shelfProj = (pose: CamPose) => projector(pose, 1080, CANVAS_H, CANVAS_TOP);
