import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_ECRLTIKET} from './films/igcarousel/ecrltiket';

// Single entry for the IG carousel of RADAR tiket ECRL, diskaun 30% (4 Dis 2026): IgEcrlTiket1 … IgEcrlTiket6.
const Root: React.FC = () => (
  <>
    {IG_ECRLTIKET.map((C, i) => (
      <Composition key={i} id={`IgEcrlTiket${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
