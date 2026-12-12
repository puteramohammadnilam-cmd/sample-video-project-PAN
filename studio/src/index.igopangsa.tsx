import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_OPANGSA} from './films/igcarousel/opangsa';

// Single entry for the IG carousel of RADAR Ops Angsa (9 Dis 2026): IgOpangsa1 … IgOpangsa7.
const Root: React.FC = () => (
  <>
    {IG_OPANGSA.map((C, i) => (
      <Composition key={i} id={`IgOpangsa${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
