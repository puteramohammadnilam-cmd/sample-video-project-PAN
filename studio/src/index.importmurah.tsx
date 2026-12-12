import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarImportMurah} from './films/radar/stories_importmurah';

// Single-composition entry for RADAR Produk import murah banjiri pasaran (26 Nov 2026).
const Root: React.FC = () => (
  <Composition id="RadarImportMurah" component={RadarImportMurah} durationInFrames={Math.round(RadarImportMurah.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
