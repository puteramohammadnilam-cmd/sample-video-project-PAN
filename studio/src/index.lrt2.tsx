import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarLrt2} from './films/radar/stories_lrt2';

// Single-composition entry for RADAR dua insiden landasan LRT (28 Nov 2026).
const Root: React.FC = () => (
  <Composition id="RadarLrt2" component={RadarLrt2} durationInFrames={Math.round(RadarLrt2.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
