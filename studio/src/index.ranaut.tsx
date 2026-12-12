import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarRanauTembak} from './films/radar/stories_ranaut';

// Single-composition entry for RADAR Ranau (16 Nov 2026), so renders don't depend on Root.tsx.
const Root: React.FC = () => (
  <Composition id="RadarRanauTembak" component={RadarRanauTembak} durationInFrames={Math.round(RadarRanauTembak.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
