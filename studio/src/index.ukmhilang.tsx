import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarUkmHilang} from './films/radar/stories_ukmhilang';

// Single-composition entry for RADAR Pelajar UKM dipercayai hilang (27 Nov 2026).
const Root: React.FC = () => (
  <Composition id="RadarUkmHilang" component={RadarUkmHilang} durationInFrames={Math.round(RadarUkmHilang.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
