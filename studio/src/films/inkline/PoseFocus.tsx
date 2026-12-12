import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {BoxGeometry} from 'three';
import {BRAND, C, W} from '../../lib/theme';
import {MONO} from '../../lib/fonts';
import {CamPose, Rig} from '../../components/three/Stage';
import {FogRig, Ink} from './Ink';
import {CARRY, Figure, HEAD_DOWN, LOOK_UP, Pose, STAND} from './Figure';

// PROTOTYPE (20 Okt 2026, scratch only): close look at the carry and look-up poses, first try (v1) against the fix (v2).
const AMBER = BRAND.accent;
const H2 = 1700;
const FLOOR = new BoxGeometry(5, 0.2, 3).translate(0, -0.1, 0);
const PARCEL = new BoxGeometry(0.42, 0.3, 0.32);
const CARRY_V1: Pose = {sh: [-0.42, -0.42], el: [-1.2, -1.2], hip: [0, 0], kn: [0.04, 0.04], out: [0.06, 0.06], head: [0.15, 0], spine: [-0.07, 0]};
const LOOK_UP_V1: Pose = {sh: [0.06, -0.06], el: [-0.15, -0.15], hip: [0, 0], kn: [0.02, 0.02], head: [-0.55, 0], spine: [-0.1, 0]};
const CAM: CamPose = {pos: [0, 1.4, 8.6], target: [0, 0.92, 0], fov: 30};

export const PoseFocus: React.FC<{ver: 1 | 2}> = ({ver}) => {
  const parcel = <Ink geo={PARCEL} edges={false} tone={0.5} outline={2} color={AMBER} />;
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <ThreeCanvas width={W} height={H2} dpr={2} style={{position: 'absolute', left: 0, top: 110}}>
        <Rig pose={CAM} />
        <FogRig pose={CAM} />
        <Ink geo={FLOOR} tone={0.1} />
        {ver === 1 ? (
          <Figure pose={CARRY_V1} pos={[-0.8, 0, 0]} yaw={0.75} idle={0} hold={<Ink geo={PARCEL} pos={[-0.23, -0.06, 0.12]} edges={false} tone={0.5} outline={2} color={AMBER} />} />
        ) : (
          <Figure pose={CARRY} pos={[-0.8, 0, 0]} yaw={0.75} idle={0} carry={parcel} />
        )}
        <Figure pose={ver === 1 ? LOOK_UP_V1 : LOOK_UP} pos={[0.85, 0, 0]} yaw={-Math.PI / 2} idle={0} />
      </ThreeCanvas>
      <div style={{position: 'absolute', left: 60, top: 40, fontFamily: MONO, fontSize: 30, letterSpacing: 3, color: ver === 1 ? C.ink : AMBER}}>{ver === 1 ? 'SEBELUM (v1)' : 'SELEPAS (v2)'}</div>
      <div style={{position: 'absolute', left: 230, top: 1500, fontFamily: MONO, fontSize: 26, letterSpacing: 2, color: C.ink}}>MEMBAWA</div>
      <div style={{position: 'absolute', left: 640, top: 1500, fontFamily: MONO, fontSize: 26, letterSpacing: 2, color: C.ink}}>MENDONGAK</div>
    </AbsoluteFill>
  );
};
export const PoseFocusV1: React.FC = () => <PoseFocus ver={1} />;
export const PoseFocusV2: React.FC = () => <PoseFocus ver={2} />;

// Head test: the same three head poses in profile, round head against the egg head.
const HEAD_BACK: Pose = {sh: [0.06, -0.06], el: [-0.12, -0.12], hip: [0.03, 0.03], kn: [0.06, 0.06], head: [-1.1, 0], spine: [-0.16, 0]};
const HEAD_CAM: CamPose = {pos: [0, 1.6, 8], target: [0, 1.2, 0], fov: 25};
const HeadTest: React.FC<{skull: 'egg' | 'round'}> = ({skull}) => (
  <AbsoluteFill style={{background: C.bg}}>
    <ThreeCanvas width={W} height={H2} dpr={2} style={{position: 'absolute', left: 0, top: 110}}>
      <Rig pose={HEAD_CAM} />
      <FogRig pose={HEAD_CAM} />
      <Ink geo={FLOOR} tone={0.1} />
      <Figure pose={HEAD_DOWN} pos={[-0.55, 0, 0]} yaw={-Math.PI / 2} idle={0} skull={skull} color={AMBER} />
      <Figure pose={STAND} pos={[0, 0, 0]} yaw={-Math.PI / 2} idle={0} skull={skull} />
      <Figure pose={HEAD_BACK} pos={[0.55, 0, 0]} yaw={-Math.PI / 2} idle={0} skull={skull} />
    </ThreeCanvas>
    <div style={{position: 'absolute', left: 60, top: 40, fontFamily: MONO, fontSize: 30, letterSpacing: 3, color: skull === 'round' ? C.ink : AMBER}}>{skull === 'round' ? 'KEPALA BULAT (sekarang)' : 'KEPALA TELUR (baharu)'}</div>
    <div style={{position: 'absolute', left: 0, width: W, top: 1560, display: 'flex', justifyContent: 'space-around', fontFamily: MONO, fontSize: 26, letterSpacing: 2, color: C.ink}}>
      <span style={{color: AMBER}}>TUNDUK</span>
      <span>BERDIRI</span>
      <span>DONGAK (tanpa tangan)</span>
    </div>
  </AbsoluteFill>
);
export const HeadTestRound: React.FC = () => <HeadTest skull="round" />;
export const HeadTestEgg: React.FC = () => <HeadTest skull="egg" />;
