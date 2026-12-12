import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarTarifPusatData} from './films/radar/stories_tarifpusatdata';

// Single-composition entry for RADAR Tarif berperingkat, syarikat untung besar dan pusat data (1 Dis 2026).
const Root: React.FC = () => (
  <Composition id="RadarTarifPusatData" component={RadarTarifPusatData} durationInFrames={Math.round(RadarTarifPusatData.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
