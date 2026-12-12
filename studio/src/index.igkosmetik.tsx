import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_KOSMETIK} from './films/igcarousel/kosmetik';

// Single entry for the IG carousel of RADAR kosmetik (23 Nov 2026): IgKosmetik1 … IgKosmetikN.
const Root: React.FC = () => (
  <>
    {IG_KOSMETIK.map((C, i) => (
      <Composition key={i} id={`IgKosmetik${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
