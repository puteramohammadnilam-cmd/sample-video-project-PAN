import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarEntityList} from './films/radar/stories_entitylist';

// Single-composition entry for RADAR AS Senarai Hitam 3 Syarikat Beralamat di Malaysia (24 Nov 2026).
const Root: React.FC = () => (
  <Composition id="RadarEntityList" component={RadarEntityList} durationInFrames={Math.round(RadarEntityList.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
