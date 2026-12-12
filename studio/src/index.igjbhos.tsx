import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_JBHOS} from './films/igcarousel/jbhos';

// Single entry for the IG carousel of RADAR jbhos (10 Dis 2026): IgJbhos1 … IgJbhos6.
const Root: React.FC = () => (
  <>
    {IG_JBHOS.map((C, i) => (
      <Composition key={i} id={`IgJbhos${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
