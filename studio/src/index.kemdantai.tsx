import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarKemDantai} from './films/radar/stories_kemdantai';

// Single-composition entry for RADAR 9 Dis: murid 12 tahun meninggal dunia ketika berkhemah di Pantai Dantai, Tuaran.
const Root: React.FC = () => (
  <Composition id="RadarKemDantai" component={RadarKemDantai} durationInFrames={Math.round(RadarKemDantai.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
