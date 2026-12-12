import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_MONYET} from './films/igcarousel/monyet';

// Single entry for the IG carousel of RADAR Monyet, Sungai Buloh (25 Nov 2026): IgMonyet1 … IgMonyetN.
const Root: React.FC = () => (
  <>
    {IG_MONYET.map((C, i) => (
      <Composition key={i} id={`IgMonyet${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
