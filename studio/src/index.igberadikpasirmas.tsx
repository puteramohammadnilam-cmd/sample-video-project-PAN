import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_BERADIKPASIRMAS} from './films/igcarousel/beradikpasirmas';

// Single entry for the IG carousel of RADAR Dua beradik maut, Pasir Mas (27 Nov 2026): IgBeradikpasirmas1 to IgBeradikpasirmas6.
const Root: React.FC = () => (
  <>
    {IG_BERADIKPASIRMAS.map((C, i) => (
      <Composition key={i} id={`IgBeradikpasirmas${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
