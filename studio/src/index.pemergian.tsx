import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarPemergian} from './films/radar/stories_pemergian';

// Single-composition entry for RADAR Dua Pemergian: Abdul Gani Patail + Akhmal Asyraf, Khamis 26 Nov 2026 (posted 27 Nov).
const Root: React.FC = () => (
  <Composition id="RadarPemergian" component={RadarPemergian} durationInFrames={Math.round(RadarPemergian.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
