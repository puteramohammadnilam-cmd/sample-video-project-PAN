import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {BoxGeometry} from 'three';
import {BRAND, C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {Grain} from '../../components/fx';
import {CamPose, Rig, V3, projector} from '../../components/three/Stage';
import {FogRig, Ink} from './Ink';
import {CARRY, CROUCH, Figure, HANDS_ON_HEAD, HEAD_DOWN, KNEEL, LOOK_UP, ON_PHONE, Pose, run} from './Figure';

// PROTOTYPE (20 Okt 2026, scratch only): v6 pose vocabulary on one sheet.
export const POSE_SHEET_S = 6;
const AMBER = BRAND.accent;
const CANVAS_H = 1500;
const FLOOR = new BoxGeometry(6.4, 0.2, 7).translate(0, -0.1, -1.6);
const PARCEL = new BoxGeometry(0.42, 0.3, 0.32);
const PHONE = new BoxGeometry(0.075, 0.15, 0.012);

type Cell = {name: string; pose: (t: number) => Pose; p: V3; hold?: React.ReactNode; carry?: React.ReactNode; color?: string};
const CELLS: Cell[] = [
  {name: 'TELEFON', pose: () => ON_PHONE, p: [-1.875, 0, 0], hold: <Ink geo={PHONE} rot={[1.2, 0, 0]} edges={false} tone={0.8} outline={1.5} />},
  {name: 'TUNDUK', pose: () => HEAD_DOWN, p: [-0.625, 0, 0], color: AMBER},
  {name: 'TANGAN DI KEPALA', pose: () => HANDS_ON_HEAD, p: [0.625, 0, 0]},
  {name: 'MENDONGAK', pose: () => LOOK_UP, p: [1.875, 0, 0]},
  {name: 'MELUTUT', pose: () => KNEEL, p: [-1.875, 0, -3.2]},
  {name: 'MENCANGKUNG', pose: () => CROUCH, p: [-0.625, 0, -3.2]},
  {name: 'MEMBAWA', pose: () => CARRY, p: [0.625, 0, -3.2], carry: <Ink geo={PARCEL} edges={false} tone={0.5} outline={2} color={AMBER} />},
  {name: 'BERLARI', pose: (t) => run(t), p: [1.875, 0, -3.2]},
];
const CAM: CamPose = {pos: [0.5, 3.9, 9.4], target: [0, 0.75, -1.6], fov: 35};

export const PoseSheet: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const P = projector(CAM, W, CANVAS_H, 0);
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <ThreeCanvas width={W} height={CANVAS_H} dpr={2} style={{position: 'absolute', left: 0, top: 160}}>
        <Rig pose={CAM} />
        <FogRig pose={CAM} />
        <Ink geo={FLOOR} tone={0.1} />
        {CELLS.map((c) => (
          <Figure key={c.name} pose={c.pose(t)} pos={c.p} yaw={-0.6} color={c.color} hold={c.hold} carry={c.carry} />
        ))}
      </ThreeCanvas>
      {CELLS.map((c) => {
        const front = c.p[2] === 0;
        const q = P([c.p[0], front ? -0.15 : 2.05, c.p[2]]);
        return (
          <div key={c.name} style={{position: 'absolute', left: q.x, top: q.y + 160 - (front ? 0 : 30), transform: 'translateX(-50%)', fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: c.color ?? C.ink, whiteSpace: 'nowrap'}}>
            {c.name}
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 80, top: 80, fontFamily: SANS, fontWeight: 800, fontSize: 56, color: C.ink}}>Pose baharu (v6)</div>
      <div style={{position: 'absolute', left: 80, top: 1720, fontFamily: MONO, fontSize: 20, color: '#A9A8A2'}}>PROTOTAIP, BUKAN UNTUK SIARAN.</div>
      <Grain opacity={0.07} />
    </AbsoluteFill>
  );
};
