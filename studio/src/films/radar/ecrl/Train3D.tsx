import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {PlaneGeometry} from 'three';
import {C} from '../../../lib/theme';
import {CamPose, Rig, V3, projector} from '../../../components/three/Stage';
import {FogRig, Ink, InkLines} from '../../inkline/Ink';
import {box, merge, profile} from '../../inkline/kit/geo';
import {AMBER, MONO} from '../ui';

// Ink-line 3D for the ECRL fares RADAR (19 Okt 2026): a train leaving the Genting tunnel portal through the Titiwangsa
// ridge. ILUSTRASI: generic train and terrain, not the real livery or portal. Metres-ish, train runs along +x.

export const CANVAS_TOP = 300;
export const CANVAS_H = 720;
const PORTAL_X = -6;
const CAR = 10; // carriage length incl. gap

/** Ridge height: a cliff face at the portal, rising into the Titiwangsa ridge behind it; flat valley in front. */
const ridge = (x: number, z: number) => {
  if (x > PORTAL_X - 0.3) return 0;
  const up = Math.min(1, (PORTAL_X - 0.3 - x) / 22);
  const side = 1 - 0.35 * Math.min(1, Math.abs(z) / 30);
  return side * (9.5 + 9 * up + 3.5 * Math.sin(z * 0.17 + 0.6) * up + 2.5 * Math.sin(x * 0.23 + z * 0.09));
};

const Terrain: React.FC = () => {
  const g = useMemo(() => {
    const W = 80;
    const D = 70;
    const geo = new PlaneGeometry(W, D, 128, 56).rotateX(-Math.PI / 2).translate(-W / 2 + PORTAL_X + 1, 0, 0);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) pos.setY(i, ridge(pos.getX(i), pos.getZ(i)));
    geo.computeVertexNormals();
    // contour-ish wire: every 4th row along x, every 6th along z
    const lines: number[] = [];
    for (let zi = 0; zi <= 56; zi += 4) {
      const z = -D / 2 + (zi / 56) * D;
      for (let xi = 0; xi < 128; xi++) {
        const x0 = -W + PORTAL_X + 1 + (xi / 128) * W;
        const x1 = -W + PORTAL_X + 1 + ((xi + 1) / 128) * W;
        lines.push(x0, ridge(x0, z) + 0.05, z, x1, ridge(x1, z) + 0.05, z);
      }
    }
    for (let xi = 0; xi <= 128; xi += 10) {
      const x = -W + PORTAL_X + 1 + (xi / 128) * W;
      for (let zi = 0; zi < 56; zi++) {
        const z0 = -D / 2 + (zi / 56) * D;
        const z1 = -D / 2 + ((zi + 1) / 56) * D;
        lines.push(x, ridge(x, z0) + 0.05, z0, x, ridge(x, z1) + 0.05, z1);
      }
    }
    const floor: number[] = [];
    for (let z = -30; z <= 30; z += 6) floor.push(PORTAL_X, 0, z, 70, 0, z);
    return {geo, wire: new Float32Array(lines), floor: new Float32Array(floor)};
  }, []);
  return (
    <>
      <Ink geo={g.geo} edges={false} tone={0.35} />
      <InkLines segs={g.wire} width={1.1} opacity={0.55} />
      <InkLines segs={g.floor} width={1} opacity={0.25} />
    </>
  );
};

const Portal: React.FC = () => {
  const g = useMemo(
    () => ({
      frame: merge([box(1.2, 7, 2, 0, PORTAL_X, -3.4), box(1.2, 7, 2, 0, PORTAL_X, 3.4), box(1.2, 1.6, 8.8, 6.4, PORTAL_X, 0)]),
      mouth: box(0.6, 6.4, 5.6, 0, PORTAL_X - 0.5, 0),
    }),
    [],
  );
  return (
    <>
      <Ink geo={g.mouth} tone={1} edges={false} color="#000000" />
      <Ink geo={g.frame} tone={0.6} outline={2.2} width={1.4} />
    </>
  );
};

const Track: React.FC = () => {
  const g = useMemo(() => {
    const rails: number[] = [];
    for (const z of [-0.75, 0.75]) rails.push(PORTAL_X - 4, 0.25, z, 80, 0.25, z);
    const sleepers: number[] = [];
    for (let x = PORTAL_X; x < 80; x += 1.3) sleepers.push(x, 0.12, -1.3, x, 0.12, 1.3);
    return {rails: new Float32Array(rails), sleepers: new Float32Array(sleepers)};
  }, []);
  return (
    <>
      <InkLines segs={g.sleepers} width={1.2} opacity={0.5} />
      <InkLines segs={g.rails} width={2} opacity={0.9} />
    </>
  );
};

const Carriage: React.FC<{x: number; nose: boolean}> = ({x, nose}) => {
  const g = useMemo(() => {
    const body = nose
      ? profile([[0, 0.5], [7.4, 0.5], [9.4, 1.2], [9.6, 2.4], [8.2, 3.7], [0, 3.7]], 3).translate(-9.6, 0, 0)
      : box(9.4, 3.2, 3, 0.5, -4.7, 0);
    const win: number[] = [];
    const n = nose ? 5 : 7;
    for (const z of [1.52, -1.52])
      for (let i = 0; i < n; i++) {
        const x0 = -9.0 + i * 1.25;
        win.push(x0, 2.3, z, x0 + 0.9, 2.3, z, x0 + 0.9, 2.3, z, x0 + 0.9, 3.1, z, x0 + 0.9, 3.1, z, x0, 3.1, z, x0, 3.1, z, x0, 2.3, z);
      }
    const stripe = new Float32Array([-9.4, 1.6, 1.53, nose ? -1.2 : 0, 1.6, 1.53, -9.4, 1.6, -1.53, nose ? -1.2 : 0, 1.6, -1.53]);
    return {body, win: new Float32Array(win), stripe};
  }, [nose]);
  return (
    <group position={[x, 0.2, 0]}>
      <Ink geo={g.body} tone={0.55} outline={2.2} width={1.4} angle={25} />
      <InkLines segs={g.win} width={1.2} opacity={0.85} />
      <InkLines segs={g.stripe} color={AMBER} width={4} />
    </group>
  );
};

export type TrainState = {pose: CamPose; front: number};

const Scene: React.FC<TrainState> = ({pose, front}) => (
  <>
    <Rig pose={pose} />
    <FogRig pose={pose} />
    <Terrain />
    <Track />
    {Array.from({length: 6}, (_, i) => (
      <Carriage key={i} x={front - i * CAR} nose={i === 0} />
    ))}
    <Portal />
  </>
);

export const TrainCanvas: React.FC<TrainState & {top?: number; h?: number}> = ({top = CANVAS_TOP, h = CANVAS_H, ...s}) => (
  <ThreeCanvas width={1080} height={h} dpr={2} camera={{near: 0.2, far: 400}} style={{position: 'absolute', left: 0, top}}>
    <Scene {...s} />
  </ThreeCanvas>
);

export const TRAIN_A: CamPose = {pos: [24, 6.5, 21], target: [1, 4, 0], fov: 42};
export const TRAIN_B: CamPose = {pos: [30, 5.5, 17], target: [8, 3.5, 0], fov: 42};
const lerp = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
export const trainPose = (k: number): CamPose => ({pos: lerp(TRAIN_A.pos, TRAIN_B.pos, k), target: lerp(TRAIN_A.target, TRAIN_B.target, k), fov: 40});
export const trainProj = (pose: CamPose) => projector(pose, 1080, CANVAS_H, CANVAS_TOP);
export const PORTAL_PT: V3 = [PORTAL_X, 7.5, 0];

export const TrainIlus: React.FC<{k: number; y: number}> = ({k, y}) => (
  <div style={{position: 'absolute', left: 64, top: y, opacity: k, fontFamily: MONO, fontSize: 22, letterSpacing: 3, color: '#A9A8A2'}}>ILUSTRASI 3D, BUKAN TREN SEBENAR</div>
);

export {C};
