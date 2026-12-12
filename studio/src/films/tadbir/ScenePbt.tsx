import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../lib/motion';
import {PBT, type Item} from './data';
import {Kicker, Src, env, rise} from './ui';

// PB: four tickets printed one after another from a slot, like a queue ticket at a counter. 16 dots light for 16 PBT, 14 squares for IPK and 13 IPD.
const INK = '#2a2722';
const STARTS = [0.5, 2.9, 5.2];
const TOPS = [520, 820, 1120];
const HEIGHTS = [220, 220, 200];
const PRINT_S = 0.9;
const TOOTH = 12;

const zigzag = (w: number, h: number): string => {
  const left: string[] = [];
  const right: string[] = [];
  for (let y = 0; y <= h; y += TOOTH) {
    const d = (y / TOOTH) % 2 === 0 ? 0 : 8;
    left.push(`${d}px ${y}px`);
    right.push(`${w - d}px ${h - y}px`);
  }
  return `polygon(${left.join(',')},${right.join(',')})`;
};

const Dots16: React.FC<{k: number}> = ({k}) => (
  <svg width={92} height={92}>
    {Array.from({length: 16}, (_, i) => (
      <circle key={i} cx={(i % 4) * 24 + 12} cy={Math.floor(i / 4) * 24 + 12} r={9} fill={k * 18 - i > 0 ? BRAND.accent : 'rgba(42,39,34,0.25)'} stroke={INK} strokeWidth={k * 18 - i > 0 ? 2 : 0} />
    ))}
  </svg>
);

const Ticket: React.FC<{item: Item; i: number; lt: number}> = ({item, i, lt}) => {
  const s = STARTS[i];
  const k = ARRIVE(prog(lt, s, s + PRINT_S, CAMERA));
  const h = HEIGHTS[i];
  const dk = prog(lt, s + 0.8, s + 1.9);
  if (lt < s - 0.05) return null;
  const hot = lt >= s && (i === STARTS.length - 1 || lt < STARTS[i + 1] + 0.4);
  return (
    <div style={{position: 'absolute', left: 64, top: TOPS[i], width: 850, height: h}}>
      <div style={{position: 'absolute', left: -6, top: -14, width: 862, height: 14, background: '#0c0c0b', borderBottom: `3px solid ${hot ? BRAND.accent : C.dim}`, opacity: Math.min(1, k * 8)}} />
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: 850, height: h, transform: `translateY(${-(1 - k) * h}px)`, background: '#e8e1cf', clipPath: zigzag(850, h), boxShadow: '0 20px 40px rgba(0,0,0,0.5)', boxSizing: 'border-box', padding: '22px 34px 22px 40px', display: 'flex', alignItems: 'center', gap: 26}}>
          <div style={{flex: 1}}>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, lineHeight: '44px', color: INK}}>{item.name}</div>
            {item.sub ? <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 26, lineHeight: '33px', color: '#4b463c', marginTop: 6}}>{item.sub}</div> : null}
          </div>
          {item.key === 'aduan' ? <Dots16 k={dk} /> : null}
          <div style={{background: hot ? BRAND.accent : INK, color: hot ? '#050505' : '#e8e1cf', padding: '10px 18px', minWidth: 200, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: '52px', letterSpacing: -1}}>{item.rm.split(' ')[0]}<div style={{fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 3, lineHeight: '26px'}}>{item.rm.split(' ')[1].toUpperCase()}</div></div>
        </div>
      </div>
    </div>
  );
};

export const PbtScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const lt = t - a;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: env(t, a, b)}}>
      <Kicker text={PBT.kicker} t={t} s={a} />
      {PBT.items.map((it, i) => <Ticket key={it.key} item={it} i={i} lt={lt} />)}
      <Src text={PBT.src} top={1420} o={rise(lt, 1.0)} />
    </div>
  );
};
