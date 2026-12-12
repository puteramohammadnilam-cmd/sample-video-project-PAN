import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarDepot} from './films/radar/stories_depot';

// Single-composition entry for RADAR depoh minyak Bukit Mertajam (15 Nov 2026), so renders don't depend on Root.tsx.
const Root: React.FC = () => (
  <Composition id="RadarDepot" component={RadarDepot} durationInFrames={Math.round(RadarDepot.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
