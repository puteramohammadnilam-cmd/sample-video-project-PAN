import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarSaraKredit} from './films/radar/stories_sarakredit';

// Single-composition entry for RADAR SARA (17 Nov 2026), so renders don't depend on Root.tsx.
const Root: React.FC = () => (
  <Composition id="RadarSaraKredit" component={RadarSaraKredit} durationInFrames={Math.round(RadarSaraKredit.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
