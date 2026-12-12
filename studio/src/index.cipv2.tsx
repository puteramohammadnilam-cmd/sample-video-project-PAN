import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {CipFokusFilmV2, cipFokusV2Timeline} from './films/cipfokusv2/CipFokusFilm';

// Single-composition entry for the v2 visual pass of FOKUS "Skandal Nvidia dan cip Malaysia" (comparison renders only; the posted
// film is films/cipfokus, registered in Root.tsx as FokusCip).
const Root: React.FC = () => (
  <Composition id="FokusCipV2" component={CipFokusFilmV2} durationInFrames={cipFokusV2Timeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
);
registerRoot(Root);
