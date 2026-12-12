import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarKabinBkh} from './films/radar/stories_kabinbkh';

// Single-composition entry for RADAR 9 Dis: pegawai polis dan kastam antara 9 ditahan di kabin karaoke, Bukit Kayu Hitam.
const Root: React.FC = () => (
  <Composition id="RadarKabinBkh" component={RadarKabinBkh} durationInFrames={Math.round(RadarKabinBkh.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
