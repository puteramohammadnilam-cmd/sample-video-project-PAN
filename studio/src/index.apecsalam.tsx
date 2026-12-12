import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarApecSalam} from './films/radar/stories_apecsalam';

// Single-composition entry for RADAR "Anwar Salam, Takaichi Jelir Lidah" (23 Nov 2026).
const Root: React.FC = () => (
  <Composition id="RadarApecSalam" component={RadarApecSalam} durationInFrames={Math.round(RadarApecSalam.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
