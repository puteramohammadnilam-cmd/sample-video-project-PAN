import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, drift, prog} from '../../lib/motion';
import {SPM} from './data';
import {Kicker, Say, Src, env, rise, wordsK} from './ui';
import {ItemCard} from './Rail';

// SP: exam desk from above. An OMR answer sheet fills in bubble by bubble; lunch box, stationery kit and tuition book land
// on the desk one after another, each with its SPM.items card.
const T = {line: 0.3, land: [2.2, 3.8, 5.4]};
const ROWS = [706, 934, 1162];
const ROW_H = 208;
const CARD_L = 500;

const Sheet: React.FC<{lt: number}> = ({lt}) => {
  const n = 12;
  return (
    <div style={{position: 'absolute', left: 84, top: 716, width: 250, height: 650, background: '#e9e3d1', transform: 'rotate(-2deg)', boxShadow: '0 24px 40px rgba(0,0,0,0.6)', padding: '24px 20px', boxSizing: 'border-box'}}>
      <div style={{height: 10, width: '55%', background: '#2b2823', marginBottom: 22}} />
      {Array.from({length: n}).map((_, i) => {
        const filled = Math.floor(prog(lt, 0.4, 6.8) * n) > i;
        const pick = (i * 5 + 2) % 4;
        return (
          <div key={i} style={{display: 'flex', gap: 14, marginBottom: 14, alignItems: 'center'}}>
            <div style={{width: 18, height: 6, background: 'rgba(43,40,35,0.35)'}} />
            {[0, 1, 2, 3].map((j) => (
              <div key={j} style={{width: 28, height: 28, borderRadius: '50%', boxSizing: 'border-box', border: '3px solid #2b2823', background: filled && j === pick ? '#2b2823' : 'transparent'}} />
            ))}
          </div>
        );
      })}
    </div>
  );
};

const Lunch: React.FC = () => (
  <svg width={160} height={150} viewBox="0 0 160 150">
    <rect x={10} y={40} width={140} height={90} rx={14} fill="#3f8fb6" stroke="#0b2b3d" strokeWidth={4} />
    <rect x={6} y={26} width={148} height={30} rx={10} fill="#5fb0d6" stroke="#0b2b3d" strokeWidth={4} />
    <rect x={64} y={70} width={32} height={18} rx={5} fill="#0b2b3d" />
    <path d="M30 100 L130 100" stroke="#0b2b3d" strokeWidth={4} strokeLinecap="round" />
  </svg>
);
const Kit: React.FC = () => (
  <svg width={160} height={150} viewBox="0 0 160 150">
    <rect x={8} y={50} width={144} height={62} rx={30} fill="#233a63" stroke="#0a1426" strokeWidth={4} />
    <path d="M24 82 L136 82" stroke="#9bb7e0" strokeWidth={4} strokeLinecap="round" />
    <path d="M30 40 L120 18 L124 30 L34 52 Z" fill="#f2c335" stroke="#6b4e00" strokeWidth={3} />
    <path d="M120 18 L142 14 L124 30 Z" fill="#d9a07a" stroke="#6b4e00" strokeWidth={3} />
  </svg>
);
const Book: React.FC = () => (
  <svg width={160} height={150} viewBox="0 0 160 150">
    <rect x={30} y={8} width={104} height={134} rx={6} fill="#b8483a" stroke="#3b130e" strokeWidth={4} />
    <rect x={30} y={8} width={16} height={134} fill="#7d2a20" />
    <rect x={58} y={30} width={60} height={8} fill="#f1d9a0" />
    <rect x={58} y={48} width={44} height={8} fill="#f1d9a0" />
  </svg>
);
const ICONS = [Lunch, Kit, Book];

export const SpmScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const lt = t - a;
  const o = env(t, a, b);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, transform: drift(t)}}>
      <Kicker text={SPM.kicker} t={t} s={a} />
      <Say text={SPM.line} top={430} k={wordsK(lt, T.line, SPM.line, 3.4)} size={46} weight={800} hot={SPM.hot} />
      <div style={{position: 'absolute', left: 64, top: 672, width: 850, height: 756, background: 'linear-gradient(135deg, #5a3d28 0%, #3f2a1b 100%)', opacity: rise(t, a + 0.2, 0.5), boxShadow: '0 30px 60px rgba(0,0,0,0.6)', border: `2px solid ${C.line}`}} />
      <Sheet lt={lt} />
      {SPM.items.map((it, i) => {
        const k = ARRIVE(prog(lt, T.land[i], T.land[i] + 0.5));
        const Icon = ICONS[i];
        return (
          <React.Fragment key={it.key}>
            <div style={{position: 'absolute', left: 345, top: ROWS[i] + 24 + (1 - k) * -260, opacity: k}}>
              <div style={{position: 'absolute', left: 14, top: 128, width: 130, height: 16, borderRadius: '50%', background: 'rgba(0,0,0,0.5)', filter: 'blur(7px)'}} />
              <div style={{transform: `rotate(${(i - 1) * 5}deg)`}}><Icon /></div>
            </div>
            <ItemCard item={it} left={CARD_L} top={ROWS[i]} w={414} o={rise(t, a + T.land[i] + 0.15, 0.5)} bigSize={58} />
          </React.Fragment>
        );
      })}
      <Src text={SPM.src} top={1452} o={rise(t, a + 6.0, 0.4)} />
    </div>
  );
};
void BRAND; void MONO; void SANS;
