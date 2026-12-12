import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarMykad} from './films/radar/stories_mykad';

// Single-composition entry for RADAR Tanpa MyKad, dipenjara sebagai warga asing (Tawau, 25 Nov 2026; posted 27 Nov).
const Root: React.FC = () => (
  <Composition id="RadarMykad" component={RadarMykad} durationInFrames={Math.round(RadarMykad.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
