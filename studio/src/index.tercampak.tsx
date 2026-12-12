import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarTercampak} from './films/radar/stories_tercampak';

// Single-composition entry for RADAR Tercampak (22 Nov 2026).
const Root: React.FC = () => (
  <Composition id="RadarTercampak" component={RadarTercampak} durationInFrames={Math.round(RadarTercampak.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
