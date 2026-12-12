import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarSpmJual} from './films/radar/stories_spmjual';

// Single-composition entry for RADAR SPM bocor dijual? (3 Dis 2026).
const Root: React.FC = () => (
  <Composition id="RadarSpmJual" component={RadarSpmJual} durationInFrames={Math.round(RadarSpmJual.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
