import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, drift, prog} from '../../lib/motion';
import {HOSPITAL} from './data';
import {Kicker, Src, env, rise} from './ui';

// Hospital: a queue ticket machine (the literal SQS) prints two tickets; the first slides down as the second prints. Ambulans hangs as a small tag.
// Local timeline (s): ticket 1 prints 0.8 to 1.6, ticket 2 prints 5.0 to 5.8 (ticket 1 moves down), ambulans tag 8.6, end 13.0.
const SLOT_Y = 462;
const TICKET_H = 350;
const GAP = 30;
const INK = '#1b1710';
type T = {tag: string; no: string; title: string; note?: string; amt: string; sub: string};

const Ticket: React.FC<{d: T; y: number; slide: number}> = ({d, y, slide}) => (
  <div style={{position: 'absolute', left: 64, top: y - (1 - slide) * TICKET_H, width: 850, height: TICKET_H, boxSizing: 'border-box', background: '#ece6d8', padding: '16px 28px', boxShadow: '0 24px 40px rgba(0,0,0,0.55)', clipPath: 'polygon(0 0, 100% 0, 100% 100%, 97% calc(100% - 10px), 94% 100%, 91% calc(100% - 10px), 88% 100%, 85% calc(100% - 10px), 82% 100%, 79% calc(100% - 10px), 76% 100%, 73% calc(100% - 10px), 70% 100%, 67% calc(100% - 10px), 64% 100%, 61% calc(100% - 10px), 58% 100%, 55% calc(100% - 10px), 52% 100%, 49% calc(100% - 10px), 46% 100%, 43% calc(100% - 10px), 40% 100%, 37% calc(100% - 10px), 34% 100%, 31% calc(100% - 10px), 28% 100%, 25% calc(100% - 10px), 22% 100%, 19% calc(100% - 10px), 16% 100%, 13% calc(100% - 10px), 10% 100%, 7% calc(100% - 10px), 4% 100%, 0 calc(100% - 10px))'}}>
    <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 3, color: '#6b3f00'}}>
      <span>{d.tag}</span>
      <span>{d.no}</span>
    </div>
    <div style={{marginTop: 8, fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: '48px', letterSpacing: -0.8, color: INK}}>{d.title}</div>
    {d.note ? <div style={{marginTop: 6, fontFamily: SANS, fontWeight: 600, fontSize: 30, lineHeight: '36px', color: '#6b3f00'}}>{d.note}</div> : null}
    <div style={{marginTop: 14, display: 'flex', alignItems: 'center', gap: 22}}>
      <div style={{flex: 'none', fontFamily: SANS, fontWeight: 800, fontSize: 62, lineHeight: 1, letterSpacing: -1.8, color: BRAND.onAccent, background: BRAND.accent, padding: '8px 16px'}}>{d.amt}</div>
      <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 36, lineHeight: '42px', letterSpacing: -0.5, color: INK}}>{d.sub}</div>
    </div>
  </div>
);

export const HospitalScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const p1 = ARRIVE(prog(lt, 0.8, 1.6));
  const p2 = ARRIVE(prog(lt, 5.0, 5.8));
  const push = prog(lt, 5.0, 5.8, CAMERA); // ticket 1 moves down one slot
  const y2 = SLOT_Y + 8;
  const y1 = y2 + (TICKET_H + GAP) * push;
  const amb = ARRIVE(prog(lt, 8.6, 9.2));
  const swing = 6 * Math.exp(-2 * Math.max(0, lt - 8.6)) * Math.cos((lt - 8.6) * 7);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, transform: drift(t)}}>
      <Kicker text={HOSPITAL.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: 64, top: 316, width: 850, height: 146, boxSizing: 'border-box', background: '#1c1c1a', border: `2px solid ${C.mid}`, borderBottom: 'none', display: 'flex', alignItems: 'center', padding: '0 28px', gap: 28, opacity: rise(t, a + 0.2)}}>
        <div style={{width: 300, height: 90, background: '#050505', border: `2px solid ${C.dim}`, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 18px'}}>
          <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: C.mid}}>NOMBOR GILIRAN</div>
          <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 40, color: BRAND.accent, lineHeight: 1.1}}>{lt < 5.0 ? 'NO. 01' : 'NO. 02'}</div>
        </div>
        <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 3, color: C.ink, lineHeight: '34px'}}>CABUT TIKET<br />TUNGGU GILIRAN</div>
      </div>
      <div style={{position: 'absolute', left: 64, top: SLOT_Y - 6, width: 850, height: 14, background: '#050505', border: `2px solid ${C.mid}`, boxSizing: 'border-box', zIndex: 3}} />
      <div style={{position: 'absolute', left: 0, top: SLOT_Y + 8, width: 1080, height: 1000, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: -(SLOT_Y + 8)}}>
          <Ticket d={HOSPITAL.t1} y={lt < 5.0 ? y2 : y1} slide={p1} />
          {lt >= 5.0 ? <Ticket d={HOSPITAL.t2} y={y2} slide={p2} /> : null}
        </div>
      </div>
      <div style={{position: 'absolute', left: 64, top: 1230, width: 850, opacity: amb, transform: `translateY(${(1 - amb) * -30}px) rotate(${swing}deg)`, transformOrigin: '60px 0'}}>
        <div style={{display: 'inline-flex', alignItems: 'center', gap: 20, background: 'rgba(18,18,17,0.95)', borderLeft: `8px solid ${BRAND.accent}`, padding: '16px 26px'}}>
          <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 3, color: C.mid}}>{HOSPITAL.amb.tag}</div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 48, letterSpacing: -1, color: BRAND.accent}}>{HOSPITAL.amb.amt}</div>
        </div>
        <div style={{marginTop: 14, fontFamily: SANS, fontWeight: 600, fontSize: 44, lineHeight: '54px', letterSpacing: -0.7, color: C.ink}}>{HOSPITAL.amb.sub}</div>
      </div>
      <Src text={HOSPITAL.src} top={1468} o={rise(t, a + 1.0)} />
    </div>
  );
};
