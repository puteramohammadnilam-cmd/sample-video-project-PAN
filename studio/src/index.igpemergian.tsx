import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_PEMERGIAN} from './films/igcarousel/pemergian';

// Single entry for the IG carousel of RADAR Dua Pemergian (27 Nov 2026): IgPemergian1 … IgPemergian6.
const Root: React.FC = () => (
  <>
    {IG_PEMERGIAN.map((C, i) => (
      <Composition key={i} id={`IgPemergian${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
