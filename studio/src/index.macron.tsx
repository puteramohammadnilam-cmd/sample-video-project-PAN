import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarMacron} from './films/radar/stories_macron';

// Single-composition entry for RADAR Macron (17 Nov 2026), so renders don't depend on Root.tsx.
const Root: React.FC = () => (
  <Composition id="RadarMacron" component={RadarMacron} durationInFrames={Math.round(RadarMacron.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
