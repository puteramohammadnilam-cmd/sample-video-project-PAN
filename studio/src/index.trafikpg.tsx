import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarTrafikPg} from './films/radar/stories_trafikpg';

// Single-composition entry for RADAR 2 Dakwaan Rasuah Terhadap Polis, Pulau Pinang (23 Nov 2026).
const Root: React.FC = () => (
  <Composition id="RadarTrafikPg" component={RadarTrafikPg} durationInFrames={Math.round(RadarTrafikPg.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
