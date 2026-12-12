import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_TARIFPUSATDATA} from './films/igcarousel/tarifpusatdata';

// Single entry for the IG carousel of RADAR Tarif elektrik berperingkat (1 Dis 2026): IgTarifpusatdata1 … IgTarifpusatdata6.
const Root: React.FC = () => (
  <>
    {IG_TARIFPUSATDATA.map((C, i) => (
      <Composition key={i} id={`IgTarifpusatdata${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
