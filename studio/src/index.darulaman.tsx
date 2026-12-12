import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarDarulAman} from './films/radar/stories_darulaman';

// Single-composition entry for RADAR Wisma Darul Aman (16 Nov 2026), so renders don't depend on Root.tsx.
const Root: React.FC = () => (
  <Composition id="RadarDarulAman" component={RadarDarulAman} durationInFrames={Math.round(RadarDarulAman.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
