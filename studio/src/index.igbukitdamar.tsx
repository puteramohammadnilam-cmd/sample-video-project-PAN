import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_BUKITDAMAR} from './films/igcarousel/bukitdamar';

// Single entry for the IG carousel of RADAR bukitdamar (11 Dis 2026): IgBukitDamar1 … IgBukitDamar7.
const Root: React.FC = () => (
  <>
    {IG_BUKITDAMAR.map((C, i) => (
      <Composition key={i} id={`IgBukitDamar${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
