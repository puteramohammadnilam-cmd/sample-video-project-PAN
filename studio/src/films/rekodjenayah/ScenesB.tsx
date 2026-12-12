import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {drift} from '../../lib/motion';
import {FollowCard} from '../../components/silent/Follow';
import {AGAIN, ASK, CREDITS, DISCLOSE, EXAMPLE, SRC, STATUS} from './data';
import {Cite} from '../pelajarmotor/Parts';
import {Drawer, againState, exampleState} from './Drawer';
import {Kicker, Reveal, Say, env, rise, wordsK} from '../pa/ui';

// Example card, disclosure, revival, status, question, credits.
type SceneProps = {t: number; a: number; b: number};
const live = (t: number, a: number, b: number): boolean => t >= a - 0.4 && t <= b + 0.3;

export const ExampleScene: React.FC<SceneProps> = ({t, a, b}) => {
  if (!live(t, a, b)) return null;
  const lt = t - a;
  const o = env(t, a, b);
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <div style={{opacity: o}}><Kicker text={EXAMPLE.kicker} t={t} s={a} /></div>
      <Drawer {...exampleState(lt, o)} />
      <div style={{opacity: o}}>
        <Say text={EXAMPLE.line1} top={1040} k={wordsK(lt, 5.4, EXAMPLE.line1, 3.4)} size={42} weight={800} />
        <Say text={EXAMPLE.line2} top={1160} k={wordsK(lt, 7.6, EXAMPLE.line2, 3.4)} size={42} weight={800} hot={['tidak', 'dipadam.']} />
        <Cite text={SRC.s13b} top={1290} o={rise(t, a + 6.0)} />
      </div>
    </div>
  );
};

export const DiscloseScene: React.FC<SceneProps> = ({t, a, b}) => {
  if (!live(t, a, b)) return null;
  const lt = t - a;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: env(t, a, b)}}>
      <Kicker text={DISCLOSE.kicker} t={t} s={a} />
      <Say text={DISCLOSE.lead} top={330} k={wordsK(lt, 0.2, DISCLOSE.lead, 3.4)} size={50} weight={800} hot={['tidak', 'kecuali:']} />
      {DISCLOSE.items.map((it, i) => {
        const s = 3.6 + i * 1.9;
        const top = 590 + i * 160;
        const k = rise(t, a + s, 0.4);
        return (
          <React.Fragment key={it}>
            <div style={{position: 'absolute', left: 64, top, width: 64, height: 64, opacity: k, border: `3px solid ${BRAND.accent}`, boxSizing: 'border-box', textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 38, lineHeight: '58px', color: BRAND.accent}}>{i + 1}</div>
            <div style={{position: 'absolute', left: 160, top: top + 4, width: 754}}>
              <Reveal text={it} k={wordsK(lt, s, it, 3.4)} style={{fontFamily: SANS, fontWeight: 700, fontSize: 40, lineHeight: '50px', letterSpacing: -0.6, color: C.ink}} />
            </div>
          </React.Fragment>
        );
      })}
      <Cite text={SRC.s13b3} top={1090} o={rise(t, a + 1.4)} />
    </div>
  );
};

export const AgainScene: React.FC<SceneProps> = ({t, a, b}) => {
  if (!live(t, a, b)) return null;
  const lt = t - a;
  const o = env(t, a, b);
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <div style={{opacity: o}}><Kicker text={AGAIN.kicker} t={t} s={a} /></div>
      <Drawer {...againState(lt, o)} />
      <div style={{opacity: o}}>
        <Say text={AGAIN.line1} top={1040} k={wordsK(lt, 3.0, AGAIN.line1, 3.6)} size={42} weight={800} hot={['hidup', 'semula.']} />
        <Say text={AGAIN.line2} top={1170} k={wordsK(lt, 5.6, AGAIN.line2, 3.4)} size={36} weight={700} />
        <Cite text={SRC.s13c} top={1290} o={rise(t, a + 3.4)} />
      </div>
    </div>
  );
};

export const StatusScene: React.FC<SceneProps> = ({t, a, b}) => {
  if (!live(t, a, b)) return null;
  const lt = t - a;
  const pk = rise(t, a + 0.3, 0.5);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: env(t, a, b)}}>
      <Kicker text={STATUS.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: 64, top: 330, width: 850, height: 190, display: 'flex', gap: 26, alignItems: 'center', opacity: pk, transform: `translateY(${(1 - pk) * 20}px)`}}>
        <div style={{width: 170, height: 190, overflow: 'hidden', border: `2px solid ${C.line}`}}>
          <Img src={staticFile(STATUS.photo)} style={{width: 285, height: 190, objectFit: 'cover', marginLeft: -50, transform: `scale(${1.25 + 0.004 * lt})`, transformOrigin: '30% 35%'}} />
        </div>
        <div style={{flex: 1, whiteSpace: 'pre-line', fontFamily: MONO, fontWeight: 500, fontSize: 28, lineHeight: '40px', letterSpacing: 2, color: C.ink}}>{STATUS.who}</div>
      </div>
      <div style={{position: 'absolute', left: 64, top: 560, width: 850, opacity: rise(t, a + 0.8), fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: C.mid}}>{STATUS.quoteLabel}</div>
      <Say text={STATUS.quote} top={606} k={wordsK(lt, 0.9, STATUS.quote, 3.4)} size={44} weight={700} />
      <Cite text={SRC.rtm} top={790} o={rise(t, a + 2.2)} />
      <Say text={STATUS.line1} top={880} k={wordsK(lt, 5.2, STATUS.line1, 3.4)} size={44} weight={800} hot={['Warta.']} />
      <Say text={STATUS.line2} top={1010} k={wordsK(lt, 8.0, STATUS.line2, 3.4)} size={40} weight={700} />
      <Cite text={SRC.cl6} top={1140} o={rise(t, a + 5.6)} />
      <div style={{position: 'absolute', left: 64, top: 1196, opacity: rise(t, a + 1.0), fontFamily: MONO, fontSize: 20, letterSpacing: 1.2, color: C.mid}}>FOTO: THE STAR</div>
    </div>
  );
};

export const CloseScene: React.FC<SceneProps> = ({t, a, b}) => {
  if (!live(t, a, b)) return null;
  const lt = t - a;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: env(t, a, b), transform: drift(t)}}>
      <Kicker text="SOALAN" t={t} s={a} />
      <Say text={ASK.premise} top={470} k={wordsK(lt, 0.1, ASK.premise, 4.5)} size={48} weight={800} />
      <Cite text={ASK.premiseSrc} top={610} o={rise(t, a + 0.4)} />
      <Say text={ASK.line} top={800} k={wordsK(lt, 1.8, ASK.line, 3.0)} size={84} weight={800} hot={ASK.hot} />
    </div>
  );
};

export const CreditsScene: React.FC<{t: number; a: number}> = ({t, a}) => {
  if (t < a) return null;
  return (
    <div style={{position: 'absolute', left: 72, top: 330, width: W - 144, display: 'flex', flexDirection: 'column', gap: 18, opacity: rise(t, a, 0.4)}}>
      <div style={{fontFamily: MONO, fontWeight: 400, fontSize: 28, lineHeight: 1.5, letterSpacing: 0.5, color: C.ink}}>{CREDITS}</div>
      <FollowCard t={t - a} />
    </div>
  );
};
