import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarDoktorKkm} from './films/radar/stories_doktorkkm';

// Single-composition entry for RADAR Doktor KKM (17 Nov 2026), so renders don't depend on Root.tsx.
const Root: React.FC = () => (
  <Composition id="RadarDoktorKkm" component={RadarDoktorKkm} durationInFrames={Math.round(RadarDoktorKkm.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
