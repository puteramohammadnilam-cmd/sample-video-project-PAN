import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarJbBebas} from './films/radar/stories_jbbebas';

// Single-composition entry for RADAR 11 Dis: dituduh membunuh, disabitkan s.304(b), dijangka dibebaskan (Johor Bahru).
const Root: React.FC = () => (
  <Composition id="RadarJbBebas" component={RadarJbBebas} durationInFrames={Math.round(RadarJbBebas.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
