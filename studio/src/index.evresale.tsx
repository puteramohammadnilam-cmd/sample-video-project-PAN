import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {FokusEvResale} from './films/radar/stories_evresale';

// Single-composition entry for FOKUS 8 Dis: EV terpakai, nilai jual semula.
const Root: React.FC = () => (
  <Composition id="FokusEvResale" component={FokusEvResale} durationInFrames={Math.round(FokusEvResale.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
