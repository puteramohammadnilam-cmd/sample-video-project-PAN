import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {MediasasFilm, mediasasTimeline} from './films/mediasas/MediasasFilm';

// Single-composition entry for FOKUS "MediAsas" (not registered in Root.tsx).
const Root: React.FC = () => (
  <Composition id="FokusMediAsas" component={MediasasFilm} durationInFrames={mediasasTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
);
registerRoot(Root);
