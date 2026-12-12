import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarBanjir6} from './films/radar/stories_banjir6';

// Single-composition entry for RADAR Banjir 6 Dis: PPS Kerian 51 jadi 133, Manjung dibuka 20 hari, Raub banjir baharu.
const Root: React.FC = () => (
  <Composition id="RadarBanjir6" component={RadarBanjir6} durationInFrames={Math.round(RadarBanjir6.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
