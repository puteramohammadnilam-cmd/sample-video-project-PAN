import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_KAL2027} from './films/igcarousel/kal2027';

// Single entry for the IG carousel of FOKUS kalendar sekolah 2027 (10 Dis 2026): IgKal20271 to IgKal20278.
const Root: React.FC = () => (
  <>
    {IG_KAL2027.map((C, i) => (
      <Composition key={i} id={`IgKal2027${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
