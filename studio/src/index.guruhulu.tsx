import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarGuruHulu} from './films/radar/stories_guruhulu';

// Single-composition entry for RADAR Guru Direman 7 Hari, Hulu Terengganu (23 Nov 2026).
const Root: React.FC = () => (
  <Composition id="RadarGuruHulu" component={RadarGuruHulu} durationInFrames={Math.round(RadarGuruHulu.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
