import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_BAP} from './films/igcarousel/bap';

// Single entry for the IG carousel: IgBap1 … IgBap7.
const Root: React.FC = () => (
  <>
    {IG_BAP.map((C, i) => (
      <Composition key={i} id={`IgBap${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
