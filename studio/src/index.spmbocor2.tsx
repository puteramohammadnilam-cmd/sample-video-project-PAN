import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {FokusSpmBocor2} from './films/radar/stories_spmbocor2';
import {VaultStill} from './films/radar/spmbocor2/Vault3D';
import {VAULT_COVER_T} from './films/radar/spmbocor2/cover';

// Single-composition entry for FOKUS SPM 2026: 8 kertas bocor dari satu bilik kebal (3 Dis 2026), plus the 3D cover plate.
const Cover: React.FC = () => <VaultStill T={VAULT_COVER_T} />;
const Root: React.FC = () => (
  <>
    <Composition id="FokusSpmBocor2" component={FokusSpmBocor2} durationInFrames={Math.round(FokusSpmBocor2.dur * FPS)} fps={FPS} width={W} height={H} defaultProps={{noMusic: true}} />
    <Composition id="SpmBocor2Cover3D" component={Cover} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
);
registerRoot(Root);
