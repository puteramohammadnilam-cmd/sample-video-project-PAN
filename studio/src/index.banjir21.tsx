import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarBanjir21} from './films/radar/stories_banjir21';

// Single-composition entry for RADAR Banjir (Sat 21 Nov 2026).
const Root: React.FC = () => (
  <Composition id="RadarBanjir21" component={RadarBanjir21} durationInFrames={Math.round(RadarBanjir21.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
