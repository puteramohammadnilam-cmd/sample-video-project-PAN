import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarBanjirSel} from './films/radar/stories_banjirsel';

// Single-composition entry for RADAR Amaran banjir Selangor (18 Nov 2026), so renders don't depend on Root.tsx.
const Root: React.FC = () => (
  <Composition id="RadarBanjirSel" component={RadarBanjirSel} durationInFrames={Math.round(RadarBanjirSel.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
