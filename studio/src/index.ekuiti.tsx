import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {FokusEkuiti} from './films/radar/stories_ekuiti';

// Single-composition entry for FOKUS 12 Dis: ekuiti korporat Bumiputera 18.4%, sasaran 30%.
const Root: React.FC = () => (
  <Composition id="FokusEkuiti" component={FokusEkuiti} durationInFrames={Math.round(FokusEkuiti.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
);
registerRoot(Root);
