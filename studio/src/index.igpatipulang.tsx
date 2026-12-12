import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_PATIPULANG} from './films/igcarousel/patipulang';

// Single entry for the IG carousel of RADAR 46,384 PATI dihantar pulang (2 Dis 2026): IgPatipulang1 to IgPatipulang6.
const Root: React.FC = () => (
  <>
    {IG_PATIPULANG.map((C, i) => (
      <Composition key={i} id={`IgPatipulang${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
