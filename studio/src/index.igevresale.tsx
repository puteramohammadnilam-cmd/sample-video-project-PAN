import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_EVRESALE} from './films/igcarousel/evresale';

// Single entry for the IG carousel of FOKUS "EV terpakai: harga ikut bateri?" (8 Dis 2026): IgEvresale1 … IgEvresale7.
const Root: React.FC = () => (
  <>
    {IG_EVRESALE.map((C, i) => (
      <Composition key={i} id={`IgEvresale${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
