import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {EsscomFilm, esscomTimeline} from './films/esscom/EsscomFilm';

// Single-composition entry for FOKUS "Saman RM190 juta ESSCOM" (not registered in Root.tsx).
const Root: React.FC = () => (
  <Composition id="FokusEsscom" component={EsscomFilm} durationInFrames={esscomTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
);
registerRoot(Root);
