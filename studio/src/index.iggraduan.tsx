import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_GRADUAN} from './films/igcarousel/graduan';

// Single entry for the IG carousel of FOKUS graduan (2 Dis 2026): IgGraduan1 to IgGraduan6.
const Root: React.FC = () => (
  <>
    {IG_GRADUAN.map((C, i) => (
      <Composition key={i} id={`IgGraduan${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
