import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_PELAJARMOTOR} from './films/igcarousel/pelajarmotor';

// Single entry for the IG carousel of FOKUS Pelajar dan motosikal (24 Nov 2026): IgPelajarmotor1 … IgPelajarmotorN.
const Root: React.FC = () => (
  <>
    {IG_PELAJARMOTOR.map((C, i) => (
      <Composition key={i} id={`IgPelajarmotor${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
