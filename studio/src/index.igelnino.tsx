import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_ELNINO} from './films/igcarousel/elnino';

// Single entry for the IG carousel of FOKUS El Nino terkuat sejak 1950 (4 Dis 2026): IgElNino1 … IgElNino7.
const Root: React.FC = () => (
  <>
    {IG_ELNINO.map((C, i) => (
      <Composition key={i} id={`IgElNino${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
