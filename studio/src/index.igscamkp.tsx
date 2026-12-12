import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_SCAMKP} from './films/igcarousel/scamkp';

// Single entry for the IG carousel of RADAR scamkp (10 Dis 2026): IgScamkp1 … IgScamkp7.
const Root: React.FC = () => (
  <>
    {IG_SCAMKP.map((C, i) => (
      <Composition key={i} id={`IgScamkp${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
