import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_ENTITYLIST} from './films/igcarousel/entitylist';

// Single entry for the IG carousel of RADAR entity list (24 Nov 2026): IgEntityList1 … IgEntityListN.
const Root: React.FC = () => (
  <>
    {IG_ENTITYLIST.map((C, i) => (
      <Composition key={i} id={`IgEntityList${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
