import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_WARGASIKU} from './films/igcarousel/wargasiku';

// Single entry for the IG carousel of RADAR Wargasiku, Kuala Terengganu (25 Nov 2026): IgWargasiku1 … IgWargasikuN.
const Root: React.FC = () => (
  <>
    {IG_WARGASIKU.map((C, i) => (
      <Composition key={i} id={`IgWargasiku${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
