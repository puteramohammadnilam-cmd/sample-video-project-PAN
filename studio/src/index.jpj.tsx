import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarJpj} from './films/radar/stories_jpj';

// Single-composition entry for RADAR JPJ 35,555 (17 Nov 2026), so renders don't depend on Root.tsx.
const Root: React.FC = () => (
  <Composition id="RadarJpj" component={RadarJpj} durationInFrames={Math.round(RadarJpj.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
