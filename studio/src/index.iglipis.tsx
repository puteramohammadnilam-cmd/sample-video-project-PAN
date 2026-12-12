import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_LIPIS} from './films/igcarousel/lipis';

// Single entry for the IG carousel of RADAR Kuala Lipis (28 Nov 2026): IgLipis1 … IgLipis6.
const Root: React.FC = () => (
  <>
    {IG_LIPIS.map((C, i) => (
      <Composition key={i} id={`IgLipis${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
