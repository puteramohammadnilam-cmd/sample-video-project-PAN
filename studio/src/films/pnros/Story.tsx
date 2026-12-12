import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {Sub} from '../../components/clip/Karaoke';
import {ACCENT, GLASS, Kicker, ease, pop} from '../../components/lab/hud';
import {Chip, FloatScreen} from '../../components/lab/FloatScreen';

// Editorial rule: election/court story — neutral on parties (no party logos or colours), official words only,
// every claim attributed. Scrutiny goes to the power holder (RoS sits under the Home Ministry) without verdicts.
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const SRC: React.CSSProperties = {fontFamily: MONO, fontSize: 18, letterSpacing: 1, color: C.mid, textTransform: 'uppercase', lineHeight: 1.45};

// ---------- L01: cold open — PN's lawyer outside court after the ruling (MalaysiaGazette TV, BNZ7C780qjE) ----------
// Cut 46.94–55.44 s at silences. Words: Whisper (small) vs YouTube captions agree except "perlembagaan"
// (Whisper "pembagaan", not a word); captions and context give "perlembagaan".
export const MEMBUNUH_AT = 6.44;
const R_SUBS: Sub[][] = [
  [['…tetapi', 0.0], ['menggantung', 0.4, true], ['sebuah', 1.26], ['parti', 1.74], ['politik', 2.0], ['itu', 2.5]],
  [['dari', 2.74], ['segi', 3.26], ['undang-undang', 3.62], ['dan', 4.26], ['dari', 4.44], ['segi', 4.68], ['perlembagaan', 4.96]],
  [['seolah-olah', 5.82], ['membunuh', MEMBUNUH_AT, true], ['parti', 7.02, true], ['politik', 7.3, true], ['tersebut.', 7.76]],
];
export const ColdOpen: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  return (
    <AbsoluteFill>
      <Kicker text="Kompleks Mahkamah Kuala Lumpur · 13 Okt 2026" o={ease(t, 0.05, 0.4)} />
      <Chip k={pop(t, 0.2, 0.5)} top={378} text="Peguam PN, selepas keputusan:" />
      <div style={{position: 'absolute', left: 72, top: 462, ...SRC, color: C.ink, opacity: ease(t, 0.4, 0.8)}}>Muhammad Rafique Rashid Ali</div>
      <FloatScreen
        id={id}
        segs={[{file: 'pnros/clips/rafique_membunuh.mp4', src: 0, dur: 8.52, tc: 46.94, zoom: {s: 1.22, ox: '50%', oy: '0%'}}]}
        chunks={R_SUBS}
        label="Rakaman · MalaysiaGazette TV · 13 Okt 2026"
        credit="Video: MalaysiaGazette TV"
        tag="SIDANG MEDIA"
      />
    </AbsoluteFill>
  );
};

// ---------- L02: the hook — numbers first ----------
export const HOOK = {a: 0.25, b: 1.3, src: 1.9} as const;
export const Hook: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const a = pop(t, HOOK.a, HOOK.a + 0.2);
  const b = pop(t, HOOK.b, HOOK.b + 0.2);
  return (
    <AbsoluteFill>
      {a > 0 ? (
        <div style={{position: 'absolute', left: 72, top: 420, width: W - 144, opacity: Math.min(1, a * 1.5), transform: `scale(${1.5 - 0.5 * a})`, transformOrigin: '0 60%'}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 340, color: ACCENT, letterSpacing: -14, lineHeight: 0.9}}>18</div>
          <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 70, color: C.ink, letterSpacing: -2, lineHeight: 1.05, marginTop: 10}}>hari ke penamaan calon PRN Melaka.</div>
        </div>
      ) : null}
      {b > 0 ? (
        <div style={{position: 'absolute', left: 72, top: 1010, opacity: Math.min(1, b * 1.5), transform: `scale(${1.4 - 0.4 * b})`, transformOrigin: '0 60%', background: ACCENT, color: C.bg, fontFamily: SANS, fontWeight: 800, fontSize: 92, letterSpacing: -3, lineHeight: 1, padding: '6px 20px 14px'}}>PN masih digantung.</div>
      ) : null}
      <div style={{position: 'absolute', left: 72, top: 1150, ...SRC, opacity: ease(t, HOOK.src, HOOK.src + 0.4)}}>Penamaan calon 31 Okt · mengundi 14 Nov (SPR) · dikira dari 13 Okt</div>
    </AbsoluteFill>
  );
};

// ---------- L03: today's ruling as two stamped verdict cards ----------
export const RULING = {a: 0.7, b: 2.4, quote: 4.3} as const;
const Verdict: React.FC<{top: number; k: number; title: string; stamp: string; sub: string; hot?: boolean}> = ({top, k, title, stamp, sub, hot}) => {
  const s = pop(k, 0.35, 1);
  return (
    <div style={{position: 'absolute', left: 72, top, width: W - 144, height: 275, ...GLASS, border: hot ? `2px solid ${ACCENT}` : GLASS.border, boxSizing: 'border-box', padding: '26px 30px', opacity: Math.min(1, k * 2), transform: `translateY(${(1 - k) * 30}px)`}}>
      <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: C.mid}}>{title}</div>
      <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 30, color: C.ink, marginTop: 150, lineHeight: 1.2}}>{sub}</div>
      {s > 0 ? (
        <div style={{position: 'absolute', left: 30, top: 84, transform: `rotate(-4deg) scale(${1.9 - 0.9 * s})`, transformOrigin: '0 50%', opacity: Math.min(1, s * 2), border: `6px solid ${hot ? ACCENT : C.ink}`, color: hot ? ACCENT : C.ink, fontFamily: MONO, fontWeight: 500, fontSize: 62, letterSpacing: 6, padding: '0 16px'}}>{stamp}</div>
      ) : null}
    </div>
  );
};
export const Ruling: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const q = ease(t, RULING.quote, RULING.quote + 0.5);
  return (
    <AbsoluteFill>
      <Verdict top={560} k={ease(t, RULING.a - 0.3, RULING.a + 0.3)} title="KEBENARAN SEMAKAN KEHAKIMAN" stamp="DIBENARKAN" sub="Hakim: pemohon melepasi ambang untuk kebenaran." />
      <Verdict top={860} k={ease(t, RULING.b - 0.3, RULING.b + 0.3)} title="PENANGGUHAN SEMENTARA" stamp="DITOLAK" sub="Perintah gantung RoS 23 Sep kekal berkuat kuasa." hot />
      <div style={{position: 'absolute', left: 72, top: 1175, width: W - 144, opacity: q, transform: `translateY(${(1 - q) * 20}px)`}}>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, color: C.ink, lineHeight: 1.25, borderLeft: `6px solid ${ACCENT}`, paddingLeft: 22}}>“Sama ada penggantungan itu keputusan yang sah ke atas hak PN … perlu diputuskan di peringkat substantif.”</div>
        <div style={{...SRC, marginTop: 12, paddingLeft: 28}}>Hakim Azizan Md Arshad · terjemahan PAKSI daripada laporan FMT</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- L04: how it started ----------
type Node = {date: string; text: string; hot?: boolean};
const NODES: Node[] = [
  {date: '22 FEB', text: 'Ahmad Samsuri (PAS) ganti Muhyiddin (Bersatu) sebagai Pengerusi PN'},
  {date: '16 JUL', text: 'Mesyuarat Majlis Tertinggi PN tanpa Bersatu'},
  {date: '11 OGOS', text: 'Bersatu buat aduan bertulis kepada RoS'},
  {date: '22 SEP', text: 'Notis s.13(2): 30 hari untuk beri sebab pendaftaran PN tak patut dibatalkan'},
  {date: '23 SEP', text: 'Perintah s.13(2A): semua aktiviti PN digantung', hot: true},
];
export const NODE_AT = [0.8, 2.6, 4.4, 6.2, 8.1] as const;
export const Timeline: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const top0 = 560;
  const gap = 168;
  const rail = interpolate(t, [NODE_AT[0], NODE_AT[4]], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 101, top: top0 + 20, width: 4, height: gap * 4 * rail, background: ACCENT}} />
      <div style={{position: 'absolute', left: 101, top: top0 + 20, width: 4, height: gap * 4, background: '#2a2824', zIndex: -1}} />
      {NODES.map((n, i) => {
        const k = ease(t, NODE_AT[i], NODE_AT[i] + 0.4);
        return (
          <div key={n.date} style={{position: 'absolute', left: 84, top: top0 + i * gap, width: W - 156, display: 'flex', gap: 26, opacity: k, transform: `translateX(${(1 - k) * 30}px)`}}>
            <div style={{width: 38, height: 38, flexShrink: 0, borderRadius: 19, background: n.hot ? ACCENT : C.bg, border: `4px solid ${ACCENT}`, boxSizing: 'border-box'}} />
            <div>
              <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 2, color: n.hot ? C.bg : ACCENT, background: n.hot ? ACCENT : 'transparent', display: 'inline-block', padding: n.hot ? '0 8px' : 0}}>{n.date} 2026</div>
              <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, color: C.ink, lineHeight: 1.18, marginTop: 6}}>{n.text}</div>
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- L05: what the suspension stops (Takiyuddin's affidavit, via The Star) ----------
const BLOCKED = ['Mesyuarat Majlis Tertinggi', 'Putuskan penyertaan & calon PRN Melaka', 'Kenyataan, ceramah dan kempen', 'Nama & logo PN di PRN Melaka'];
export const BLOCK_AT = [0.6, 1.6, 2.6, 3.6, 5.0] as const;
const Mark: React.FC<{ok?: boolean; k: number}> = ({ok, k}) => (
  <div style={{width: 64, height: 64, flexShrink: 0, border: `4px solid ${ok ? ACCENT : C.mid}`, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box'}}>
    <svg width={38} height={38} viewBox="0 0 24 24">
      {ok ? (
        <path d="M4 12.5l5 5L20 6.5" fill="none" stroke={ACCENT} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={30} strokeDashoffset={30 * (1 - k)} />
      ) : (
        <path d="M5 5L19 19M19 5L5 19" fill="none" stroke={C.ink} strokeWidth={3.4} strokeLinecap="round" strokeDasharray={40} strokeDashoffset={40 * (1 - k)} />
      )}
    </svg>
  </div>
);
export const Blocked: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const okK = ease(t, BLOCK_AT[4], BLOCK_AT[4] + 0.4);
  return (
    <AbsoluteFill>
      {BLOCKED.map((b, i) => {
        const k = ease(t, BLOCK_AT[i], BLOCK_AT[i] + 0.35);
        const x = interpolate(t, [BLOCK_AT[i] + 0.2, BLOCK_AT[i] + 0.5], [0, 1], clamp);
        return (
          <div key={b} style={{position: 'absolute', left: 72, top: 520 + i * 150, width: W - 144, height: 128, ...GLASS, padding: '0 24px', boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 24, opacity: k, transform: `translateX(${(1 - k) * 40}px)`}}>
            <Mark k={x} />
            <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, color: C.ink, textDecoration: x > 0.9 ? 'line-through' : 'none', textDecorationColor: C.mid, textDecorationThickness: 3}}>{b}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 72, top: 1130, width: W - 144, height: 128, background: 'rgba(255,176,0,0.1)', border: `2px solid ${ACCENT}`, padding: '0 24px', boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 24, opacity: okK, transform: `scale(${0.95 + 0.05 * okK})`}}>
        <Mark ok k={interpolate(t, [BLOCK_AT[4] + 0.2, BLOCK_AT[4] + 0.5], [0, 1], clamp)} />
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 38, color: ACCENT}}>Hanya: jawab notis RoS</div>
      </div>
      <div style={{position: 'absolute', left: 72, top: 1290, width: W - 144, ...SRC, opacity: ease(t, BLOCK_AT[4] + 0.8, BLOCK_AT[4] + 1.2)}}>Afidavit: pegawai PN berisiko didakwa jika melanggar · The Star, 13 Okt 2026</div>
    </AbsoluteFill>
  );
};
