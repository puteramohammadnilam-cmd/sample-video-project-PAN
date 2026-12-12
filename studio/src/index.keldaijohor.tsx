import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarKeldaiJohor} from './films/radar/stories_keldaijohor';

// Single-composition entry for RADAR Akaun keldai: 13 didakwa (4 Dis 2026).
const Root: React.FC = () => (
  <Composition id="RadarKeldaiJohor" component={RadarKeldaiJohor} durationInFrames={Math.round(RadarKeldaiJohor.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
