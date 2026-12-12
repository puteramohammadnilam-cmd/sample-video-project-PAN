import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_BULI} from './films/igcarousel/buli';

// Single entry for the IG carousel of FOKUS Aduan buli tanpa nama (9 Dis 2026): IgBuli1 … IgBuli7.
const Root: React.FC = () => (
  <>
    {IG_BULI.map((C, i) => (
      <Composition key={i} id={`IgBuli${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
