import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, drift, prog} from '../../lib/motion';
import {Kicker, Reveal, env, rise, wordsK} from '../pa/ui';
import {FILE, FILE_T, Tab} from './data';

// Hero, NEW family "loan file: tabs out of a folder". Each official check rises out of the folder pocket as a paper
// divider with its source printed on it; the Akaun 3 question is the dashed, empty divider (no official source).
const PAPER = '#EFEBE0';
const INK = '#151513';
const X = 80;
const W = 820;
const POCKET = {top: 1350, h: 210};
const HEAD_H = 52;
const BODY = 38;
const BODY_LH = 48;
const charsPerLine = Math.floor((1720 / BODY) * ((W - 56) / 850));
const cardH = (tab: Tab): number => HEAD_H + Math.ceil(tab.body.length / charsPerLine) * BODY_LH + 92;
const SLOT_GAP = 22;
const SLOT0 = 500;
const slots = FILE.tabs.reduce<number[]>((acc, tab, i) => [...acc, i === 0 ? SLOT0 : acc[i - 1] + cardH(FILE.tabs[i - 1]) + SLOT_GAP], []);

const Card: React.FC<{tab: Tab; i: number; lt: number}> = ({tab, i, lt}) => {
  const s = FILE_T.tab0 + i * FILE_T.tabGap;
  const k = ARRIVE(prog(lt, s, s + 0.7));
  if (k <= 0) return null;
  const top = slots[i] + (1 - k) * (POCKET.top + 40 - slots[i]);
  const h = cardH(tab);
  const settled = prog(lt, s + FILE_T.tabGap, s + FILE_T.tabGap + 0.5);
  const dashed = tab.dashed === true;
  return (
    <div style={{position: 'absolute', left: X, top, width: W, height: h, opacity: 1 - 0.25 * settled, background: dashed ? 'rgba(5,5,5,0.9)' : PAPER, border: dashed ? `4px dashed ${BRAND.accent}` : 'none', boxSizing: 'border-box', boxShadow: dashed ? undefined : '0 22px 44px rgba(0,0,0,0.55)', transform: `rotate(${(i - 1) * 0.6 * (1 - k)}deg)`}}>
      <div style={{position: 'absolute', left: 24, top: -2, height: HEAD_H - 8, padding: '8px 18px 0', background: dashed ? 'transparent' : '#D9CFB8', fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2, color: dashed ? BRAND.accent : INK}}>{tab.head}</div>
      <div style={{position: 'absolute', left: 28, top: HEAD_H + 14, width: W - 56}}>
        <Reveal text={tab.body} k={wordsK(lt, s + 0.5, tab.body, 3.4)} hot={dashed ? tab.hot : []} style={{fontFamily: SANS, fontWeight: 700, fontSize: BODY, lineHeight: `${BODY_LH}px`, letterSpacing: -0.6, color: dashed ? C.ink : INK}} />
      </div>
      <div style={{position: 'absolute', left: 28, bottom: 16, opacity: rise(lt, s + 1.0), fontFamily: MONO, fontWeight: 500, fontSize: 21, letterSpacing: 1, color: dashed ? C.mid : '#5B574E', border: dashed ? `1px dashed ${C.mid}` : undefined, padding: dashed ? '2px 8px' : 0}}>{tab.src}</div>
    </div>
  );
};

export const FileScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const lt = t - a;
  const fk = rise(t, a + FILE_T.folder, 0.6);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: env(t, a, b), transform: drift(t)}}>
      <Kicker text={FILE.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: 64, top: 318, width: 850}}>
        <Reveal text={FILE.title} k={wordsK(lt, FILE_T.title, FILE.title, 4)} hot={['memang']} style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, lineHeight: '74px', letterSpacing: -1.8, color: C.ink}} />
      </div>
      {/* folder back */}
      <div style={{position: 'absolute', left: 52, top: 470 + (1 - fk) * 40, width: 876, height: POCKET.top + POCKET.h - 470, background: '#2A2620', border: '2px solid #3B352B', opacity: fk * 0.9}} />
      {FILE.tabs.map((tab, i) => (
        <Card key={tab.head} tab={tab} i={i} lt={lt} />
      ))}
      {/* folder pocket front, above the cards so they rise out of it */}
      <div style={{position: 'absolute', left: 52, top: POCKET.top + (1 - fk) * 40, width: 876, height: POCKET.h, background: 'linear-gradient(180deg, #B89A62, #9C8050)', opacity: fk, boxShadow: '0 -10px 30px rgba(0,0,0,0.45)'}}>
        <div style={{position: 'absolute', left: 30, top: 40, fontFamily: MONO, fontWeight: 700, fontSize: 30, letterSpacing: 3, color: '#1E1A12'}}>{FILE.folder}</div>
        <div style={{position: 'absolute', left: 30, top: 96, fontFamily: MONO, fontWeight: 700, fontSize: 20, letterSpacing: 2, color: '#E9E3D3', background: '#1E1A12', padding: '2px 10px'}}>ILUSTRASI</div>
      </div>
    </div>
  );
};

/** Bottom edge of the last card, for stills checks (must stay above the pocket). */
export const fileCardsBottom = (): number => slots[slots.length - 1] + cardH(FILE.tabs[FILE.tabs.length - 1]);
