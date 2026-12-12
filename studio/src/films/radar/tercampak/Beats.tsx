// On-screen layers for RADAR Tercampak (22 Nov 2026), outside the 3D hero: the lit highway and its location caveat, and the closing card
// (known, unknown, witness appeal, sign-off). Every string traces to research/radar_tercampak_facts.md (Bernama BM, IPD Petaling Jaya).
// Sensitive: two deaths. Text only, no names, no photo, no crash picture, no sound beyond the soft core kit.
import React from 'react';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {Proj} from '../Radar';
import {CamPose, Globe, Patch, projector} from '../globe';
import {FollowPill} from '../../../components/silent/Follow';
import {FH_PJ} from './road';

export const LBL = '#A9A8A2';
export const INK = '#F2F0E8';
const X0 = 112;
const W0 = 830; // clear of TikTok's right rail
export const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
export const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const readS = (w: number) => Math.round((w / 3 + 0.4) * 20) / 20;
const rise = (k: number, px = 12): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const said = (size: number, color = INK): React.CSSProperties => ({fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.1, letterSpacing: -size * 0.012, color, textWrap: 'balance'});

export const S = {
  km: 'KM 34, arah Kuala Lumpur (lokasi tepat tidak dinyatakan)',
  driver: 'Pemandu, lelaki dipercayai berusia 20-an, melarikan diri. Polis sedang mengesan.',
  law: 'Disiasat ikut Seksyen 41(1), Akta Pengangkutan Jalan 1987.',
  unknown: 'Belum ditahan, setakat Ahad 22 Nov, 8.30 pagi.',
  car: 'Mercedes-Benz warna emas, kira-kira 5.30 pagi, arah Kuala Lumpur.',
  appeal: 'Ada maklumat? Hubungi IPD Petaling Jaya,',
  phone: '03-7966 2222',
  signOff: 'Takziah kepada keluarga.',
};
export const KM_S = readS(wordsOf(S.km)) + 0.3;

// ---------- the lit highway (Petaling Jaya segment) ----------
export const RoadLine: React.FC<{t: number; proj: Proj; from: number; to: number}> = ({t, proj, from, to}) => {
  const k = life(t, from, to, 0.5, 0.4);
  if (k <= 0) return null;
  const draw = prog(t, from, from + 1.6, ARRIVE);
  const paths = FH_PJ.map((w) => {
    const pts = w.map(([la, lo]) => proj(la, lo));
    return pts.every((p) => p.visible) ? `M${pts.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join('L')}` : null;
  }).filter((d): d is string => d !== null);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: k}}>
      {[{w: 16, o: 0.22}, {w: 5, o: 0.95}].map((s) => (
        <g key={s.w} fill="none" stroke={AMBER} strokeWidth={s.w} strokeLinecap="round" strokeLinejoin="round" opacity={s.o}>
          {paths.map((d, i) => (
            <path key={i} d={d} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
          ))}
        </g>
      ))}
    </svg>
  );
};

export const KmChip: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from, to, 0.4, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: X0 - 30, top: 740, width: W0 + 40, boxSizing: 'border-box', padding: '12px 20px', background: 'rgba(5,5,5,0.88)', border: '2px solid #3A3A37', ...said(34), ...rise(k, 10)}}>
      <span style={{color: AMBER}}>KM 34, arah Kuala Lumpur</span> (lokasi tepat tidak dinyatakan)
    </div>
  );
};

// ---------- closing card over the night map: known, gap, witness appeal, sign-off ----------
const readC = (w: number) => Math.round((w / 3.3 + 0.35) * 20) / 20; // lines fade in while the reader is still on the one before
const T_DRIVER = 0.3;
const T_UNK = T_DRIVER + readC(wordsOf(S.driver));
const T_CAR = T_UNK + readC(wordsOf(S.unknown)) + 0.1;
const T_APPEAL = T_CAR + readC(wordsOf(S.car));
const T_SIGN = T_APPEAL + readC(wordsOf(S.appeal, S.phone)) + 0.2;
export const CLOSE_S = Math.round((T_SIGN + 1.3) * 20) / 20;

export const ClosingCard: React.FC<{t: number; from: number; to: number; followAt: number; patches: Patch[]; pose: (k: number) => CamPose}> = ({t, from, to, followAt, patches, pose}) => {
  const k = life(t, from, to + 1, 0.4, 0.01);
  if (k <= 0) return null;
  const T = t - from;
  const cam = pose(Math.min(1, Math.max(0, T / (to - from))));
  const v = (a: number) => life(T, a, 99, 0.4, 0.01);
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <div style={{position: 'absolute', inset: 0, opacity: k}}>
        <Globe patches={patches} pose={cam} hl={{}} night={1} />
        <RoadLine t={9} proj={projector(cam)} from={0} to={99} />
        <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.8)'}} />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: k}}>
        <div style={{position: 'absolute', left: X0, top: 470, width: W0, ...said(48), ...rise(v(T_DRIVER))}}>
          Pemandu, lelaki dipercayai berusia 20-an, <span style={{color: AMBER}}>melarikan diri.</span> Polis sedang mengesan.
        </div>
        <div style={{position: 'absolute', left: X0, top: 655, width: W0, boxSizing: 'border-box', padding: '10px 18px', border: '3px dashed #77756E', background: 'rgba(5,5,5,0.55)', ...said(40, '#D6D4CB'), ...rise(v(T_UNK), 8)}}>{S.unknown}</div>
        <div style={{position: 'absolute', left: X0, top: 790, width: 330, height: 4, background: AMBER, opacity: v(T_CAR)}} />
        <div style={{position: 'absolute', left: X0, top: 812, width: W0, ...said(44), ...rise(v(T_CAR))}}>
          Mercedes-Benz warna emas, <span style={{whiteSpace: 'nowrap'}}>kira-kira</span> 5.30 pagi, arah Kuala Lumpur.
        </div>
        <div style={{position: 'absolute', left: X0, top: 935, whiteSpace: 'nowrap', ...said(40, '#D6D4CB'), textWrap: 'nowrap', ...rise(v(T_APPEAL))}}>{S.appeal}</div>
        <div style={{position: 'absolute', left: X0, top: 1012, fontFamily: MONO, fontWeight: 800, fontSize: 76, letterSpacing: 2, color: AMBER, textShadow: '0 0 14px #050505', ...rise(v(T_APPEAL + 0.4))}}>{S.phone}</div>
      </div>
      <div style={{position: 'absolute', left: X0, top: 1125, width: W0, ...said(52, INK), textShadow: '0 0 14px #050505', ...rise(v(T_SIGN))}}>{S.signOff}</div>
      <div style={{position: 'absolute', right: 56, top: 236}}>{t - followAt > 0 && t - followAt < 3.2 ? <FollowPill t={t - followAt} dur={3.2} floor /> : null}</div>
    </div>
  );
};
