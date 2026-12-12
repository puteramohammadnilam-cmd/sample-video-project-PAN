import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_LAHADDATU} from './films/igcarousel/lahaddatu';

// Single entry for the IG carousel of RADAR Lahad Datu (9 Dis 2026): IgLahadDatu1 … IgLahadDatu7.
const Root: React.FC = () => (
  <>
    {IG_LAHADDATU.map((C, i) => (
      <Composition key={i} id={`IgLahadDatu${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
