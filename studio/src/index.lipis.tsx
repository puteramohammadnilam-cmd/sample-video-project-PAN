import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarLipis} from './films/radar/stories_lipis';

// Single-composition entry for RADAR Kuala Lipis: kebakaran Kechau 6 + kereta masuk gaung Kampung Berchang (28 Nov 2026).
const Root: React.FC = () => (
  <Composition id="RadarLipis" component={RadarLipis} durationInFrames={Math.round(RadarLipis.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
