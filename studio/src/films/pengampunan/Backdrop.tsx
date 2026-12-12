import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {useBeat} from '../../lib/timeline';
import {prog} from '../../lib/motion';
import {BoardScene, CloseScene, HansardScene, HookScene, LawScene, OutletsScene, RailScene, ReactScene, WhoScene} from './Scenes';

const IDS = ['H', 'B1', 'B2', 'B3', 'B4', 'B5', 'B6', 'B7', 'Q', 'CR'] as const;
type Id = (typeof IDS)[number];

/** A blurred real photo under a ~0.75 scrim, drifting about 1 percent a second. Never a flat black screen. */
const Plate: React.FC<{src: string; o: number; t: number; t0: number; flip?: boolean; origin: string}> = ({src, o, t, t0, flip, origin}) =>
  o <= 0 ? null : (
    <AbsoluteFill style={{opacity: o, overflow: 'hidden'}}>
      <Img src={staticFile(src)} style={{position: 'absolute', left: -440 + (flip ? 1 : -1) * (t - t0) * 9, top: -60, width: 1960, height: 1980, objectFit: 'cover', transformOrigin: origin, transform: `scale(${1.06 + 0.01 * (t - t0)})`, filter: 'blur(7px) brightness(0.75) saturate(0.85)'}} />
    </AbsoluteFill>
  );

export const Backdrop: React.FC = () => {
  const {frame, fps, slots} = useBeat();
  const t = frame / fps;
  const at = {} as Record<Id, number>;
  for (const id of IDS) {
    const s = slots.find((x) => x.id === id);
    if (!s) throw new Error(`Pengampunan backdrop: no line "${id}"`);
    at[id] = s.start / fps;
  }
  const dim = prog(t, at.CR - 0.1, at.CR + 0.5);
  const toP = prog(t, at.B3 - 0.4, at.B3 + 0.4); // Najib plate to Parlimen plate
  const toN = prog(t, at.B7 - 0.4, at.B7 + 0.4); // back to Najib
  const pO = toP * (1 - toN);
  const nO = 1 - toP + toN;
  return (
    <AbsoluteFill style={{background: '#050505'}}>
      <Plate src="pengampunan/najib.jpg" o={Math.min(1, nO)} t={t} t0={0} origin="55% 40%" />
      <Plate src="pengampunan/parlimen.jpg" o={pO} t={t} t0={at.B3} flip origin="50% 30%" />
      <AbsoluteFill style={{background: 'rgba(5,5,5,0.76)'}} />
      <AbsoluteFill style={{opacity: 1 - dim}}>
        <HookScene t={t} a={at.H} b={at.B1} />
        <WhoScene t={t} a={at.B1} b={at.B2} />
        <OutletsScene t={t} a={at.B2} b={at.B3} />
        <HansardScene t={t} a={at.B3} b={at.B4} />
        <RailScene t={t} a={at.B4} b={at.B5} />
        <LawScene t={t} a={at.B5} b={at.B6} />
        <ReactScene t={t} a={at.B6} b={at.B7} />
        <BoardScene t={t} a={at.B7} b={at.Q} />
        <CloseScene t={t} a={at.Q} b={at.CR + 0.3} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
