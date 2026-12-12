import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarKlinik} from './films/radar/stories_klinik';

// Single-composition entry for RADAR klinik swasta, dakwaan tolak pesakit sesak nafas (12 Dis 2026).
const Root: React.FC = () => (
  <Composition id="RadarKlinik" component={RadarKlinik} durationInFrames={Math.round(RadarKlinik.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
