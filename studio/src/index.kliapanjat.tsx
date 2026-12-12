import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarKliaPanjat} from './films/radar/stories_kliapanjat';

// Single-composition entry for RADAR panjat rangka cermin KLIA (29 Nov 2026).
const Root: React.FC = () => (
  <Composition id="RadarKliaPanjat" component={RadarKliaPanjat} durationInFrames={Math.round(RadarKliaPanjat.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
