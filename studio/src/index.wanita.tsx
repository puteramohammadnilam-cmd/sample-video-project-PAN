import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {WanitaFilm, wanitaTimeline} from './films/wanita/WanitaFilm';

// Single-composition entry (not registered in Root.tsx).
const Root: React.FC = () => (
  <Composition id="FokusWanita" component={WanitaFilm} durationInFrames={wanitaTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
);
registerRoot(Root);
