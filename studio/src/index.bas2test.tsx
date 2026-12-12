import React from 'react';
import {AbsoluteFill, Composition, registerRoot, useCurrentFrame} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {CrashChip, CrashStill, JOHOR_LEN, JohorStage, PERAK_LEN, PerakStage} from './films/radar/bas2/Crash3D';

// Single-composition entry to test the two bas takes (Crash3D) and their cover plates.
const CHIPS: CrashChip[] = [
  {text: 'Bas ekspres dipercayai terbabas dan terbalik ke longkang.', src: 'SUMBER: ujian', from: 0.8, to: 5.8},
  {text: 'Kejadian di KM201 PLUS arah utara pada 3.20 pagi.', src: 'SUMBER: ujian', from: 6.2, to: 12.0, amber: true},
];
const Perak: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#050505'}}>
      <PerakStage T={f / FPS} k={1} chips={CHIPS} />
    </AbsoluteFill>
  );
};
const Johor: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#050505'}}>
      <JohorStage T={f / FPS} k={1} chips={CHIPS} />
    </AbsoluteFill>
  );
};
const Root: React.FC = () => (
  <>
    <Composition id="Bas2PerakTest" component={Perak} durationInFrames={Math.round(PERAK_LEN * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="Bas2JohorTest" component={Johor} durationInFrames={Math.round(JOHOR_LEN * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="Bas2CoverPerak" component={() => <CrashStill which="perak" T={9} />} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Bas2CoverJohor" component={() => <CrashStill which="johor" T={9} />} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
);
registerRoot(Root);
