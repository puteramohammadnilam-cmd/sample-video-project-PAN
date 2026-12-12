import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_MYANMARFOKUS} from './films/igcarousel/myanmarfokus';

// Single entry for the IG carousel of FOKUS Myanmar Turkiye (24 Nov 2026): IgMyanmarfokus1 … IgMyanmarfokusN.
const Root: React.FC = () => (
  <>
    {IG_MYANMARFOKUS.map((C, i) => (
      <Composition key={i} id={`IgMyanmarfokus${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
