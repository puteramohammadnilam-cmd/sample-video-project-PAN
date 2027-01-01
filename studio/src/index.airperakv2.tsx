import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {FokusAirPerakV2} from './films/radar/stories_airperakv2';

const Root: React.FC = () => (
  <Composition id="FokusAirPerakV2" component={FokusAirPerakV2} durationInFrames={Math.round(FokusAirPerakV2.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
