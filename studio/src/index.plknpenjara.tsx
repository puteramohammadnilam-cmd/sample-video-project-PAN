import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarPlknPenjara} from './films/radar/stories_plknpenjara';

// Single-composition entry for RADAR Penjara sesak, kem PLKN lama (20 Nov 2026), so renders don't depend on Root.tsx.
const Root: React.FC = () => (
  <Composition id="RadarPlknPenjara" component={RadarPlknPenjara} durationInFrames={Math.round(RadarPlknPenjara.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
