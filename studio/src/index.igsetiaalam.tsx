import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_SETIAALAM} from './films/igcarousel/setiaalam';

// Single entry for the IG carousel of RADAR Murid SK Setia Alam terkandas (2 Dis 2026): IgSetiaalam1 to IgSetiaalam7.
const Root: React.FC = () => (
  <>
    {IG_SETIAALAM.map((C, i) => (
      <Composition key={i} id={`IgSetiaalam${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
