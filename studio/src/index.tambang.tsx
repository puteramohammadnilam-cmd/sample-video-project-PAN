import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {TambangFilm, tambangTimeline} from './films/tambang/TambangFilm';

// Single-composition entry for FOKUS "Bahan api jet dan tambang" (not registered in Root.tsx).
const Root: React.FC = () => (
  <Composition id="FokusTambang" component={TambangFilm} durationInFrames={tambangTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
);
registerRoot(Root);
