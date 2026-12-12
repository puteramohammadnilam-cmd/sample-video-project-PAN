import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarMonyet} from './films/radar/stories_monyet';

// Single-composition entry for RADAR Bayi 5 Bulan Cedera, Monyet Liar, Sungai Buloh (25 Nov 2026).
const Root: React.FC = () => (
  <Composition id="RadarMonyet" component={RadarMonyet} durationInFrames={Math.round(RadarMonyet.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
