import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_EKUITI} from './films/igcarousel/ekuiti';

// Single entry for the IG carousel of FOKUS Ekuiti Bumiputera (12 Dis 2026): IgEkuiti1 … IgEkuiti7.
const Root: React.FC = () => (
  <>
    {IG_EKUITI.map((C, i) => (
      <Composition key={i} id={`IgEkuiti${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
