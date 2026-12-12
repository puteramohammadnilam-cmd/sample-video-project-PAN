import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarKmSubang} from './films/radar/stories_kmsubang';

// Single-composition entry for RADAR Sungai Damansara atas paras bahaya, Kampung Melayu Subang (1 Dis 2026).
const Root: React.FC = () => (
  <Composition id="RadarKmSubang" component={RadarKmSubang} durationInFrames={Math.round(RadarKmSubang.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
