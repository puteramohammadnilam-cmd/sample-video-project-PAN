import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_MYR} from './films/igcarousel/myrsubang';

// Single entry for the IG carousel of RADAR Myanmar suspek diburu (Kampung Baru Subang, 6 Dis): IgMyr1 … IgMyr5.
const Root: React.FC = () => (
  <>
    {IG_MYR.map((C, i) => (
      <Composition key={i} id={`IgMyr${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
