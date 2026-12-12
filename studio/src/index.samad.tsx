import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarSamad} from './films/radar/stories_samad';

// Single-composition entry for RADAR Pak Samad meninggal dunia, 91 tahun (24 Nov 2026).
const Root: React.FC = () => (
  <Composition id="RadarSamad" component={RadarSamad} durationInFrames={Math.round(RadarSamad.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
