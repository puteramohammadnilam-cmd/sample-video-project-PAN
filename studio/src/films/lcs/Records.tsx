import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ACCENT, GLASS, ease, pop, smooth} from '../../components/lab/hud';
import {ScreenshotCard} from '../../components/Cards';
import licenses from '../../../public/shared/assets/licenses.json';

const lic = licenses as unknown as Record<string, {credit: string}>; // '_rules' entry is a string; only asset keys are read

/** Side profile outline of the stylised frigate, for empty berths and the blueprint. */
export const ShipOutline: React.FC<{w: number; color: string; dashed?: boolean; fill?: string}> = ({w, color, dashed, fill = 'none'}) => (
  <svg width={w} height={w * 0.41} viewBox="-5.2 -4.0 10.7 4.35">
    <g transform="scale(1,-1)">
      <path d="M-5 0.95 L3.6 0.95 L5.3 1.25 L4.95 0.35 L4 -0.25 L-4.7 -0.25 L-5 0.15 Z M-3.4 0.95 L-3.4 1.65 L-0.9 1.65 L-0.9 1.95 L1.4 1.95 L1.4 0.95 M-0.4 1.95 L0.25 3.9 L0.9 1.95" fill={fill} stroke={color} strokeWidth={0.06} strokeDasharray={dashed ? '0.25 0.18' : undefined} />
    </g>
  </svg>
);

// ---------- L04: PAC 2022 — RM6.08b paid, nothing delivered ----------
export const PAID = {from: 0.5, to: 2.6};
export const BERTHS_AT = 3.0;
export const ZERO_AT = 4.6;
export const Pac: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const paid = 6.08 * smooth(t, PAID.from, PAID.to);
  const zero = pop(t, ZERO_AT, ZERO_AT + 0.3);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 72, top: 640, opacity: ease(t, 0.2, 0.5)}}>
        <div style={{fontFamily: MONO, fontSize: 20, color: C.mid, textTransform: 'uppercase', letterSpacing: 1.5}}>Sudah dibayar kepada BNS · Ogos 2022</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 150, lineHeight: 1, color: ACCENT, letterSpacing: -6, marginTop: 6}}>RM{paid.toFixed(2)}b</div>
        <div style={{fontFamily: MONO, fontSize: 18, color: C.mid, marginTop: 6}}>daripada kontrak RM9.13 bilion (Laporan PAC, 4 Ogos 2022)</div>
      </div>
      <div style={{position: 'absolute', left: 72, top: 940, width: W - 144, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', rowGap: 26}}>
        {Array.from({length: 6}, (_, i) => {
          const k = ease(t, BERTHS_AT + i * 0.12, BERTHS_AT + i * 0.12 + 0.4);
          return (
            <div key={i} style={{opacity: k, transform: `translateY(${(1 - k) * 20}px)`, textAlign: 'center'}}>
              <ShipOutline w={260} color="rgba(242,241,236,0.45)" dashed />
              <div style={{fontFamily: MONO, fontSize: 16, color: C.mid}}>LCS {i + 1} · belum diserah</div>
            </div>
          );
        })}
      </div>
      {zero > 0 ? (
        <div style={{position: 'absolute', left: 72, top: 1250, transform: `scale(${1.5 - 0.5 * zero}) rotate(-2deg)`, transformOrigin: '0 50%', opacity: Math.min(1, zero * 1.5), background: ACCENT, color: C.bg, fontFamily: SANS, fontWeight: 800, fontSize: 48, padding: '4px 18px', boxShadow: '0 0 50px rgba(255,176,0,0.5)'}}>Kapal diserahkan: 0</div>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------- L10: what the record shows ----------
const RECS = [
  {date: '20 Apr 2022', gov: 'Kerajaan Ismail Sabri', what: 'Kabinet putuskan projek LCS diteruskan', file: 'malaymail_lcs_cabinet_2022-04-20.jpg', ratio: 245 / 720, at: 0.4},
  {date: '26 Mei 2023', gov: 'Kerajaan Perpaduan', what: 'Kontrak tambahan keenam: 5 kapal, RM11.22 bilion', file: 'malaymail_lcs_sa6_2023-05-26.jpg', ratio: 220 / 810, at: 2.6},
];
export const REC_AT = RECS.map((r) => r.at);
export const Records: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const line = smooth(t, 0.3, 3.2);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 92, top: 660, width: 5, height: 380 * line, background: ACCENT, boxShadow: '0 0 18px rgba(255,176,0,0.6)'}} />
      {RECS.map((r, i) => {
        const k = ease(t, r.at, r.at + 0.5);
        if (k <= 0) return null;
        const top = 650 + i * 360;
        const w = W - 144 - 70;
        return (
          <div key={r.date} style={{position: 'absolute', left: 142, top, width: w, opacity: Math.min(1, k * 1.5), transform: `translateX(${(1 - k) * 50}px)`}}>
            <div style={{position: 'absolute', left: -62, top: 4, width: 26, height: 26, borderRadius: 13, background: C.bg, border: `5px solid ${ACCENT}`}} />
            <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
              <div style={{background: ACCENT, color: C.bg, fontFamily: MONO, fontWeight: 500, fontSize: 20, padding: '3px 10px'}}>{r.date}</div>
              <div style={{fontFamily: MONO, fontSize: 18, color: C.mid, textTransform: 'uppercase'}}>{r.gov}</div>
            </div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 32, color: C.ink, marginTop: 10, letterSpacing: -0.5}}>{r.what}</div>
            <Img src={staticFile(`shared/assets/${r.file}`)} style={{display: 'block', width: w * 0.72, height: w * 0.72 * r.ratio, objectFit: 'cover', marginTop: 12, border: `2px solid ${C.ink}`}} />
            <div style={{fontFamily: MONO, fontSize: 14, color: C.mid, textTransform: 'uppercase', marginTop: 6}}>{lic[r.file].credit}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- L11: calls for an investigation ----------
const CARDS = [
  {file: 'fmt_lcs_siasatan_2026-10-07.jpg', ratio: 280 / 980, label: 'Kerajaan & pembangkang', at: 0.4, x: 72, y: 650, w: 900, rot: -1.2},
  {file: 'thevibes_lcs_rci_2026-10-07.jpg', ratio: 200 / 1080, label: 'Cadangan RCI', at: 2.2, x: 72, y: 1020, w: 936, rot: 1},
] as const;
export const REACT_AT = CARDS.map((c) => c.at);
export const Reactions: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  return (
    <AbsoluteFill>
      {CARDS.map((c) => {
        const k = ease(t, c.at, c.at + 0.45);
        return (
          <React.Fragment key={c.file}>
            <ScreenshotCard src={`shared/assets/${c.file}`} credit={lic[c.file].credit} k={k} x={c.x} y={c.y} w={c.w} ratio={c.ratio} rotate={c.rot} />
            {k > 0 ? <div style={{position: 'absolute', left: c.x + c.w - 330, top: c.y - 46, transform: `rotate(${c.rot}deg) scale(${pop(t, c.at + 0.2, c.at + 0.5)})`, transformOrigin: '100% 50%', background: ACCENT, color: C.bg, fontFamily: MONO, fontWeight: 500, fontSize: 20, letterSpacing: 1, padding: '5px 12px', textTransform: 'uppercase', whiteSpace: 'nowrap'}}>{c.label}</div> : null}
          </React.Fragment>
        );
      })}
      <div style={{position: 'absolute', left: 72, top: 1290, opacity: ease(t, 3.8, 4.3)}}>
        <div style={{...GLASS, display: 'inline-block', padding: '8px 14px', fontFamily: MONO, fontSize: 17, color: C.mid, textTransform: 'uppercase', letterSpacing: 1}}>Ikmal diminta kemukakan usul kepada Speaker · 8 Okt</div>
      </div>
    </AbsoluteFill>
  );
};
