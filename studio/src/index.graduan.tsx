import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {FokusGraduan} from './films/radar/stories_graduan';
import {ColumnsStill} from './films/radar/graduan/Columns3D';
import {FIELDS} from './films/radar/graduan/Beats';

// Single-composition entry for FOKUS graduan kerja bawah kemahiran + kerja terdedah AI (2 Dis 2026), plus the 3D cover plate.
const Cover: React.FC = () => <ColumnsStill s={{...FIELDS, keys: [{T: 0, pos: [7.2, 2.4, 9.8], target: [6.0, 3.4, 0], fov: 50}]}} T={FIELDS.len} />;
const Root: React.FC = () => (
  <>
    <Composition id="FokusGraduan" component={FokusGraduan} durationInFrames={Math.round(FokusGraduan.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="GraduanCover3D" component={Cover} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
);
registerRoot(Root);
