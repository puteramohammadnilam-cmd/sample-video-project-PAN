import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {TakhtaFilm, takhtaTimeline} from './films/takhta/TakhtaFilm';

// Single-composition entry for FOKUS "Takhta Negeri Sembilan" (not registered in Root.tsx).
const Root: React.FC = () => (
  <Composition id="FokusTakhtaNS" component={TakhtaFilm} durationInFrames={takhtaTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
);
registerRoot(Root);
