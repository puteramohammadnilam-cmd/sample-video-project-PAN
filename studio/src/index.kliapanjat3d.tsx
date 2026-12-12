import React from 'react';
import {AbsoluteFill, Composition, registerRoot, useCurrentFrame} from 'remotion';
import {FPS, H, W, C} from './lib/theme';
import {GlassCover, GlassStage, HERO_LEN} from './films/radar/kliapanjat/Glass3D';

// Test entry: the KLIA glass-wall 3D take alone (29 Nov 2026), for stills checks.
const Take: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <GlassStage T={frame / FPS} k={1} />
    </AbsoluteFill>
  );
};
const Root: React.FC = () => (
  <>
    <Composition id="Glass3D" component={Take} durationInFrames={Math.round(HERO_LEN * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="Glass3DCover" component={GlassCover} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
);
registerRoot(Root);
