import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {FokusKal2027} from './films/radar/stories_kal2027';

// Single-composition entry for FOKUS kalendar sekolah 2027 (10 Dis 2026).
const Root: React.FC = () => (
  <Composition id="FokusKal2027" component={FokusKal2027} durationInFrames={Math.round(FokusKal2027.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
