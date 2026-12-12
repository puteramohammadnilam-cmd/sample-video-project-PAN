import React from 'react';
import {C, BRAND} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, STAMP, prog} from '../../lib/motion';
import {EXAMPLE} from './data';

// Hero (ILUSTRASI): one register card. LUPUT stamp lands, the card drops back into the DAFTAR drawer (still kept);
// in beat B it comes out again, LUPUT is struck through and HIDUP SEMULA stamps over it.
const CARD_TOP = 340;
const CARD_H = 400;
const SLOT = 820; // top edge of the drawer front; the card is clipped above it
const DROP = CARD_H + 40;

export type DrawerState = {
  sunk: number; // 0 card fully up, 1 inside the drawer
  luput: number; // LUPUT stamp 0..1
  strike: number; // line through LUPUT 0..1
  hidup: number; // HIDUP SEMULA stamp 0..1
  years: number; // crime-free years counted on the card (0..2)
  o: number;
};

const Stamp: React.FC<{text: string; k: number; color: string; rot: number; left: number; top: number; size: number}> = ({text, k, color, rot, left, top, size}) => {
  if (k <= 0) return null;
  const s = 1.6 - 0.6 * STAMP(Math.min(1, k));
  return (
    <div style={{position: 'absolute', left, top, opacity: Math.min(1, k * 3), transform: `rotate(${rot}deg) scale(${s})`, transformOrigin: '50% 50%', border: `8px solid ${color}`, padding: '4px 22px', whiteSpace: 'nowrap', fontFamily: SANS, fontWeight: 900, fontSize: size, letterSpacing: 4, color, background: 'rgba(242,241,236,0.15)'}}>{text}</div>
  );
};

export const Drawer: React.FC<DrawerState> = ({sunk, luput, strike, hidup, years, o}) => {
  const y = CARD_TOP + DROP * ARRIVE(Math.min(1, Math.max(0, sunk)));
  const status = hidup > 0.5 ? 'BERDAFTAR' : luput > 0.5 ? 'LUPUT, MASIH DISIMPAN' : 'BERDAFTAR';
  const rows = EXAMPLE.rows.map(([k, v]): [string, string] => (k === 'SABITAN' && hidup > 0.5 ? [k, '2 KESALAHAN'] : [k, v]));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <div style={{position: 'absolute', left: 64, top: 0, width: 850, height: SLOT, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: y, width: 850, height: CARD_H, boxSizing: 'border-box', background: '#ECE9E0', padding: '26px 34px', boxShadow: '0 30px 60px rgba(0,0,0,0.6)'}}>
          <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 3, color: '#4a4a47'}}>DAFTAR PENJENAYAH · KAD</div>
          <div style={{display: 'flex', marginTop: 18, alignItems: 'center', gap: 18}}>
            <span style={{fontFamily: MONO, fontSize: 24, color: '#4a4a47', width: 150}}>NAMA</span>
            <span style={{display: 'inline-block', width: 360, height: 30, background: '#1a1a19'}} />
          </div>
          {rows.map(([k, v]) => (
            <div key={k} style={{display: 'flex', marginTop: 14, gap: 18}}>
              <span style={{fontFamily: MONO, fontSize: 24, color: '#4a4a47', width: 150}}>{k}</span>
              <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 32, color: '#111'}}>{v}</span>
            </div>
          ))}
          <div style={{display: 'flex', marginTop: 14, gap: 18}}>
            <span style={{fontFamily: MONO, fontSize: 24, color: '#4a4a47', width: 150}}>STATUS</span>
            <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 32, color: '#111'}}>{status}</span>
          </div>
          <div style={{position: 'absolute', left: 34, bottom: 24, display: 'flex', alignItems: 'baseline', gap: 16}}>
            <span style={{fontFamily: SANS, fontWeight: 900, fontSize: 76, lineHeight: '80px', color: '#111', fontVariantNumeric: 'tabular-nums'}}>{Math.floor(years)}</span>
            <span style={{fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 1.5, color: '#4a4a47'}}>{EXAMPLE.counter}</span>
          </div>
          <Stamp text="LUPUT" k={luput} color="#B0331F" rot={-9} left={520} top={50} size={66} />
          {strike > 0 ? <div style={{position: 'absolute', left: 506, top: 98, width: 290 * ARRIVE(Math.min(1, strike)), height: 12, background: '#111', transform: 'rotate(-9deg)', transformOrigin: '0 50%'}} /> : null}
          <Stamp text="HIDUP SEMULA" k={hidup} color="#111" rot={-4} left={470} top={232} size={34} />
        </div>
      </div>
      <div style={{position: 'absolute', left: 40, top: SLOT - 10, width: 898, height: 170, boxSizing: 'border-box', background: 'linear-gradient(#2b2a27, #1a1a18)', border: `2px solid ${C.dim}`, boxShadow: '0 -12px 30px rgba(0,0,0,0.6)'}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 26, textAlign: 'center', fontFamily: MONO, fontWeight: 500, fontSize: 30, letterSpacing: 8, color: C.ink}}>{EXAMPLE.drawer}</div>
        <div style={{position: 'absolute', left: 389, top: 90, width: 120, height: 22, borderRadius: 11, background: C.mid}} />
      </div>
      <div style={{position: 'absolute', left: 724, top: 298, padding: '4px 12px', border: `2px solid ${BRAND.accent}`, fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 2, color: BRAND.accent}}>{EXAMPLE.tag}</div>
    </div>
  );
};

/** Beat E timeline: count 0 -> 2 years, stamp at 5.0 s, drop into the drawer at 7.0 s. */
export const exampleState = (lt: number, o: number): DrawerState => ({
  sunk: prog(lt, 7.0, 8.0),
  luput: prog(lt, 5.0, 5.35),
  strike: 0,
  hidup: 0,
  years: 2 * prog(lt, 1.4, 4.6) + 0.0001,
  o,
});

/** Beat B timeline: card rises out at 1.0 s, LUPUT struck at 2.3 s, HIDUP SEMULA at 2.6 s. */
export const againState = (lt: number, o: number): DrawerState => ({
  sunk: 1 - prog(lt, 1.0, 1.9),
  luput: 1,
  strike: prog(lt, 2.2, 2.55),
  hidup: prog(lt, 2.6, 2.95),
  years: 2,
  o,
});
