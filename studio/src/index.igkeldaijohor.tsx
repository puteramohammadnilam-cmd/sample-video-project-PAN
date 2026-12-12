import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_KELDAIJOHOR} from './films/igcarousel/keldaijohor';

// Single entry for the IG carousel of RADAR Akaun keldai: 13 didakwa (4 Dis 2026): IgKeldaiJohor1 … IgKeldaiJohor6.
const Root: React.FC = () => (
  <>
    {IG_KELDAIJOHOR.map((C, i) => (
      <Composition key={i} id={`IgKeldaiJohor${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
