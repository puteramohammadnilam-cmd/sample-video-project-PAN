import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {FollowCard} from '../../components/silent/Follow';
import {ASK, CREDITS, IDS, LAW, LineId, MENTAL, REG, SRC, VOICES} from './data';
import {HookScene} from './SceneHook';
import {BoardScene} from './SceneBoard';
import {AppsScene} from './SceneApps';
import {StackItem, StackScene} from './Stack';
import {rise} from '../pa/ui';

const D_ITEMS: StackItem[] = [
  {k: 'line', at: 0.1, text: REG.line1, size: 58, weight: 800, hot: ['2028', 'belum'], src: SRC.check, calc: true},
  {k: 'line', at: 2.8, text: REG.line2, size: 44, src: SRC.reg, rule: true},
  {k: 'line', at: 6.0, text: REG.line3, size: 44, hot: ['dimansuhkan.'], src: SRC.test, rule: true},
];
const L_ITEMS: StackItem[] = [
  {k: 'line', at: 0.1, text: LAW.line1, size: 64, weight: 800, hot: ['belum']},
  {k: 'line', at: 1.6, text: LAW.line2, size: 44, src: SRC.azamAct},
  {k: 'plate', at: 4.0, file: LAW.plate, ratio: LAW.ratio, label: LAW.plateSrc},
  {k: 'speaker', at: 5.2, file: LAW.photo, who: LAW.who, text: LAW.line3, src: SRC.wong, label: LAW.photoSrc, focus: '48% 28%', zoom: 2.0},
];
const E_ITEMS: StackItem[] = VOICES.cards.map((c, i) => ({k: 'speaker', at: 0.3 + i * 3.3, file: c.photo, who: c.who, text: c.text, src: c.src, label: c.credit}));
const M_ITEMS: StackItem[] = [
  {k: 'photo', at: 0.1, file: MENTAL.photo, h: 400, label: MENTAL.photoSrc, origin: '55% 35%'},
  {k: 'line', at: 0.8, text: MENTAL.line1, size: 42, weight: 700, src: SRC.pm},
  {k: 'line', at: 4.2, text: MENTAL.line2, size: 42, weight: 800, hot: ['belum'], src: SRC.check, calc: true},
  {k: 'line', at: 5.8, text: MENTAL.line3, size: 40, rule: true, src: SRC.pm2},
];
const Q_ITEMS: StackItem[] = [
  {k: 'line', at: 0.1, text: ASK.premise, size: 44, src: ASK.premiseSrc},
  {k: 'line', at: 2.4, text: ASK.line, size: 84, weight: 800, hot: ASK.hot},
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

/** Real pages (the FMT/Bernama report) blurred under a 0.82 scrim and drifting, so no frame is flat black. */
export const Backdrop: React.FC = () => {
  const {frame, fps, slots} = useBeat();
  const t = frame / fps;
  const at = {} as Record<LineId, number>;
  for (const id of IDS) {
    const s = slots.find((x) => x.id === id);
    if (!s) throw new Error(`tahun1 backdrop: no line "${id}"`);
    at[id] = s.start / fps;
  }
  return (
    <AbsoluteFill style={{background: '#050505'}}>
      <AbsoluteFill style={{overflow: 'hidden'}}>
        {['tahun1/fmt_24nov_full.png', 'tahun1/fmt_24nov_full.png'].map((f, i) => (
          <Img key={i} src={staticFile(f)} style={{position: 'absolute', left: -160 + i * 560 - t * 4, top: -260 + i * 380 - t * 3, width: 1000, height: 1481, transform: `rotate(${-4 + i * 7}deg) scale(${1.02 + 0.006 * t})`, filter: 'blur(10px) brightness(0.55)'}} />
        ))}
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'rgba(5,5,5,0.82)'}} />
      <AbsoluteFill>
        <HookScene t={t} a={at.H} b={at.B} />
        <BoardScene t={t} a={at.B} b={at.D} />
        <StackScene t={t} a={at.D} b={at.L} kicker={REG.kicker} items={D_ITEMS} />
        <StackScene t={t} a={at.L} b={at.N} kicker={LAW.kicker} items={L_ITEMS} />
        <AppsScene t={t} a={at.N} b={at.E} />
        <StackScene t={t} a={at.E} b={at.M} kicker={VOICES.kicker} items={E_ITEMS} />
        <StackScene t={t} a={at.M} b={at.Q} kicker={MENTAL.kicker} items={M_ITEMS} />
        <StackScene t={t} a={at.Q} b={at.CR} kicker="SOALAN" items={Q_ITEMS} top={420} />
        <Credits t={t} a={at.CR} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
