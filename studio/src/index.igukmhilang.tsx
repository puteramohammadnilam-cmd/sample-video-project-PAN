import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_UKMHILANG} from './films/igcarousel/ukmhilang';

// Single entry for the IG carousel of RADAR Pelajar UKM dipercayai hilang (27 Nov 2026): IgUkmhilang1 … IgUkmhilang6.
const Root: React.FC = () => (
  <>
    {IG_UKMHILANG.map((C, i) => (
      <Composition key={i} id={`IgUkmhilang${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
