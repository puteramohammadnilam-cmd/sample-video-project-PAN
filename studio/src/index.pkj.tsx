import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {PkjFilm, pkjTimeline} from './films/pkj/PkjFilm';

// Single-composition entry for FOKUS Edisi Khas PKJ Johor 2027 (not registered in Root.tsx).
const Root: React.FC = () => (
  <Composition id="FokusPkj" component={PkjFilm} durationInFrames={pkjTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
);
registerRoot(Root);
