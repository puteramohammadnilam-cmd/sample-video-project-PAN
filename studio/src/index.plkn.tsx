import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarPlkn} from './films/radar/stories_plkn';

// Single-composition entry for RADAR PLKN (16 Nov 2026), so renders don't depend on Root.tsx.
const Root: React.FC = () => (
  <Composition id="RadarPlkn" component={RadarPlkn} durationInFrames={Math.round(RadarPlkn.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
