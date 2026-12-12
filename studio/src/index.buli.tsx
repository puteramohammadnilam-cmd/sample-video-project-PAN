import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {FokusBuli} from './films/radar/stories_buli';

// Single-composition entry for FOKUS 9 Dis: aduan buli tanpa nama, tiada kebocoran dilaporkan, kata KPM.
const Root: React.FC = () => (
  <Composition id="FokusBuli" component={FokusBuli} durationInFrames={Math.round(FokusBuli.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
