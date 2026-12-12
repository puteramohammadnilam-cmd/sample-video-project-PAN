import React from 'react';
import {AbsoluteFill, Composition, Still, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarGajiTahunan} from './films/radar/stories_gajitahunan';
import {Payslip} from './films/radar/gajitahunan/Beats';

// Single-composition entry for RADAR kenaikan gaji tahunan tidak automatik (5 Dis 2026).
const PayStill: React.FC = () => (
  <AbsoluteFill style={{background: 'transparent'}}>
    <Payslip T={10} still />
  </AbsoluteFill>
);
const Root: React.FC = () => (
  <>
    <Composition id="RadarGajiTahunan" component={RadarGajiTahunan} durationInFrames={Math.round(RadarGajiTahunan.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Still id="GajiPayStill" component={PayStill} width={W} height={H} />
  </>
);
registerRoot(Root);
