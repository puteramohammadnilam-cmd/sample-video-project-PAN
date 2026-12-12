import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarMh370} from './films/radar/stories_mh370';

// Single-composition entry for RADAR 7 Dis: pencarian MH370 disambung semula.
const Root: React.FC = () => (
  <Composition id="RadarMh370" component={RadarMh370} durationInFrames={Math.round(RadarMh370.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
