import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarKajangemas} from './films/radar/stories_kajangemas';

// Single-composition entry for RADAR kedai emas Bandar Teknologi Kajang (28 Nov 2026).
const Root: React.FC = () => (
  <Composition id="RadarKajangemas" component={RadarKajangemas} durationInFrames={Math.round(RadarKajangemas.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
