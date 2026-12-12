import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_INDIA72} from './films/igcarousel/india72';

// Single entry for the IG carousel of RADAR 72 rakyat Malaysia di India (28 Nov 2026): IgIndia721 … IgIndia725.
const Root: React.FC = () => (
  <>
    {IG_INDIA72.map((C, i) => (
      <Composition key={i} id={`IgIndia72${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
