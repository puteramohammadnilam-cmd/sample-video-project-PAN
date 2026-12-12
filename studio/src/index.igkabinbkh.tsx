import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_KABINBKH} from './films/igcarousel/kabinbkh';

// Single entry for the IG carousel of RADAR kabin Bukit Kayu Hitam (9 Dis 2026): IgKabinBkh1 … IgKabinBkh7.
const Root: React.FC = () => (
  <>
    {IG_KABINBKH.map((C, i) => (
      <Composition key={i} id={`IgKabinBkh${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
