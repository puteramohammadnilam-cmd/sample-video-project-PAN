import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarMapHookA, RadarMapHookB, RadarMapHookC} from './films/hooklab/stories_maphook';

// HOOK LAB v2 samples (6 Dis 2026): first 8 s of three map openings on the recycled gaji tahunan RADAR.
const D = 8 * FPS;
const Root: React.FC = () => (
  <>
    <Composition id="MapHookA" component={RadarMapHookA} durationInFrames={D} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="MapHookB" component={RadarMapHookB} durationInFrames={D} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="MapHookC" component={RadarMapHookC} durationInFrames={D} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
  </>
);
registerRoot(Root);
