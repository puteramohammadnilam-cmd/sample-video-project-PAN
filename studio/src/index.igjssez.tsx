import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_JSSEZ} from './films/igcarousel/jssez';

// Single entry for the IG carousel: IgJsSez1 … IgJsSez6.
const Root: React.FC = () => (
  <>
    {IG_JSSEZ.map((C, i) => (
      <Composition key={i} id={`IgJsSez${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
