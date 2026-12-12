import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarAmpang} from './films/radar/stories_ampang';

// Single-composition entry for RADAR Ampang (22 Nov 2026).
const Root: React.FC = () => (
  <Composition id="RadarAmpang" component={RadarAmpang} durationInFrames={Math.round(RadarAmpang.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
