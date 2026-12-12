import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_GURUHULU} from './films/igcarousel/guruhulu';

// Single entry for the IG carousel of RADAR Guru Hulu Terengganu (23 Nov 2026): IgGuruHulu1 … IgGuruHuluN.
const Root: React.FC = () => (
  <>
    {IG_GURUHULU.map((C, i) => (
      <Composition key={i} id={`IgGuruHulu${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
