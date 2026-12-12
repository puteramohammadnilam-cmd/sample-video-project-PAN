import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_REFILL} from './films/igcarousel/refill';

// Single entry for the IG carousel of RADAR refill (11 Dis 2026): IgRefill1 … IgRefill7.
const Root: React.FC = () => (
  <>
    {IG_REFILL.map((C, i) => (
      <Composition key={i} id={`IgRefill${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
