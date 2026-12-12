import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarPatiPulang} from './films/radar/stories_patipulang';

// Single-composition entry for RADAR 46,384 PATI dihantar pulang (2 Dis 2026).
const Root: React.FC = () => (
  <Composition id="RadarPatiPulang" component={RadarPatiPulang} durationInFrames={Math.round(RadarPatiPulang.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
