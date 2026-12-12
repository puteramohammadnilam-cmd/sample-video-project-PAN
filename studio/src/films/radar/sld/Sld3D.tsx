import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {CamPose, Rig, V3, projector} from '../../../components/three/Stage';
import {Body, assertPhysics} from '../../../components/three/physics';
import {FogRig, Ink, InkLines} from '../../inkline/Ink';
import {Bus, Car, Lorry} from '../../inkline/kit/Vehicles';
import {box, gable, merge} from '../../inkline/kit/geo';
import {AMBER} from '../ui';

// Ink-line 3D for RADAR SLD (27 Okt 2026): a highway where lorries and buses run capped at 90 km/h, lit amber when their
// speed limiter is on record as verified (Loke, Dewan Rakyat 27 Okt: 51.5% of 207,083 active commercial vehicles; 17% of
// 202,861 made before 2015 that need a retrofit), then a roadside retrofit workshop with a long queue (33 approved
// suppliers for more than 200,000 vehicles). ILUSTRASI: the lit share per lane matches the two reported rates (3 of 6,
// 1 of 6), not real vehicles. Moving vehicles are physics bodies at a steady speed. Facts: research/radar_sld_facts.md.
// Metres, traffic runs along +x, lanes across z.

export const CANVAS_TOP = 380;
export const CANVAS_H = 640;
const FADE = 'linear-gradient(to bottom, transparent 0%, black 6%, black 80%, transparent 97%)';

export const T0 = 3.6; // story time the take starts
export const V_HEAVY = 25; // m/s = 90 km/h
const V_CAR = 31; // m/s, about 110 km/h in the fast lane
export const LANE = {old: -3.7, active: 0, fast: 3.7};
const ROAD_X: [number, number] = [-300, 1100];

type Kind = 'lorry' | 'bus' | 'car';
type Veh = {name: string; kind: Kind; lane: number; x0: number; v: number; lit: boolean};
const kinds: Kind[] = ['lorry', 'lorry', 'bus', 'lorry', 'bus', 'lorry'];
/** Middle lane: 3 of 6 lit (51.5%). Slow lane: 1 of 6 lit (17%). */
export const VEHICLES: Veh[] = [
  ...kinds.map((kind, i) => ({name: `aktif${i}`, kind, lane: LANE.active, x0: i * 34, v: V_HEAVY, lit: [0, 2, 3].includes(i)})),
  ...kinds.map((kind, i) => ({name: `lama${i}`, kind: (i % 2 ? 'lorry' : kind) as Kind, lane: LANE.old, x0: 17 + i * 34, v: V_HEAVY, lit: i === 4})),
  {name: 'kereta0', kind: 'car', lane: LANE.fast, x0: -70, v: V_CAR, lit: false},
  {name: 'kereta1', kind: 'car', lane: LANE.fast, x0: -150, v: V_CAR, lit: false},
];
export const vehX = (v: Veh, t: number) => v.x0 + v.v * (t - T0);
const SIZE: Record<Kind, {size: V3; centre: V3}> = {
  lorry: {size: [9.2, 3.65, 2.7], centre: [0.65, 1.83, 0]},
  bus: {size: [12.2, 3.2, 2.7], centre: [0.05, 1.6, 0]},
  car: {size: [4.5, 1.4, 1.8], centre: [0, 0.7, 0]},
};
const BODIES: Body[] = VEHICLES.map((v) => ({name: v.name, ...SIZE[v.kind], at: (t: number) => ({p: [vehX(v, t), 0, v.lane]}), ground: () => 0}));

// ---------- the retrofit workshop and its queue, beside the highway ----------
export const SHOP: V3 = [530, 0, -62];
const SERVICE_Z = -46;
export const QUEUE: V3[] = Array.from({length: 30}, (_, i) => [512 - i * 11.5, 0, SERVICE_Z] as V3);

const Road: React.FC = () => {
  const g = useMemo(() => {
    const [a, b] = ROAD_X;
    const edges = new Float32Array([a, 0, -5.55, b, 0, -5.55, a, 0, 5.55, b, 0, 5.55, 150, 0, SERVICE_Z - 2.5, 560, 0, SERVICE_Z - 2.5, 150, 0, SERVICE_Z + 2.5, 560, 0, SERVICE_Z + 2.5]);
    const dashes: number[] = [];
    for (let x = a; x < b; x += 12) dashes.push(x, 0, -1.85, x + 6, 0, -1.85, x, 0, 1.85, x + 6, 0, 1.85);
    // roadside posts every 50 m so the speed reads against the ground
    const posts = merge(Array.from({length: Math.floor((b - a) / 50)}, (_, i) => box(0.15, 1.1, 0.15, 0, a + i * 50, 7.2)));
    return {edges, dashes: new Float32Array(dashes), posts};
  }, []);
  return (
    <>
      <InkLines segs={g.edges} width={2} opacity={0.75} />
      <InkLines segs={g.dashes} width={1.6} opacity={0.6} />
      <Ink geo={g.posts} tone={0.3} outline={1} width={0.8} />
    </>
  );
};

const Workshop: React.FC = () => {
  const g = useMemo(() => {
    const [x, , z] = SHOP;
    return {
      hall: box(18, 6, 12, 0, x, z),
      roof: gable(18, 12, 2.4, 6).translate(x, 0, z),
      doors: merge([-4.5, 4.5].map((dx) => box(5, 4.4, 0.08, 0, x + dx, z + 6.02))),
    };
  }, []);
  return (
    <>
      <Ink geo={g.hall} tone={0.5} outline={2.2} width={1.3} />
      <Ink geo={g.roof} tone={0.6} outline={2} width={1.2} />
      <Ink geo={g.doors} tone={0.2} width={1.4} />
    </>
  );
};

const Vehicle: React.FC<{kind: Kind; color?: string}> = ({kind, color}) => (kind === 'lorry' ? <Lorry color={color} /> : kind === 'bus' ? <Bus color={color} /> : <Car color={color} />);

export type SldState = {t: number; pose: CamPose; litA: number; litB: number; queue: number};

const Scene: React.FC<SldState> = ({t, pose, litA, litB, queue}) => {
  assertPhysics('sld-highway', BODIES, [T0, 22]);
  return (
    <>
      <Rig pose={pose} />
      <FogRig pose={pose} />
      <Road />
      <Workshop />
      {VEHICLES.map((v) => {
        const on = v.lit && (v.lane === LANE.active ? litA : litB) > 0;
        return (
          <group key={v.name} position={[vehX(v, t), 0, v.lane]}>
            <Vehicle kind={v.kind} color={on ? AMBER : undefined} />
          </group>
        );
      })}
      {QUEUE.map((p, i) => (
        <group key={i} position={p}>
          <Lorry color={i < 1 && queue > 0 ? AMBER : undefined} />
        </group>
      ))}
    </>
  );
};

export const SldCanvas: React.FC<SldState> = (s) => (
  <ThreeCanvas width={1080} height={CANVAS_H} dpr={2} camera={{near: 0.3, far: 1200}} style={{position: 'absolute', left: 0, top: CANVAS_TOP, maskImage: FADE, WebkitMaskImage: FADE}}>
    <Scene {...s} />
  </ThreeCanvas>
);

export const sldProj = (pose: CamPose) => projector(pose, 1080, CANVAS_H, CANVAS_TOP);

// ---------- camera: ride with the convoy, swing over to the slow lane, then off to the workshop ----------
const mid = (t: number) => 85 + V_HEAVY * (t - T0); // middle of the convoy
const lerp = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const sine = (k: number) => 0.5 - 0.5 * Math.cos(Math.PI * Math.max(0, Math.min(1, k)));
const ride = (t: number): CamPose => ({pos: [mid(t) - 40, 15, 42], target: [mid(t) + 8, -3, -1], fov: 42}); // convoy sits above the bottom chip
const rideOld = (t: number): CamPose => ({pos: [mid(t) - 30, 13, -40], target: [mid(t) + 10, 0, -3], fov: 42});
const SHOP_POSE: CamPose = {pos: [470, 17, -100], target: [500, 0, -50], fov: 44};
const SHOP_END: CamPose = {pos: [452, 21, -106], target: [490, 0, -50], fov: 44};
export const SWING: [number, number] = [11.4, 13.8]; // to the slow lane, over the top (2.4 s)
export const LEAVE_AT: [number, number] = [16.2, 18.8]; // off the convoy to the workshop (2.6 s)
export const sldPose = (t: number): CamPose => {
  const mix = (a: CamPose, b: CamPose, k: number): CamPose => ({pos: lerp(a.pos, b.pos, k), target: lerp(a.target, b.target, k), fov: a.fov + (b.fov - a.fov) * k});
  if (t < SWING[0]) return ride(t);
  if (t < SWING[1]) {
    const k = sine((t - SWING[0]) / (SWING[1] - SWING[0]));
    const p = mix(ride(t), rideOld(t), k);
    return {...p, pos: [p.pos[0], p.pos[1] + Math.sin(Math.PI * k) * 26, p.pos[2]]}; // arc over the traffic
  }
  if (t < LEAVE_AT[0]) return rideOld(t);
  if (t < LEAVE_AT[1]) return mix(rideOld(t), SHOP_POSE, sine((t - LEAVE_AT[0]) / (LEAVE_AT[1] - LEAVE_AT[0])));
  return mix(SHOP_POSE, SHOP_END, sine((t - LEAVE_AT[1]) / 4));
};
