import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarScamGuru} from './films/radar/stories_scamguru';

// Single-composition entry for RADAR Scam guru (18 Nov 2026), so renders don't depend on Root.tsx.
const Root: React.FC = () => (
  <Composition id="RadarScamGuru" component={RadarScamGuru} durationInFrames={Math.round(RadarScamGuru.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
