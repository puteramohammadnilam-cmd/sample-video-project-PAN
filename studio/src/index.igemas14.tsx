import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_EMAS14} from './films/igcarousel/emas14';

// Single entry for the IG carousel of RADAR Emas14 (22 Nov 2026): IgEmas141 … IgEmas14N.
const Root: React.FC = () => (
  <>
    {IG_EMAS14.map((C, i) => (
      <Composition key={i} id={`IgEmas14${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
