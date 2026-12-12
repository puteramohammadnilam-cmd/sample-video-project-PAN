import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarVanPolis} from './films/radar/stories_vanpolis';

// Single-composition entry for RADAR Van polis Tapah (18 Nov 2026), so renders don't depend on Root.tsx.
const Root: React.FC = () => (
  <Composition id="RadarVanPolis" component={RadarVanPolis} durationInFrames={Math.round(RadarVanPolis.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
