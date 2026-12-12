import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {FokusHidrogen} from './films/radar/stories_hidrogen';

// Single-composition entry for FOKUS 12 Dis: projek hidrogen H2ornbill Bintulu dibatalkan Sumitomo.
const Root: React.FC = () => (
  <Composition id="FokusHidrogen" component={FokusHidrogen} durationInFrames={Math.round(FokusHidrogen.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
