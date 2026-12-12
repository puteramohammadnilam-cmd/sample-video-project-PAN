import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarAirAsia} from './films/radar/stories_airasia';

// Single-composition entry for RADAR AirAsia-MAHB (17 Nov 2026), so renders don't depend on Root.tsx.
const Root: React.FC = () => (
  <Composition id="RadarAirAsia" component={RadarAirAsia} durationInFrames={Math.round(RadarAirAsia.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
