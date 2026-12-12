import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarOpAngsa} from './films/radar/stories_opangsa';

// Single-composition entry for RADAR 9 Dis: Ops Angsa, syarikat dipercayai bangunkan aplikasi judi, kira-kira 383 ditangkap.
const Root: React.FC = () => (
  <Composition id="RadarOpAngsa" component={RadarOpAngsa} durationInFrames={Math.round(RadarOpAngsa.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
