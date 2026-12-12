import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarLampuMerah} from './films/radar/stories_lampumerah';

// Single-composition entry for RADAR Lampu merah (21 Nov 2026).
const Root: React.FC = () => (
  <Composition id="RadarLampuMerah" component={RadarLampuMerah} durationInFrames={Math.round(RadarLampuMerah.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
