import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C} from '../../../lib/theme';
import {CarCanvas} from './CarXray';

/** Cover hero for the RON95 RADAR: the x-ray car with its fuel line drawn (render to public/radar/ron95bayar/cover_car.png). */
export const Ron95CarStill: React.FC = () => (
  <AbsoluteFill style={{background: C.bg}}>
    <CarCanvas pose={{pos: [3.0, 2.3, 6.3], target: [0.25, 0.28, 0], fov: 28}} fuel={1} width={1080} height={700} />
  </AbsoluteFill>
);
