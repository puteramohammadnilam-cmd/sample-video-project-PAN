import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarVapeAnalog} from './films/radar/stories_vapeanalog';

// Single-composition entry for RADAR 10 Dis: Pusat Racun Negara beri amaran tentang analog nikotin dalam vape.
const Root: React.FC = () => (
  <Composition id="RadarVapeAnalog" component={RadarVapeAnalog} durationInFrames={Math.round(RadarVapeAnalog.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
