import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarBeras} from './films/radar/stories_beras';

// Single-composition entry for RADAR Harga Beras RM2.60-RM2.80 (25 Nov 2026).
const Root: React.FC = () => (
  <Composition id="RadarBeras" component={RadarBeras} durationInFrames={Math.round(RadarBeras.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
