import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarSetiaAlam} from './films/radar/stories_setiaalam';

// Single-composition entry for RADAR SK Setia Alam terkandas banjir (1 Dis 2026).
const Root: React.FC = () => (
  <Composition id="RadarSetiaAlam" component={RadarSetiaAlam} durationInFrames={Math.round(RadarSetiaAlam.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
