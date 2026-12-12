import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {AirBorneoFilm, airborneoTimeline} from './films/airborneo/AirBorneoFilm';

// Single-composition entry for FOKUS "AirBorneo: RM209 juta" (not registered in Root.tsx).
const Root: React.FC = () => (
  <Composition id="FokusAirBorneo" component={AirBorneoFilm} durationInFrames={airborneoTimeline(FPS).total} fps={FPS} width={W} height={H} defaultProps={{fps: FPS, noMusic: true}} />
);
registerRoot(Root);
