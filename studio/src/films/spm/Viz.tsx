import React from 'react';
import {BRAND, C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ARRIVE, CAMERA, STAMP, prog} from '../../lib/motion';
import {RollingNumber} from '../../components/motion/RollingNumber';

// Visuals for the SPM FOKUS (facts: research/fokus_spm_jerebu_facts.md). Everything sits in the y 640 to 1290 band:
// the line text is above (top 330) and the event rail at 1340.

const A = BRAND.accent;
const TOP = 640;
const X = 72;
const CW = (W - 2 * X) / 7; // calendar cell width
const CH = 96;
const CLOSED = [8, 9, 12, 13, 14, 15, 16]; // all Johor schools shut (state + JPNJ notices)
const FIRST_COL = 3; // 1 Okt 2026 is a Thursday; weeks start Monday
const cell = (d: number) => {
  const i = d - 1 + FIRST_COL;
  return {x: X + (i % 7) * CW, y: TOP + 70 + Math.floor(i / 7) * CH};
};
const DAYS = ['ISN', 'SEL', 'RAB', 'KHA', 'JUM', 'SAB', 'AHD'];

/** Johor's October: the 7 closed school days, SPM's first day, and (per line) the open question about Monday 19 Okt. */
export const Calendar: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const mode = id === 'L01' ? 'stamp' : id === 'L04' ? 'monday' : 'held';
  const stampAt = (i: number) => (mode === 'stamp' ? 0.7 + i * 0.16 : -1);
  const ring = mode === 'stamp' ? prog(t, 2.1, 2.5, ARRIVE) : 1;
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO}}>
      <div style={{position: 'absolute', left: X, top: TOP - 4, right: X, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
        <span style={{fontSize: 30, fontWeight: 500, letterSpacing: 4, color: C.ink}}>OKTOBER 2026</span>
        <span style={{fontSize: 22, letterSpacing: 3, background: A, color: C.bg, padding: '3px 10px'}}>SEKOLAH JOHOR</span>
      </div>
      {DAYS.map((d, i) => (
        <div key={d} style={{position: 'absolute', left: X + i * CW, top: TOP + 40, width: CW, textAlign: 'center', fontSize: 19, letterSpacing: 2, color: i >= 5 ? C.mid : '#BDBCB6'}}>{d}</div>
      ))}
      {Array.from({length: 31}, (_, k) => {
        const d = k + 1;
        const {x, y} = cell(d);
        const ci = CLOSED.indexOf(d);
        const s = ci >= 0 ? (mode === 'stamp' ? prog(t, stampAt(ci), stampAt(ci) + 0.22, STAMP) : 1) : 0;
        const weekend = (d - 1 + FIRST_COL) % 7 >= 5;
        return (
          <div key={d} style={{position: 'absolute', left: x + 4, top: y + 4, width: CW - 8, height: CH - 8, border: `1px solid ${weekend ? '#2A2A27' : '#3A3A37'}`, background: s > 0 ? `rgba(255,176,0,${0.22 * s})` : 'transparent'}}>
            <div style={{position: 'absolute', left: 10, top: 6, fontSize: 26, fontWeight: 500, color: weekend ? C.mid : C.ink}}>{d}</div>
            {s > 0 ? (
              <div style={{position: 'absolute', right: 6, bottom: 8, fontSize: 17, fontWeight: 500, letterSpacing: 1, color: C.bg, background: A, padding: '1px 6px', transform: `scale(${1 + 0.8 * (1 - s)}) rotate(-6deg)`, opacity: s}}>TUTUP</div>
            ) : null}
          </div>
        );
      })}
      {/* SPM day */}
      {(() => {
        const {x, y} = cell(26);
        return (
          <div style={{position: 'absolute', left: x - 6, top: y - 6, width: CW + 12, height: CH + 12, border: `5px solid ${A}`, borderRadius: 14, opacity: ring, transform: `scale(${1.3 - 0.3 * ring})`}}>
            <div style={{position: 'absolute', left: '50%', top: '100%', transform: 'translate(-50%, 6px)', fontSize: 24, fontWeight: 500, color: C.bg, background: A, padding: '2px 10px', whiteSpace: 'nowrap'}}>SPM MULA</div>
          </div>
        );
      })()}
      {mode === 'monday' ? <Monday t={t} /> : null}
    </div>
  );
};

/** L04: Monday 19 Okt, not announced yet. */
const Monday: React.FC<{t: number}> = ({t}) => {
  const {x, y} = cell(19);
  const k = prog(t, 0.4, 0.8, ARRIVE);
  const pulse = 1 + 0.05 * Math.sin(t * Math.PI * 2);
  return (
    <div style={{position: 'absolute', left: x + 4, top: y + 4, width: CW - 8, height: CH - 8, border: `3px dashed ${A}`, opacity: k, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, color: A, transform: `scale(${pulse})`}}>?</span>
    </div>
  );
};

/** L02: the candidates and the exam calendar, BM oral first. */
const ROWS: [string, string][] = [
  ['26 hingga 29 Okt', 'Ujian Bertutur Bahasa Melayu'],
  ['2 hingga 5 Nov', 'Ujian Bertutur Bahasa Inggeris'],
  ['16 hingga 18 Nov', 'Ujian Amali Sains'],
  ['23 Nov hingga 17 Dis', 'Kertas bertulis'],
];
export const Schedule: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const k = prog(t, 0.2, 0.6, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <div style={{position: 'absolute', left: X, top: TOP, opacity: k, transform: `translateY(${(1 - k) * 20}px)`}}>
        <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 150, lineHeight: 1, color: A, letterSpacing: -4}}>420,879</span>
        <span style={{fontFamily: MONO, fontSize: 34, color: C.ink, marginLeft: 18}}>calon</span>
      </div>
      {ROWS.map(([d, what], i) => {
        const r = prog(t, 0.9 + i * 0.3, 1.3 + i * 0.3, ARRIVE);
        const first = i === 0;
        return (
          <div key={d} style={{position: 'absolute', left: X, right: X, top: TOP + 200 + i * 100, height: 84, display: 'flex', alignItems: 'center', gap: 24, opacity: r, transform: `translateX(${(1 - r) * -30}px)`, background: first ? A : 'rgba(255,255,255,0.05)', color: first ? C.bg : C.ink, padding: '0 22px', boxSizing: 'border-box'}}>
            <span style={{fontFamily: MONO, fontWeight: 500, fontSize: 28, width: 330, flexShrink: 0}}>{d}</span>
            <span style={{fontFamily: SANS, fontWeight: 700, fontSize: 32}}>{what}</span>
          </div>
        );
      })}
    </div>
  );
};

/** L05 to L07: KPM's closure threshold on an IPU scale; the line moves to each new value. */
const LEVELS: Record<string, [number, number]> = {L05: [200, 200], L06: [200, 180], L07: [180, 200]};
const SCALE: [number, number] = [100, 250];
const yOf = (v: number) => TOP + 560 - ((v - SCALE[0]) / (SCALE[1] - SCALE[0])) * 540;
export const Threshold: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const [from, to] = LEVELS[id] ?? [200, 200];
  const v = from + (to - from) * prog(t, 0.6, 1.8, CAMERA);
  const y = yOf(v);
  const three = id === 'L06' ? prog(t, 1.9, 2.3, ARRIVE) : 0;
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO}}>
      <div style={{position: 'absolute', left: X, top: yOf(SCALE[1]), height: yOf(SCALE[0]) - yOf(SCALE[1]), width: 3, background: '#3A3A37'}} />
      {[100, 150, 200, 250].map((g) => (
        <div key={g} style={{position: 'absolute', left: X + 14, top: yOf(g) - 14, fontSize: 22, color: C.mid}}>{g}</div>
      ))}
      <div style={{position: 'absolute', left: X + 70, right: X, top: yOf(SCALE[1]), height: yOf(SCALE[0]) - yOf(SCALE[1]), background: 'linear-gradient(to top, rgba(255,176,0,0.02), rgba(255,176,0,0.12))'}} />
      <div style={{position: 'absolute', left: X + 70, right: X, top: y - 2, height: 5, background: A, boxShadow: `0 0 18px ${A}`}} />
      <div style={{position: 'absolute', right: X, top: y - 112, display: 'flex', alignItems: 'flex-end', gap: 14}}>
        <span style={{fontSize: 24, letterSpacing: 2, color: C.ink, marginBottom: 14}}>TUTUP SEKOLAH JIKA IPU</span>
        <RollingNumber value={v} digits={3} size={96} />
      </div>
      {three > 0 ? (
        <div style={{position: 'absolute', left: X + 70, right: X, top: yOf(150) - 2, opacity: three}}>
          <div style={{height: 3, borderTop: `3px dashed ${A}`}} />
          <div style={{fontSize: 22, color: A, marginTop: 8}}>ATAU ATAS 150 TIGA HARI BERTURUT</div>
        </div>
      ) : null}
    </div>
  );
};

/** L08: what KPM postponed, and what it has not addressed yet. */
export const Status: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const row = (i: number, what: string, sub: string, stamp: string, stampAt: number) => {
    const k = prog(t, 0.3 + i * 0.5, 0.7 + i * 0.5, ARRIVE);
    const s = prog(t, stampAt, stampAt + 0.25, STAMP);
    return (
      <div style={{position: 'absolute', left: X, right: X, top: TOP + 40 + i * 260, height: 210, border: '2px solid #3A3A37', padding: '26px 30px', boxSizing: 'border-box', opacity: k, transform: `translateY(${(1 - k) * 20}px)`}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, color: C.ink}}>{what}</div>
        <div style={{fontFamily: MONO, fontSize: 24, color: C.mid, marginTop: 6}}>{sub}</div>
        <div style={{position: 'absolute', right: 26, top: 60, opacity: Math.min(1, s * 4), transform: `scale(${1 + 1.1 * (1 - s)}) rotate(-7deg)`, border: `6px solid ${A}`, color: A, fontFamily: MONO, fontWeight: 500, fontSize: 34, letterSpacing: 2, padding: '4px 14px', background: 'rgba(5,5,5,0.9)'}}>{stamp}</div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0}}>
      {row(0, 'UASA', 'minggu depan', 'DITANGGUHKAN', 1.0)}
      {row(1, 'SPM', 'mula 26 Okt', 'BELUM ADA KENYATAAN', 2.6)}
    </div>
  );
};

/** L09: who said it. */
export const Speaker: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const k = prog(t, 0.8, 1.2, ARRIVE);
  return (
    <div style={{position: 'absolute', left: X, right: X, top: 1010, opacity: k, transform: `translateY(${(1 - k) * 16}px)`, display: 'flex', alignItems: 'stretch', gap: 0}}>
      <div style={{width: 8, background: A}} />
      <div style={{padding: '14px 22px', background: 'rgba(255,255,255,0.05)'}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, color: C.ink}}>Amirudin Shari</div>
        <div style={{fontFamily: MONO, fontSize: 24, color: C.mid, marginTop: 4}}>MENTERI BESAR SELANGOR, 9 OKT</div>
      </div>
    </div>
  );
};
