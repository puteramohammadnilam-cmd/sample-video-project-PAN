import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarPewarna} from './films/radar/stories_pewarna';

// Single-composition entry for RADAR Pewarna rambut (16 Nov 2026), so renders don't depend on Root.tsx.
const Root: React.FC = () => (
  <Composition id="RadarPewarna" component={RadarPewarna} durationInFrames={Math.round(RadarPewarna.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
