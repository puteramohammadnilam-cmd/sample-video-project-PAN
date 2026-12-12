import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ACCENT, clamp, ease, pop, smooth} from '../../components/lab/hud';
import {DocStrip} from '../../components/lab/DocStrip';
import {Seg7, pad} from './Seg7';
import price from './price.json';

const SUB = price.budi95; // RM1.99
const NOW = price.weeks[price.weeks.length - 1].ron95; // RM4.67 (8–14 Okt 2026, MOF)
const GAP = +(NOW - SUB).toFixed(2); // RM2.68 per litre borne by the government
const QUOTA = 300;

/** Petrol-dispenser display: dark bezel, LCD windows, mode badge. */
const Panel: React.FC<{x: number; y: number; w: number; k: number; badge: string; hot?: boolean; rows: {label: string; text: string; h: number}[]}> = ({x, y, w, k, badge, hot, rows}) =>
  k > 0 ? (
    <div style={{position: 'absolute', left: x, top: y, width: w, padding: '18px 20px 22px', boxSizing: 'border-box', borderRadius: 18, background: 'linear-gradient(#26241f, #0b0b0a)', border: `2px solid ${hot ? ACCENT : 'rgba(255,176,0,0.25)'}`, boxShadow: `0 30px 80px rgba(0,0,0,0.7)${hot ? ', 0 0 50px rgba(255,176,0,0.35)' : ''}`, opacity: Math.min(1, k * 1.5), transform: `translateY(${(1 - k) * 50}px)`}}>
      <div style={{display: 'inline-block', background: hot ? ACCENT : C.ink, color: C.bg, fontFamily: MONO, fontWeight: 500, fontSize: 20, letterSpacing: 2, padding: '3px 12px', marginBottom: 14}}>{badge}</div>
      {rows.map((r) => (
        <div key={r.label} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#050505', borderRadius: 8, padding: '10px 16px', marginTop: 10, border: '1px solid #1f1d18'}}>
          <div style={{fontFamily: MONO, fontSize: 17, color: C.mid, letterSpacing: 1.5, textTransform: 'uppercase'}}>{r.label}</div>
          <Seg7 text={r.text} h={r.h} />
        </div>
      ))}
    </div>
  ) : null;

// ---------- L04: this week's real price vs BUDI95 ----------
export const PANELS_AT = [0.3, 0.9];
export const BULLETIN_AT = 2.6;
export const BULLETIN_MARKS = [3.4, 3.9];
export const SPLIT_AT = 5.2;
export const PriceNow: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const roll = (v: number, a: number) => v * smooth(t, a + 0.2, a + 0.8);
  const split = ease(t, SPLIT_AT, SPLIT_AT + 0.6);
  const w = (W - 144 - 24) / 2;
  return (
    <AbsoluteFill>
      <Panel x={72} y={640} w={w} k={ease(t, PANELS_AT[0], PANELS_AT[0] + 0.4)} badge="BUDI95" rows={[{label: 'RM / liter', text: pad(roll(SUB, PANELS_AT[0]), 2, 3), h: 84}]} />
      <Panel x={72 + w + 24} y={640} w={w} k={ease(t, PANELS_AT[1], PANELS_AT[1] + 0.4)} badge="TANPA SUBSIDI" hot rows={[{label: 'RM / liter', text: pad(roll(NOW, PANELS_AT[1]), 2, 3), h: 84}]} />
      {t >= BULLETIN_AT ? (
        <DocStrip t={t - BULLETIN_AT} y={920} src="shared/assets/mof_harga_07102026_p2.png" crop={{x: 210, y: 150, w: 1360, h: 70}} marks={[{x: 895, y: 179, w: 235, h: 27, t: BULLETIN_MARKS[0] - BULLETIN_AT, amber: true}, {x: 1152, y: 178, w: 263, h: 28, t: BULLETIN_MARKS[1] - BULLETIN_AT, amber: true}]} credit="Dokumen: Siaran Media Harga Petroleum, MOF · 7 Okt 2026 (8–14 Okt)" />
      ) : null}
      {split > 0 ? (
        <div style={{position: 'absolute', left: 72, top: 1110, width: W - 144, opacity: split}}>
          <div style={{display: 'flex', height: 70, width: `${100 * split}%`}}>
            <div style={{width: `${(SUB / NOW) * 100}%`, background: C.ink, display: 'flex', alignItems: 'center', paddingLeft: 14, fontFamily: MONO, fontWeight: 500, fontSize: 22, color: C.bg, whiteSpace: 'nowrap'}}>Anda bayar RM{SUB.toFixed(2)}</div>
            <div style={{flex: 1, background: ACCENT, display: 'flex', alignItems: 'center', paddingLeft: 14, fontFamily: MONO, fontWeight: 500, fontSize: 22, color: C.bg, whiteSpace: 'nowrap', boxShadow: '0 0 40px rgba(255,176,0,0.45)'}}>Kerajaan tanggung RM{GAP.toFixed(2)} · 57%</div>
          </div>
          <div style={{fontFamily: MONO, fontSize: 16, color: C.mid, textTransform: 'uppercase', marginTop: 10}}>Setiap liter RON95 · harga tanpa subsidi RM{NOW.toFixed(2)}</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------- L06: fill the whole 300-litre quota ----------
export const FILL = {from: 1.0, to: 5.0};
export const SWITCH_AT = 5.6;
export const DIFF_AT = 7.0;
export const THEN_AT = 8.0;
export const FillUp: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const litres = QUOTA * smooth(t, FILL.from, FILL.to);
  const sw = smooth(t, SWITCH_AT, SWITCH_AT + 0.8);
  const unit = SUB + (NOW - SUB) * sw;
  const rm = litres * unit;
  const switched = t >= SWITCH_AT;
  const diff = pop(t, DIFF_AT, DIFF_AT + 0.3);
  const then = ease(t, THEN_AT, THEN_AT + 0.4);
  const flash = interpolate(t, [SWITCH_AT, SWITCH_AT + 0.08, SWITCH_AT + 0.4], [0, 0.5, 0], clamp);
  return (
    <AbsoluteFill>
      <Panel
        x={110}
        y={640}
        w={W - 220}
        k={ease(t, 0.2, 0.6)}
        badge={switched ? 'TANPA SUBSIDI' : 'BUDI95'}
        hot={switched}
        rows={[
          {label: 'Ringgit', text: pad(rm, 2, 6), h: 110},
          {label: 'Liter', text: pad(litres, 2, 5), h: 72},
          {label: 'RM / liter', text: pad(unit, 2, 3), h: 48},
        ]}
      />
      <div style={{position: 'absolute', left: 110, top: 640, width: W - 220, height: 470, borderRadius: 18, background: '#fff', opacity: flash, pointerEvents: 'none'}} />
      {t >= FILL.to ? (
        <div style={{position: 'absolute', left: 110, top: 1130, fontFamily: MONO, fontSize: 20, color: C.ink, opacity: ease(t, FILL.to, FILL.to + 0.3)}}>
          BUDI95: <span style={{color: ACCENT}}>RM{(QUOTA * SUB).toFixed(2)}</span>
          {switched ? <span> · Tanpa subsidi: <span style={{color: ACCENT}}>RM{(QUOTA * NOW).toLocaleString('en-US', {minimumFractionDigits: 2})}</span></span> : null}
        </div>
      ) : null}
      {diff > 0 ? (
        <div style={{position: 'absolute', left: 110, top: 1180, transform: `scale(${1.5 - 0.5 * diff}) rotate(-2deg)`, transformOrigin: '0 50%', opacity: Math.min(1, diff * 1.5), background: ACCENT, color: C.bg, fontFamily: SANS, fontWeight: 800, fontSize: 48, padding: '4px 18px', boxShadow: '0 0 50px rgba(255,176,0,0.5)'}}>
          Nilai subsidi: RM{(QUOTA * GAP).toFixed(0)} sebulan
        </div>
      ) : null}
      {then > 0 ? (
        <div style={{position: 'absolute', left: 110, top: 1290, opacity: then, fontFamily: MONO, fontSize: 18, color: C.mid, textTransform: 'uppercase', letterSpacing: 1}}>
          Sep 2025 (MOF): subsidi RM0.61/liter · maksimum RM183 sebulan
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
