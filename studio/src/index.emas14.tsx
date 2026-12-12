import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarEmas14} from './films/radar/stories_emas14';

// Single-composition entry for RADAR Emas (22 Nov 2026).
const Root: React.FC = () => (
  <Composition id="RadarEmas14" component={RadarEmas14} durationInFrames={Math.round(RadarEmas14.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
