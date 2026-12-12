import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_BERAS} from './films/igcarousel/beras';

// Single entry for the IG carousel of RADAR Harga Beras (25 Nov 2026): IgBeras1 … IgBerasN.
const Root: React.FC = () => (
  <>
    {IG_BERAS.map((C, i) => (
      <Composition key={i} id={`IgBeras${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
