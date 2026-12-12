import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ACCENT, GLASS, HudLabel, clamp, ease, pop} from '../../components/lab/hud';
import {Gavel, Stamp} from '../radar/fxBold';
import {PAPER, decode, ramp} from '../radar/ui';

// ---------- L07: 1MDB sentence, 26 Dis 2025: 15 years, RM11.38 bilion (Bernama, AP) ----------
export const FINE = {years: 0.4, odo: [1.4, 3.4], ratio: 4.2, appeal: 5.2} as const;
const FINE_RM = 11_380_000_000;
const RATIO = Math.floor(FINE_RM / 50_000_000); // 227 (227.6): kiraan PAKSI
if (RATIO !== 227) throw new Error(`fine ratio ${RATIO}`);

const fmt = (n: number) => 'RM' + Math.round(n).toLocaleString('en-US');

export const Fine: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const y = ease(t, FINE.years, FINE.years + 0.45);
  const o = ease(t, FINE.odo[0] - 0.3, FINE.odo[0]);
  const v = interpolate(t, FINE.odo, [0, FINE_RM], {...clamp, easing: (x) => 1 - (1 - x) ** 3});
  const r = ease(t, FINE.ratio, FINE.ratio + 0.4);
  const ap = ease(t, FINE.appeal, FINE.appeal + 0.4);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 72, right: 72, top: 720, ...GLASS, padding: '24px 30px', opacity: y, transform: `translateY(${(1 - y) * 40}px)`}}>
        <HudLabel text="Penjara, kes 1MDB" />
        <div style={{display: 'flex', alignItems: 'flex-end', gap: 28, marginTop: 12}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 120, lineHeight: 0.9, color: ACCENT, letterSpacing: -5}}>15</div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, color: C.ink, marginBottom: 6}}>TAHUN</div>
        </div>
        <div style={{display: 'flex', gap: 8, marginTop: 18}}>
          {Array.from({length: 15}, (_, i) => (
            <div key={i} style={{flex: 1, height: 22, background: ramp(t, FINE.years + 0.3 + i * 0.05, FINE.years + 0.4 + i * 0.05) > 0.5 ? ACCENT : '#2A2A28'}} />
          ))}
        </div>
      </div>
      <div style={{position: 'absolute', left: 72, right: 72, top: 1020, ...GLASS, padding: '24px 30px', opacity: o, transform: `translateY(${(1 - o) * 40}px)`}}>
        <HudLabel text="Denda, kes 1MDB" />
        <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 70, color: C.ink, marginTop: 12, letterSpacing: -2, fontVariantNumeric: 'tabular-nums'}}>{fmt(v)}</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 34, color: C.ink, marginTop: 14, opacity: r}}>
          Itu lebih <span style={{background: ACCENT, color: C.bg, padding: '0 8px'}}>{RATIO} kali ganda</span> denda RM50 juta.
        </div>
        <div style={{fontFamily: MONO, fontSize: 16, color: C.mid, marginTop: 8, letterSpacing: 1, opacity: r}}>KIRAAN PAKSI</div>
      </div>
      <div style={{position: 'absolute', left: 72, top: 1330, display: 'flex', alignItems: 'center', gap: 14, border: `3px solid ${ACCENT}`, padding: '8px 18px', opacity: ap, transform: `scale(${0.9 + 0.1 * ap})`, transformOrigin: '0 50%'}}>
        <div style={{width: 14, height: 14, borderRadius: 7, background: ACCENT, opacity: Math.floor(t * 2.5) % 2 ? 0.4 : 1}} />
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: ACCENT}}>{decode('RAYUAN DIFAILKAN, 29 DIS 2025', ap, frame, 9)}</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- L08: 14 Okt ruling: stay refused (The Star, Bernama); next, the Court of Appeal ----------
export const RULING = {card: 0.3, rows: 0.9, gavel: 1.8, stamp: 2.45, quote: 3.2, next: 4.6} as const;

export const Ruling: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const k = ease(t, RULING.card, RULING.card + 0.5);
  const rw = ease(t, RULING.rows, RULING.rows + 0.4);
  const q = ease(t, RULING.quote, RULING.quote + 0.4);
  const nx = pop(t, RULING.next, RULING.next + 0.4);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 84, width: W - 168, top: 720, height: 580, background: '#E9E5DA', color: PAPER.ink, padding: '28px 34px', boxSizing: 'border-box', transform: `rotate(${-1 * k}deg) translateY(${(1 - k) * 90}px)`, opacity: k, boxShadow: '0 30px 80px rgba(0,0,0,0.65)'}}>
        <div style={{fontFamily: MONO, fontSize: 18, letterSpacing: 2, color: PAPER.mid}}>MAHKAMAH TINGGI KUALA LUMPUR</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, marginTop: 6, letterSpacing: -1}}>14 Okt 2026</div>
        <div style={{height: 3, background: PAPER.ink, margin: '16px 0'}} />
        <div style={{opacity: rw}}>
          <div style={{fontFamily: MONO, fontSize: 18, letterSpacing: 1.5, color: PAPER.mid}}>PERMOHONAN</div>
          <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, lineHeight: 1.2, marginTop: 4, width: 560}}>Tangguh hukuman penjara dan denda kes 1MDB sementara rayuan berjalan</div>
        </div>
        <div style={{fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: 30, lineHeight: 1.3, marginTop: 22, opacity: q}}>"Ujian keadaan istimewa tidak dipenuhi oleh pemohon."</div>
        <div style={{fontFamily: MONO, fontSize: 16, color: PAPER.mid, marginTop: 8, letterSpacing: 1, opacity: q}}>HAKIM NOOR RUWENA MD NURDIN, DITERJEMAH (THE STAR)</div>
        <div style={{position: 'absolute', left: 640, top: 505}}>
          <Stamp text="DITOLAK" k={interpolate(t, [RULING.stamp, RULING.stamp + 0.3], [0, 1], clamp)} size={64} rot={-10} color="#B8320F" bg="rgba(233,229,218,0.9)" />
        </div>
      </div>
      <Gavel x={860} y={812} k={ease(t, RULING.gavel - 0.6, RULING.gavel - 0.2)} strike={ramp(t, RULING.gavel, RULING.gavel + 0.6)} size={140} />
      {nx > 0 ? (
        <div style={{position: 'absolute', left: 72, right: 72, top: 1345, display: 'flex', alignItems: 'center', gap: 20, opacity: Math.min(1, nx * 2), transform: `translateX(${(1 - nx) * 60}px)`}}>
          <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: C.mid}}>SETERUSNYA</div>
          <svg width={70} height={30} viewBox="0 0 70 30"><path d="M0 15 H58 M46 4 L60 15 L46 26" stroke={ACCENT} strokeWidth={5} fill="none" /></svg>
          <div style={{background: ACCENT, color: C.bg, fontFamily: SANS, fontWeight: 800, fontSize: 40, padding: '4px 16px'}}>Mahkamah Rayuan</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------- L09: the payoff, the road from Kajang ----------
export const TRACK = {head: 0.2, s: [0.8, 2.4, 4.0], dot: [1.2, 5.0], line: 6.0} as const;

type Stop = {when: string; title: string; sub: string; dashed?: boolean; icon: 'bars' | 'house' | 'bars2'};
const STOPS: Stop[] = [
  {when: 'SEKARANG', title: 'Penjara Kajang', sub: 'Tiada laporan RM50 juta dibayar', icon: 'bars'},
  {when: 'JIKA RM50 JUTA DIBAYAR', title: 'Pulang, tahanan di rumah', sub: 'Hingga 23 Ogos 2028', dashed: true, icon: 'house'},
  {when: 'OGOS 2028', title: 'Kembali ke penjara', sub: 'Hukuman 1MDB 15 tahun, kecuali rayuan berjaya', icon: 'bars2'},
];
const STOP_Y = [470, 760, 1050];
const RAIL_X = 140;

const Icon: React.FC<{kind: Stop['icon']; on: boolean}> = ({kind, on}) => {
  const col = on ? C.bg : C.ink;
  return (
    <svg width={56} height={56} viewBox="0 0 56 56">
      {kind === 'house' ? (
        <path d="M8 28 L28 10 L48 28 V48 H34 V36 H22 V48 H8 Z" fill={col} />
      ) : (
        <>
          <rect x={6} y={8} width={44} height={6} fill={col} />
          <rect x={6} y={42} width={44} height={6} fill={col} />
          {[10, 20, 30, 40].map((x) => (
            <rect key={x} x={x} y={8} width={5} height={40} fill={col} />
          ))}
        </>
      )}
    </svg>
  );
};

export const Track: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const head = ease(t, TRACK.head, TRACK.head + 0.4);
  const dotP = interpolate(t, TRACK.dot, [0, 1], {...clamp, easing: (x) => 0.5 - 0.5 * Math.cos(Math.PI * x)});
  const dotY = STOP_Y[0] + 50 + dotP * (STOP_Y[2] - STOP_Y[0]);
  const active = dotP < 0.25 ? 0 : dotP < 0.75 ? 1 : 2;
  const line = ease(t, TRACK.line, TRACK.line + 0.45);
  const sweep = ease(t, TRACK.line + 0.5, TRACK.line + 0.8);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 72, top: 330, fontFamily: MONO, fontSize: 28, letterSpacing: 4, color: C.mid, opacity: head}}>JADI, JALANNYA BEGINI</div>
      <div style={{position: 'absolute', left: RAIL_X - 3, top: STOP_Y[0] + 50, width: 6, height: (STOP_Y[2] - STOP_Y[0]) * ease(t, TRACK.s[0], TRACK.s[2] + 0.5), background: `repeating-linear-gradient(180deg, ${ACCENT} 0 16px, transparent 16px 26px)`, opacity: 0.8}} />
      {STOPS.map((s, i) => {
        const k = ease(t, TRACK.s[i], TRACK.s[i] + 0.45);
        const on = i === active && t > TRACK.dot[0];
        return (
          <div key={s.when} style={{position: 'absolute', left: 72, right: 72, top: STOP_Y[i], display: 'flex', alignItems: 'center', gap: 30, opacity: k, transform: `translateX(${(1 - k) * 50}px)`}}>
            <div style={{width: 136, height: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
              <div style={{width: 96, height: 96, borderRadius: '50%', background: on ? ACCENT : '#121211', border: `3px ${s.dashed ? 'dashed' : 'solid'} ${ACCENT}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: on ? '0 0 40px rgba(255,176,0,0.55)' : 'none'}}>
                <Icon kind={s.icon} on={on} />
              </div>
            </div>
            <div style={{flex: 1, ...GLASS, padding: '18px 24px', border: s.dashed ? '2px dashed rgba(255,176,0,0.55)' : GLASS.border}}>
              <div style={{fontFamily: MONO, fontSize: 19, letterSpacing: 1.5, color: ACCENT}}>{s.when}</div>
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 46, color: C.ink, letterSpacing: -1, marginTop: 4}}>{s.title}</div>
              <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 28, color: '#BDBCB6', marginTop: 4}}>{s.sub}</div>
            </div>
          </div>
        );
      })}
      {t > TRACK.dot[0] - 0.2 ? <div style={{position: 'absolute', left: RAIL_X - 13, top: dotY - 13, width: 26, height: 26, borderRadius: 13, background: '#FFF6DA', boxShadow: `0 0 30px ${ACCENT}`}} /> : null}
      <div style={{position: 'absolute', left: 72, width: W - 144, top: 1310, fontFamily: SANS, fontWeight: 800, fontSize: 52, lineHeight: 1.15, letterSpacing: -1, color: C.ink, opacity: line, transform: `translateY(${(1 - line) * 20}px)`}}>
        Kalau pulang pun, dia dijadual{' '}
        <span style={{position: 'relative', display: 'inline-block', zIndex: 0}}>
          <span style={{position: 'absolute', left: '-0.1em', right: '-0.1em', top: '0.06em', bottom: '-0.02em', background: ACCENT, transform: `scaleX(${sweep})`, transformOrigin: '0 50%', zIndex: -1}} />
          <span style={{color: sweep > 0.5 ? C.bg : C.ink}}>kembali ke penjara</span>
        </span>{' '}
        pada Ogos 2028.
      </div>
    </AbsoluteFill>
  );
};
