import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarPrnUndi} from './films/radar/stories_prnundi';

// Single-composition entry for RADAR PRN Sarawak hari mengundi (12 Dis 2026).
const Root: React.FC = () => (
  <Composition id="RadarPrnUndi" component={RadarPrnUndi} durationInFrames={Math.round(RadarPrnUndi.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
