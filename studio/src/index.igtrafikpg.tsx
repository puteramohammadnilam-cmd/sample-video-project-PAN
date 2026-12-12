import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_TRAFIKPG} from './films/igcarousel/trafikpg';

// Single entry for the IG carousel of RADAR trafikpg (23 Nov 2026): IgTrafikpg1 … IgTrafikpgN.
const Root: React.FC = () => (
  <>
    {IG_TRAFIKPG.map((C, i) => (
      <Composition key={i} id={`IgTrafikpg${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
