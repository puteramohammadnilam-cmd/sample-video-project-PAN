import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_JBBEBAS} from './films/igcarousel/jbbebas';

// Single entry for the IG carousel of RADAR jbbebas (11 Dis 2026): IgJbbebas1 … IgJbbebas6.
const Root: React.FC = () => (
  <>
    {IG_JBBEBAS.map((C, i) => (
      <Composition key={i} id={`IgJbbebas${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
