import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {IG} from './films/igcarousel/kit';
import {DUR, IG_KEMDANTAI} from './films/igcarousel/kemdantai';

// Single entry for the IG carousel of RADAR Kem Pantai Dantai (9 Dis 2026): IgKemdantai1 … IgKemdantai6.
const Root: React.FC = () => (
  <>
    {IG_KEMDANTAI.map((C, i) => (
      <Composition key={i} id={`IgKemdantai${i + 1}`} component={C} durationInFrames={DUR[i] * IG.fps} fps={IG.fps} width={IG.w} height={IG.h} />
    ))}
  </>
);
registerRoot(Root);
