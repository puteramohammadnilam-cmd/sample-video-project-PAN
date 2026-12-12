import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {FokusJetSwk} from './films/radar/stories_jetswk';

// Single-composition entry for FOKUS Jet VVIP Sarawak dibawa ke SPRM (3 Dis 2026).
const Root: React.FC = () => (
  <Composition id="FokusJetSwk" component={FokusJetSwk} durationInFrames={Math.round(FokusJetSwk.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
