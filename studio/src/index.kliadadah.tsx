import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarKliaDadah} from './films/radar/stories_kliadadah';

// Single-composition entry for RADAR 16 kes seludup dadah ditumpaskan di KLIA (26 Nov 2026).
const Root: React.FC = () => (
  <Composition id="RadarKliaDadah" component={RadarKliaDadah} durationInFrames={Math.round(RadarKliaDadah.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
