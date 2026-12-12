import React from 'react';
import {Composition, Still, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarRol59} from './films/radar/stories_rol59';
import {LOTS_LEN, LotsStill} from './films/radar/rol59/Lots3D';

// Single-composition entry for RADAR 59 lot tanah River of Life diambil semula (5 Dis 2026).
const Root: React.FC = () => (
  <>
    <Composition id="RadarRol59" component={RadarRol59} durationInFrames={Math.round(RadarRol59.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Still id="Rol59LotsStill" component={LotsStill} width={W} height={H} defaultProps={{T: LOTS_LEN}} />
  </>
);
registerRoot(Root);
