import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {TadbirFilm, tadbirTimeline} from './films/tadbir/TadbirFilm';

// Single-composition entry (not registered in Root.tsx).
const Root: React.FC = () => (
  <Composition id="FokusTadbir" component={TadbirFilm} durationInFrames={tadbirTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
);
registerRoot(Root);
