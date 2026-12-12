import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_HARIMAU} from './films/igcarousel/harimau';

// Single entry for the IG carousel of RADAR Harimau Sungai Siput (22 Nov 2026): IgHarimau1 … IgHarimau7.
const Root: React.FC = () => (
  <>
    {IG_HARIMAU.map((C, i) => (
      <Composition key={i} id={`IgHarimau${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
