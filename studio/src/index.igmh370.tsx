import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_MH} from './films/igcarousel/mh370';

// Single entry for the IG carousel of RADAR MH370 pencarian disambung semula (7 Dis 2026): IgMh3701 … IgMh3707.
const Root: React.FC = () => (
  <>
    {IG_MH.map((C, i) => (
      <Composition key={i} id={`IgMh370${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
