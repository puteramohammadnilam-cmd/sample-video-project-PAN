import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_TAHUN1} from './films/igcarousel/tahun1';

// Single entry for the IG carousel: IgTahun11 … IgTahun16.
const Root: React.FC = () => (
  <>
    {IG_TAHUN1.map((C, i) => (
      <Composition key={i} id={`IgTahun1${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
