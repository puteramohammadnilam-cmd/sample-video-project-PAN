import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarJsSez} from './films/radar/stories_jssez';

// Single-composition entry for RADAR JS-SEZ pelan induk ditangguh lagi (27 Nov 2026).
const Root: React.FC = () => (
  <Composition id="RadarJsSez" component={RadarJsSez} durationInFrames={Math.round(RadarJsSez.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
