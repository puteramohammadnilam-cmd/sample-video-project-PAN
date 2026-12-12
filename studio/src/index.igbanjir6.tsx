import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_BANJIR6} from './films/igcarousel/banjir6';

// Single entry for the IG carousel of RADAR Banjir 6 Dis (PPS Kerian 51 jadi 133): IgBanjir61 … IgBanjir66.
const Root: React.FC = () => (
  <>
    {IG_BANJIR6.map((C, i) => (
      <Composition key={i} id={`IgBanjir6${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
