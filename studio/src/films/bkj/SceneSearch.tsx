import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog, drift} from '../../lib/motion';
import {GROUPS, SEARCH, WHEN_LABEL} from './data';
import {Kicker, Src, env, rise, SRC} from './ui';

const TYPE_CPS = 14;
const CLEAR_S = 0.2;
const CARD_IN = 0.35;
const CARD_OUT = 0.3;
// Seconds after the line start. Query i: backspace of the old text, then typing; its card lands when typing ends.
const SCHED = [
  {clear: -1, type: 0.1},
  {clear: 3.0, type: 3.2},
  {clear: 5.9, type: 6.1},
];

const fmtRm = (n: number) => `RM${n.toLocaleString('en-US')}`;
const typeEnd = (i: number) => SCHED[i].type + SEARCH.queries[i].length / TYPE_CPS;

const barText = (lt: number): {text: string; typing: boolean} => {
  for (let i = SCHED.length - 1; i >= 0; i--) {
    if (lt >= SCHED[i].type) {
      const q = SEARCH.queries[i];
      return {text: q.slice(0, Math.min(q.length, Math.floor((lt - SCHED[i].type) * TYPE_CPS))), typing: lt < typeEnd(i)};
    }
    if (i > 0 && lt >= SCHED[i].clear) {
      const prev = SEARCH.queries[i - 1];
      return {text: prev.slice(0, Math.ceil(prev.length * (1 - prog(lt, SCHED[i].clear, SCHED[i].clear + CLEAR_S)))), typing: true};
    }
  }
  return {text: '', typing: true};
};

const Chip: React.FC<{label: string; na?: boolean}> = ({label, na}) => (
  <span style={{display: 'inline-block', fontFamily: MONO, fontWeight: 500, fontSize: 30, letterSpacing: 2.5, padding: '10px 20px', color: na ? C.mid : C.ink, border: `3px solid ${na ? C.dim : C.ink}`, background: na ? 'transparent' : 'rgba(242,241,236,0.08)'}}>{label}</span>
);

const Card: React.FC<{gi: number; lt: number; i: number}> = ({gi, lt, i}) => {
  const g = GROUPS.find((x) => x.key === SEARCH.hit[gi]);
  if (!g) return null;
  const inK = ARRIVE(prog(lt, typeEnd(i) + 0.05, typeEnd(i) + 0.05 + CARD_IN));
  const outAt = i < SCHED.length - 1 ? typeEnd(i + 1) + 0.05 : 99;
  const outK = LEAVE(prog(lt, outAt, outAt + CARD_OUT));
  const o = inK * (1 - outK);
  if (o <= 0.001) return null;
  const ty = (1 - inK) * 70 - outK * 110;
  return (
    <div style={{position: 'absolute', left: 64, top: 590, width: 850, boxSizing: 'border-box', padding: '36px 40px 40px', background: 'rgba(18,18,17,0.94)', borderLeft: `10px solid ${BRAND.accent}`, opacity: o, transform: `translateY(${ty}px)`, boxShadow: '0 30px 60px rgba(0,0,0,0.55)'}}>
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 48, lineHeight: '58px', letterSpacing: -0.8, color: C.ink, minHeight: 116}}>{g.name}</div>
      <div style={{marginTop: 18, fontFamily: SANS, fontWeight: 800, color: BRAND.accent, lineHeight: '120px'}}>
        <span style={{fontSize: 120, letterSpacing: -3}}>{fmtRm(g.rm)}</span>
        <span style={{fontSize: 50, letterSpacing: -1, color: C.ink, marginLeft: 20, fontWeight: 600}}>seorang</span>
      </div>
      <div style={{marginTop: 30, display: 'flex', flexWrap: 'wrap', gap: 16}}>
        {WHEN_LABEL[g.when].map((w) => (
          <Chip key={w} label={w} na={g.when === 'NA'} />
        ))}
      </div>
      <div style={{marginTop: 30, fontFamily: SANS, fontWeight: 600, fontSize: 46, color: C.ink}}>{`${g.nLabel} penerima`}</div>
    </div>
  );
};

const Magnifier: React.FC = () => (
  <svg width="54" height="54" viewBox="0 0 54 54" fill="none" style={{flexShrink: 0}}>
    <circle cx="22" cy="22" r="14" stroke={C.mid} strokeWidth="5" />
    <line x1="33" y1="33" x2="48" y2="48" stroke={C.mid} strokeWidth="6" strokeLinecap="round" />
  </svg>
);

export const SearchScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const {text} = barText(lt);
  const caretOn = Math.floor(t * 2.4) % 2 === 0 || lt < 0.2;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={SEARCH.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: 64, top: 370, width: 850, height: 120, boxSizing: 'border-box', borderRadius: 60, background: 'rgba(30,30,28,0.96)', border: `3px solid ${C.dim}`, display: 'flex', alignItems: 'center', gap: 24, padding: '0 36px', transform: `${drift(t)} translateY(${(1 - rise(t, a + 0.05)) * 30}px)`, boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}}>
        <Magnifier />
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 56, color: C.ink, whiteSpace: 'pre', display: 'flex', alignItems: 'center'}}>
          {text}
          <span style={{display: 'inline-block', width: 4, height: 62, marginLeft: 3, background: BRAND.accent, opacity: caretOn ? 1 : 0}} />
        </div>
      </div>
      {SEARCH.queries.map((_, i) => (
        <Card key={i} gi={i} i={i} lt={lt} />
      ))}
      <Src text={SEARCH.src} top={1440} o={rise(t, a + 0.5)} />
      <span style={{display: 'none', color: SRC}} />
    </div>
  );
};
