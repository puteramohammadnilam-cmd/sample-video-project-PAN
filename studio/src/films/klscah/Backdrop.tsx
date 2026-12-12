import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {useBeat} from '../../lib/timeline';
import {prog} from '../../lib/motion';
import {BillScene, CloseScene, HallScene, HookScene, KnownScene, MinisterScene, QuestionsScene, TimelineScene} from './Scenes';

// FOKUS KLSCAH: the backdrop draws every beat over a dim, blurred, drifting plate of the hall. Each scene keys off the
// line starts and is fully gone before the next lands.
const IDS = ['H', 'B1', 'B2', 'B3', 'B4', 'B5', 'B6', 'Q', 'CR'] as const;
type Id = (typeof IDS)[number];

export const Backdrop: React.FC = () => {
  const {frame, fps, slots} = useBeat();
  const t = frame / fps;
  const at = {} as Record<Id, number>;
  for (const id of IDS) {
    const s = slots.find((x) => x.id === id);
    if (!s) throw new Error(`Klscah backdrop: no line "${id}"`);
    at[id] = s.start / fps;
  }
  const dim = prog(t, at.CR - 0.1, at.CR + 0.5);
  return (
    <AbsoluteFill style={{background: '#050505'}}>
      <AbsoluteFill style={{overflow: 'hidden'}}>
        <Img src={staticFile('fokus/klscah/hall2.jpg')} style={{position: 'absolute', left: -1300 + Math.sin(t * 0.12) * 40 - t * 7, top: 0, width: 3900, height: 1920, transformOrigin: '50% 40%', transform: `scale(${1.02 + t * 0.0012})`, filter: 'blur(8px) brightness(0.75)', opacity: 0.35}} />
        <AbsoluteFill style={{background: 'rgba(5,5,5,0.3)'}} />
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: 1 - dim}}>
        <HookScene t={t} a={at.H} b={at.B1} />
        <BillScene t={t} a={at.B1} b={at.B2} />
        <HallScene t={t} a={at.B2} b={at.B3} />
        <TimelineScene t={t} a={at.B3} b={at.B4} />
        <MinisterScene t={t} a={at.B4} b={at.B5} />
        <QuestionsScene t={t} a={at.B5} b={at.B6} />
        <KnownScene t={t} a={at.B6} b={at.Q} />
        <CloseScene t={t} a={at.Q} b={at.CR + 0.3} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
