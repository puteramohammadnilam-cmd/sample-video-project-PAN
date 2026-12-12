import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarPatiKilang} from './films/radar/stories_patikilang';

// Single-composition entry for RADAR PATI, 34 kilang (20 Nov 2026), so renders don't depend on Root.tsx.
const Root: React.FC = () => (
  <Composition id="RadarPatiKilang" component={RadarPatiKilang} durationInFrames={Math.round(RadarPatiKilang.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
