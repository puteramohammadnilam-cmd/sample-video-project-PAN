import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {FokusKesSeksual} from './films/radar/stories_kesseksual';

// Single-composition entry for FOKUS 2,965 kes jenayah seksual terhadap kanak-kanak masih menunggu (3 Dis 2026).
const Root: React.FC = () => (
  <Composition id="FokusKesSeksual" component={FokusKesSeksual} durationInFrames={Math.round(FokusKesSeksual.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
