import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {Politik2Film, politik2Timeline} from './films/politik2/PolitikFilm';

// Single-composition entry for FOKUS POLITIK 24 Jam, Sabtu 5 Dis 2026 (news window 3 Dis 23:30 to 4 Dis 23:30).
const Root: React.FC = () => (
  <Composition id="FokusPolitik24b" component={Politik2Film} durationInFrames={politik2Timeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
);
registerRoot(Root);
