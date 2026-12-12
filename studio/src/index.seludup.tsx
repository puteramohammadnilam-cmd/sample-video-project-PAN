import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarSeludup} from './films/radar/stories_seludup';

// Single-composition entry for RADAR Seludup dadah guna pesawat TUDM (20 Nov 2026), so renders don't depend on Root.tsx.
const Root: React.FC = () => (
  <Composition id="RadarSeludup" component={RadarSeludup} durationInFrames={Math.round(RadarSeludup.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
