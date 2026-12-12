import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_HADIAS} from './films/igcarousel/hadias';

// Single entry for the IG carousel of RADAR dakwaan Hadi AS (8 Dis 2026): IgHadiAs1 … IgHadiAs7.
const Root: React.FC = () => (
  <>
    {IG_HADIAS.map((C, i) => (
      <Composition key={i} id={`IgHadiAs${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
