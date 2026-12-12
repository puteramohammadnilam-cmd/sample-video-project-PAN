import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {KuizFilm, kuizTimeline} from './films/kuiz/KuizFilm';

// Single-composition entry for FOKUS PRN Melaka "Teka dulu" (15 Nov 2026), so renders don't depend on Root.tsx.
const Root: React.FC = () => (
  <Composition id="FokusMelakaKuiz" component={KuizFilm} durationInFrames={kuizTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
);
registerRoot(Root);
