import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_HELMI} from './films/igcarousel/helmi';

// Single entry for the IG carousel of RADAR Helmi (7 Dis 2026): IgHelmi1 … IgHelmi7.
const Root: React.FC = () => (
  <>
    {IG_HELMI.map((C, i) => (
      <Composition key={i} id={`IgHelmi${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
