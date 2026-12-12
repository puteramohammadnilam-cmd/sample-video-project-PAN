import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_APECSALAM} from './films/igcarousel/apecsalam';

// Single entry for the IG carousel of RADAR Anwar Salam Takaichi (23 Nov 2026): IgApecsalam1 … IgApecsalamN.
const Root: React.FC = () => (
  <>
    {IG_APECSALAM.map((C, i) => (
      <Composition key={i} id={`IgApecsalam${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
