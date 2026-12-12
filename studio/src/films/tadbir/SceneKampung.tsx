import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, prog} from '../../lib/motion';
import {KAMPUNG, type Item} from './data';
import {Kicker, Src, SRC, env, rise} from './ui';

// KM: four community items. Each row has a literal mark: bunting, 56 lit dots, 669 dots filling, four people. Amber marks the item being read now.
const STARTS = [0.5, 2.6, 4.7];
const TOPS = [520, 800, 1080];
const GLY_W = 190;

const Bunting: React.FC<{lt: number; s: number; hot: boolean}> = ({lt, s, hot}) => (
  <svg width={GLY_W} height={120} viewBox="0 0 190 120">
    <path d="M4 14 Q95 62 186 14" fill="none" stroke={C.mid} strokeWidth={3} />
    {Array.from({length: 7}, (_, i) => {
      const x = 14 + i * 27;
      const sag = Math.sin((i / 6) * Math.PI) * 22;
      const k = ARRIVE(prog(lt, s + 0.2 + i * 0.07, s + 0.5 + i * 0.07));
      const sw = Math.sin(lt * 2.2 + i) * 4;
      return <path key={i} d={`M${x} ${20 + sag} L${x + 20} ${20 + sag} L${x + 10 + sw} ${20 + sag + 44 * k} Z`} fill={hot ? BRAND.accent : C.mid} opacity={k} />;
    })}
  </svg>
);

const DotGrid: React.FC<{n: number; cols: number; pitch: number; r: number; k: number; hot: boolean}> = ({n, cols, pitch, r, k, hot}) => {
  const rows = Math.ceil(n / cols);
  return (
    <svg width={cols * pitch} height={rows * pitch}>
      {Array.from({length: n}, (_, i) => {
        const on = k * (n + 6) - i;
        return <circle key={i} cx={(i % cols) * pitch + pitch / 2} cy={Math.floor(i / cols) * pitch + pitch / 2} r={r} fill={on > 0 ? (hot ? BRAND.accent : C.ink) : C.dim} opacity={on > 0 ? 1 : 0.5} />;
      })}
    </svg>
  );
};

const People: React.FC<{lt: number; s: number; hot: boolean}> = ({lt, s, hot}) => (
  <svg width={GLY_W} height={90} viewBox="0 0 190 90">
    {[0, 1, 2, 3].map((i) => {
      const k = ARRIVE(prog(lt, s + 0.2 + i * 0.25, s + 0.55 + i * 0.25));
      const x = 24 + i * 46;
      return (
        <g key={i} opacity={k} transform={`translate(0 ${(1 - k) * 14})`} fill={hot ? BRAND.accent : C.ink}>
          <circle cx={x} cy={26} r={13} />
          <path d={`M${x - 20} 72 Q${x - 20} 44 ${x} 44 Q${x + 20} 44 ${x + 20} 72 Z`} />
        </g>
      );
    })}
  </svg>
);

const Row: React.FC<{item: Item; i: number; lt: number}> = ({item, i, lt}) => {
  const s = STARTS[i];
  const o = rise(lt, s);
  const hot = lt >= s && (i === STARTS.length - 1 || lt < STARTS[i + 1]);
  const fillK = prog(lt, s + 0.3, s + 1.8);
  const glyph =
    item.key === 'raya' ? <Bunting lt={lt} s={s} hot={hot} /> :
    item.key === 'joj' ? <DotGrid n={56} cols={8} pitch={23} r={8.5} k={fillK} hot={hot} /> :
    <People lt={lt} s={s} hot={hot} />;
  return (
    <div style={{position: 'absolute', left: 64, top: TOPS[i], width: 850, opacity: o, transform: `translateX(${(1 - o) * -40}px)`, display: 'flex', alignItems: 'center', gap: 34}}>
      <div style={{width: GLY_W, flexShrink: 0, display: 'flex', justifyContent: 'center'}}>{glyph}</div>
      <div style={{flex: 1, borderLeft: `6px solid ${hot ? BRAND.accent : C.dim}`, paddingLeft: 26}}>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 34, lineHeight: '42px', color: C.ink}}>{item.name}</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 66, lineHeight: '76px', letterSpacing: -1.5, color: hot ? BRAND.accent : C.ink}}>{item.rm}</div>
        {item.sub ? <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 28, lineHeight: '36px', color: SRC}}>{item.sub}</div> : null}
      </div>
    </div>
  );
};

export const KampungScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const lt = t - a;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: env(t, a, b)}}>
      <Kicker text={KAMPUNG.kicker} t={t} s={a} />
      {KAMPUNG.items.map((it, i) => <Row key={it.key} item={it} i={i} lt={lt} />)}
      <Src text={KAMPUNG.src} top={1420} o={rise(lt, 1.0)} />
    </div>
  );
};
