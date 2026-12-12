import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {PengampunanFilm, pengampunanTimeline} from './films/pengampunan/PengampunanFilm';

// Single-composition entry for FOKUS Pengampunan (not registered in Root.tsx).
const Root: React.FC = () => (
  <Composition id="FokusPengampunan" component={PengampunanFilm} durationInFrames={pengampunanTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
);
registerRoot(Root);
