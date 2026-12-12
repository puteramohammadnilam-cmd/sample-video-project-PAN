import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarWargaSiku} from './films/radar/stories_wargasiku';

// Single-composition entry for RADAR wargasiku: 3 ditahan, disyaki serang lelaki 62 tahun, Kuala Terengganu (24 Nov 2026).
const Root: React.FC = () => (
  <Composition id="RadarWargaSiku" component={RadarWargaSiku} durationInFrames={Math.round(RadarWargaSiku.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
