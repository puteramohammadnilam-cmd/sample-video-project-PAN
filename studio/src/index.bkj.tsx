import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {BkjFilm, bkjTimeline} from './films/bkj/BkjFilm';

// Single-composition entry for FOKUS Edisi Khas BKJ Johor 2027 (not registered in Root.tsx).
const Root: React.FC = () => (
  <Composition id="FokusBkj" component={BkjFilm} durationInFrames={bkjTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
);
registerRoot(Root);
