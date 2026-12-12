import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarBudakKrai} from './films/radar/stories_budakkrai';

// Single-composition entry for RADAR Budak Hilang Kuala Krai (23 Nov 2026); the film ends on the sign-off "Semoga dia ditemui selamat.".
const Root: React.FC = () => (
  <Composition id="RadarBudakKrai" component={RadarBudakKrai} durationInFrames={Math.round(RadarBudakKrai.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
