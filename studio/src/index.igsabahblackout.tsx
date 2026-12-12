import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_SABAHBLACKOUT} from './films/igcarousel/sabahblackout';

// Single entry for the IG carousel of RADAR Elektrik dicatu, pantai timur Sabah (27 Nov 2026): IgSabahblackout1 to IgSabahblackout6.
const Root: React.FC = () => (
  <>
    {IG_SABAHBLACKOUT.map((C, i) => (
      <Composition key={i} id={`IgSabahblackout${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
