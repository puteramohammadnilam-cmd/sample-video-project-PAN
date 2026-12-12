import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_MYKAD} from './films/igcarousel/mykad';

// Single entry for the IG carousel of RADAR Tanpa MyKad (27 Nov 2026): IgMykad1 … IgMykad6.
const Root: React.FC = () => (
  <>
    {IG_MYKAD.map((C, i) => (
      <Composition key={i} id={`IgMykad${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
