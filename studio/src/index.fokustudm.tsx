import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {FokusTudm} from './films/radar/stories_fokustudm';

// Single-composition entry for FOKUS TUDM (18 ditahan, 8 didakwa, post 28 Nov 2026), so renders don't depend on Root.tsx.
const Root: React.FC = () => (
  <Composition id="FokusTudm" component={FokusTudm} durationInFrames={Math.round(FokusTudm.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
