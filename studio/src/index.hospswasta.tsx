import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {FokusHospSwasta} from './films/radar/stories_hospswasta';

// Single-composition entry for FOKUS 7 Dis: caj hospital swasta.
const Root: React.FC = () => (
  <Composition id="FokusHospSwasta" component={FokusHospSwasta} durationInFrames={Math.round(FokusHospSwasta.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
