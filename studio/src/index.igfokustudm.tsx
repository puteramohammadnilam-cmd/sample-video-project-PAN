import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_FOKUSTUDM} from './films/igcarousel/fokustudm';

// Single entry for the IG carousel of FOKUS kes aset TUDM (28 Nov 2026): IgFokusTudm1 … IgFokusTudm6.
const Root: React.FC = () => (
  <>
    {IG_FOKUSTUDM.map((C, i) => (
      <Composition key={i} id={`IgFokusTudm${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
