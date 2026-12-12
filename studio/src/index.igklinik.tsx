import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_KLINIK} from './films/igcarousel/klinik';

// Single entry for the IG carousel of RADAR klinik Desa Petaling (12 Dis 2026): IgKlinik1 … IgKlinik6.
const Root: React.FC = () => (
  <>
    {IG_KLINIK.map((C, i) => (
      <Composition key={i} id={`IgKlinik${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
