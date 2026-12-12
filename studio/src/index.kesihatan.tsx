import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {KesihatanFilm, kesihatanTimeline} from './films/kesihatan/KesihatanFilm';

// Single-composition entry (not registered in Root.tsx).
const Root: React.FC = () => (
  <Composition id="FokusKesihatan" component={KesihatanFilm} durationInFrames={kesihatanTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
);
registerRoot(Root);
