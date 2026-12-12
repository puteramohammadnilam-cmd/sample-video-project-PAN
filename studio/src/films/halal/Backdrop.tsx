import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useBeat} from '../../lib/timeline';
import {prog} from '../../lib/motion';
import {Plate} from './Plate';
import {CloseScene, HookScene, Q1Scene, Q2Scene, Q3Scene, Q4Scene, Q5Scene, Q6Scene} from './Scenes';

// FOKUS Halal: the backdrop draws every beat. The two law pages sit behind everything as a dim drifting plate;
// every scene keys off the line starts and is fully gone before the next lands.
const IDS = ['H', 'Q1', 'Q2', 'Q3', 'Q4', 'Q5', 'Q6a', 'Q6b', 'Q6c', 'Q', 'CR'] as const;
type Id = (typeof IDS)[number];

export const Backdrop: React.FC = () => {
  const {frame, fps, slots} = useBeat();
  const t = frame / fps;
  const at = {} as Record<Id, number>;
  for (const id of IDS) {
    const s = slots.find((x) => x.id === id);
    if (!s) throw new Error(`Halal backdrop: no line "${id}"`);
    at[id] = s.start / fps;
  }
  const dim = prog(t, at.CR - 0.1, at.CR + 0.5);
  return (
    <AbsoluteFill style={{background: '#050505'}}>
      <Plate t={t} />
      <AbsoluteFill style={{opacity: 1 - dim}}>
        <HookScene t={t} a={at.H} b={at.Q1} />
        <Q1Scene t={t} a={at.Q1} b={at.Q2} />
        <Q2Scene t={t} a={at.Q2} b={at.Q3} />
        <Q3Scene t={t} a={at.Q3} b={at.Q4} />
        <Q4Scene t={t} a={at.Q4} b={at.Q5} split={7.0} />
        <Q5Scene t={t} a={at.Q5} b={at['Q6a']} />
        <Q6Scene t={t} a={at.Q6a} b={at.Q6b} c={at.Q6c} d={at.Q} fps={fps} />
        <CloseScene t={t} a={at.Q} b={at.CR + 0.3} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
