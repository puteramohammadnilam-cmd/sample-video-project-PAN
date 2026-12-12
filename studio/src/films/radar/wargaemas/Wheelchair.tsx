import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {CylinderGeometry} from 'three';
import {CamPose, Rig, V3} from '../../../components/three/Stage';
import {FogRig, InkLines, edgesOf} from '../../inkline/Ink';
import {box, merge} from '../../inkline/kit/geo';

// Empty ink-line wheelchair for the Seremban RADAR (5 Nov 2026). ILUSTRASI: no person, nothing from the viral video, nothing being struck. Only the camera moves, so the
// physics rule has nothing to check. Metres, facing +z, on y = 0.

const seg = (pts: V3[]) => new Float32Array(pts.slice(1).flatMap((p, i) => [...pts[i], ...p]));
const SPOKES = 10;
const spokes = (x: number, r: number, cy: number, cz: number) =>
  new Float32Array(
    Array.from({length: SPOKES}, (_, i) => {
      const a = (i / SPOKES) * Math.PI;
      return [x, cy + Math.cos(a) * r, cz + Math.sin(a) * r, x, cy - Math.cos(a) * r, cz - Math.sin(a) * r];
    }).flat(),
  );
const hoop = (r: number, w: number, x: number, y: number, z: number) => new CylinderGeometry(r, r, w, 36).rotateZ(Math.PI / 2).translate(x, y, z);

const Chair: React.FC = () => {
  const g = useMemo(() => {
    const R = 0.31;
    const wheels = merge([hoop(R, 0.03, -0.3, R, -0.08), hoop(R, 0.03, 0.3, R, -0.08), hoop(0.08, 0.03, -0.2, 0.08, 0.34), hoop(0.08, 0.03, 0.2, 0.08, 0.34)]);
    const frame = merge([
      box(0.025, 0.42, 0.025, 0.1, -0.24, 0.26),
      box(0.025, 0.42, 0.025, 0.1, 0.24, 0.26),
      box(0.025, 0.56, 0.025, 0.42, -0.24, -0.22),
      box(0.025, 0.56, 0.025, 0.42, 0.24, -0.22),
      box(0.025, 0.025, 0.5, 0.72, -0.26, 0.02),
      box(0.025, 0.025, 0.5, 0.72, 0.26, 0.02),
      box(0.03, 0.03, 0.14, 0.98, -0.24, -0.29),
      box(0.03, 0.03, 0.14, 0.98, 0.24, -0.29),
      box(0.16, 0.02, 0.14, 0.14, -0.13, 0.46),
      box(0.16, 0.02, 0.14, 0.14, 0.13, 0.46),
      box(0.02, 0.26, 0.02, 0.15, -0.2, 0.38),
      box(0.02, 0.26, 0.02, 0.15, 0.2, 0.38),
    ]);
    const seat = merge([box(0.46, 0.05, 0.44, 0.47, 0, 0.02), box(0.46, 0.4, 0.03, 0.56, 0, -0.22)]);
    return {
      wheels: edgesOf(wheels, 40),
      spokes: new Float32Array([...spokes(-0.3, R, R, -0.08), ...spokes(0.3, R, R, -0.08)]),
      frame: edgesOf(frame, 20),
      seat: edgesOf(seat, 20),
      floor: seg(Array.from({length: 49}, (_, i) => {
        const a = (i / 48) * Math.PI * 2;
        return [Math.cos(a) * 0.95, 0, Math.sin(a) * 0.95] as V3;
      })),
    };
  }, []);
  return (
    <>
      <InkLines segs={g.floor} width={1.6} opacity={0.35} dash={1} />
      <InkLines segs={g.wheels} width={3} />
      <InkLines segs={g.spokes} width={1.4} opacity={0.5} />
      <InkLines segs={g.frame} width={3} />
      <InkLines segs={g.seat} width={4} />
    </>
  );
};

/** k 0..1: a slow arc round the empty chair. */
export const chairPose = (k: number): CamPose => {
  const a = 0.85 - 0.6 * k;
  return {pos: [Math.sin(a) * 2.9, 1.3, Math.cos(a) * 2.9], target: [0, 0.52, 0.04], fov: 26};
};

export const ChairCanvas: React.FC<{pose: CamPose; width: number; height: number}> = ({pose, width, height}) => (
  <ThreeCanvas width={width} height={height} dpr={2} camera={{near: 0.2, far: 80}} style={{position: 'absolute', left: 0, top: 0}}>
    <Rig pose={pose} />
    <FogRig pose={pose} />
    <Chair />
  </ThreeCanvas>
);
