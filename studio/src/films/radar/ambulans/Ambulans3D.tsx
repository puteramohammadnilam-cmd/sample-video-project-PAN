import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {CapsuleGeometry, IcosahedronGeometry} from 'three';
import {C} from '../../../lib/theme';
import {CamPose, Rig, V3, projector} from '../../../components/three/Stage';
import {FogRig, Ink, InkLines, edgesOf} from '../../inkline/Ink';
import {Car, Motorcycle} from '../../inkline/kit/Vehicles';
import {box, merge, profile, wheel} from '../../inkline/kit/geo';
import {AMBER} from '../ui';

// Ink-line 3D for RADAR Ambulans (23 Okt 2026). One dual carriageway, two stretches far apart:
// A (x 0 to 200): an ambulance closes on a motorcycle in its lane and is held behind it (generic "halang laluan"; what the
// rider did in the video is not described in any report, so the set shows only "in front of the ambulance"). ILUSTRASI.
// B (x from 1000): the rule (Kaedah 9, JSPT): cars slow and move to the kerb, the ambulance passes in the clear lane.
// Facts: research/radar_ambulans_penang_facts.md. Metres; vehicles face +x; drive on the left, so the kerb lane is -z.

export const CANVAS_TOP = 380;
export const CANVAS_H = 720;
export const B_X = 1000;
const FADE = 'linear-gradient(to bottom, black 78%, transparent 92%)';
export const KERB_LANE = -1.75;
export const FAST_LANE = 1.75;

const seg = (pts: V3[]) => new Float32Array(pts.slice(1).flatMap((p, i) => [...pts[i], ...p]));
const ring = (r: number, y: number, n = 40) => seg(Array.from({length: n + 1}, (_, i) => [Math.cos((i / n) * Math.PI * 2) * r, y, Math.sin((i / n) * Math.PI * 2) * r] as V3));

/** Generic ambulance van, about 5.6 m, no operator livery. `flash` alternates the light bar halves. */
export const Ambulance: React.FC<{flash: number; color?: string}> = ({flash, color}) => {
  const g = useMemo(
    () => ({
      body: profile([[-2.9, 0.45], [2.45, 0.45], [2.65, 1.15], [1.75, 2.0], [1.5, 2.6], [-2.9, 2.6]], 2.0),
      side: box(0.95, 0.6, 2.02, 1.45, 1.05),
      rear: box(0.04, 1.85, 1.7, 0.6, -2.92),
      stripe: box(5.3, 0.2, 2.03, 1.05, -0.3),
      cross: merge([box(0.7, 0.18, 0.04, 1.6, -0.9, 1.02), box(0.18, 0.7, 0.04, 1.36, -0.9, 1.02)]),
      barL: box(0.6, 0.2, 1.4, 2.6, 0.75),
      barR: box(0.6, 0.2, 1.4, 2.6, 0.1),
      tyre: wheel(0.38, 0.26),
    }),
    [],
  );
  const on = Math.floor(flash * 2) % 2 === 0;
  return (
    <>
      <Ink geo={g.body} tone={0.75} outline={2.6} color={color} />
      <Ink geo={g.side} tone={0} width={1.6} color={color} />
      <Ink geo={g.rear} tone={0} width={1.4} color={color} />
      <Ink geo={g.stripe} tone={0.9} width={1.2} color={AMBER} />
      <Ink geo={g.cross} tone={0.9} width={1.2} color={AMBER} />
      <Ink geo={g.barL} tone={on ? 1 : 0.2} outline={1.6} color={on ? AMBER : C.ink} />
      <Ink geo={g.barR} tone={on ? 0.2 : 1} outline={1.6} color={on ? C.ink : AMBER} />
      {[-1.9, 1.7].flatMap((x) => [-0.92, 0.92].map((z) => <Ink key={`${x}${z}`} geo={g.tyre} pos={[x, 0.38, z]} tone={0.15} edges={false} outline={2} />))}
    </>
  );
};

/** Rider on the kit motorcycle: helmet, torso leaning forward, arms to the bar. */
export const Rider: React.FC<{color?: string; dash?: number; opacity?: number}> = ({color, dash = 0, opacity = 1}) => {
  const g = useMemo(
    () => ({
      torso: new CapsuleGeometry(0.19, 0.42, 4, 10).rotateZ(-0.45).translate(-0.12, 1.3, 0),
      helmet: new IcosahedronGeometry(0.17, 2).translate(0.08, 1.78, 0),
      arms: merge([0.2, -0.2].map((z) => box(0.5, 0.08, 0.08, 0, 0, z).rotateZ(-0.55).translate(0.18, 1.32, 0))),
      legs: merge([0.17, -0.17].map((z) => box(0.45, 0.12, 0.12, 0, 0, z).rotateZ(0.9).translate(-0.05, 0.62, 0))),
    }),
    [],
  );
  const line = {color, dash, opacity};
  return (
    <>
      <Motorcycle color={color} />
      <Ink geo={g.legs} tone={0.4} outline={1.4} {...line} />
      <Ink geo={g.torso} tone={0.5} outline={1.8} edges={false} {...line} />
      <Ink geo={g.arms} tone={0.4} outline={1.2} {...line} />
      <Ink geo={g.helmet} tone={0.65} outline={1.8} edges={false} {...line} />
    </>
  );
};

/** Expanding siren rings over the light bar (drawn in the plane of the road, so they read as sound spreading). */
const Siren: React.FC<{t: number}> = ({t}) => {
  const rings = useMemo(() => [1, 2, 3].map(() => ring(1, 0)), []);
  return (
    <>
      {rings.map((r, i) => {
        const f = (t * 0.9 + i / 3) % 1;
        return (
          <group key={i} position={[0.4, 2.8, 0]} scale={[2 + f * 14, 1, 2 + f * 14]}>
            <InkLines segs={r} color={AMBER} width={3} opacity={0.75 * (1 - f)} />
          </group>
        );
      })}
    </>
  );
};

const Road: React.FC = () => {
  const g = useMemo(() => {
    const L: [number, number] = [-120, 1500];
    const line = (z: number) => seg([[L[0], 0, z], [L[1], 0, z]]);
    return {
      kerb: line(-3.6),
      median1: line(3.6),
      median2: line(4.8),
      far: line(12),
      lanes: line(0),
      lanes2: line(8.4),
      ground: edgesOf(box(1620, 0.05, 90, -0.05, 690, -20), 30),
      poles: merge(Array.from({length: 54}, (_, i) => box(0.18, 7, 0.18, 0, -100 + i * 30, -5))),
      arms: new Float32Array(Array.from({length: 54}, (_, i) => [-100 + i * 30, 7, -5, -100 + i * 30, 7.3, -2.6]).flat()),
      hedge: merge(Array.from({length: 120}, (_, i) => box(2.2, 1 + ((i * 37) % 7) * 0.12, 1.4, 0, -110 + i * 13.5, -9))),
    };
  }, []);
  return (
    <>
      <InkLines segs={g.ground} width={1} opacity={0.18} />
      <InkLines segs={g.kerb} width={1.6} opacity={0.6} />
      <InkLines segs={g.median1} width={1.6} opacity={0.6} />
      <InkLines segs={g.median2} width={1.6} opacity={0.45} />
      <InkLines segs={g.far} width={1.4} opacity={0.35} />
      <InkLines segs={g.lanes} width={1.3} opacity={0.5} dash={2.2} />
      <InkLines segs={g.lanes2} width={1.2} opacity={0.3} dash={2.2} />
      <Ink geo={g.poles} tone={0.4} width={1} opacity={0.6} />
      <InkLines segs={g.arms} width={1.4} opacity={0.6} />
      <Ink geo={g.hedge} tone={0.3} width={0.8} opacity={0.45} angle={40} />
    </>
  );
};

// ---------- motion (shared with the story file so labels follow the vehicles) ----------
const BIKE_V = 9; // m/s
/** Set A, s = seconds into the set: the bike holds the fast lane; the ambulance closes from 30 m to 7 m behind it. */
export const bikeA = (s: number): V3 => [24 + BIKE_V * s, 0, FAST_LANE];
export const ambA = (s: number): V3 => {
  const gap = 7 + 23 * Math.exp(-1.4 * Math.max(0, s));
  return [bikeA(s)[0] - gap, 0, FAST_LANE];
};
/** Set B, u = seconds into the set: cars ahead slow and ease to the kerb, the ambulance passes in the fast lane. */
const CARS_B: {x: number; z: number; v: number}[] = [
  {x: 30, z: FAST_LANE, v: 11},
  {x: 46, z: KERB_LANE, v: 10},
  {x: 62, z: FAST_LANE, v: 11},
  {x: 80, z: KERB_LANE, v: 10},
];
export const carB = (u: number, i: number): V3 => {
  const c = CARS_B[i];
  const k = Math.min(1, Math.max(0, (u - 0.6 - i * 0.25) / 1.6));
  const ease = k * k * (3 - 2 * k);
  const v = c.v * (1 - 0.6 * ease);
  return [B_X + c.x + v * u, 0, c.z + (-3.1 - c.z) * ease];
};
export const ambB = (u: number): V3 => [B_X - 10 + 16 * u, 0, FAST_LANE];

export type AmbState = {t: number; pose: CamPose; set: 'A' | 'B'; s: number; held: number};

const Scene: React.FC<AmbState> = ({t, pose, set, s, held}) => {
  const amb = set === 'A' ? ambA(s) : ambB(s);
  return (
    <>
      <Rig pose={pose} />
      <FogRig pose={pose} />
      <Road />
      <group position={amb}>
        <Ambulance flash={t * 3} />
        <Siren t={t} />
      </group>
      {set === 'A' ? (
        <group position={bikeA(s)}>
          <Rider />
          {held > 0 ? (
            <group position={[0, 0.02, 0]}>
              <InkLines segs={ring(2.2, 0.05)} color={AMBER} width={4} opacity={held} />
            </group>
          ) : null}
        </group>
      ) : (
        CARS_B.map((_, i) => (
          <group key={i} position={carB(s, i)}>
            <Car />
          </group>
        ))
      )}
    </>
  );
};

export const AmbCanvas: React.FC<AmbState> = (s) => (
  <ThreeCanvas width={1080} height={CANVAS_H} dpr={2} camera={{near: 0.2, far: 600}} style={{position: 'absolute', left: 0, top: CANVAS_TOP, maskImage: FADE, WebkitMaskImage: FADE}}>
    <Scene {...s} />
  </ThreeCanvas>
);

export const ambProj = (pose: CamPose) => projector(pose, 1080, CANVAS_H, CANVAS_TOP);
/** Chase camera: behind and to the kerb side of a point, looking ahead along the road. */
export const chase = (at: V3, back = 16, side = -11, up = 8.5, fov = 42): CamPose => ({pos: [at[0] - back, up, at[2] + side], target: [at[0] + 8, 0.8, 1.2], fov});
