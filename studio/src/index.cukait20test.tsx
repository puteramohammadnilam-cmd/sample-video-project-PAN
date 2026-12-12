import React from 'react';
import {AbsoluteFill, Composition, registerRoot, useCurrentFrame} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {COINS_LEN, CoinChip, CoinsStage, CoinsStill} from './films/radar/cukait20/Coins3D';

// Single-composition entry to test the cukait T20 coin take and its cover plate.
const CHIPS: CoinChip[] = [
  {text: 'Purata 2021 hingga 2025, T20 sumbang 89.53% cukai pendapatan individu.', src: 'SUMBER: ujian', from: 4.0, to: 9.8, amber: true},
  {text: 'M40 sumbang 10.2%. B40 tidak melebihi satu peratus.', src: 'SUMBER: ujian', from: 10.2, to: 14.8},
];
const Test: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#050505'}}>
      <CoinsStage T={f / FPS} k={1} chips={CHIPS} />
    </AbsoluteFill>
  );
};
const Root: React.FC = () => (
  <>
    <Composition id="CoinsTest" component={Test} durationInFrames={Math.round(COINS_LEN * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="CoinsCover" component={() => <CoinsStill T={COINS_LEN} />} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
);
registerRoot(Root);
