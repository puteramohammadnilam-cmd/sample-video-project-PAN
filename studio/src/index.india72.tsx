import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarIndia72} from './films/radar/stories_india72';

// Single-composition entry for RADAR india72 (72 rakyat Malaysia diselamatkan di India, 28 Nov 2026), so renders don't depend on Root.tsx.
const Root: React.FC = () => (
  <Composition id="RadarIndia72" component={RadarIndia72} durationInFrames={Math.round(RadarIndia72.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
