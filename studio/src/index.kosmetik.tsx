import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarKosmetik} from './films/radar/stories_kosmetik';

// Single-composition entry for RADAR 2 Kosmetik Dilarang Dijual, Lelaki Didenda RM10,000 (23 Nov 2026).
const Root: React.FC = () => (
  <Composition id="RadarKosmetik" component={RadarKosmetik} durationInFrames={Math.round(RadarKosmetik.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
