import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarKebakaranSik} from './films/radar/stories_kebakaransik';

// Single-composition entry for RADAR Kebakaran Sik (21 Nov 2026); the film ends on SIGN_OFF "Takziah kepada keluarga.".
const Root: React.FC = () => (
  <Composition id="RadarKebakaranSik" component={RadarKebakaranSik} durationInFrames={Math.round(RadarKebakaranSik.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
