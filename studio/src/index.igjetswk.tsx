import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_JETSWK} from './films/igcarousel/jetswk';

// Single entry for the IG carousel of FOKUS Jet VVIP Sarawak (3 Dis 2026): IgJetSwk1 … IgJetSwk7.
const Root: React.FC = () => (
  <>
    {IG_JETSWK.map((C, i) => (
      <Composition key={i} id={`IgJetSwk${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
