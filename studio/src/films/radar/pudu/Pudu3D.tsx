import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {CamPose, Rig, V3, projector} from '../../../components/three/Stage';
import {FogRig, Ink, InkLines, edgesOf} from '../../inkline/Ink';
import {Shophouses} from '../../inkline/kit/Buildings';
import {Barrier} from '../../inkline/kit/Props';
import {box, merge} from '../../inkline/kit/geo';
import {AMBER} from '../ui';

// Ink-line 3D for RADAR Pasar Pudu (22 Okt 2026): a row of shophouses behind the market, crates of live poultry stacked
// at the back lane, a closure barrier at the front (DBKL, from 10 Okt), and an amber scan plane that sweeps the unit and
// finds no halal certificate (JAKIM, 21 Okt). ILUSTRASI: not the real building. Facts: research/radar_pudu_facts.md.

export const CANVAS_TOP = 300;
export const CANVAS_H = 720;
// the unit in question: second shophouse from the left (x -6), front face at z 9
export const UNIT: V3 = [-6, 4, 9];

const Crates: React.FC = () => {
  const g = useMemo(() => {
    const crates = [];
    for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) crates.push(box(0.9, 0.38, 0.6, j * 0.4, -9.2 + (i % 3) * 1.0, 11.2 + Math.floor(i / 3) * 0.7));
    return {crates: merge(crates)};
  }, []);
  return <Ink geo={g.crates} tone={0.3} width={1.1} outline={1.4} />;
};

export type PuduState = {t: number; pose: CamPose; scan: number; closed: number; mark: number};

const Scene: React.FC<PuduState> = ({pose, scan, closed, mark}) => {
  const ground = useMemo(() => edgesOf(box(70, 0.05, 50, -0.05, 0, 0), 30), []);
  // scan plane: a thin frame sliding down the unit's front from roof to ground
  const y = 12.4 - scan * 12.2;
  const plane = useMemo(() => edgesOf(box(6.4, 0.06, 2.4, 0, 0, 0), 20), []);
  const unitBox = useMemo(() => edgesOf(box(6.2, 12.2, 0.4, 0, UNIT[0], 9.3), 20), []);
  return (
    <>
      <Rig pose={pose} />
      <FogRig pose={pose} />
      <InkLines segs={ground} width={1} opacity={0.25} />
      <Shophouses />
      <Crates />
      {closed > 0 ? (
        <group position={[UNIT[0], 0, 12.6]}>
          <Barrier color={AMBER} />
        </group>
      ) : null}
      {scan > 0 && scan < 1 ? (
        <group position={[UNIT[0], y, 9.4]}>
          <InkLines segs={plane} color={AMBER} width={4} />
        </group>
      ) : null}
      {mark > 0 ? <InkLines segs={unitBox} color={AMBER} width={4} draw={mark} /> : null}
    </>
  );
};

export const PuduCanvas: React.FC<PuduState> = (s) => (
  <ThreeCanvas width={1080} height={CANVAS_H} dpr={2} camera={{near: 0.2, far: 400}} style={{position: 'absolute', left: 0, top: CANVAS_TOP}}>
    <Scene {...s} />
  </ThreeCanvas>
);

const lerp = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
export const mixPose = (a: CamPose, b: CamPose, k: number): CamPose => ({pos: lerp(a.pos, b.pos, k), target: lerp(a.target, b.target, k), fov: a.fov + (b.fov - a.fov) * k});
export const puduProj = (pose: CamPose) => projector(pose, 1080, CANVAS_H, CANVAS_TOP);
export const P0: CamPose = {pos: [14, 9, 36], target: [-4, 5.5, 6], fov: 42};
export const P1: CamPose = {pos: [6, 6.5, 26], target: [-5, 5.0, 8], fov: 40};
