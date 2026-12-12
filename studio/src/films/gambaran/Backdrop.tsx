import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {useBeat} from '../../lib/timeline';
import {prog} from '../../lib/motion';
import {IDS, LineId, PLATES} from './data';
import {HookScene} from './SceneHook';
import {BalanceScene} from './SceneBalance';
import {EstimateScene} from './SceneEstimate';
import {DevScene} from './SceneDev';
import {TerasScene} from './SceneTeras';
import {EconScene} from './SceneEcon';
import {CloseScene} from './SceneClose';

/** Blurred plate under a scrim, drifting about 1 percent a second, so no frame is a flat black screen. PLATES: [{src, from: LineId}] in order. */
const Plate: React.FC<{src: string; o: number; t: number; t0: number}> = ({src, o, t, t0}) =>
  o <= 0 ? null : (
    <AbsoluteFill style={{opacity: o, overflow: 'hidden'}}>
      <Img src={staticFile(src)} style={{position: 'absolute', left: -60 - (t - t0) * 6, top: -60, width: 1200, height: 2040, objectFit: 'cover', transform: `scale(${1.04 + 0.01 * (t - t0)})`, filter: 'blur(8px) brightness(0.7) saturate(0.85)'}} />
    </AbsoluteFill>
  );

export const Backdrop: React.FC = () => {
  const {frame, fps, slots} = useBeat();
  const t = frame / fps;
  const at = {} as Record<LineId, number>;
  for (const id of IDS) {
    const s = slots.find((x) => x.id === id);
    if (!s) throw new Error(`gambaran backdrop: no line "${id}"`);
    at[id] = s.start / fps;
  }
  const dim = prog(t, at.CR - 0.1, at.CR + 0.5);
  const ops = PLATES.map((p, i) => {
    const inK = i === 0 ? 1 : prog(t, at[p.from] - 0.4, at[p.from] + 0.4);
    const next = PLATES[i + 1];
    const outK = next ? prog(t, at[next.from] - 0.4, at[next.from] + 0.4) : 0;
    return inK * (1 - outK);
  });
  return (
    <AbsoluteFill style={{background: '#050505'}}>
      {PLATES.map((p, i) => <Plate key={p.src} src={p.src} o={ops[i]} t={t} t0={i === 0 ? 0 : at[p.from]} />)}
      <AbsoluteFill style={{background: 'rgba(5,5,5,0.78)'}} />
      <AbsoluteFill style={{opacity: 1 - dim}}>
        <HookScene t={t} a={at.H} b={at.IM} />
        <BalanceScene t={t} a={at.IM} b={at.AN} />
        <EstimateScene t={t} a={at.AN} b={at.PB} />
        <DevScene t={t} a={at.PB} b={at.TR} />
        <TerasScene t={t} a={at.TR} b={at.EK} />
        <EconScene t={t} a={at.EK} b={at.Q} />
        <CloseScene t={t} a={at.Q} b={at.CR + 0.3} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
