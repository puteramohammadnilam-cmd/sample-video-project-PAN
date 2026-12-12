import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_OUG} from './films/igcarousel/oug';

// Single entry for the IG carousel of RADAR Taman OUG (2 Dis 2026): IgOug1 to IgOug6.
const Root: React.FC = () => (
  <>
    {IG_OUG.map((C, i) => (
      <Composition key={i} id={`IgOug${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
