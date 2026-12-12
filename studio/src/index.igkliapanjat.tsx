import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_KLIAPANJAT} from './films/igcarousel/kliapanjat';

// Single entry for the IG carousel of RADAR panjat rangka cermin KLIA (29 Nov 2026): IgKliaPanjat1 … IgKliaPanjat7.
const Root: React.FC = () => (
  <>
    {IG_KLIAPANJAT.map((C, i) => (
      <Composition key={i} id={`IgKliaPanjat${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
