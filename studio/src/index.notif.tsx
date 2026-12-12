import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {NotifFilm, notifTimeline} from './films/notif/NotifFilm';

// Single-composition entry for FOKUS POLITIK "24 jam dalam notifikasi" (lock-screen roundup).
const Root: React.FC = () => (
  <Composition id="FokusPolitikNotif" component={NotifFilm} durationInFrames={notifTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
);
registerRoot(Root);
