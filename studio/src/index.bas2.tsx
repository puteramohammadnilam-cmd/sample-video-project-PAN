import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {RadarBas2} from './films/radar/stories_bas2';
import {CrashStill} from './films/radar/bas2/Crash3D';

// Single-composition entry for RADAR Dua kemalangan bas dalam sehari (3 Dis 2026), plus the 3D cover plate.
const Cover: React.FC = () => <CrashStill which="perak" T={11} />;
const Root: React.FC = () => (
  <>
    <Composition id="RadarBas2" component={RadarBas2} durationInFrames={Math.round(RadarBas2.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="Bas2Cover3D" component={Cover} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
);
registerRoot(Root);
