import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarScamKP} from './films/radar/stories_scamkp';

// Single-composition entry for RADAR 10 Dis: 2 wanita rugi RM332,878, pelaburan palsu dalam talian, Kuantan dan Pekan.
const Root: React.FC = () => (
  <Composition id="RadarScamKP" component={RadarScamKP} durationInFrames={Math.round(RadarScamKP.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
