import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {FokusAirPerakV3} from './films/radar/stories_airperakv3';

const Root: React.FC = () => (
  <Composition
    id="FokusAirPerakV3"
    component={FokusAirPerakV3}
    durationInFrames={Math.round(FokusAirPerakV3.dur * FPS)}
    fps={FPS}
    width={W}
    height={H}
    defaultProps={{noMusic: true}}
  />
);
registerRoot(Root);
