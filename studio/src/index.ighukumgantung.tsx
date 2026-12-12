import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_HUKUMGANTUNG} from './films/igcarousel/hukumgantung';

// Single entry for the IG carousel of RADAR 72 tahun penjara diganti hukuman mati (1 Dis 2026): IgHukumgantung1 … IgHukumgantung5.
const Root: React.FC = () => (
  <>
    {IG_HUKUMGANTUNG.map((C, i) => (
      <Composition key={i} id={`IgHukumgantung${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
