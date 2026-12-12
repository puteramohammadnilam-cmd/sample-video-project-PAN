import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_VAPE} from './films/igcarousel/vapeanalog';

// Single entry for the IG carousel of RADAR vapeanalog (10 Dis 2026): IgVape1 … IgVape6.
const Root: React.FC = () => (
  <>
    {IG_VAPE.map((C, i) => (
      <Composition key={i} id={`IgVape${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
