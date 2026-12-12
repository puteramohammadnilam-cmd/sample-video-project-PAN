import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarEcrlTiket} from './films/radar/stories_ecrltiket';

// Single-composition entry for RADAR tiket ECRL dijual 5 Dis, diskaun 30% (4 Dis 2026).
const Root: React.FC = () => (
  <Composition id="RadarEcrlTiket" component={RadarEcrlTiket} durationInFrames={Math.round(RadarEcrlTiket.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
