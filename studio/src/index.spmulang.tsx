import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {FokusSpmUlang} from './films/radar/stories_spmulang';

// Single-composition entry for FOKUS SPM ulangan, Anwar mahu lebih awal (4 Dis 2026).
const Root: React.FC = () => (
  <Composition id="FokusSpmUlang" component={FokusSpmUlang} durationInFrames={Math.round(FokusSpmUlang.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
