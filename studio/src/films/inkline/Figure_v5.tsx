import React from 'react';
import {BufferGeometry, CapsuleGeometry, SphereGeometry} from 'three';
import {C} from '../../lib/theme';
import {Ink} from './Ink';

// People for the ink-line series (17 Okt 2026). Rules:
// - Faceless jointed mannequin for the few people a story is about; never a face, likeness, skin tone or clothing
//   detail that could point to a real person. A role label (SUBJEK, SAKSI, PEGAWAI) carries who they are.
// - v5: smooth rounded parts (capsules, spheres) drawn with one contour (Ink outline) and flat tones, no inner
//   lines; the faceted v4 parts drew every facet edge and read as wireframe.
// - Status grammar: solid contour and toned fill is confirmed; broken contour, no tone is alleged; faint is unknown.
// - Pawns for crowds and counts (isotype), never mannequins.
// 1 unit is 1 m here; the figure is about 1.75 m tall, faces +z, feet at y 0.

/** Rounded limb of length h (end to end) hanging from its joint. */
const limb = (r: number, h: number) => new CapsuleGeometry(r, h - 2 * r, 4, 12).translate(0, -h / 2, 0);
let cache: Record<string, BufferGeometry> | null = null;
const parts = () =>
  (cache ??= {
    head: new SphereGeometry(0.11, 20, 14).scale(0.92, 1.05, 0.95),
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
  });

/** Joint angles in radians, [left, right]. Shoulder and elbow: negative swings forward. Hip negative is forward; knee positive bends. */
export type Pose = {sh: [number, number]; el: [number, number]; hip: [number, number]; kn: [number, number]; out?: [number, number]};
export const STAND: Pose = {sh: [0.04, -0.04], el: [-0.12, -0.12], hip: [0, 0], kn: [0.02, 0.02]};
export const POINT: Pose = {sh: [0.04, -1.45], el: [-0.12, -0.05], hip: [0, 0], kn: [0.02, 0.02]};
export const ARMS_CROSSED: Pose = {sh: [-0.5, -0.5], el: [-1.9, -1.9], hip: [0, 0], kn: [0.02, 0.02], out: [0.35, 0.35]};
/** Seated: place the figure at y = -SIT_DROP on a seat 0.45 m high (kit Chair). */
export const SIT: Pose = {sh: [-0.35, -0.35], el: [-0.95, -0.95], hip: [-1.5, -1.5], kn: [1.5, 1.5]};
export const SIT_DROP = 0.46;
export const RAISE_HAND: Pose = {sh: [0.04, -2.85], el: [-0.12, -0.2], hip: [0, 0], kn: [0.02, 0.02]};
/** Looking at a phone held in the right hand (pass the phone as `hold`). */
export const ON_PHONE: Pose = {sh: [0.04, -0.55], el: [-0.12, -1.75], hip: [0, 0], kn: [0.02, 0.02], out: [0, 0.15]};
/** Walk cycle at `steps` per second (phase t in seconds). */
export const walk = (t: number, steps = 1.7): Pose => {
  const p = Math.sin(t * Math.PI * steps);
  return {sh: [0.4 * p, -0.4 * p], el: [-0.35, -0.35], hip: [-0.42 * p, 0.42 * p], kn: [0.55 * Math.max(0, p), 0.55 * Math.max(0, -p)]};
};
export const mixPose = (a: Pose, b: Pose, k: number): Pose => {
  const m = (x: [number, number], y: [number, number]): [number, number] => [x[0] + (y[0] - x[0]) * k, x[1] + (y[1] - x[1]) * k];
  return {sh: m(a.sh, b.sh), el: m(a.el, b.el), hip: m(a.hip, b.hip), kn: m(a.kn, b.kn), out: m(a.out ?? [0, 0], b.out ?? [0, 0])};
};

export type Status = 'confirmed' | 'alleged' | 'unknown';
const look = (status: Status, color: string) =>
  status === 'confirmed' ? {color, tone: 0.6, edges: false, outline: 2.5} : status === 'alleged' ? {color, tone: 0, edges: false, outline: 2.5, dash: 1} : {color, tone: 0.25, edges: false, outline: 2, opacity: 0.35};

type FigureProps = {pose: Pose; pos: [number, number, number]; yaw?: number; status?: Status; color?: string; bob?: number; hold?: React.ReactNode};

/** Jointed faceless mannequin. */
export const Figure: React.FC<FigureProps> = ({pose, pos, yaw = 0, status = 'confirmed', color = C.ink, bob = 0, hold}) => {
  const g = parts();
  const ink = look(status, color);
  const out = pose.out ?? [0, 0];
  const arm = (side: 0 | 1) => {
    const s = side === 0 ? -1 : 1;
    return (
      <group key={`a${side}`} position={[0.23 * s, 1.43, 0]} rotation={[pose.sh[side], 0, -out[side] * s]}>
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
          <Ink geo={g.foot} pos={[0, -0.44, 0]} {...ink} />
        </group>
      </group>
    );
  };
  return (
    <group position={[pos[0], pos[1] + bob, pos[2]]} rotation={[0, yaw, 0]}>
      <Ink geo={g.pelvis} pos={[0, 0.93, 0]} {...ink} />
      <Ink geo={g.torso} pos={[0, 0.98, 0]} {...ink} />
      <Ink geo={g.head} pos={[0, 1.66, 0]} {...ink} />
      {arm(0)}
      {arm(1)}
      {leg(0)}
      {leg(1)}
    </group>
  );
};

/** Isotype pawn for crowds and counts. */
export const Pawn: React.FC<{pos: [number, number, number]; color?: string; opacity?: number}> = ({pos, color = C.ink, opacity = 1}) => {
  const g = parts();
  const ink = {color, opacity, edges: false, outline: 2, tone: 0.5};
  return (
    <group position={pos}>
      <Ink geo={g.pawnBody} {...ink} />
      <Ink geo={g.pawnHead} {...ink} />
    </group>
  );
};
