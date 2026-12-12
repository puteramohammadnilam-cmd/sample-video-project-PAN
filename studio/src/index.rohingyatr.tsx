import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarRohingyaTr} from './films/radar/stories_rohingyatr';

// Single-composition entry for RADAR 10,000 Rohingya ke Turkiye (20 Nov 2026), so renders don't depend on Root.tsx.
const Root: React.FC = () => (
  <Composition id="RadarRohingyaTr" component={RadarRohingyaTr} durationInFrames={Math.round(RadarRohingyaTr.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
