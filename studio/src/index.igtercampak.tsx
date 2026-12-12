import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_TERCAMPAK} from './films/igcarousel/tercampak';

// Single entry for the IG carousel of RADAR Tercampak (22 Nov 2026): IgTercampak1 … IgTercampakN.
const Root: React.FC = () => (
  <>
    {IG_TERCAMPAK.map((C, i) => (
      <Composition key={i} id={`IgTercampak${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
