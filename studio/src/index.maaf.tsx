import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarMaaf} from './films/radar/stories_maaf';

// Single-composition entry for RADAR Prabowo minta maaf (16 Nov 2026), so renders don't depend on Root.tsx.
const Root: React.FC = () => (
  <Composition id="RadarMaaf" component={RadarMaaf} durationInFrames={Math.round(RadarMaaf.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
