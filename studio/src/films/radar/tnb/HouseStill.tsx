import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C} from '../../../lib/theme';
import {HouseCanvas, housePose} from './House3D';

/** Cover hero for the TNB RADAR: the cutaway with the stolen line live (render to public/radar/tnb_cover_house.png). */
export const TnbHouseStill: React.FC = () => (
  <AbsoluteFill style={{background: C.bg}}>
    <HouseCanvas top={0} h={1000} t={6.4} pose={{pos: [-12, 11, 23], target: [-1.6, 1.6, 2.4], fov: 40}} cable={1} pulse={1} leds={1} tenant={0} />
  </AbsoluteFill>
);
