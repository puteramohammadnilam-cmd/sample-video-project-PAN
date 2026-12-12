import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_GSTZAHID} from './films/igcarousel/gstzahid';

// Single entry for the IG carousel of RADAR Zahid GST FOKUS (23 Nov 2026): IgGstZahid1 … IgGstZahidN.
const Root: React.FC = () => (
  <>
    {IG_GSTZAHID.map((C, i) => (
      <Composition key={i} id={`IgGstZahid${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
