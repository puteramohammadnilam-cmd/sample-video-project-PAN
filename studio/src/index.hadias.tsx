import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarHadiAs} from './films/radar/stories_hadias';

// Single-composition entry for RADAR 8 Dis: dakwaan Hadi AS cuba jatuhkan kerajaan, polis belum ada kesimpulan.
const Root: React.FC = () => (
  <Composition id="RadarHadiAs" component={RadarHadiAs} durationInFrames={Math.round(RadarHadiAs.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
