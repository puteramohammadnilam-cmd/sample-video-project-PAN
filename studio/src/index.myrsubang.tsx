import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarMyrSubang} from './films/radar/stories_myrsubang';

// Single-composition entry for RADAR 6 Dis: warga Myanmar diburu, kes bunuh asrama pekerja Kampung Baru Subang.
const Root: React.FC = () => (
  <Composition id="RadarMyrSubang" component={RadarMyrSubang} durationInFrames={Math.round(RadarMyrSubang.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
