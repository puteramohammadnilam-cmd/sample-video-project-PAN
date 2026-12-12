import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {CamPose, Rig, V3, projector} from '../../../components/three/Stage';
import {Body, assertPhysics} from '../../../components/three/physics';
import {FogRig, Ink, InkLines, edgesOf} from '../../inkline/Ink';
import {box, merge, wheel} from '../../inkline/kit/geo';
import {AMBER} from '../ui';

// Ink-line 3D of the CIQ Bangunan Sultan Iskandar car inspection bay (RADAR 28 Okt 2026): a white Toyota Alphard rolls in
// towards Woodlands and stops at the booth, its sliding door opens, and the cash the AKPS officers found lights amber: three
// boxes, a paper bag and a black backpack in the rear passenger area (AKPS via Bernama, Kosmo, AsiaOne). ILUSTRASI: the bay,
// the cabin layout and where each item sits are our drawing. Physics (feedback-3d-physics): the Alphard is a Body checked
// against the booth and the canopy columns, grounded, with a gentle stop; the door slides as part of the car.
// Metres, car stopping at the origin, front +x (towards Woodlands), the open side +z. Facts: research/radar_tunai_bsi_facts.md.

export const CANVAS_TOP = 380;
export const CANVAS_H = 640;
const FADE = 'linear-gradient(to bottom, transparent 0%, black 6%, black 80%, transparent 97%)';
const PAPER = '#D8D6CF';
const WHITE_BODY = '#B9B7B0'; // the white Alphard, dimmed to sit in the night palette
const EDGE = '#1A1A18';
const GLASS = '#0E0E0D';

const MPV = {l: 4.9, h: 1.95, w: 1.85};
/** Story time the 3D take starts (after the calm intro: seal, zoom, pins). */
export const T0 = 6.4;
const ARRIVE: [number, number] = [T0, T0 + 2.8];
const X_FROM = -11; // 11 m in 2.8 s with sine easing: peak 6.9 m/s², inside the 8 m/s² rule
const sine = (k: number) => 0.5 - 0.5 * Math.cos(Math.PI * Math.max(0, Math.min(1, k)));
/** Where the Alphard's centre is along the lane at story time t: eased roll-in, stopped from 5.8 s. */
export const carX = (t: number) => X_FROM + (0 - X_FROM) * sine((t - ARRIVE[0]) / (ARRIVE[1] - ARRIVE[0]));

export const BOOTH: V3 = [1.2, 0, -2.7];
const COLUMNS: V3[] = [-6, 6].flatMap((x) => [-3.6, 3.6].map((z) => [x, 0, z] as V3));
const BODIES: Body[] = [
  {name: 'Alphard', size: [MPV.l, MPV.h, MPV.w], at: (t) => ({p: [carX(t), 0, 0]}), ground: () => 0},
  {name: 'booth', size: [1.6, 2.4, 1.4], at: () => ({p: BOOTH})},
  ...COLUMNS.map((c, i) => ({name: `column ${i}`, size: [0.4, 5, 0.4] as V3, at: () => ({p: c})})),
];

// ---------- the bay: lanes, canopy on columns, inspection booth ----------
const Bay: React.FC = () => {
  const g = useMemo(() => {
    const lanes: number[] = [];
    for (const z of [-1.8, 1.8]) for (let x = -22; x < 12; x += 3) lanes.push(x, 0.01, z, x + 1.6, 0.01, z);
    for (const z of [-5.4, 5.4]) lanes.push(-22, 0.01, z, 12, 0.01, z);
    lanes.push(1.9, 0.01, -1.8, 1.9, 0.01, 1.8); // the stop line at the booth
    const columns = merge(COLUMNS.map(([x, , z]) => box(0.4, 5, 0.4, 0, x, z)));
    const canopy = box(14, 0.35, 8.4, 5, 0, 0);
    const booth = merge([box(1.6, 2.4, 1.4, 0, BOOTH[0], BOOTH[2]), box(2.2, 0.12, 2.0, 2.4, BOOTH[0], BOOTH[2]), box(3.4, 0.18, 1.8, 0, BOOTH[0], BOOTH[2])]);
    const glass: number[] = [];
    glass.push(BOOTH[0] - 0.6, 1.1, BOOTH[2] + 0.71, BOOTH[0] + 0.6, 1.1, BOOTH[2] + 0.71, BOOTH[0] - 0.6, 2.0, BOOTH[2] + 0.71, BOOTH[0] + 0.6, 2.0, BOOTH[2] + 0.71);
    return {lanes: new Float32Array(lanes), columns, canopy, booth, glass: new Float32Array(glass)};
  }, []);
  return (
    <>
      <InkLines segs={g.lanes} width={1.6} opacity={0.6} />
      <Ink geo={g.columns} tone={0.35} outline={1.2} width={0.9} />
      <Ink geo={g.canopy} tone={0.25} outline={1.2} width={0.9} opacity={0.7} />
      <Ink geo={g.booth} tone={0.45} outline={1.4} width={1} />
      <InkLines segs={g.glass} width={1.2} opacity={0.7} />
    </>
  );
};

// ---------- the Alphard: a hollow cabin so the open sliding door shows what is inside ----------
const DOOR_X: [number, number] = [-0.95, 0.75]; // the sliding-door opening on the +z side
const DOOR_WINDOW = new Float32Array([
  [DOOR_X[0] + 0.12, 1.25], [DOOR_X[1] - 0.1, 1.25], [DOOR_X[1] - 0.1, 1.25], [DOOR_X[1] - 0.1, 1.78], [DOOR_X[1] - 0.1, 1.78], [DOOR_X[0] + 0.12, 1.78], [DOOR_X[0] + 0.12, 1.78], [DOOR_X[0] + 0.12, 1.25],
].flatMap(([x, y]) => [x, y, 0.035]));
const Alphard: React.FC<{door: number}> = ({door}) => {
  const g = useMemo(() => {
    const W = 1.76;
    const y0 = 0.42;
    const wallH = 1.44;
    const shell = merge([
      box(4.8, 0.14, 1.84, 0.3), // sill and floor
      box(3.4, 0.09, W, 1.86, -0.65), // roof, ending where the windscreen meets it
      box(4.7, wallH, 0.06, y0, 0, -0.88), // far side
      box(1.4, 0.8, 0.06, y0, -1.65, 0.88), // near side behind the door, below the window
      box(0.12, wallH, 0.06, y0, -2.29, 0.88), // D pillar
      box(0.1, wallH, 0.06, y0, -1.0, 0.88), // C pillar
      box(0.1, wallH, 0.06, y0, 0.8, 0.88), // pillar
      box(0.95, wallH * 0.62, 0.06, y0, 1.3, 0.88), // front door, lower
      box(0.06, wallH, W, y0, -2.35, 0), // tailgate
      box(0.62, 0.58, 1.84, y0, 2.08, 0), // bonnet and grille block
      box(0.06, 1.15, W, -0.575).rotateZ(0.688).translate(1.42, 1.42, 0), // windscreen (centred before the turn)
    ]);
    const wheels = merge([-1.5, 1.5].flatMap((x) => [-0.8, 0.8].map((z) => wheel(0.34, 0.24).translate(x, 0.34, z))));
    // belt line, window frames and the big Alphard grille
    const lines: number[] = [];
    lines.push(-2.35, 1.2, 0.92, 1.75, 1.2, 0.92, -2.35, 1.2, -0.92, 1.75, 1.2, -0.92);
    // rear quarter window outline
    lines.push(-2.22, 1.25, 0.92, -1.06, 1.25, 0.92, -1.06, 1.25, 0.92, -1.06, 1.8, 0.92, -1.06, 1.8, 0.92, -2.22, 1.8, 0.92, -2.22, 1.8, 0.92, -2.22, 1.25, 0.92);
    for (let y = 0.55; y < 0.95; y += 0.07) lines.push(2.4, y, -0.7, 2.4, y, 0.7);
    // dark glass: rear quarter window and the front door window, so the white body reads as a car
    const glass = merge([box(1.12, 0.52, 0.02, 1.26, -1.64, 0.9), box(0.9, 0.5, 0.02, 1.32, 1.3, 0.9), box(4.0, 0.55, 0.02, 1.26, -0.4, -0.9)]);
    return {shell, edges: edgesOf(shell), glass, wheels, lines: new Float32Array(lines)};
  }, []);
  const slide = -1.55 * door;
  const doorGeo = useMemo(() => box(DOOR_X[1] - DOOR_X[0] + 0.05, 1.44, 0.06, 0.42, (DOOR_X[0] + DOOR_X[1]) / 2, 0), []);
  const doorEdges = useMemo(() => edgesOf(doorGeo), [doorGeo]);
  return (
    <>
      <mesh geometry={g.shell}>
        <meshBasicMaterial color={WHITE_BODY} toneMapped={false} />
      </mesh>
      <InkLines segs={g.edges} width={1.5} color={EDGE} fog={false} />
      <mesh geometry={g.glass}>
        <meshBasicMaterial color={GLASS} toneMapped={false} />
      </mesh>
      <Ink geo={g.wheels} tone={0.2} outline={1.4} width={0.9} />
      <InkLines segs={g.lines} width={1.3} color={EDGE} fog={false} />
      <group position={[slide, 0, 0.93 + 0.07 * Math.min(1, door * 3)]}>
        <mesh geometry={doorGeo}>
          <meshBasicMaterial color={WHITE_BODY} toneMapped={false} />
        </mesh>
        <InkLines segs={doorEdges} width={1.5} color={EDGE} fog={false} />
        <InkLines segs={DOOR_WINDOW} width={1.3} color={EDGE} fog={false} />
      </group>
    </>
  );
};

// ---------- inside: captain seats, third row, and the cash ----------
export const ITEMS: {name: string; at: V3}[] = [
  {name: 'kotak 1', at: [0.35, 0.47, 0.05]},
  {name: 'kotak 2', at: [0.35, 0.79, 0.05]},
  {name: 'kotak 3', at: [-1.6, 0.75, 0.35]},
  {name: 'beg kertas', at: [-0.1, 0.75, 0.42]},
  {name: 'beg galas', at: [-0.1, 0.75, -0.42]},
];
const Cabin: React.FC<{lit: number}> = ({lit}) => {
  const g = useMemo(() => {
    const seats = merge([
      ...[-0.42, 0.42].flatMap((z) => [box(0.55, 0.28, 0.55, 0.47, -0.1, z), box(0.14, 0.7, 0.55, 0.75, -0.45, z)]),
      box(0.6, 0.28, 1.6, 0.47, -1.6, 0),
      box(0.14, 0.7, 1.6, 0.75, -1.95, 0),
    ]);
    const boxes = merge([box(0.52, 0.32, 0.4, ITEMS[0].at[1], ITEMS[0].at[0], ITEMS[0].at[2]), box(0.52, 0.32, 0.4, ITEMS[1].at[1], ITEMS[1].at[0], ITEMS[1].at[2]), box(0.52, 0.32, 0.4, ITEMS[2].at[1], ITEMS[2].at[0], ITEMS[2].at[2])]);
    const paperBag = box(0.32, 0.4, 0.16, ITEMS[3].at[1], ITEMS[3].at[0], ITEMS[3].at[2]);
    const backpack = merge([box(0.3, 0.44, 0.2, ITEMS[4].at[1], ITEMS[4].at[0], ITEMS[4].at[2]), box(0.22, 0.2, 0.08, ITEMS[4].at[1] + 0.06, ITEMS[4].at[0], ITEMS[4].at[2] + 0.14)]);
    return {seats, cash: merge([boxes, paperBag, backpack])};
  }, []);
  return (
    <>
      <Ink geo={g.seats} tone={0.35} outline={1.2} width={0.9} />
      <Ink geo={g.cash} tone={lit > 0 ? 0.9 : 0.5} outline={1.6} width={1} color={lit > 0 ? AMBER : PAPER} opacity={1} />
    </>
  );
};

// ---------- scene ----------
export type TunaiState = {pose: CamPose; t: number; door: number; lit: number};

const Scene: React.FC<TunaiState> = ({pose, t, door, lit}) => {
  assertPhysics('RADAR tunai BSI bay', BODIES, [ARRIVE[0], ARRIVE[1] + 0.5]);
  return (
    <>
      <Rig pose={pose} />
      <FogRig pose={pose} />
      <Bay />
      <group position={[carX(t), 0, 0]}>
        <Alphard door={door} />
        <Cabin lit={lit} />
      </group>
    </>
  );
};

export const TunaiCanvas: React.FC<TunaiState> = (s) => (
  <ThreeCanvas width={1080} height={CANVAS_H} dpr={2} camera={{near: 0.1, far: 400}} style={{position: 'absolute', left: 0, top: CANVAS_TOP, maskImage: FADE, WebkitMaskImage: FADE}}>
    <Scene {...s} />
  </ThreeCanvas>
);

export const tunaiProj = (pose: CamPose) => projector(pose, 1080, CANVAS_H, CANVAS_TOP);

// ---------- one take: the car rolls in and stops, the door opens, the camera looks in ----------
type Key = {t: number} & CamPose;
export const TUNAI_KEYS: Key[] = [
  {t: T0, pos: [7.5, 4.2, 9.5], target: [-4.0, 0.9, 0], fov: 44}, // front three-quarter: the Alphard coming in under the canopy
  {t: T0 + 2.8, pos: [4.6, 3.2, 7.8], target: [0.0, 1.0, 0], fov: 44}, // it stops at the booth (2.8 s)
  {t: T0 + 5.2, pos: [0.6, 2.5, 5.0], target: [-0.3, 0.8, 0.2], fov: 44}, // round to the open door (2.6 s)
  {t: T0 + 9.6, pos: [-1.6, 2.9, 5.4], target: [-0.4, 0.8, 0.1], fov: 44},
];
const lerp = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
export const tunaiPose = (t: number): CamPose => {
  const next = TUNAI_KEYS.findIndex((k) => k.t > t);
  const i = next < 0 ? TUNAI_KEYS.length - 1 : Math.max(0, next - 1);
  const a = TUNAI_KEYS[i];
  const b = TUNAI_KEYS[Math.min(i + 1, TUNAI_KEYS.length - 1)];
  const k = b.t > a.t ? sine((t - a.t) / (b.t - a.t)) : 0;
  return {pos: lerp(a.pos, b.pos, k), target: lerp(a.target, b.target, k), fov: a.fov + (b.fov - a.fov) * k};
};
