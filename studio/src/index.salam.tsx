import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarSalam} from './films/radar/stories_salam';

// Single-composition entry for RADAR Kabel SALAM (18 Nov 2026), so renders don't depend on Root.tsx.
const Root: React.FC = () => (
  <Composition id="RadarSalam" component={RadarSalam} durationInFrames={Math.round(RadarSalam.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
