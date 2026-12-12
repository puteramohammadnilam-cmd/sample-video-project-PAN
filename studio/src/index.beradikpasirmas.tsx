import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarBeradikPasirMas} from './films/radar/stories_beradikpasirmas';

// Single-composition entry for RADAR Dua beradik maut, Pasir Mas (27 Nov 2026).
const Root: React.FC = () => (
  <Composition id="RadarBeradikPasirMas" component={RadarBeradikPasirMas} durationInFrames={Math.round(RadarBeradikPasirMas.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
