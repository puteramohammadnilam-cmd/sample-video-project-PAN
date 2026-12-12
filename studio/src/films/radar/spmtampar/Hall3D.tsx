import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {BufferGeometry, SphereGeometry} from 'three';
import {CamPose, Rig, V3, projector} from '../../../components/three/Stage';
import {FogRig, Ink, InkLines} from '../../inkline/Ink';
import {box, cyl, merge} from '../../inkline/kit/geo';
import {AMBER} from '../ui';

// Ink-line 3D exam hall (RADAR 14 Nov 2026). ILUSTRASI: rows of single desks with seated candidates seen from behind, one desk
// empty and amber (the mother says her daughter does not want to sit SPM). A second, smaller hall stands for "lokasi lain",
// its one desk dashed because the place was not named. Nothing in the scene moves; only the camera does, so there are no
// physics bodies to check. Metres, floor at y = 0, candidates face -z (the front wall), camera on +z looking over their backs.

export const HALL_BOX = {top: 380, h: 720};
// The far rows sit behind the story's lines (y 412 to 560), so the top of the canvas stays faint and the hall is full from about y 650.
const FADE = 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.12) 10%, rgba(0,0,0,0.3) 24%, black 38%, black 90%, transparent 100%)';

// ---------- layout ----------
const STEP = 2.0;
const COLS_A = [-4, -2, 0, 2, 4];
const ROWS_A = [-5, -3, -1, 1, 3, 5];
/** The empty desk in hall A (centre column, fourth row from the front). */
export const SEAT_A: V3 = [0, 0, 1];
const B_X = 26; // hall B stands 26 m to the right of hall A's centre
const COLS_B = [-3, -1, 1, 3].map((x) => x + B_X);
const ROWS_B = [-3, -1, 1, 3];
/** The desk kept for her at the other location. */
export const SEAT_B: V3 = [B_X - 1, 0, 1];
const FRONT_A = -8.2;
const FRONT_B = -5.6;
const BOARD_W = 7.2;
const BOARD_H = 2.3;
const BOARD_Y0 = 1.3;
// ---------- parts (origin at the desk centre on the floor; the candidate sits on the +z side) ----------
const CHAIR_Z = 0.62;
const deskGeo = (): BufferGeometry =>
  merge([
    box(0.72, 0.05, 0.5, 0.71),
    ...[-0.32, 0.32].flatMap((x) => [-0.21, 0.21].map((z) => box(0.04, 0.71, 0.04, 0, x, z))),
    box(0.22, 0.012, 0.3, 0.76, 0.05, 0.02), // the question paper
  ]);
const chairGeo = (): BufferGeometry =>
  merge([
    box(0.44, 0.05, 0.42, 0.42, 0, CHAIR_Z),
    ...[-0.19, 0.19].flatMap((x) => [-0.18, 0.18].map((z) => box(0.04, 0.42, 0.04, 0, x, CHAIR_Z + z))),
    box(0.44, 0.42, 0.04, 0.5, 0, CHAIR_Z + 0.21),
  ]);
/** A seated candidate from simple solids: no face, no uniform detail. */
const sitterGeo = (): BufferGeometry =>
  merge([
    cyl(0.19, 0.52, 0.47, 0, CHAIR_Z - 0.02, 14, 0.17), // torso
    new SphereGeometry(0.125, 16, 12).translate(0, 1.16, CHAIR_Z - 0.06), // head
    box(0.36, 0.13, 0.42, 0.45, 0, CHAIR_Z - 0.26), // thighs
    box(0.32, 0.45, 0.13, 0, 0, CHAIR_Z - 0.44), // shins
    box(0.5, 0.07, 0.3, 0.77, 0, 0.2), // forearms on the desk
  ]);
const at = (g: BufferGeometry, [x, , z]: V3) => g.clone().translate(x, 0, z);
const same = (a: V3, b: V3) => a[0] === b[0] && a[2] === b[2];
const grid = (cols: number[], rows: number[]): V3[] => cols.flatMap((x) => rows.map((z): V3 => [x, 0, z]));

const rect = (x0: number, x1: number, z0: number, z1: number, y = 0.01): number[] => [x0, y, z0, x1, y, z0, x1, y, z0, x1, y, z1, x1, y, z1, x0, y, z1, x0, y, z1, x0, y, z0];
/** Floor outline, tile lines and the upright edges of the front wall for one hall. */
const shellSegs = (cx: number, halfW: number, front: number, back: number): Float32Array => {
  const x0 = cx - halfW;
  const x1 = cx + halfW;
  const tilesX = Array.from({length: Math.floor((2 * halfW) / STEP) - 1}, (_, i) => x0 + (i + 1) * STEP).flatMap((x) => [x, 0.005, front, x, 0.005, back]);
  const tilesZ = Array.from({length: Math.floor((back - front) / STEP) - 1}, (_, i) => front + (i + 1) * STEP).flatMap((z) => [x0, 0.005, z, x1, 0.005, z]);
  const wall = [x0, 0, front, x0, 4.2, front, x0, 4.2, front, x1, 4.2, front, x1, 4.2, front, x1, 0, front];
  const sides = [x0, 0, front, x0, 1.1, front, x0, 1.1, front, x0, 1.1, back, x0, 1.1, back, x0, 0, back, x1, 0, front, x1, 1.1, front, x1, 1.1, front, x1, 1.1, back, x1, 1.1, back, x1, 0, back];
  return new Float32Array([...rect(x0, x1, front, back), ...tilesX, ...tilesZ, ...wall, ...sides]);
};
/** Wall clock on the front wall: a ring of 24 chords and two hands (ten past eight, the usual morning paper). */
const clockSegs = (cx: number, cy: number, z: number, r = 0.5): Float32Array => {
  const pt = (a: number, k = 1): [number, number, number] => [cx + Math.sin(a) * r * k, cy + Math.cos(a) * r * k, z];
  const ring = Array.from({length: 24}, (_, i) => [...pt((i / 24) * 2 * Math.PI), ...pt(((i + 1) / 24) * 2 * Math.PI)]).flat();
  const hands = [cx, cy, z, ...pt((8.17 / 12) * 2 * Math.PI, 0.55), cx, cy, z, ...pt((10 / 60) * 2 * Math.PI, 0.82)];
  return new Float32Array([...ring, ...hands]);
};
/** Dashed walkway on the floor from hall A's side to hall B's, at the empty desk's row. */
const pathSegs = (): Float32Array => {
  const x0 = COLS_A[COLS_A.length - 1] + 1.6;
  const x1 = COLS_B[0] - 1.6;
  const n = 14;
  const cell = (x1 - x0) / n;
  return new Float32Array(Array.from({length: n}, (_, i) => [x0 + i * cell, 0.02, SEAT_A[2], x0 + i * cell + cell * 0.58, 0.02, SEAT_A[2]]).flat());
};
const seatRing = ([x, , z]: V3): Float32Array => new Float32Array(rect(x - 0.85, x + 0.85, z - 0.62, z + 1.28, 0.015));

// ---------- scene ----------
export type HallState = {pose: CamPose; /** 0..1 the empty desk's amber */ hot: number; /** 0..1 walkway drawn towards hall B */ path: number; /** 0..1 the desk at the other location */ other: number};

const BACK = {tone: 0.5, outline: 1.6, width: 1.1, opacity: 0.42}; // backdrop at about 0.4 (stage 'tall' hero contrast)
const HERO = {tone: 0.85, outline: 3.4, width: 2.4, color: AMBER};

const Scene: React.FC<HallState> = ({pose, hot, path, other}) => {
  const g = useMemo(() => {
    const desk = deskGeo();
    const chair = chairGeo();
    const sitter = sitterGeo();
    const seatsA = grid(COLS_A, ROWS_A).filter((p) => !same(p, SEAT_A));
    const seatsB = grid(COLS_B, ROWS_B).filter((p) => !same(p, SEAT_B));
    return {
      desk,
      chair,
      furnitureA: merge(seatsA.flatMap((p) => [at(desk, p), at(chair, p)])),
      sittersA: merge(seatsA.map((p) => at(sitter, p))),
      furnitureB: merge(seatsB.flatMap((p) => [at(desk, p), at(chair, p)])),
      boardA: box(BOARD_W, BOARD_H, 0.06, BOARD_Y0, 0, FRONT_A + 0.04),
      boardB: box(5.4, BOARD_H, 0.06, BOARD_Y0, B_X, FRONT_B + 0.04),
      shellA: shellSegs(0, 6, FRONT_A, 7),
      shellB: shellSegs(B_X, 5, FRONT_B, 5),
      clock: clockSegs(4.9, 3.1, FRONT_A + 0.06),
      path: pathSegs(),
      ringA: seatRing(SEAT_A),
      ringB: seatRing(SEAT_B),
    };
  }, []);
  return (
    <>
      <Rig pose={pose} />
      <FogRig pose={pose} />
      <InkLines segs={g.shellA} width={1.2} opacity={0.42} />
      <InkLines segs={g.shellB} width={1.2} opacity={0.42} />
      <Ink geo={g.boardA} tone={0.28} outline={2} width={1.4} opacity={0.8} />
      <Ink geo={g.boardB} tone={0.28} outline={2} width={1.4} opacity={0.8} />
      <InkLines segs={g.clock} width={2} opacity={0.7} />
      <Ink geo={g.furnitureA} {...BACK} />
      <Ink geo={g.sittersA} {...BACK} tone={0.7} edges={false} />
      <Ink geo={g.furnitureB} {...BACK} />
      {/* the empty desk: one hero, heavy amber lines, a white rim on the floor */}
      <group position={SEAT_A}>
        <Ink geo={g.desk} {...HERO} color={hot > 0.5 ? AMBER : undefined} />
        <Ink geo={g.chair} {...HERO} color={hot > 0.5 ? AMBER : undefined} />
      </group>
      <InkLines segs={g.ringA} color={AMBER} width={3} opacity={hot} draw={hot} fog={false} />
      {path > 0 ? <InkLines segs={g.path} color={AMBER} width={4} draw={path} fog={false} /> : null}
      {/* the other location was not named, so its desk is dashed (the kit's mark for unconfirmed) */}
      <group position={SEAT_B}>
        <Ink geo={g.desk} {...HERO} color={other > 0.5 ? AMBER : undefined} opacity={0.42 + 0.58 * other} dash={other > 0.5 ? 0.08 : 0} />
        <Ink geo={g.chair} {...HERO} color={other > 0.5 ? AMBER : undefined} opacity={0.42 + 0.58 * other} dash={other > 0.5 ? 0.08 : 0} />
      </group>
      <InkLines segs={g.ringB} color={AMBER} width={3} opacity={other} draw={other} fog={false} dash={0.18} />
    </>
  );
};

export const HallCanvas: React.FC<HallState> = (s) => (
  <ThreeCanvas width={1080} height={HALL_BOX.h} dpr={2} camera={{near: 0.2, far: 300}} style={{position: 'absolute', left: 0, top: HALL_BOX.top, maskImage: FADE, WebkitMaskImage: FADE}}>
    <Scene {...s} />
  </ThreeCanvas>
);

export const hallProj = (pose: CamPose) => projector(pose, 1080, HALL_BOX.h, HALL_BOX.top);

// ---------- one take: over the candidates' backs to the empty desk, a slow turn round it, then across to the other hall ----------
export type HallKey = {t: number} & CamPose;
const lerp = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const sine = (k: number) => 0.5 - 0.5 * Math.cos(Math.PI * k);
export const hallPose = (t: number, keys: HallKey[]): CamPose => {
  const next = keys.findIndex((k) => k.t > t);
  const i = next < 0 ? keys.length - 1 : Math.max(0, next - 1);
  const a = keys[i];
  const b = keys[Math.min(i + 1, keys.length - 1)];
  const k = b.t > a.t ? sine(Math.max(0, Math.min(1, (t - a.t) / (b.t - a.t)))) : 0;
  return {pos: lerp(a.pos, b.pos, k), target: lerp(a.target, b.target, k), fov: a.fov + (b.fov - a.fov) * k};
};
