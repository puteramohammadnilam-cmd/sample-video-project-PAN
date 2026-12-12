import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarSpmBocor} from './films/radar/stories_spmbocor';

// Single-composition entry for RADAR Soalan SPM Moral Didakwa Bocor (25 Nov 2026).
const Root: React.FC = () => (
  <Composition id="RadarSpmBocor" component={RadarSpmBocor} durationInFrames={Math.round(RadarSpmBocor.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
