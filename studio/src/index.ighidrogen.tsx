import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_HIDROGEN} from './films/igcarousel/hidrogen';

// Single entry for the IG carousel of FOKUS Hidrogen Sarawak (12 Dis 2026): IgHidrogen1 … IgHidrogen7.
const Root: React.FC = () => (
  <>
    {IG_HIDROGEN.map((C, i) => (
      <Composition key={i} id={`IgHidrogen${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
