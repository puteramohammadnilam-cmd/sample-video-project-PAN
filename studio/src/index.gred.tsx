import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarGred} from './films/radar/stories_gred';

// Single-composition entry for RADAR Gred one-off (20 Nov 2026), so renders don't depend on Root.tsx.
const Root: React.FC = () => (
  <Composition id="RadarGred" component={RadarGred} durationInFrames={Math.round(RadarGred.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
