import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_PRNUNDI} from './films/igcarousel/prnundi';

// Single entry for the IG carousel of RADAR PRN Sarawak (12 Dis 2026): IgPrnUndi1 … IgPrnUndi6.
const Root: React.FC = () => (
  <>
    {IG_PRNUNDI.map((C, i) => (
      <Composition key={i} id={`IgPrnUndi${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
