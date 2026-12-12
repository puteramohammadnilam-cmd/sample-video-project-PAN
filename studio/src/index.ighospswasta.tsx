import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_HOSPSWASTA} from './films/igcarousel/hospswasta';

// Single entry for the IG carousel of FOKUS "Caj hospital swasta" (8 Dis 2026): IgHospswasta1 … IgHospswasta7.
const Root: React.FC = () => (
  <>
    {IG_HOSPSWASTA.map((C, i) => (
      <Composition key={i} id={`IgHospswasta${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
