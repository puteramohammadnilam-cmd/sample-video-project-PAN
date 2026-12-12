import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_LRT2} from './films/igcarousel/lrt2';

// Single entry for the IG carousel of RADAR dua insiden landasan LRT (28 Nov 2026): IgLrt21 … IgLrt26.
const Root: React.FC = () => (
  <>
    {IG_LRT2.map((C, i) => (
      <Composition key={i} id={`IgLrt2${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
