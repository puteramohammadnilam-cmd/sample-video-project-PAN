import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {SukanFilm, sukanTimeline} from './films/sukan/SukanFilm';

// Single-composition entry (not registered in Root.tsx).
const Root: React.FC = () => (
  <Composition id="FokusSukan" component={SukanFilm} durationInFrames={sukanTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
);
registerRoot(Root);
