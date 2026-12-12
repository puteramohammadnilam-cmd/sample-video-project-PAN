import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarGebeng} from './films/radar/stories_gebeng';

// Single-composition entry for RADAR Gebeng (16 Nov 2026), so renders don't depend on Root.tsx.
const Root: React.FC = () => (
  <Composition id="RadarGebeng" component={RadarGebeng} durationInFrames={Math.round(RadarGebeng.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
