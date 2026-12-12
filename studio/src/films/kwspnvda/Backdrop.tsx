import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useBeat} from '../../lib/timeline';
import {prog} from '../../lib/motion';
import {BgGrid} from '../../components/fx';
import {Headline} from '../tambang/Panels';
import {COMPARE, HISTORY, HOOK, MARKET, MP, NEXT, PROBE, SCALE, VALUE} from './data';
import {CompareScene, HistoryScene, HookScene, MarketScene, MpScene, NextScene, ProbeScene, QuestionScene, ScaleScene, ValueScene, env} from './Scenes';

// FOKUS "KWSP dan Nvidia" v3: the backdrop draws every beat (headline at the top, one scene below).
// Everything keys off the line starts; one scene leaves before the next lands.

const IDS = ['H', 'D', 'C', 'S', 'X', 'V', 'U', 'N', 'M', 'Q', 'CR'] as const;
type Id = (typeof IDS)[number];

const HEADS: Partial<Record<Id, string>> = {
  H: HOOK.headline,
  D: HISTORY.headline,
  C: COMPARE.headline,
  S: SCALE.headline,
  X: MARKET.headline,
  V: VALUE.headline,
  U: PROBE.headline,
  N: NEXT.headline,
  M: MP.headline,
};

export const Backdrop: React.FC = () => {
  const {frame, fps, slots} = useBeat();
  const t = frame / fps;
  const at = {} as Record<Id, number>;
  for (const id of IDS) {
    const s = slots.find((x) => x.id === id);
    if (!s) throw new Error(`KWSP Nvidia backdrop: no line "${id}"`);
    at[id] = s.start / fps;
  }
  const end = (id: Id): number => at[IDS[IDS.indexOf(id) + 1]] ?? at.CR + 8;
  const dim = prog(t, at.CR - 0.1, at.CR + 0.5);

  return (
    <AbsoluteFill style={{opacity: 1 - dim}}>
      <BgGrid step={120} color="#10100f" panX={-t * 6} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 45% at 30% 58%, rgba(255,176,0,0.07), rgba(5,5,5,0) 70%)'}} />

      {IDS.filter((id) => HEADS[id]).map((id) => {
        const o = env(t, at[id], end(id), 0.45, 0.3);
        if (o <= 0) return null;
        const text = HEADS[id] as string;
        return <Headline key={id} text={text} k={prog(t, at[id] + 0.1, at[id] + 0.1 + text.split(' ').length / 9)} o={o} y={(1 - o) * -16} />;
      })}

      <HookScene t={t} a={at.H} b={at.D} />
      <HistoryScene t={t} a={at.D} b={at.C} />
      <CompareScene t={t} a={at.C} b={at.S} />
      <ScaleScene t={t} a={at.S} b={at.X} />
      <MarketScene t={t} a={at.X} b={at.V} />
      <ValueScene t={t} a={at.V} b={at.U} />
      <ProbeScene t={t} a={at.U} b={at.N} />
      <NextScene t={t} a={at.N} b={at.M} />
      <MpScene t={t} a={at.M} b={at.Q} />
      <QuestionScene t={t} a={at.Q} b={at.CR + 0.3} />
    </AbsoluteFill>
  );
};
