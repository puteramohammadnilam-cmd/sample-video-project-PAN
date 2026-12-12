import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarAidil} from './films/radar/stories_aidil';

// Single-composition entry for RADAR Organ Aidil (20 Nov 2026), so renders don't depend on Root.tsx.
const Root: React.FC = () => (
  <Composition id="RadarAidil" component={RadarAidil} durationInFrames={Math.round(RadarAidil.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
