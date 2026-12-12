import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_SPMULANG} from './films/igcarousel/spmulang';

// Single entry for the IG carousel of FOKUS Ulang SPM, Anwar mahu lebih awal (4 Dis 2026): IgSpmUlang1 … IgSpmUlang6.
const Root: React.FC = () => (
  <>
    {IG_SPMULANG.map((C, i) => (
      <Composition key={i} id={`IgSpmUlang${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
