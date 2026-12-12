import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {FollowCard} from '../../components/silent/Follow';
import {StackItem, StackScene} from '../tahun1/Stack';
import {rise} from '../pa/ui';
import {ACT, ASK, CLAIM, CREDITS, IDS, LineId, SRC} from './data';
import {HookScene} from './SceneHook';
import {FileScene} from './SceneFile';
import {NumScene} from './SceneNum';

const C_ITEMS: StackItem[] = [
  {k: 'plate', at: 0.1, file: CLAIM.head.file, ratio: CLAIM.head.ratio, label: CLAIM.head.label},
  {k: 'line', at: 1.0, text: CLAIM.line1, size: 46, weight: 700, hot: ['Threads,', 'WhatsApp.'], src: SRC.kosmo},
  {k: 'plate', at: 3.4, file: CLAIM.claim.file, ratio: CLAIM.claim.ratio, label: CLAIM.claim.label},
  {k: 'line', at: 4.4, text: CLAIM.why, size: 44, weight: 700, hot: ['tiada', 'simpanan', 'lain.'], src: SRC.kosmo, rule: true},
  {k: 'line', at: 8.0, text: CLAIM.line2, size: 54, weight: 800, hot: ['tidak'], src: SRC.check, calc: true},
];
const A_ITEMS: StackItem[] = ACT.steps.map((s, i) => ({k: 'line', at: 0.4 + i * 2.6, text: `${i + 1}. ${s}`, size: 46, weight: 800, ...(i === ACT.steps.length - 1 ? {src: ACT.note, calc: true} : {})}));
const Q_ITEMS: StackItem[] = [
  {k: 'line', at: 0.1, text: ASK.premise, size: 44, src: ASK.premiseSrc, calc: true},
  {k: 'line', at: 2.6, text: ASK.line, size: 78, weight: 800, hot: ASK.hot},
];

const Credits: React.FC<{t: number; a: number}> = ({t, a}) => {
  if (t < a) return null;
  return (
    <div style={{position: 'absolute', left: 72, top: 330, width: W - 144, display: 'flex', flexDirection: 'column', gap: 18, opacity: rise(t, a, 0.4)}}>
      <div style={{fontFamily: MONO, fontWeight: 400, fontSize: 28, lineHeight: 1.5, letterSpacing: 0.5, color: C.ink}}>{CREDITS}</div>
      <FollowCard t={t - a} />
    </div>
  );
};

/** The real Kosmo page blurred under a 0.82 scrim and drifting, so no frame is flat black. */
export const Backdrop: React.FC = () => {
  const {frame, fps, slots} = useBeat();
  const t = frame / fps;
  const at = {} as Record<LineId, number>;
  for (const id of IDS) {
    const s = slots.find((x) => x.id === id);
    if (!s) throw new Error(`akaun3 backdrop: no line "${id}"`);
    at[id] = s.start / fps;
  }
  return (
    <AbsoluteFill style={{background: '#050505'}}>
      <AbsoluteFill style={{overflow: 'hidden'}}>
        {[0, 1].map((i) => (
          <Img key={i} src={staticFile('akaun3/_kosmo_raw.png')} style={{position: 'absolute', left: -160 + i * 560 - t * 4, top: -400 + i * 300 - t * 3, width: 1000, height: 4615, transform: `rotate(${-4 + i * 7}deg) scale(${1.02 + 0.006 * t})`, filter: 'blur(10px) brightness(0.5)'}} />
        ))}
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'rgba(5,5,5,0.84)'}} />
      <AbsoluteFill>
        <HookScene t={t} a={at.H} b={at.C} />
        <StackScene t={t} a={at.C} b={at.F} kicker={CLAIM.kicker} items={C_ITEMS} />
        <FileScene t={t} a={at.F} b={at.N} />
        <NumScene t={t} a={at.N} b={at.A} />
        <StackScene t={t} a={at.A} b={at.Q} kicker={ACT.kicker} items={A_ITEMS} top={400} />
        <StackScene t={t} a={at.Q} b={at.CR} kicker="SOALAN" items={Q_ITEMS} top={420} />
        <Credits t={t} a={at.CR} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
