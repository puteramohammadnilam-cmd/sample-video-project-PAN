import React from 'react';
import {AbsoluteFill, Composition, registerRoot, useCurrentFrame} from 'remotion';
import {FPS, H, W, C} from './lib/theme';
import {BankCover, BankStage, HERO_LEN} from './films/radar/kmsubang/Bank3D';

// Test entry: the KM Subang riverbank 3D take alone (1 Dis 2026), for stills checks and the cover hero.
const Take: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <BankStage T={frame / FPS} k={1} />
    </AbsoluteFill>
  );
};
const Root: React.FC = () => (
  <>
    <Composition id="Bank3D" component={Take} durationInFrames={Math.round(HERO_LEN * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="Bank3DCover" component={BankCover} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
);
registerRoot(Root);
