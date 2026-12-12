import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useBeat} from '../../lib/timeline';
import {prog} from '../../lib/motion';
import {BgGrid} from '../../components/fx';
import {Headline} from '../tambang/Panels';
import {AZNAN, BASICS, CARD, EXAMPLE, HOOK, MONEY, WAIVE} from './data';
import {AznanScene, BasicsScene, CardScene, CardTrack, HookScene, MoneyScene, QuestionScene, WaiveScene, env} from './Scenes';
import {HospitalStage} from './Hospital3D';

// FOKUS MediAsas: the backdrop draws every beat (headline at the top, one scene below). Everything keys off the line
// starts; one scene leaves before the next lands. The 3D take (P1, P2) mounts only inside its own window.

const IDS = ['H', 'A', 'K', 'C', 'P1', 'P2', 'W', 'R', 'Q', 'CR'] as const;
type Id = (typeof IDS)[number];

const HEADS: Partial<Record<Id, string>> = {
  H: HOOK.headline,
  A: BASICS.headline,
  K: MONEY.headline,
  C: CARD.headline,
  P1: EXAMPLE.panel.headline,
  P2: EXAMPLE.other.headline,
  W: WAIVE.headline,
  R: AZNAN.headline,
};

export const Backdrop: React.FC = () => {
  const {frame, fps, slots} = useBeat();
  const t = frame / fps;
  const at = {} as Record<Id, number>;
  for (const id of IDS) {
    const s = slots.find((x) => x.id === id);
    if (!s) throw new Error(`MediAsas backdrop: no line "${id}"`);
    at[id] = s.start / fps;
  }
  const end = (id: Id): number => at[IDS[IDS.indexOf(id) + 1]] ?? at.CR + 7;
  const dim = prog(t, at.CR - 0.1, at.CR + 0.5);

  return (
    <AbsoluteFill style={{opacity: 1 - dim}}>
      <BgGrid step={120} color="#10100f" panX={-t * 6} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 45% at 30% 58%, rgba(255,176,0,0.07), rgba(5,5,5,0) 70%)'}} />

      {IDS.filter((id) => HEADS[id]).map((id) => {
        const o = id === 'H' ? 1 - prog(t, end(id) - 0.3, end(id)) : env(t, at[id], end(id), 0.45, 0.3);
        if (o <= 0 || t < at[id]) return null;
        const text = HEADS[id] as string;
        return <Headline key={id} text={text} k={prog(t, at[id] + 0.1, at[id] + 0.1 + text.split(' ').length / 9)} o={o} y={(1 - o) * -16} />;
      })}

      <HookScene t={t} a={at.H} b={at.A} />
      <BasicsScene t={t} a={at.A} b={at.K} />
      <MoneyScene t={t} a={at.K} b={at.C} />
      <CardTrack t={t} h={at.H} a={at.A} c={at.C} />
      <CardScene t={t} a={at.C} b={at.P1} />
      <HospitalStage />
      <WaiveScene t={t} a={at.W} b={at.R} />
      <AznanScene t={t} a={at.R} b={at.Q} />
      <QuestionScene t={t} a={at.Q} b={at.CR + 0.3} />
    </AbsoluteFill>
  );
};
