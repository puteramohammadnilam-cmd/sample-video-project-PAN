import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C} from '../../../lib/theme';
import {ClassroomCanvas} from './Classroom';

/** Cover hero for the Piu Piu RADAR: the empty classroom (render to public/radar/piupiu/cover_room.png). */
export const PiupiuRoomStill: React.FC = () => (
  <AbsoluteFill style={{background: C.bg}}>
    <ClassroomCanvas pose={{pos: [-0.3, 2.35, 6.2], target: [0.55, 0.8, -0.9], fov: 44}} width={1080} height={760} />
  </AbsoluteFill>
);
