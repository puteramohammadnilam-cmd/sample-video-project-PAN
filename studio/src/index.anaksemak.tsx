import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarAnakSemak} from './films/radar/stories_anaksemak';

// Single-composition entry for RADAR Anak / eDKK (21 Nov 2026).
const Root: React.FC = () => (
  <Composition id="RadarAnakSemak" component={RadarAnakSemak} durationInFrames={Math.round(RadarAnakSemak.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
