import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarMlffTol} from './films/radar/stories_mlfftol';

// Single-composition entry for RADAR 7 Dis: pengelak tol MLFF boleh ditahan, masih cadangan.
const Root: React.FC = () => (
  <Composition id="RadarMlffTol" component={RadarMlffTol} durationInFrames={Math.round(RadarMlffTol.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
