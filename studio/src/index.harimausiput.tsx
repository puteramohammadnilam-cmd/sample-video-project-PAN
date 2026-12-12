import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarHarimauSiput} from './films/radar/stories_harimausiput';

// Single-composition entry for RADAR Harimau Sungai Siput (20 Nov 2026).
const Root: React.FC = () => (
  <Composition id="RadarHarimauSiput" component={RadarHarimauSiput} durationInFrames={Math.round(RadarHarimauSiput.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
