import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarSbpKk, RadarSbpKkAsk, RadarSbpKkSignoff} from './films/radar/stories_sbpkk';

// Single-composition entry for RADAR Pelajar SBP Kuala Kangsar (20 Nov 2026). RadarSbpKk follows SIGN_OFF in stories_sbpkk.tsx;
// the Ask and Signoff ids are always that one ending.
const Root: React.FC = () => (
  <>
    <Composition id="RadarSbpKk" component={RadarSbpKk} durationInFrames={Math.round(RadarSbpKk.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarSbpKkAsk" component={RadarSbpKkAsk} durationInFrames={Math.round(RadarSbpKkAsk.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="RadarSbpKkSignoff" component={RadarSbpKkSignoff} durationInFrames={Math.round(RadarSbpKkSignoff.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
  </>
);
registerRoot(Root);
