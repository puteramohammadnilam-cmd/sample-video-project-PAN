import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_AKAUN3} from './films/igcarousel/akaun3';

// Single entry for the IG carousel of SEMAK FAKTA Akaun 3 dan pinjaman rumah (28 Nov 2026): IgAkaun31 … IgAkaun36.
const Root: React.FC = () => (
  <>
    {IG_AKAUN3.map((C, i) => (
      <Composition key={i} id={`IgAkaun3${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
