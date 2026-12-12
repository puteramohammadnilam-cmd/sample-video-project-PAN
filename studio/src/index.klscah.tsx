import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {KlscahFilm, klscahTimeline} from './films/klscah/KlscahFilm';

// Single-composition entry for FOKUS KLSCAH (not registered in Root.tsx).
const Root: React.FC = () => (
  <Composition id="FokusKlscah" component={KlscahFilm} durationInFrames={klscahTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
);
registerRoot(Root);
