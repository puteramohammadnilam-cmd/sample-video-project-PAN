import React from 'react';
import {AbsoluteFill, Composition, registerRoot, useCurrentFrame} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {VAULT_LEN, VaultChip, VaultStage, VaultStill} from './films/radar/spmbocor2/Vault3D';

// Single-composition entry to test the SPM bocor strongroom take (Vault3D) and its cover plate.
const CHIPS: VaultChip[] = [
  {text: 'SOP: kunci dan kod dipegang dua orang berbeza.', src: 'SUMBER: ujian', from: 0.8, to: 5.8},
  {text: 'CCTV tunjuk seorang lelaki masuk sendirian.', src: 'SUMBER: ujian', from: 6.2, to: 12.0, amber: true},
  {text: 'Dia potong bawah guni, ambil sampul, dan tampal semula.', src: 'SUMBER: ujian', from: 13.0, to: 19.0, amber: true},
  {text: 'Dia disyaki ambil gambar kertas dengan telefon sendiri.', src: 'SUMBER: ujian', from: 19.8, to: 25.4},
];
const Test: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#050505'}}>
      <VaultStage T={f / FPS} k={1} chips={CHIPS} />
    </AbsoluteFill>
  );
};
const Cover: React.FC = () => <VaultStill T={16.4} />;
const Root: React.FC = () => (
  <>
    <Composition id="Vault3DTest" component={Test} durationInFrames={Math.round(VAULT_LEN * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="Vault3DCover" component={Cover} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
);
registerRoot(Root);
