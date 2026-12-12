import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_IMPORTMURAH} from './films/igcarousel/importmurah';

// Single entry for the IG carousel of RADAR Produk import murah (26 Nov 2026): IgImportmurah1 … IgImportmurah7.
const Root: React.FC = () => (
  <>
    {IG_IMPORTMURAH.map((C, i) => (
      <Composition key={i} id={`IgImportmurah${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
