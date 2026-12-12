import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C} from '../../../lib/theme';
import {ChairCanvas, chairPose} from './Wheelchair';

/** Cover hero for the Seremban RADAR: the empty chair (render to public/radar/wargaemas/cover_chair.png). */
export const WargaEmasChairStill: React.FC = () => (
  <AbsoluteFill style={{background: C.bg}}>
    <ChairCanvas pose={chairPose(0.5)} width={1080} height={760} />
  </AbsoluteFill>
);
