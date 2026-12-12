import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_REKODJENAYAH} from './films/igcarousel/rekodjenayah';

// Single entry for the IG carousel of RADAR Rekod jenayah boleh luput (1 Dis 2026): IgRekodjenayah1 … IgRekodjenayah7.
const Root: React.FC = () => (
  <>
    {IG_REKODJENAYAH.map((C, i) => (
      <Composition key={i} id={`IgRekodjenayah${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
