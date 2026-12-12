import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarBap} from './films/radar/stories_bap';

// Single-composition entry for RADAR BAP RM200: ibu bapa mesti datang ke sekolah (26 Nov 2026).
const Root: React.FC = () => (
  <Composition id="RadarBap" component={RadarBap} durationInFrames={Math.round(RadarBap.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
