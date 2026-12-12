import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarHelmi} from './films/radar/stories_helmi';

// Single-composition entry for RADAR 7 Dis: pelajar Bangladesh didakwa, kematian Muhammad Helmi.
const Root: React.FC = () => (
  <Composition id="RadarHelmi" component={RadarHelmi} durationInFrames={Math.round(RadarHelmi.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
