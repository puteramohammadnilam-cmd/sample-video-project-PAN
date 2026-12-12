import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {FokusPrnSwk} from './films/radar/stories_prnswk';

// Single-composition entry for FOKUS PRN Sarawak: 29 kerusi tanpa undi, 53 mengundi 12 Dis (28 Nov 2026).
const Root: React.FC = () => (
  <Composition id="FokusPrnSwk" component={FokusPrnSwk} durationInFrames={Math.round(FokusPrnSwk.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
