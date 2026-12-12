import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {BPahangFilm, bpahangTimeline} from './films/bpahang/BPahangFilm';

// Single-composition entry (not registered in Root.tsx).
const Root: React.FC = () => (
  <Composition id="FokusBPahang" component={BPahangFilm} durationInFrames={bpahangTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
);
registerRoot(Root);
