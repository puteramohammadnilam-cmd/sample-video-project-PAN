import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_BUDAKKRAI} from './films/igcarousel/budakkrai';

// Single entry for the IG carousel of RADAR Budakkrai (22 Nov 2026): IgBudakkrai1 … IgBudakkraiN.
const Root: React.FC = () => (
  <>
    {IG_BUDAKKRAI.map((C, i) => (
      <Composition key={i} id={`IgBudakkrai${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
