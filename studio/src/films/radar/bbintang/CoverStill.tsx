import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C} from '../../../lib/theme';
import {CityCanvas, HERO} from './City3D';

/** Cover hero for the Bukit Bintang fact-check: the junction at night with the fireworks (render to public/radar/bbintang_cover.png). */
export const BbCoverStill: React.FC = () => (
  <AbsoluteFill style={{background: C.bg}}>
    <CityCanvas top={0} h={1920} t={0} pose={{pos: [HERO[0] + 6, 20, HERO[2] + 48], target: [HERO[0] + 2, 15, HERO[2] - 16], fov: 50}} fire={1.25} heroBeam={1} />
  </AbsoluteFill>
);
