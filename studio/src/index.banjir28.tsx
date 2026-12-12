import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarBanjir28} from './films/radar/stories_banjir28';

// Single-composition entry for RADAR Banjir 28 Nov: Sabah 842 di PPS + banjir kilat Kuala Lumpur.
const Root: React.FC = () => (
  <Composition id="RadarBanjir28" component={RadarBanjir28} durationInFrames={Math.round(RadarBanjir28.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
