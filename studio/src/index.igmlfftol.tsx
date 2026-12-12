import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_MLFFTOL} from './films/igcarousel/mlfftol';

// Single entry for the IG carousel of RADAR MLFF tol (7 Dis 2026): IgMlffTol1 … IgMlffTol6.
const Root: React.FC = () => (
  <>
    {IG_MLFFTOL.map((C, i) => (
      <Composition key={i} id={`IgMlffTol${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
