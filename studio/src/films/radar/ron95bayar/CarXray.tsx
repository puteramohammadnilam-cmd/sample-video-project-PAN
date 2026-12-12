import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {CamPose, Rig, V3} from '../../../components/three/Stage';
import {FogRig, InkLines, edgesOf} from '../../inkline/Ink';
import {box, merge, profile, wheel} from '../../inkline/kit/geo';
import {AMBER} from '../ui';

// Ink-line x-ray of a car for the RON95 RADAR (5 Nov 2026): body as edges only, so the tank, the fuel line and the engine read through it. ILUSTRASI: generic car, no
// brand. Nothing moves but the camera and the fuel line drawing on, so the physics rule has nothing to check. Metres, facing +x, on y = 0.

export const TANK: V3 = [-1.25, 0.47, 0];
export const ENGINE: V3 = [1.55, 0.75, 0];
const seg = (pts: V3[]) => new Float32Array(pts.slice(1).flatMap((p, i) => [...pts[i], ...p]));
const LINE: V3[] = [[-2.02, 0.86, 0.86], [-1.72, 0.6, 0.6], [-1.25, 0.58, 0.3], [-0.74, 0.4, 0.3], [0.9, 0.4, 0.3], [1.12, 0.62, 0.3]];

const Scene: React.FC<{pose: CamPose; fuel: number}> = ({pose, fuel}) => {
  const g = useMemo(() => {
    const wheels = merge([-1.35, 1.35].flatMap((x) => [-0.8, 0.8].map((z) => wheel(0.32, 0.22).translate(x, 0.32, z))));
    return {
      body: edgesOf(profile([[-2.2, 0.3], [2.2, 0.3], [2.25, 0.72], [1.15, 0.86], [-1.95, 0.86], [-2.25, 0.68]], 1.76), 20),
      cabin: edgesOf(profile([[-1.35, 0.86], [0.95, 0.86], [0.38, 1.38], [-1.05, 1.38]], 1.56), 20),
      wheels: edgesOf(wheels, 40),
      tank: edgesOf(box(1.0, 0.22, 1.2, 0.36, TANK[0], TANK[2]), 20),
      engine: edgesOf(box(0.86, 0.46, 1.1, 0.34, ENGINE[0], ENGINE[2]), 20),
      fuel: seg(LINE),
    };
  }, []);
  return (
    <>
      <Rig pose={pose} />
      <FogRig pose={pose} />
      <InkLines segs={g.body} width={2} opacity={0.75} />
      <InkLines segs={g.cabin} width={2} opacity={0.55} />
      <InkLines segs={g.wheels} width={1.6} opacity={0.5} />
      <InkLines segs={g.tank} color={AMBER} width={4} />
      <InkLines segs={g.engine} width={4} />
      <InkLines segs={g.fuel} color={AMBER} width={4} draw={fuel} />
    </>
  );
};

const lerp = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const FROM: CamPose = {pos: [2.6, 1.7, 4.6], target: [0, 0.66, 0], fov: 28};
const TO: CamPose = {pos: [0.5, 1.5, 5.3], target: [0, 0.66, 0], fov: 28};
/** k 0..1: a slow arc round the car's flank. */
export const carPose = (k: number): CamPose => ({pos: lerp(FROM.pos, TO.pos, k), target: FROM.target, fov: FROM.fov});

export const CarCanvas: React.FC<{pose: CamPose; fuel: number; width: number; height: number}> = ({pose, fuel, width, height}) => (
  <ThreeCanvas width={width} height={height} dpr={2} camera={{near: 0.2, far: 80}} style={{position: 'absolute', left: 0, top: 0}}>
    <Scene pose={pose} fuel={fuel} />
  </ThreeCanvas>
);
