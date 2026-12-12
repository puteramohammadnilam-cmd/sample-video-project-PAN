import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarTudm13} from './films/radar/stories_tudm13';

// Single-composition entry for RADAR tudm13 (13 ditahan, 7 dari TUDM, 24 Nov 2026), so renders don't depend on Root.tsx.
const Root: React.FC = () => (
  <Composition id="RadarTudm13" component={RadarTudm13} durationInFrames={Math.round(RadarTudm13.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
