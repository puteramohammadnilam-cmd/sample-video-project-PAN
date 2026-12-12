import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarJbHos} from './films/radar/stories_jbhos';

// Single-composition entry for RADAR 10 Dis: remaja 13 tahun dakwa dipukul bapa dengan hos getah, Johor Bahru.
const Root: React.FC = () => (
  <Composition id="RadarJbHos" component={RadarJbHos} durationInFrames={Math.round(RadarJbHos.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
