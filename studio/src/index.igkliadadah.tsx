import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_KLIADADAH} from './films/igcarousel/kliadadah';

// Single entry for the IG carousel of RADAR 16 kes seludup dadah di KLIA (26 Nov 2026): IgKliadadah1 … IgKliadadah7.
const Root: React.FC = () => (
  <>
    {IG_KLIADADAH.map((C, i) => (
      <Composition key={i} id={`IgKliadadah${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
