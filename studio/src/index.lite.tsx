import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarLiteNegara, RadarLiteNegaraB, RadarLiteNegeri, RadarLiteNegeriB} from './films/radar/stories_lite';

// RADAR LITE BERITA samples (6 Dis 2026) on recycled posts: L1 negara (gaji tahunan), L2 negeri (banjir Perak).
const frames = (s: number) => Math.round(s * FPS);
const Root: React.FC = () => (
  <>
    <Composition id="LiteNegara" component={RadarLiteNegara} durationInFrames={frames(RadarLiteNegara.dur)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="LiteNegeri" component={RadarLiteNegeri} durationInFrames={frames(RadarLiteNegeri.dur)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="LiteNegaraB" component={RadarLiteNegaraB} durationInFrames={frames(RadarLiteNegaraB.dur)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="LiteNegeriB" component={RadarLiteNegeriB} durationInFrames={frames(RadarLiteNegeriB.dur)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
  </>
);
registerRoot(Root);
