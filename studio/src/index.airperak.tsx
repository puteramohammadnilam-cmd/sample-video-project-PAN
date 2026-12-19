import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {FokusAirPerak} from './films/radar/stories_airperak';

const Root: React.FC = () => (
  <Composition id="FokusAirPerak" component={FokusAirPerak} durationInFrames={Math.round(FokusAirPerak.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
