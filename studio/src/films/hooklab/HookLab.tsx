// HOOK LAB (6 Dis 2026): three opening formats tested on a recycled story (RADAR Kenaikan gaji tahunan tidak automatik, 5 Dis).
// Goal: hold viewers past 6 s. Every format puts headline + scope on frame 0, a hit by ~1 s, a new event every <=1.5 s.
// Samples only (8 s each); facts from films/radar/gajitahunan (FMT 3 Dis, penghakiman bertulis 6 Nov). Fable review applied:
// stamp says BOLEH IKUT PRESTASI (court said "may"), key words end at x<=880 (TikTok rail), scope on frame 0, no blur tease.
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, MONO} from '../radar/ui';

const INK = '#F2F0E8';
const LBL = '#A9A8A2';
const BG = '#050505';
const PAPER = '#EDE7D3';
const RED = '#B45309';
const X = 90;
const R = 880; // right edge for key words: clear of the TikTok rail
const W = R - X;
const SRC = 'SUMBER: FMT, 3 DIS 2026';
const SCOPE = 'Keputusan ini tentang perjanjian kolektif satu hotel. Semak kontrak anda.';

type Cue = {at: number; sfx: string; vol: number};
const Sfx = ({cues}: {cues: Cue[]}) => {
  const {fps} = useVideoConfig();
  return (
    <>
      {cues.map((c, i) => (
        <Sequence key={i} from={Math.round(c.at * fps)}>
          <Audio src={staticFile(`radar/sfxn/${c.sfx}.wav`)} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};
const useT = () => useCurrentFrame() / useVideoConfig().fps;
const rise = (k: number, px = 16): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const head = (size: number, color = INK): React.CSSProperties => ({fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.05, letterSpacing: -1, color, textWrap: 'balance'});
const Kick = ({s, top, color = AMBER}: {s: string; top: number; color?: string}) => (
  <div style={{position: 'absolute', left: X, top, fontFamily: MONO, fontWeight: 700, fontSize: 30, letterSpacing: 2, color}}>{s}</div>
);
const Src = ({top, k, s = SRC}: {top: number; k: number; s?: string}) => (
  <div style={{position: 'absolute', left: X, top, width: W, fontFamily: MONO, fontWeight: 700, fontSize: 30, letterSpacing: 1, color: LBL, opacity: k}}>{s}</div>
);
const Brand = () => (
  <div style={{position: 'absolute', left: X, top: 96, fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 3, color: INK}}>
    PAKSI <span style={{color: AMBER}}>RADAR</span> <span style={{color: LBL}}>· PENGHAKIMAN 6 NOV 2026</span>
  </div>
);

/** Hook payslip (ILUSTRASI): value and stamp right-aligned to x=880 so a macro anchored there never runs under the rail. */
const SLIP_TOP = 560;
const ROW_Y = SLIP_TOP + 74 + 74 + 55; // centre of the KENAIKAN TAHUNAN row
export const Slip = ({cut, st, top = SLIP_TOP, left = X}: {cut: number; st: number; top?: number; left?: number}) => (
  <div style={{position: 'absolute', left, top, width: 840, height: 420}}>
    <div style={{position: 'absolute', inset: 0, background: PAPER, borderRadius: 10, boxShadow: '0 16px 40px rgba(0,0,0,0.6)', overflow: 'hidden'}}>
      <div style={{height: 74, background: '#1B1B19', borderBottom: `6px solid ${AMBER}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 50px 0 30px'}}>
        <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 38, letterSpacing: 3, color: INK}}>SLIP GAJI</span>
        <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2, color: LBL}}>ILUSTRASI</span>
      </div>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 74, margin: '0 50px 0 30px', borderBottom: '2px solid #D3CBB2'}}>
        <span style={{fontFamily: MONO, fontWeight: 800, fontSize: 28, letterSpacing: 2, color: '#5E584A'}}>GAJI POKOK</span>
        <span style={{fontFamily: MONO, fontWeight: 800, fontSize: 30, color: '#9A937E'}}>••••••</span>
      </div>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 110, margin: '0 50px 0 30px', borderBottom: '2px solid #D3CBB2'}}>
        <span style={{fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 2, color: '#26241C', width: 260, lineHeight: 1.2}}>KENAIKAN TAHUNAN</span>
        <span style={{position: 'relative', fontFamily: SANS, fontWeight: 900, fontSize: 56, color: cut > 0.5 ? '#77715F' : '#26241C'}}>
          KADAR TETAP
          <span style={{position: 'absolute', left: -6, right: -6, top: '50%', height: 8, background: '#C2410C', transformOrigin: '0 50%', transform: `scaleX(${cut}) rotate(-5deg)`}} />
        </span>
      </div>
    </div>
    <div style={{position: 'absolute', right: 40, top: 290, transformOrigin: '100% 50%', transform: `rotate(-4deg) scale(${1.35 - 0.35 * st})`, opacity: st, border: `6px solid ${RED}`, borderRadius: 8, padding: '6px 18px', fontFamily: MONO, fontWeight: 800, fontSize: 46, letterSpacing: 1, color: RED, background: 'rgba(237,231,211,0.92)', whiteSpace: 'nowrap'}}>BOLEH IKUT PRESTASI</div>
  </div>
);

/** Next story beat (~4.6 s): real CC0 court photo full-bleed on top, scope line big under it. Wipe in, never a crossfade. */
const CaseCard = ({t, at}: {t: number; at: number}) => {
  const k = prog(t, at, at + 0.45, ARRIVE);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, background: BG, transform: `translateX(${(1 - k) * 100}%)`, boxShadow: '-30px 0 60px rgba(0,0,0,0.8)'}}>
      <Img src={staticFile('radar/gaji/istana_crop.jpg')} style={{position: 'absolute', left: 0, top: 0, width: '100%', height: 720, objectFit: 'cover', transform: `scale(${1.04 + 0.05 * prog(t, at, at + 4)})`}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 740, background: `linear-gradient(rgba(5,5,5,0.6), rgba(5,5,5,0) 30%, rgba(5,5,5,0) 70%, ${BG})`}} />
      <Brand />
      <div style={{position: 'absolute', left: X, top: 740, fontFamily: MONO, fontWeight: 600, fontSize: 22, color: LBL}}>FOTO: WOLFIEWHITE, WIKIMEDIA COMMONS, CC0</div>
      <Kick s="KES PEKERJA HOTEL" top={800} />
      <div style={{position: 'absolute', left: X, top: 850, width: W, ...head(52), ...rise(prog(t, at + 0.3, at + 0.7, ARRIVE))}}>
        Kesatuan pekerja hotel membawa pengendali Hotel Grand Millennium ke Mahkamah Rayuan.
      </div>
      <div style={{position: 'absolute', left: X, top: 1110, width: W, ...head(44, '#D9D6CC'), fontWeight: 700, ...rise(prog(t, at + 1.4, at + 1.8, ARRIVE))}}>{SCOPE}</div>
    </div>
  );
};

// ---------- A. BUKTI DEKAT: frame 0 = headline + macro on the evidence; strike 0.35 s, stamp 1.05 s, pull out to the whole slip ----------
export const HookA = () => {
  const t = useT();
  const out = prog(t, 1.6, 2.7, CAMERA);
  const s = 1.45 - 0.45 * out;
  const dy = 100 * (1 - out) + 80 * out;
  const shake = t > 1.05 && t < 1.35 ? Math.sin(t * 90) * 10 * (1.35 - t) * 3.3 : 0;
  const k1 = prog(t, 1.3, 1.7, ARRIVE);
  return (
    <AbsoluteFill style={{background: BG}}>
      <div style={{position: 'absolute', inset: 0, transformOrigin: `${R}px ${ROW_Y}px`, transform: `translate(${shake}px, ${dy}px) scale(${s})`}}>
        <Slip cut={prog(t, 0.35, 0.7, ARRIVE)} st={prog(t, 1.05, 1.3, STAMP)} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 560, background: `linear-gradient(${BG} 86%, rgba(5,5,5,0))`}} />
      <Brand />
      <Kick s="MAHKAMAH RAYUAN · KES PEKERJA HOTEL" top={170} />
      <div style={{position: 'absolute', left: X, top: 218, width: W, ...head(88)}}>
        Kenaikan gaji tahunan <span style={{color: AMBER}}>tidak automatik.</span>
      </div>
      <div style={{position: 'absolute', left: X, top: 1200, width: W, ...head(48), ...rise(k1)}}>Boleh ikut prestasi, kata tiga hakim sebulat suara.</div>
      <Src top={1345} k={prog(t, 2.8, 3.2, ARRIVE)} />
      <CaseCard t={t} at={4.6} />
      <Sfx cues={[{at: 0, sfx: 'paper_slide', vol: 0.3}, {at: 0.35, sfx: 'pen_write', vol: 0.25}, {at: 1.05, sfx: 'gavel', vol: 0.32}, {at: 1.6, sfx: 'whoosh', vol: 0.16}, {at: 4.6, sfx: 'cut', vol: 0.18}]} />
    </AbsoluteFill>
  );
};

// ---------- B. MAHU | PUTUS: claim (small) on top, verdict (big) below, both on frame 0; stamp on the claim at 1.4 s ----------
export const HookB = () => {
  const t = useT();
  const st = prog(t, 1.4, 1.65, STAMP);
  const split = prog(t, 4.4, 4.9, CAMERA);
  return (
    <AbsoluteFill style={{background: BG}}>
      <CaseCard t={t} at={4.6} />
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${-split * 1000}px)`}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 760, background: '#14130F'}} />
        <Brand />
        <Kick s="KESATUAN PEKERJA HOTEL MAHU" top={250} color={LBL} />
        <div style={{position: 'absolute', left: X, top: 300, width: W, ...head(58, '#CFCBBE')}}>Kenaikan tetap setiap tahun, tanpa mengira prestasi.</div>
        <div style={{position: 'absolute', left: X + 20, top: 540, transformOrigin: '0 50%', transform: `rotate(-5deg) scale(${1.4 - 0.4 * st})`, opacity: st, border: `7px solid ${AMBER}`, borderRadius: 8, padding: '6px 22px', fontFamily: MONO, fontWeight: 800, fontSize: 60, letterSpacing: 2, color: AMBER, background: 'rgba(20,19,15,0.9)'}}>RAYUAN DITOLAK</div>
      </div>
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${split * 1200}px)`}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 760, height: 8, background: AMBER}} />
        <Kick s="MAHKAMAH RAYUAN PUTUSKAN" top={820} />
        <div style={{position: 'absolute', left: X, top: 868, width: W, ...head(120, AMBER)}}>Tidak automatik.</div>
        <div style={{position: 'absolute', left: X, top: 1150, width: W, ...head(56), ...rise(prog(t, 0.4, 0.75, ARRIVE))}}>Kenaikan gaji tahunan boleh ikut prestasi.</div>
        <Src top={1330} k={prog(t, 2.4, 2.8, ARRIVE)} s="3 HAKIM SEBULAT SUARA · FMT, 3 DIS 2026" />
      </div>
      <Sfx cues={[{at: 0, sfx: 'impact', vol: 0.24}, {at: 0.4, sfx: 'cut', vol: 0.18}, {at: 1.4, sfx: 'stamp', vol: 0.3}, {at: 4.4, sfx: 'whoosh', vol: 0.18}]} />
    </AbsoluteFill>
  );
};

// ---------- C. SOALAN, JAWAPAN: the viewer's question + the evidence on frame 0, answer drops at 0.4 s, strike + stamp follow ----------
export const HookC = () => {
  const t = useT();
  const ka = prog(t, 0.4, 0.75, STAMP);
  return (
    <AbsoluteFill style={{background: BG}}>
      <Brand />
      <div style={{position: 'absolute', left: X, top: 170, width: W, boxSizing: 'border-box', borderRadius: 44, background: '#1B1B19', border: `3px solid ${AMBER}`, display: 'flex', alignItems: 'center', padding: '22px 36px', gap: 24}}>
        <svg width="50" height="50" viewBox="0 0 54 54" style={{flexShrink: 0}}><circle cx="22" cy="22" r="15" stroke={AMBER} strokeWidth="6" fill="none" /><line x1="33" y1="33" x2="48" y2="48" stroke={AMBER} strokeWidth="7" strokeLinecap="round" /></svg>
        <span style={{fontFamily: SANS, fontWeight: 700, fontSize: 44, lineHeight: 1.15, color: INK}}>Adakah kenaikan gaji tahunan pekerja hotel automatik?</span>
      </div>
      <div style={{position: 'absolute', left: X, top: 380, width: W, transformOrigin: '0 0', transform: `scale(${1.15 - 0.15 * ka})`, opacity: ka}}>
        <div style={{borderLeft: `12px solid ${AMBER}`, paddingLeft: 30}}>
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, letterSpacing: 2, color: AMBER}}>JAWAPAN MAHKAMAH RAYUAN</div>
          <div style={{...head(110), marginTop: 6}}>Tidak automatik.</div>
          <div style={{...head(46, '#D9D6CC'), marginTop: 12, ...rise(prog(t, 1.0, 1.35, ARRIVE))}}>Kenaikan boleh ikut prestasi.</div>
        </div>
      </div>
      <div style={{position: 'absolute', inset: 0, transform: 'translateY(300px) scale(0.92)', transformOrigin: `${X}px ${SLIP_TOP}px`}}>
        <Slip cut={prog(t, 1.6, 1.95, ARRIVE)} st={prog(t, 2.3, 2.55, STAMP)} />
      </div>
      <Src top={1320} k={prog(t, 3.0, 3.4, ARRIVE)} s="3 HAKIM SEBULAT SUARA · FMT, 3 DIS 2026" />
      <CaseCard t={t} at={4.6} />
      <Sfx cues={[{at: 0, sfx: 'type', vol: 0.18}, {at: 0.4, sfx: 'impact', vol: 0.26}, {at: 1.6, sfx: 'pen_write', vol: 0.22}, {at: 2.3, sfx: 'gavel', vol: 0.28}, {at: 4.6, sfx: 'cut', vol: 0.18}]} />
    </AbsoluteFill>
  );
};
