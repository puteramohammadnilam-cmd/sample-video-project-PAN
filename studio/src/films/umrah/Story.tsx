import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ACCENT, GLASS, ease, pop, smooth} from '../../components/lab/hud';

// Editorial rule: consumer protection, not religion. No sacred-site imagery; every figure attributed to a ministry,
// parliamentary answer, the consulate or the tribunal; agencies are not named.
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const SRC: React.CSSProperties = {fontFamily: MONO, fontSize: 17, letterSpacing: 1, color: C.mid, textTransform: 'uppercase', lineHeight: 1.45};

// ---------- L02: the hook — 81 days until the guarantee exists ----------
export const HOOK = {a: 0.25, b: 1.0, c: 1.9} as const;
export const Hook: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const beat = (s: number) => pop(t, s, s + 0.2);
  const a = beat(HOOK.a);
  const b = beat(HOOK.b);
  const c = beat(HOOK.c);
  return (
    <AbsoluteFill>
      {a > 0 ? (
        <div style={{position: 'absolute', left: 72, top: 430, display: 'flex', alignItems: 'baseline', gap: 24, opacity: Math.min(1, a * 1.5), transform: `scale(${1.5 - 0.5 * a})`, transformOrigin: '0 60%'}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 300, color: ACCENT, letterSpacing: -12, lineHeight: 0.9}}>81</div>
          <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 70, color: C.ink, letterSpacing: -2}}>hari lagi.</div>
        </div>
      ) : null}
      {b > 0 ? <div style={{position: 'absolute', left: 72, top: 760, width: W - 144, opacity: Math.min(1, b * 1.5), transform: `translateY(${(1 - b) * 20}px)`, fontFamily: SANS, fontWeight: 700, fontSize: 56, color: C.ink, lineHeight: 1.12, letterSpacing: -1}}>Sebelum jaminan bank untuk wang jemaah umrah berkuat kuasa.</div> : null}
      {c > 0 ? <div style={{position: 'absolute', left: 72, top: 1010, opacity: Math.min(1, c * 1.5), transform: `scale(${1.4 - 0.4 * c})`, transformOrigin: '0 60%', background: ACCENT, color: C.bg, fontFamily: SANS, fontWeight: 800, fontSize: 64, padding: '4px 16px', letterSpacing: -1}}>1 Januari 2027</div> : null}
      <div style={{position: 'absolute', left: 72, top: 1130, ...SRC, opacity: ease(t, HOOK.c + 0.4, HOOK.c + 0.8)}}>Notis MOTAC, 11 Mei 2026 · dikira dari 12 Okt</div>
    </AbsoluteFill>
  );
};

// ---------- L05: March 2026 — what being stranded looked like ----------
const LINES: {k: string; v: string; hot?: boolean}[] = [
  {k: '28 Feb – 1 Mac', v: 'MAS batal penerbangan ke Jeddah & Madinah'},
  {k: 'Jemaah terkandas', v: '~1,600', hot: true},
  {k: '6 Mac', v: '243 rakyat Malaysia masih terkandas'},
  {k: 'Tiket pulang', v: 'Ada yang bayar sendiri'},
];
export const RECEIPT = {start: 0.4, total: 4.6} as const;
export const Receipt: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const printed = smooth(t, RECEIPT.start, RECEIPT.start + 3.4);
  const full = 470;
  const h = 120 + printed * (full - 120);
  const shown = Math.floor(printed * (LINES.length + 1.01));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 150, top: 640, width: W - 300, height: h, overflow: 'hidden', background: '#EEEAE0', boxShadow: '0 30px 70px rgba(0,0,0,0.65)', clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 10px), 96% 100%, 92% calc(100% - 10px), 88% 100%, 84% calc(100% - 10px), 80% 100%, 76% calc(100% - 10px), 72% 100%, 68% calc(100% - 10px), 64% 100%, 60% calc(100% - 10px), 56% 100%, 52% calc(100% - 10px), 48% 100%, 44% calc(100% - 10px), 40% 100%, 36% calc(100% - 10px), 32% 100%, 28% calc(100% - 10px), 24% 100%, 20% calc(100% - 10px), 16% 100%, 12% calc(100% - 10px), 8% 100%, 4% calc(100% - 10px), 0 100%)'}}>
        <div style={{padding: '26px 30px', fontFamily: MONO, color: '#1b1a17'}}>
          <div style={{fontSize: 22, letterSpacing: 2, textAlign: 'center'}}>PERJALANAN UMRAH</div>
          <div style={{fontSize: 18, letterSpacing: 1, textAlign: 'center', color: '#5a5650', marginTop: 4}}>MAC 2026 · KONFLIK ASIA BARAT</div>
          <div style={{borderTop: '2px dashed #8a857a', margin: '18px 0'}} />
          {LINES.map((l, i) => (
            <div key={l.k} style={{display: 'flex', justifyContent: 'space-between', gap: 16, fontSize: 21, lineHeight: 1.35, marginBottom: 14, opacity: i < shown ? 1 : 0}}>
              <span style={{color: '#5a5650'}}>{l.k}</span>
              <span style={{textAlign: 'right', fontWeight: l.hot ? 700 : 500, fontSize: l.hot ? 30 : 21}}>{l.v}</span>
            </div>
          ))}
          <div style={{borderTop: '2px dashed #8a857a', margin: '18px 0', opacity: ease(t, RECEIPT.total - 0.3, RECEIPT.total)}} />
          <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 26, fontWeight: 700, opacity: ease(t, RECEIPT.total, RECEIPT.total + 0.4)}}>
            <span>DITANGGUNG OLEH</span>
            <span style={{background: '#1b1a17', color: '#EEEAE0', padding: '0 12px'}}>?</span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- L07: the fraud record ----------
const N = 204;
export const FRAUD = {fill: [0.3, 2.2], ttpm: 3.4} as const;
export const Fraud: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const lit = Math.round(smooth(t, FRAUD.fill[0], FRAUD.fill[1]) * N);
  const cols = 17;
  const cw = (W - 144) / cols;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 72, top: 650, width: W - 144, display: 'flex', flexWrap: 'wrap'}}>
        {Array.from({length: N}, (_, i) => (
          <div key={i} style={{width: cw, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <div style={{width: cw - 12, height: 26, borderRadius: 3, border: `2px solid ${i < lit ? ACCENT : '#2c2a25'}`, background: i < lit ? 'rgba(255,176,0,0.18)' : 'transparent', position: 'relative'}}>
              <div style={{position: 'absolute', right: 10, top: -2, bottom: -2, borderLeft: `2px dashed ${i < lit ? ACCENT : '#2c2a25'}`}} />
            </div>
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', left: 72, top: 1150, ...SRC, color: C.ink}}>1 tiket = 1 aduan penipuan umrah · 2024 – Mei 2025</div>
      <div style={{position: 'absolute', left: 72, top: 1210, width: W - 144, ...GLASS, padding: '16px 20px', boxSizing: 'border-box', opacity: ease(t, FRAUD.ttpm, FRAUD.ttpm + 0.5)}}>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, color: C.ink, lineHeight: 1.25}}>Tribunal Tuntutan Pengguna: <span style={{color: ACCENT}}>562 tuntutan</span> pakej umrah dalam 7 bulan pertama 2024.</div>
        <div style={{...SRC, marginTop: 8}}>Timbalan Menteri KPDN, 2024</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- L08: what a pilgrim can do now ----------
const STEPS: {title: string; sub: string}[] = [
  {title: 'Semak lesen agensi', sub: 'Portal MOTAC'},
  {title: 'Simpan resit, invois & rekod komunikasi', sub: 'Bukti untuk tuntutan'},
  {title: 'Tuntut di Tribunal Tuntutan Pengguna', sub: 'Sehingga RM50,000 · fi RM5 · dalam 3 tahun'},
  {title: 'Daftar di e-Konsular sebelum berlepas', sub: 'Wisma Putra'},
];
export const CHECK_AT = [0.5, 1.4, 2.3, 3.2] as const;
export const Checklist: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  return (
    <AbsoluteFill>
      {STEPS.map((s, i) => {
        const k = ease(t, CHECK_AT[i], CHECK_AT[i] + 0.4);
        const tick = interpolate(t, [CHECK_AT[i] + 0.3, CHECK_AT[i] + 0.6], [0, 1], clamp);
        return (
          <div key={s.title} style={{position: 'absolute', left: 72, top: 640 + i * 175, width: W - 144, height: 150, ...GLASS, padding: '18px 22px', boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 22, opacity: k, transform: `translateX(${(1 - k) * 40}px)`}}>
            <div style={{width: 58, height: 58, flexShrink: 0, border: `3px solid ${ACCENT}`, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <svg width={36} height={36} viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5" fill="none" stroke={ACCENT} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={30} strokeDashoffset={30 * (1 - tick)} /></svg>
            </div>
            <div>
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 32, color: C.ink, lineHeight: 1.15}}>{s.title}</div>
              <div style={{...SRC, color: i === 2 ? ACCENT : C.mid, marginTop: 6}}>{s.sub}</div>
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
