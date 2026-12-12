import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {Akaun3Film, akaun3Timeline} from './films/akaun3/Akaun3Film';

// Single-composition entry (not registered in Root.tsx).
const Root: React.FC = () => (
  <Composition id="SemakAkaun3" component={Akaun3Film} durationInFrames={akaun3Timeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
);
registerRoot(Root);
