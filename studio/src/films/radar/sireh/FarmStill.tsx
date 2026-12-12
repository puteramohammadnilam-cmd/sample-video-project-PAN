import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C} from '../../../lib/theme';
import {FarmCanvas} from './Farm3D';

/** Cover hero for the sireh RADAR: the taped-off farm (render to public/radar/sireh_cover.png). */
export const SirehFarmStill: React.FC = () => (
  <AbsoluteFill style={{background: C.bg}}>
    <FarmCanvas top={0} h={1920} t={8} pose={{pos: [-22, 44, 64], target: [3, 0, 0], fov: 40}} tape={1} figs={0} />
  </AbsoluteFill>
);
