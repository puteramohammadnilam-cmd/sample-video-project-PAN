import React, {useMemo} from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {BufferGeometry, CapsuleGeometry, DataTexture, Euler, MeshBasicMaterial, PlaneGeometry, Quaternion, SphereGeometry, Vector3} from 'three';
import {C} from '../../lib/theme';
import {Ink} from './Ink';
import {fitStride, run, runBy, walk, walkBy, RUN_STRIDE, WALK_STRIDE} from './gait';

export {fitStride, run, runBy, walk, walkBy, RUN_STRIDE, WALK_STRIDE};

// People for the ink-line series (17 Okt 2026). Rules:
// - Faceless jointed mannequin for the few people a story is about; never a face, likeness, skin tone or clothing
//   detail that could point to a real person. A role label (SUBJEK, SAKSI, PEGAWAI) carries who they are.
// - v5: smooth rounded parts (capsules, spheres) drawn with one contour (Ink outline) and flat tones, no inner
//   lines; the faceted v4 parts drew every facet edge and read as wireframe.
// - Status grammar: solid contour and toned fill is confirmed; broken contour, no tone is alleged; faint is unknown.
// - Pawns for crowds and counts (isotype), never mannequins.
// - v6 (20 Okt): head and spine joints for body language, a slow idle (breath, weight shift, head drift) so still
//   figures are not frozen, and a soft ground pool so feet sit on the floor. The floors are near-black, so a dark
//   shadow cannot show; the pool is a faint wash of the figure's own ink colour instead (light, not shadow).
// - v7 (20 Okt): walk and run moved to gait.ts (feet placed first, legs by IK, so planted feet hold still and the pelvis
//   bobs); the Pose gets an optional ankle joint (ank) for that. walk(t) and run(t) keep their signatures.
// 1 unit is 1 m here; the figure is about 1.75 m tall, faces +z, feet at y 0.

/** Faceless egg head, like an artist's wooden mannequin: the big end is the crown at the back, the narrow end the jaw
 * at the front, so which way the head faces (and a nod up or down) reads even from the side. */
const eggHead = () => {
  const g = new SphereGeometry(0.11, 24, 18);
  const p = g.attributes.position;
  const v = new Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).divideScalar(0.11);
    const taper = 1 - 0.38 * Math.max(0, -v.y); // narrows towards the jaw
    p.setXYZ(i, v.x * 0.86 * taper * 0.11, v.y * 1.12 * 0.11, v.z * 0.95 * taper * 0.11);
  }
  g.computeVertexNormals();
  return g.rotateX(-0.42).translate(0, -0.005, 0.012); // jaw forward and down
};

/** Rounded limb of length h (end to end) hanging from its joint. */
const limb = (r: number, h: number) => new CapsuleGeometry(r, h - 2 * r, 4, 12).translate(0, -h / 2, 0);
let cache: Record<string, BufferGeometry> | null = null;
const parts = () =>
  (cache ??= {
    head: new SphereGeometry(0.11, 20, 14).scale(0.92, 1.05, 0.95),
    egg: eggHead(),
    neck: new CapsuleGeometry(0.042, 0.07, 4, 10).translate(0, 0.075, 0),
    torso: new CapsuleGeometry(0.15, 0.3, 4, 16).scale(1.2, 1, 0.75).translate(0, 0.27, 0),
    pelvis: new CapsuleGeometry(0.12, 0.04, 4, 16).scale(1.15, 1, 0.8),
    upperArm: limb(0.05, 0.3),
    foreArm: limb(0.042, 0.28),
    hand: new SphereGeometry(0.045, 12, 8).scale(0.8, 1.2, 0.6).translate(0, -0.04, 0),
    thigh: limb(0.072, 0.44),
    shin: limb(0.056, 0.44),
    foot: new CapsuleGeometry(0.045, 0.14, 4, 10).rotateX(Math.PI / 2).translate(0, -0.03, 0.05),
    pawnBody: new CapsuleGeometry(0.15, 0.3, 4, 16).translate(0, 0.3, 0),
    pawnHead: new SphereGeometry(0.1, 16, 12).translate(0, 0.72, 0),
    shadow: new PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
  });

/** Joint angles in radians, [left, right]. Shoulder and elbow: negative swings forward. Hip negative is forward; knee positive bends.
 * out: positive brings the arm in across the body, negative lifts it out to the side.
 * head: [nod, turn] (nod positive looks down, turn positive towards +x); spine: [lean, twist] at the waist (lean positive forward);
 * drop: pelvis lowered by this many metres (kneel, crouch) so the feet stay on the floor.
 * ank: ankle pitch against the shin (positive points the toes down); without it the foot stays square to the shin. */
export type Pose = {sh: [number, number]; el: [number, number]; hip: [number, number]; kn: [number, number]; out?: [number, number]; head?: [number, number]; spine?: [number, number]; drop?: number; ank?: [number, number]};
export const STAND: Pose = {sh: [0.04, -0.04], el: [-0.12, -0.12], hip: [0, 0], kn: [0.02, 0.02]};
export const POINT: Pose = {sh: [0.04, -1.45], el: [-0.12, -0.05], hip: [0, 0], kn: [0.02, 0.02], head: [0.05, 0.1]};
export const ARMS_CROSSED: Pose = {sh: [-0.5, -0.5], el: [-1.9, -1.9], hip: [0, 0], kn: [0.02, 0.02], out: [0.35, 0.35], head: [-0.06, 0], spine: [-0.05, 0]};
/** Seated: place the figure at y = -SIT_DROP on a seat 0.45 m high (kit Chair). */
export const SIT: Pose = {sh: [-0.35, -0.35], el: [-0.95, -0.95], hip: [-1.5, -1.5], kn: [1.5, 1.5]};
export const SIT_DROP = 0.46;
export const RAISE_HAND: Pose = {sh: [0.04, -2.85], el: [-0.12, -0.2], hip: [0, 0], kn: [0.02, 0.02]};
/** Looking at a phone held in the right hand (pass the phone as `hold`). */
export const ON_PHONE: Pose = {sh: [0.04, -0.55], el: [-0.12, -1.75], hip: [0, 0], kn: [0.02, 0.02], out: [0, 0.15], head: [0.55, 0.12], spine: [0.06, 0]};
// v6 body language
/** Head bowed, hands together in front: grief, shame, waiting for a verdict. */
export const HEAD_DOWN: Pose = {sh: [-0.16, -0.16], el: [-1.2, -1.2], hip: [0, 0], kn: [0.04, 0.04], out: [0.32, 0.32], head: [0.6, 0], spine: [0.14, 0]};
/** Hands on the head: shock, disbelief, surrender. */
export const HANDS_ON_HEAD: Pose = {sh: [-2.55, -2.55], el: [-2.15, -2.15], hip: [0, 0], kn: [0.02, 0.02], out: [0.42, 0.42], head: [0.12, 0], spine: [0.04, 0]};
/** One knee down. */
export const KNEEL: Pose = {sh: [-0.1, -0.1], el: [-0.4, -0.4], hip: [-1.45, 0.08], kn: [1.45, 1.6], head: [0.2, 0], spine: [0.08, 0], drop: 0.43};
/** Low crouch, looking at something on the ground. */
export const CROUCH: Pose = {sh: [-0.75, -0.75], el: [-0.7, -0.7], hip: [-1.95, -1.95], kn: [2.35, 2.35], head: [0.35, 0], spine: [0.55, 0], drop: 0.6};
/** Carrying something in both arms (pass it as `carry`; a box about 0.42 m wide fits between the hands). */
export const CARRY: Pose = {sh: [-0.42, -0.42], el: [-1.2, -1.2], hip: [0, 0], kn: [0.04, 0.04], out: [0.04, 0.04], head: [0.18, 0], spine: [-0.08, 0]};
/** Looking up at a building, a sign, the sky, and pointing at it. The faceless head alone cannot show which way it
 * faces (head back reads as head down from the side), so the raised right arm carries the direction. */
export const LOOK_UP: Pose = {sh: [0.06, -2.45], el: [-0.12, -0.15], hip: [0.03, 0.03], kn: [0.06, 0.06], out: [0, 0.12], head: [-1.1, 0], spine: [-0.16, 0]};
const two = (x: [number, number] | undefined): [number, number] => x ?? [0, 0];
export const mixPose = (a: Pose, b: Pose, k: number): Pose => {
  const m = (x: [number, number] | undefined, y: [number, number] | undefined): [number, number] => {
    const [p, q] = [two(x), two(y)];
    return [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k];
  };
  return {sh: m(a.sh, b.sh), el: m(a.el, b.el), hip: m(a.hip, b.hip), kn: m(a.kn, b.kn), out: m(a.out, b.out), head: m(a.head, b.head), spine: m(a.spine, b.spine), drop: (a.drop ?? 0) + ((b.drop ?? 0) - (a.drop ?? 0)) * k, ank: a.ank || b.ank ? m(a.ank, b.ank) : undefined};
};

export type Status = 'confirmed' | 'alleged' | 'unknown';
const look = (status: Status, color: string) =>
  status === 'confirmed' ? {color, tone: 0.6, edges: false, outline: 2.5} : status === 'alleged' ? {color, tone: 0, edges: false, outline: 2.5, dash: 1} : {color, tone: 0.25, edges: false, outline: 2, opacity: 0.35};
const SHADOW_K: Record<Status, number> = {confirmed: 1, alleged: 0.55, unknown: 0.3};

// ---------- ground pool ----------
let blob: DataTexture | null = null;
/** Soft round falloff, used as an alpha map. */
const blobTex = () => {
  if (blob) return blob;
  const N = 64;
  const d = new Uint8Array(N * N * 4);
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++) {
      const r = Math.hypot((x + 0.5) / N - 0.5, (y + 0.5) / N - 0.5) * 2;
      const a = Math.max(0, 1 - r * r) ** 2;
      d.fill(Math.round(a * 255), (y * N + x) * 4, (y * N + x) * 4 + 4);
    }
  blob = new DataTexture(d, N, N);
  blob.needsUpdate = true;
  return blob;
};
/** Soft ellipse of ink on the floor at (x, y, z), size w x d metres. */
const Shadow: React.FC<{at: [number, number, number]; w: number; d: number; opacity: number; color: string}> = ({at, w, d, opacity, color}) => {
  const mat = useMemo(() => new MeshBasicMaterial({color: 0xffffff, transparent: true, depthWrite: false, alphaMap: blobTex(), polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4}), []);
  mat.opacity = opacity;
  mat.color.set(color);
  return <mesh geometry={parts().shadow} material={mat} position={at} scale={[w, 1, d]} renderOrder={-1} />;
};
/** Where the feet are, from the leg angles: lowest sole height and the mid-point between the feet (figure space). */
const feet = (pose: Pose) => {
  // with an ankle joint the foot is tilted: lowest point of the heel and toe ends; without it, the old flat sole 7.5 cm under the ankle
  const low = (i: 0 | 1) => {
    if (!pose.ank) return -0.075;
    const a = pose.hip[i] + pose.kn[i] + pose.ank[i];
    return Math.min(-0.03 * Math.cos(a) + 0.02 * Math.sin(a), -0.03 * Math.cos(a) - 0.12 * Math.sin(a)) - 0.045;
  };
  const sole = (i: 0 | 1) => 0.92 - (pose.drop ?? 0) - 0.44 * Math.cos(pose.hip[i]) - 0.44 * Math.cos(pose.hip[i] + pose.kn[i]) + low(i);
  const toe = (i: 0 | 1) => -0.44 * Math.sin(pose.hip[i]) - 0.44 * Math.sin(pose.hip[i] + pose.kn[i]) + 0.05;
  return {y: Math.min(sole(0), sole(1)) + 0.035, z: (toe(0) + toe(1)) / 2}; // +0.035: the soles sit 3.5 cm into the floor when standing
};

// ---------- hands ----------
const X = new Vector3(1, 0, 0);
/** Midpoint between the two hands in the upper-body frame (waist origin), from the arm angles. */
const handsMid = (pose: Pose): [number, number, number] => {
  const out = pose.out ?? [0, 0];
  const hand = (side: 0 | 1) => {
    const s = side === 0 ? -1 : 1;
    const q1 = new Quaternion().setFromEuler(new Euler(pose.sh[side], 0, -out[side] * s));
    const q2 = q1.clone().multiply(new Quaternion().setFromAxisAngle(X, pose.el[side]));
    return new Vector3(0.23 * s, 0.48, 0).add(new Vector3(0, -0.3, 0).applyQuaternion(q1)).add(new Vector3(0, -0.32, 0).applyQuaternion(q2));
  };
  const m = hand(0).add(hand(1)).multiplyScalar(0.5);
  return [m.x, m.y, m.z];
};

// ---------- idle ----------
const IDLE_S = {breath: 3.8, sway: 5.6, nod: 6.7, turn: 8.3};
const seedOf = (p: [number, number, number]) => {
  const s = Math.sin(p[0] * 12.9898 + p[2] * 78.233) * 43758.5453;
  return s - Math.floor(s);
};
/** Slow life for a still figure: breath in the chest, weight shift at the hips, a drifting head. Seeded by position so a group never moves in step. */
const useIdle = (pos: [number, number, number], amount: number) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const s = seedOf(pos) * 10;
  const w = (period: number, ph: number) => Math.sin((2 * Math.PI * t) / period + ph);
  const breath = w(IDLE_S.breath * (0.9 + 0.02 * s), s);
  return {
    chest: 1 + 0.018 * amount * breath,
    lean: 0.012 * amount * breath,
    arms: 0.025 * amount * breath,
    sway: 0.014 * amount * w(IDLE_S.sway, s * 1.7),
    nod: 0.035 * amount * w(IDLE_S.nod, s * 2.3),
    turn: 0.07 * amount * w(IDLE_S.turn, s * 3.1),
  };
};

type FigureProps = {pose: Pose; pos: [number, number, number]; yaw?: number; status?: Status; color?: string; bob?: number; hold?: React.ReactNode; carry?: React.ReactNode; idle?: number; shadow?: boolean; skull?: 'egg' | 'round'};

/** Jointed faceless mannequin. hold: object in the right hand (phone). carry: object held between both hands, centred.
 * idle: 0 = frozen, 1 = default breath and sway. */
export const Figure: React.FC<FigureProps> = ({pose, pos, yaw = 0, status = 'confirmed', color = C.ink, bob = 0, hold, carry, idle = 1, shadow = true, skull = 'egg'}) => {
  const g = parts();
  const ink = look(status, color);
  const out = pose.out ?? [0, 0];
  const [nod, turn] = pose.head ?? [0, 0];
  const [lean, twist] = pose.spine ?? [0, 0];
  const life = useIdle(pos, idle);
  const f = feet(pose);
  // ponytail: seated figures are placed below the floor (pos y = -SIT_DROP) and their chair already grounds them, so no pool.
  const pool = shadow && pos[1] >= 0;
  const arm = (side: 0 | 1) => {
    const s = side === 0 ? -1 : 1;
    return (
      <group key={`a${side}`} position={[0.23 * s, 0.48, 0]} rotation={[pose.sh[side] - life.arms, 0, -out[side] * s - life.arms * 0.5 * s]}>
        <Ink geo={g.upperArm} {...ink} />
        <group position={[0, -0.3, 0]} rotation={[pose.el[side], 0, 0]}>
          <Ink geo={g.foreArm} {...ink} />
          <Ink geo={g.hand} pos={[0, -0.28, 0]} {...ink} />
          {side === 1 && hold ? <group position={[0, -0.32, 0.03]}>{hold}</group> : null}
        </group>
      </group>
    );
  };
  const leg = (side: 0 | 1) => {
    const s = side === 0 ? -1 : 1;
    return (
      <group key={`l${side}`} position={[0.1 * s, 0.92, 0]} rotation={[pose.hip[side], 0, 0]}>
        <Ink geo={g.thigh} {...ink} />
        <group position={[0, -0.44, 0]} rotation={[pose.kn[side], 0, 0]}>
          <Ink geo={g.shin} {...ink} />
          <Ink geo={g.foot} pos={[0, -0.44, 0]} rot={[pose.ank?.[side] ?? 0, 0, 0]} {...ink} />
        </group>
      </group>
    );
  };
  return (
    <group position={[pos[0], pos[1] + bob, pos[2]]} rotation={[0, yaw, 0]}>
      {pool ? <Shadow at={[0, f.y + 0.003, f.z]} w={0.95} d={0.8 + Math.abs(f.z) * 0.8} opacity={0.16 * SHADOW_K[status] * (ink.opacity ?? 1)} color={color} /> : null}
      <group position={[0, -(pose.drop ?? 0), 0]} rotation={[0, 0, life.sway]}>
        <Ink geo={g.pelvis} pos={[0, 0.93, 0]} {...ink} />
        {leg(0)}
        {leg(1)}
        {/* upper body pivots at the waist */}
        <group position={[0, 0.95, 0]} rotation={[lean + life.lean, twist, 0, 'YXZ']}>
          <group scale={[life.chest, 1 + (life.chest - 1) * 0.5, life.chest]}>
            <Ink geo={g.torso} pos={[0, 0.03, 0]} {...ink} />
          </group>
          {/* head pivots at the base of the neck, so a nod carries the head forward and down */}
          <group position={[0, 0.54, 0]} rotation={[nod + life.nod, turn + life.turn, 0, 'YXZ']}>
            <Ink geo={g.neck} {...ink} />
            <Ink geo={skull === 'egg' ? g.egg : g.head} pos={[0, 0.17, 0]} {...ink} />
          </group>
          {arm(0)}
          {arm(1)}
          {carry ? <group position={handsMid(pose)}>{carry}</group> : null}
        </group>
      </group>
    </group>
  );
};

// v7 (20 Okt): crowd variety, opt-in on Pawn. Only for pawns that are just a crowd; counts stay identical.
const PAWN_VARY = {height: 0.06, width: 0.04, breath: 0.006, sway: 0.003, breathS: 5.2, swayS: 8.1};
/** Seeded 0..1 value for one pawn; k picks an independent value per trait. */
const pawnRand = (pos: [number, number, number], k: number) => seedOf([pos[0] + k * 0.731, pos[1], pos[2] - k * 0.377]);

/** Per-pawn variety at strength v (0 = identical pawn, 1 = full). Feet stay planted: breath moves the top only. */
const usePawnVary = (pos: [number, number, number], v: number) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const phase = (k: number) => 2 * Math.PI * pawnRand(pos, k);
  const height = 1 + v * PAWN_VARY.height * (2 * pawnRand(pos, 1) - 1);
  const width = 1 + v * PAWN_VARY.width * (2 * pawnRand(pos, 2) - 1);
  const breath = 1 + v * PAWN_VARY.breath * Math.sin((2 * Math.PI * t) / (PAWN_VARY.breathS * (0.85 + 0.3 * pawnRand(pos, 3))) + phase(4));
  const sway = v * PAWN_VARY.sway * Math.sin((2 * Math.PI * t) / (PAWN_VARY.swayS * (0.85 + 0.3 * pawnRand(pos, 5))) + phase(6));
  return {height: height * breath, width, sway};
};

/** Isotype pawn for crowds and counts. vary: 0 = identical (default), 1 = crowd variety (see usePawnVary). */
export const Pawn: React.FC<{pos: [number, number, number]; color?: string; opacity?: number; shadow?: boolean; vary?: number}> = ({pos, color = C.ink, opacity = 1, shadow = true, vary = 0}) => {
  const g = parts();
  const ink = {color, opacity, edges: false, outline: 2, tone: 0.5};
  const life = usePawnVary(pos, vary);
  return (
    <group position={pos}>
      {shadow ? <Shadow at={[0, 0.003, 0]} w={0.7} d={0.6} opacity={0.1 * opacity} color={color} /> : null}
      <group rotation={[0, 0, life.sway]} scale={[life.width, life.height, life.width]}>
        <Ink geo={g.pawnBody} {...ink} />
        <Ink geo={g.pawnHead} {...ink} />
      </group>
    </group>
  );
};
