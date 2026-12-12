import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarCukaiT20} from './films/radar/stories_cukait20';
import {COINS_LEN, CoinsStill} from './films/radar/cukait20/Coins3D';

// Single-composition entry for RADAR cukai pendapatan T20 89.53% (3 Dis 2026), plus the 3D cover plate.
const Cover: React.FC = () => <CoinsStill T={COINS_LEN} />;
const Root: React.FC = () => (
  <>
    <Composition id="RadarCukaiT20" component={RadarCukaiT20} durationInFrames={Math.round(RadarCukaiT20.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="CukaiT20Cover3D" component={Cover} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
);
registerRoot(Root);
