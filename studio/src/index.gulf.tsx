import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarGulf} from './films/radar/stories_gulf';

// Single-composition entry for RADAR DUNIA Teluk (15 Nov 2026), so renders don't depend on Root.tsx.
const Root: React.FC = () => (
  <Composition id="RadarGulf" component={RadarGulf} durationInFrames={Math.round(RadarGulf.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
