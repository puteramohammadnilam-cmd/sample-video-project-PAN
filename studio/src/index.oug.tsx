import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarOug} from './films/radar/stories_oug';

// Single-composition entry for RADAR Taman OUG (2 Dis 2026).
const Root: React.FC = () => (
  <Composition id="RadarOug" component={RadarOug} durationInFrames={Math.round(RadarOug.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
