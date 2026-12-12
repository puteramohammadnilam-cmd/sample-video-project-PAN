import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_AMPANG} from './films/igcarousel/ampang';

// Single entry for the IG carousel of RADAR Ampang (22 Nov 2026): IgAmpang1 … IgAmpangN.
const Root: React.FC = () => (
  <>
    {IG_AMPANG.map((C, i) => (
      <Composition key={i} id={`IgAmpang${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
