import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ACCENT, ease, pop, smooth} from '../../components/lab/hud';
import {DocStrip, Mark} from '../../components/lab/DocStrip';
import licenses from '../../../public/shared/assets/licenses.json';

const lic = licenses as unknown as Record<string, {credit: string}>; // '_rules' entry is a string; only asset keys are read

// ---------- L05: two doors — DNAA (left ajar) vs acquittal (locked) ----------
export const DOORS = {open: [1.0, 2.2], shut: 2.8, lock: 3.3, caption: 4.0, limit: 5.4} as const;
const DW = 380;
const DH = 540;
const DT = 760;

const Padlock: React.FC<{k: number}> = ({k}) =>
  k > 0 ? (
    <svg width={90} height={110} viewBox="0 0 90 110" style={{position: 'absolute', left: DW / 2 - 45, top: DH / 2 - 55, transform: `scale(${1.6 - 0.6 * k})`, opacity: Math.min(1, k * 1.5)}}>
      <path d="M22,48 V32 a23,23 0 0 1 46,0 V48" fill="none" stroke={C.ink} strokeWidth={9} />
      <rect x={10} y={46} width={70} height={58} rx={6} fill={C.ink} />
      <circle cx={45} cy={70} r={8} fill={C.bg} />
      <rect x={41} y={72} width={8} height={18} fill={C.bg} />
    </svg>
  ) : null;

const Panel: React.FC = () => (
  <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(90deg, #1d1914, #241f18 60%, #1a1611)', border: '2px solid #3a3226'}}>
    {[0, 1].map((r) => <div key={r} style={{position: 'absolute', left: 40, right: 40, top: 40 + r * 250, height: 210, border: '2px solid #352d22'}} />)}
    <div style={{position: 'absolute', right: 28, top: DH / 2 - 8, width: 16, height: 16, borderRadius: 8, background: '#8a7a55'}} />
  </div>
);

const Door: React.FC<{x: number; open: number; glow: number; children?: React.ReactNode}> = ({x, open, glow, children}) => (
  <div style={{position: 'absolute', left: x, top: DT, width: DW, height: DH, perspective: 1300}}>
    <div style={{position: 'absolute', inset: -10, border: `10px solid ${C.dim}`, borderBottom: 'none'}} />
    <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 30% 50%, rgba(255,200,90,${0.95 * glow}), rgba(255,176,0,${0.55 * glow}) 45%, rgba(5,5,5,1) 100%)`}} />
    <div style={{position: 'absolute', inset: 0, transformOrigin: '0% 50%', transform: `rotateY(${58 * open}deg)`, transformStyle: 'preserve-3d', boxShadow: open > 0 ? '20px 0 40px rgba(0,0,0,0.6)' : 'none'}}>
      <Panel />
    </div>
    {children}
  </div>
);

export const Doors: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const k = ease(t, 0.1, 0.5);
  const open = smooth(t, DOORS.open[0], DOORS.open[1]);
  const shut = ease(t, DOORS.shut, DOORS.shut + 0.15);
  const cap = ease(t, DOORS.caption, DOORS.caption + 0.4);
  const limit = ease(t, DOORS.limit, DOORS.limit + 0.4);
  const L = 90;
  const R = W - 90 - DW;
  return (
    <AbsoluteFill style={{opacity: k}}>
      {/* light spilling from the open door across the floor */}
      <div style={{position: 'absolute', left: L, top: DT + DH, width: DW + 160, height: 120, background: `linear-gradient(to bottom, rgba(255,176,0,${0.35 * open}), transparent)`, clipPath: 'polygon(0 0, 100% 0, 75% 100%, 0 100%)'}} />
      <div style={{position: 'absolute', left: L, top: 640, width: DW}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 58, color: ACCENT, lineHeight: 1}}>DNAA</div>
        <div style={{fontFamily: MONO, fontSize: 17, color: C.ink, marginTop: 6, textTransform: 'uppercase'}}>Dilepas tanpa dibebaskan</div>
      </div>
      <div style={{position: 'absolute', left: R, top: 640, width: DW}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 58, color: C.ink, lineHeight: 1}}>BEBAS</div>
        <div style={{fontFamily: MONO, fontSize: 17, color: C.ink, marginTop: 6, textTransform: 'uppercase'}}>Dilepas dan dibebaskan</div>
      </div>
      <Door x={L} open={1.15 * open} glow={1.2 * open} />
      <Door x={R} open={0.12 * (1 - shut)} glow={0.15 * (1 - shut)}>
        <Padlock k={pop(t, DOORS.lock, DOORS.lock + 0.25)} />
      </Door>
      {cap > 0 ? (
        <>
          <div style={{position: 'absolute', left: L, top: DT + DH + 30, width: DW, opacity: cap, background: ACCENT, color: C.bg, fontFamily: SANS, fontWeight: 800, fontSize: 30, padding: '8px 14px', boxSizing: 'border-box'}}>Boleh didakwa semula</div>
          <div style={{position: 'absolute', left: R, top: DT + DH + 30, width: DW, opacity: cap, border: `3px solid ${C.ink}`, color: C.ink, fontFamily: SANS, fontWeight: 800, fontSize: 30, padding: '5px 12px', boxSizing: 'border-box'}}>Tak boleh didakwa lagi</div>
        </>
      ) : null}
      {limit > 0 ? (
        <div style={{position: 'absolute', left: 72, top: 1440, width: W - 144, opacity: limit, fontFamily: MONO, fontSize: 19, color: C.mid, textTransform: 'uppercase'}}>
          <span style={{color: ACCENT}}>Kes jenayah tiada had masa</span> · Azalina, jawapan bertulis 8 Okt 2026 · atas pertuduhan yang sama
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------- L06: the law itself — Criminal Procedure Code s.254 and s.254A ----------
const PAGE = 1549; // Act 593 reprint pages rendered at 3x
const S = 936 / 1060;
const M1: Mark[] = [
  {x: 271, y: 1546, w: 972, h: 32, t: 0.9, amber: true, label: 'Seksyen 254'},
  {x: 271, y: 1711, w: 716, h: 33, t: 1.7},
  {x: 392, y: 1793, w: 269, h: 33, t: 2.1},
];
const M2: Mark[] = [
  {x: 367, y: 555, w: 912, h: 33, t: 3.1, amber: true, label: '254(3) · 254A'},
  {x: 272, y: 596, w: 134, h: 25, t: 3.35, amber: true},
  {x: 271, y: 722, w: 574, h: 32, t: 4.5},
  {x: 771, y: 845, w: 447, h: 33, t: 5.0, amber: true},
  {x: 872, y: 886, w: 407, h: 25, t: 5.4},
  {x: 271, y: 927, w: 163, h: 33, t: 5.5},
];
export const LAW_AT = [...M1, ...M2].filter((m) => m.amber).map((m) => m.t);
export const GLOSS_AT = 6.0;
export const Statute: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const credit = lic['act593_p136.png'].credit;
  const g = ease(t, GLOSS_AT, GLOSS_AT + 0.4);
  return (
    <AbsoluteFill>
      <DocStrip t={t} src="dnaa/act593_p136.png" crop={{x: 255, y: 1530, w: 1060, h: 300}} marks={M1} y={700} credit={`${credit} · m.s. 136`} s={S} pageW={PAGE} />
      <DocStrip t={t - 2.4} src="dnaa/act593_p137.png" crop={{x: 255, y: 540, w: 1060, h: 420}} marks={M2.map((m) => ({...m, t: m.t - 2.4}))} y={1040} credit={`${credit} · m.s. 137`} s={S} pageW={PAGE} />
      {g > 0 ? (
        <div style={{position: 'absolute', left: 72, top: 1450, width: W - 144, opacity: g, fontFamily: MONO, fontSize: 18, lineHeight: 1.5, color: C.ink, textTransform: 'uppercase'}}>
          <span style={{color: ACCENT}}>254(3)</span> bukan pembebasan, kecuali mahkamah mengarahkan<br />
          <span style={{color: ACCENT}}>254A</span> jika didakwa semula, perbicaraan disambung<br />
          <span style={{color: C.mid, fontSize: 15}}>(254A terpakai jika saksi telah memberi keterangan sebelum pelepasan)</span>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
