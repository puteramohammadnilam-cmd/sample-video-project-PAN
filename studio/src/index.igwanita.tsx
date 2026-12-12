import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_WANITA} from './films/igcarousel/wanita';

// Single entry for the IG carousel of FOKUS Wanita (25 Nov 2026): IgWanita1 … IgWanitaN.
const Root: React.FC = () => (
  <>
    {IG_WANITA.map((C, i) => (
      <Composition key={i} id={`IgWanita${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
