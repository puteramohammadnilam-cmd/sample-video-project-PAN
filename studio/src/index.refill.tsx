import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarRefill} from './films/radar/stories_refill';

// Single-composition entry for RADAR 11 Dis: tiga persatuan doktor mahu aturan isi semula ubat TPA ditangguhkan.
const Root: React.FC = () => (
  <Composition id="RadarRefill" component={RadarRefill} durationInFrames={Math.round(RadarRefill.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
