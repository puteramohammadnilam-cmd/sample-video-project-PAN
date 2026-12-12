import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarLahadDatu} from './films/radar/stories_lahaddatu';

// Single-composition entry for RADAR 9 Dis: 7 warga Filipina bersenjata ditahan di Lahad Datu, Sabah.
const Root: React.FC = () => (
  <Composition id="RadarLahadDatu" component={RadarLahadDatu} durationInFrames={Math.round(RadarLahadDatu.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
