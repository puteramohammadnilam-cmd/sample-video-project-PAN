import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {FokusElNino} from './films/radar/stories_elnino';

// Single-composition entry for FOKUS El Nino terkuat sejak 1950 (4 Dis 2026).
const Root: React.FC = () => (
  <Composition id="FokusElNino" component={FokusElNino} durationInFrames={Math.round(FokusElNino.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
