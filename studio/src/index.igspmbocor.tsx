import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_SPMBOCOR} from './films/igcarousel/spmbocor';

// Single entry for the IG carousel of RADAR Soalan SPM Moral (25 Nov 2026): IgSpmBocor1 … IgSpmBocor5.
const Root: React.FC = () => (
  <>
    {IG_SPMBOCOR.map((C, i) => (
      <Composition key={i} id={`IgSpmBocor${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
