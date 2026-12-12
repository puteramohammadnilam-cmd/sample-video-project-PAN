import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarHukumGantung} from './films/radar/stories_hukumgantung';

// Single-composition entry for RADAR Mahkamah Rayuan: 72 tahun penjara diganti hukuman mati (1 Dis 2026).
const Root: React.FC = () => (
  <Composition id="RadarHukumGantung" component={RadarHukumGantung} durationInFrames={Math.round(RadarHukumGantung.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
