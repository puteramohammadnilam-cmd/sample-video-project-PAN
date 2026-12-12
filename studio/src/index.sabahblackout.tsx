import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarSabahBlackout} from './films/radar/stories_sabahblackout';

// Single-composition entry for RADAR Elektrik dicatu, pantai timur Sabah (27 Nov 2026).
const Root: React.FC = () => (
  <Composition id="RadarSabahBlackout" component={RadarSabahBlackout} durationInFrames={Math.round(RadarSabahBlackout.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
