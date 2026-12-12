import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarBukitDamar} from './films/radar/stories_bukitdamar';

// Single-composition entry for RADAR 11 Dis: dituduh membunuh, disabitkan s.304(b), dijangka dibebaskan (Johor Bahru).
const Root: React.FC = () => (
  <Composition id="RadarBukitDamar" component={RadarBukitDamar} durationInFrames={Math.round(RadarBukitDamar.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
