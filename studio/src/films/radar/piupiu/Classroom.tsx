import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {CamPose, Rig, V3} from '../../../components/three/Stage';
import {FogRig, Ink, InkLines, edgesOf} from '../../inkline/Ink';
import {box, merge} from '../../inkline/kit/geo';
import {AMBER} from '../ui';

// Empty ink-line classroom for the Piu Piu RADAR (5 Nov 2026). ILUSTRASI: not the real room, and on purpose no person, no device, nothing
// a student could be identified by. Only the camera moves, so the physics rule has nothing to check. Metres; the board wall is at -z.

const COLS = [-3.0, -1.0, 1.0, 3.0];
const ROWS = [-3.0, -1.4, 0.2, 1.8, 3.4];
const HOT: [number, number] = [1, 2]; // the one desk drawn in amber: column, row

const deskParts = (x: number, z: number) => [
  box(0.62, 0.03, 0.44, 0.72, x, z),
  ...[-0.27, 0.27].flatMap((dx) => [-0.17, 0.17].map((dz) => box(0.04, 0.72, 0.04, 0, x + dx, z + dz))),
  box(0.38, 0.03, 0.36, 0.44, x, z + 0.46), // chair seat
  box(0.38, 0.34, 0.03, 0.5, x, z + 0.63), // chair back
  ...[-0.16, 0.16].flatMap((dx) => [0.31, 0.61].map((dz) => box(0.03, 0.44, 0.03, 0, x + dx, z + dz))),
];

const Room: React.FC = () => {
  const g = useMemo(() => {
    const spots = COLS.flatMap((x, c) => ROWS.map((z, r) => ({x, z, hot: c === HOT[0] && r === HOT[1]})));
    return {
      desks: merge(spots.filter((s) => !s.hot).flatMap((s) => deskParts(s.x, s.z))),
      hot: merge(spots.filter((s) => s.hot).flatMap((s) => deskParts(s.x, s.z))),
      shell: merge([box(9.4, 0.05, 11, -0.05, 0, 0), box(9.4, 3.2, 0.1, 0, 0, -5.5), box(0.1, 3.2, 11, 0, -4.7, 0), box(0.1, 3.2, 11, 0, 4.7, 0)]),
      board: merge([box(3.6, 1.2, 0.05, 1.0, 0, -5.42), box(3.6, 0.05, 0.12, 0.96, 0, -5.38)]),
      table: merge([box(1.3, 0.04, 0.6, 0.74, -2.4, -4.5), box(1.2, 0.74, 0.04, 0, -2.4, -4.25)]),
      windows: merge([-3.4, -1.1, 1.2, 3.5].map((z) => box(0.04, 1.3, 1.7, 1.1, 4.64, z))),
    };
  }, []);
  const hotEdges = useMemo(() => edgesOf(g.hot, 20), [g.hot]);
  return (
    <>
      <Ink geo={g.shell} tone={0.1} opacity={0.5} />
      <Ink geo={g.board} tone={0.3} />
      <Ink geo={g.table} tone={0.3} />
      <Ink geo={g.windows} tone={0.22} opacity={0.7} />
      <Ink geo={g.desks} tone={0.26} opacity={0.72} width={2} />
      <Ink geo={g.hot} tone={0.34} edges={false} />
      <InkLines segs={hotEdges} color={AMBER} width={4} />
    </>
  );
};

const lerp = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const FROM: CamPose = {pos: [-0.2, 2.3, 6.2], target: [-0.3, 0.7, -0.6], fov: 40};
const TO: CamPose = {pos: [-0.1, 2.0, 4.7], target: [-0.45, 0.72, -0.2], fov: 40};
/** k 0..1: a slow push down the middle aisle, above the chair backs (y 0.84). */
export const roomPose = (k: number): CamPose => ({pos: lerp(FROM.pos, TO.pos, k), target: lerp(FROM.target, TO.target, k), fov: FROM.fov});

export const ClassroomCanvas: React.FC<{pose: CamPose; width: number; height: number}> = ({pose, width, height}) => (
  <ThreeCanvas width={width} height={height} dpr={2} camera={{near: 0.2, far: 80}} style={{position: 'absolute', left: 0, top: 0}}>
    <Rig pose={pose} />
    <FogRig pose={pose} />
    <Room />
  </ThreeCanvas>
);
