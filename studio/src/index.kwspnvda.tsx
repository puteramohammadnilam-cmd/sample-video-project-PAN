import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {KwspNvdaFilm, kwspNvdaTimeline} from './films/kwspnvda/KwspNvdaFilm';

// Single-composition entry for FOKUS "KWSP dan Nvidia" (not registered in Root.tsx).
const Root: React.FC = () => (
  <Composition id="FokusKwspNvda" component={KwspNvdaFilm} durationInFrames={kwspNvdaTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
);
registerRoot(Root);
