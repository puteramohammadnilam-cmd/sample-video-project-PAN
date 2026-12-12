import React from 'react';
import {ThreeCanvas} from '@remotion/three';
import {CamPose, Rig, V3, projector} from '../../../components/three/Stage';
import {FogRig, InkLines} from '../../inkline/Ink';
import {CityData, InkCity} from '../../inkline/InkCity';
import {AMBER} from '../ui';
import BB_JSON from '../../../../public/inkline/city/bbintang/bbintang.json';

// Ink-line 3D Bukit Bintang for the fact-check RADAR (18 Okt 2026): OSM streets and buildings (ODbL) around the
// Jalan Bukit Bintang junction, the Yayasan Selangor building (way 708742099) as the amber hero, and New Year fireworks
// (ILUSTRASI) over it. Scene units: 1 = 10 m (InkCity scale). Facts: research/radar_bbintang_ai_facts.md.

const BB = BB_JSON as unknown as CityData;
const [hx, hy, hz] = BB.labels.hero;
export const HERO: V3 = [hx / 10, hy / 10, hz / 10];

export const CANVAS_TOP = 300;
export const CANVAS_H = 720;

const lerp = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const around = (ang: number, r: number, h: number): V3 => [HERO[0] + Math.sin(ang) * r, h, HERO[2] + Math.cos(ang) * r];
/** Slow orbit around the hero building (k 0..1), a little closer as it turns. */
export const cityPose = (k: number): CamPose => ({pos: around(0.55 - 0.9 * k, 46 - 8 * k, 30 - 6 * k), target: lerp([HERO[0], 6, HERO[2] - 4], [HERO[0], 3, HERO[2]], k), fov: 42});

// Fireworks: deterministic rays (golden-angle sphere), each burst grows and fades over 1.8 s.
const RAYS = Array.from({length: 34}, (_, i) => {
  const y = 1 - (2 * (i + 0.5)) / 34;
  const r = Math.sqrt(1 - y * y);
  const a = i * 2.39996;
  return [Math.cos(a) * r, y, Math.sin(a) * r] as V3;
});
const BURSTS: {at: number; c: V3; R: number}[] = [
  {at: 0.0, c: [HERO[0] - 8, 20, HERO[2] - 14], R: 7},
  {at: 0.7, c: [HERO[0] + 9, 24, HERO[2] - 20], R: 8},
  {at: 1.5, c: [HERO[0] - 1, 27, HERO[2] - 26], R: 9},
  {at: 2.3, c: [HERO[0] + 14, 19, HERO[2] - 8], R: 6},
];
const Burst: React.FC<{c: V3; R: number; k: number}> = ({c, R, k}) => {
  if (k <= 0 || k >= 1) return null;
  const grow = 1 - (1 - k) ** 3;
  const segs = new Float32Array(RAYS.flatMap((d) => [c[0] + d[0] * R * grow * 0.55, c[1] + d[1] * R * grow * 0.55, c[2] + d[2] * R * grow * 0.55, c[0] + d[0] * R * grow, c[1] + d[1] * R * grow - 1.4 * k * k, c[2] + d[2] * R * grow]));
  return <InkLines segs={segs} color={AMBER} width={3} opacity={1 - k} fog={false} />;
};

export type CityState = {t: number; pose: CamPose; fire: number; heroBeam: number};

const Scene: React.FC<CityState> = ({pose, fire, heroBeam}) => (
  <>
    <Rig pose={pose} />
    <FogRig pose={pose} />
    <InkCity data={BB} />
    {heroBeam > 0 ? <InkLines segs={new Float32Array([HERO[0], HERO[1], HERO[2], HERO[0], HERO[1] + 9 * heroBeam, HERO[2]])} color={AMBER} width={4} fog={false} /> : null}
    {BURSTS.map((b, i) => (
      <Burst key={i} c={b.c} R={b.R} k={(fire - b.at) / 1.8} />
    ))}
  </>
);

export const CityCanvas: React.FC<CityState & {top?: number; h?: number}> = ({top = CANVAS_TOP, h = CANVAS_H, ...s}) => (
  <ThreeCanvas width={1080} height={h} dpr={2} camera={{near: 0.5, far: 2000}} style={{position: 'absolute', left: 0, top}}>
    <Scene {...s} />
  </ThreeCanvas>
);

export const cityProj = (pose: CamPose, top = CANVAS_TOP, h = CANVAS_H) => projector(pose, 1080, h, top);
