import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarQuadManila} from './films/radar/stories_quadmanila';

// Single-composition entry for RADAR Trump, Anwar and the Quad in Manila (18 Nov 2026), so renders don't depend on Root.tsx.
const Root: React.FC = () => (
  <Composition id="RadarQuadManila" component={RadarQuadManila} durationInFrames={Math.round(RadarQuadManila.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
