import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C} from '../../../lib/theme';
import {TrainCanvas} from './Train3D';

/** Cover hero for the ECRL RADAR: the train leaving the tunnel (render to public/radar/ecrl_cover.png). */
export const EcrlTrainStill: React.FC = () => (
  <AbsoluteFill style={{background: C.bg}}>
    <TrainCanvas top={0} h={1100} pose={{pos: [30, 8, 28], target: [0, 5, 0], fov: 44}} front={16} />
  </AbsoluteFill>
);
