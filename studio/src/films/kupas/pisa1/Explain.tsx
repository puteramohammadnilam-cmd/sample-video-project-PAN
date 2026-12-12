import React from 'react';
import {C} from '../../../lib/theme';
import {MONO, SANS} from '../../../lib/fonts';
import {useBeat} from '../../../lib/timeline';
import {ACCENT, ease, pop, smooth} from '../../../components/lab/hud';
import {Globe, camAt} from '../../radar/globe';
import {ASIA, WORLD} from '../../radar/card';

// Chapter 1 "Apa itu PISA", visual-first (user, 15 Okt: less text, a bold visual per beat, ~2 s hold after the last element).
// Facts (OECD Malaysia country note, 8 Sep 2026): 91 countries and economies, over 760,000 students; ages 15y3m to 16y2m
// with at least 6 years of school; a 2-hour test; every 3 years (2022 delayed from 2021 by COVID-19).
const useT = (id: string) => {
  const {frame, fps, at} = useBeat();
  return {t: (frame - at(id)) / fps, frame};
};
const up = (k: number, d = 24) => ({opacity: k, transform: `translateY(${(1 - k) * d}px)`});
const fmt = (n: number) => Math.round(n).toLocaleString('en-US');

// ---------- L01: the world sits the test ----------
export const WORLD_BEAT = {count: 0.6} as const;
const SPIN = [
  {t: 0, lat: 12, lon: 40, alt: 26000},
  {t: 5.5, lat: 8, lon: 112, alt: 21000},
];
export const World: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  const pose = camAt(SPIN, t);
  const n = ease(t, WORLD_BEAT.count, WORLD_BEAT.count + 1.6);
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <div style={{position: 'absolute', inset: 0, top: 180}}>
        <Globe patches={[WORLD, {tex: 'asia.jpg', box: ASIA, maskA: 'asia_malaysia.png'}]} pose={pose} hl={{'asia_malaysia.png': ease(t, 2.2, 2.8)}} fillAlt={[3000, 9000]} />
      </div>
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(5,5,5,1) 0px, rgba(5,5,5,0.9) 520px, rgba(5,5,5,0) 640px, rgba(5,5,5,0) 1150px, rgba(5,5,5,0.95) 1260px)'}} />
      <div style={{position: 'absolute', left: 72, right: 72, top: 1250, display: 'flex', justifyContent: 'space-between', fontFamily: MONO}}>
        {[
          {v: fmt(91 * n), l: 'NEGARA DAN EKONOMI'},
          {v: `${fmt(760000 * n)}+`, l: 'PELAJAR DIUJI'},
        ].map((c, i) => (
          <div key={c.l} style={{...up(ease(t, WORLD_BEAT.count + i * 0.2, WORLD_BEAT.count + i * 0.2 + 0.4))}}>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 92, letterSpacing: -3, color: i ? ACCENT : C.ink, lineHeight: 1}}>{c.v}</div>
            <div style={{fontSize: 20, letterSpacing: 2, color: C.mid, marginTop: 8}}>{c.l}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ---------- L02: who sits it ----------
export const AGE = {fig: 0.2, card: 0.7, rows: [1.1, 1.6, 2.1]} as const;
export const Age: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  const f = ease(t, AGE.fig, AGE.fig + 0.6);
  const rows: [string, string][] = [
    ['UMUR', '15 tahun 3 bulan\nhingga 16 tahun 2 bulan'],
    ['SEKOLAH', 'Sekurang-kurangnya\n6 tahun bersekolah'],
    ['SETIAP NEGARA', 'Sampel rawak sekolah\ndan pelajar'],
  ];
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO}}>
      <div style={{position: 'absolute', left: 40, top: 560, fontFamily: SANS, fontWeight: 800, fontSize: 620, lineHeight: 1, color: 'transparent', WebkitTextStroke: `4px ${ACCENT}`, opacity: 0.32 * f, letterSpacing: -30}}>15</div>
      <svg width={300} height={560} viewBox="0 0 36 56" style={{position: 'absolute', left: 110, top: 760, opacity: f, transform: `translateY(${(1 - f) * 40}px)`}}>
        <circle cx={18} cy={10} r={9} fill={C.ink} />
        <path d="M4 56 V30 Q4 20 18 20 Q32 20 32 30 V56 Z" fill={C.ink} />
        <rect x={13} y={28} width={10} height={6} rx={1} fill={ACCENT} />
      </svg>
      <div style={{position: 'absolute', left: 450, top: 800, width: 560, background: 'rgba(14,14,13,0.94)', border: `2px solid ${ACCENT}`, padding: '22px 26px', ...up(ease(t, AGE.card, AGE.card + 0.4), 30)}}>
        <div style={{fontSize: 20, letterSpacing: 3, color: ACCENT}}>PESERTA PISA</div>
        {rows.map(([k, v], i) => (
          <div key={k} style={{borderTop: '1.5px solid rgba(242,241,236,0.2)', marginTop: 16, paddingTop: 14, ...up(ease(t, AGE.rows[i], AGE.rows[i] + 0.35), 12)}}>
            <div style={{fontSize: 17, letterSpacing: 2, color: C.mid}}>{k}</div>
            <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 32, lineHeight: 1.2, color: C.ink, whiteSpace: 'pre-line', marginTop: 4}}>{v}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ---------- L03: three domains, applied (OECD definitions paraphrased) ----------
const DOMAINS = [
  {name: 'MATEMATIK', line: 'Guna nombor untuk selesai masalah harian', icon: 'M6 40 L18 26 L28 32 L42 12 M34 12 H42 V20'},
  {name: 'SAINS', line: 'Terangkan fenomena dan nilai bukti', icon: 'M18 6 H30 M20 6 V20 L8 42 Q6 46 10 46 H38 Q42 46 40 42 L28 20 V6 M13 34 H35'},
  {name: 'BACAAN', line: 'Faham, nilai dan guna teks', icon: 'M24 12 Q14 6 4 8 V42 Q14 40 24 46 Q34 40 44 42 V8 Q34 6 24 12 Z M24 12 V46'},
];
export const SUBJ = {cards: [0.3, 0.8, 1.3], flip: [1.5, 2.0, 2.5]} as const;
export const Subjects: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, perspective: 1600}}>
      {DOMAINS.map((d, i) => {
        const k = pop(t, SUBJ.cards[i], SUBJ.cards[i] + 0.4);
        const fl = smooth(t, SUBJ.flip[i], SUBJ.flip[i] + 0.5);
        const back = fl > 0.5;
        return (
          <div key={d.name} style={{position: 'absolute', left: 90, top: 640 + i * 250, width: 900, height: 220, opacity: Math.min(1, k * 2), transform: `translateX(${(1 - k) * 120}px) rotateX(${fl * 180}deg)`, transformStyle: 'preserve-3d'}}>
            <div style={{position: 'absolute', inset: 0, background: back ? ACCENT : 'rgba(14,14,13,0.95)', border: `2px solid ${ACCENT}`, transform: back ? 'rotateX(180deg)' : 'none', display: 'flex', alignItems: 'center', gap: 28, padding: '0 34px'}}>
              <svg width={96} height={96} viewBox="0 0 48 52">
                <path d={d.icon} stroke={back ? C.bg : ACCENT} strokeWidth={3.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div>
                <div style={{fontFamily: SANS, fontWeight: 800, fontSize: back ? 30 : 56, color: back ? C.bg : C.ink, letterSpacing: back ? 0 : 2}}>{back ? d.line : d.name}</div>
                {back ? <div style={{fontSize: 18, letterSpacing: 2, color: '#3A2A00', marginTop: 6}}>{d.name}</div> : null}
              </div>
            </div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 90, top: 1400, fontSize: 18, color: C.mid, letterSpacing: 1, opacity: ease(t, 2.6, 3.0)}}>TAFSIRAN RINGKAS PAKSI DARIPADA RANGKA KERJA OECD</div>
    </div>
  );
};

// ---------- L04: 2 hours, every 3 years ----------
export const CLOCK = {run: [0.2, 1.8], cal: 2.0} as const;
export const Clock: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  const run = smooth(t, CLOCK.run[0], CLOCK.run[1]);
  const secs = Math.round(run * 7200);
  const hh = Math.floor(secs / 3600);
  const mm = Math.floor((secs % 3600) / 60);
  const ss = secs % 60;
  const r = 210;
  const cx = 540;
  const cy = 900;
  const arc = (p: number) => {
    const a = -Math.PI / 2 + p * Math.PI * 2;
    return `M${cx} ${cy - r} A${r} ${r} 0 ${p > 0.5 ? 1 : 0} 1 ${cx + r * Math.cos(a)} ${cy + r * Math.sin(a)}`;
  };
  const years = ['2018', '2022*', '2025'];
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <circle cx={cx} cy={cy} r={r} stroke="#232321" strokeWidth={26} fill="none" />
        {run > 0.001 ? <path d={arc(Math.min(0.9999, run))} stroke={ACCENT} strokeWidth={26} fill="none" strokeLinecap="round" /> : null}
        {Array.from({length: 12}, (_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return <line key={i} x1={cx + (r - 44) * Math.sin(a)} y1={cy - (r - 44) * Math.cos(a)} x2={cx + (r - 30) * Math.sin(a)} y2={cy - (r - 30) * Math.cos(a)} stroke={C.mid} strokeWidth={3} />;
        })}
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: cy - 62, textAlign: 'center'}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 92, color: C.ink, letterSpacing: -2, fontVariantNumeric: 'tabular-nums'}}>
          {hh}:{String(mm).padStart(2, '0')}:{String(ss).padStart(2, '0')}
        </div>
        <div style={{fontSize: 20, letterSpacing: 3, color: C.mid}}>MASA UJIAN</div>
      </div>
      <div style={{position: 'absolute', left: 120, right: 120, top: 1190, display: 'flex', justifyContent: 'space-between'}}>
        {years.map((y, i) => {
          const k = pop(t, CLOCK.cal + i * 0.3, CLOCK.cal + i * 0.3 + 0.35);
          return (
            <div key={y} style={{width: 240, border: `2px solid ${i === 2 ? ACCENT : 'rgba(242,241,236,0.35)'}`, opacity: Math.min(1, k * 2), transform: `scale(${0.7 + 0.3 * k})`}}>
              <div style={{background: i === 2 ? ACCENT : '#1E1E1C', color: i === 2 ? C.bg : C.mid, fontSize: 18, letterSpacing: 2, padding: '4px 10px', fontWeight: 700}}>KITARAN</div>
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 58, color: i === 2 ? ACCENT : C.ink, textAlign: 'center', padding: '10px 0'}}>{y}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 120, top: 1350, fontSize: 18, color: C.mid, letterSpacing: 1, opacity: ease(t, CLOCK.cal + 0.9, CLOCK.cal + 1.2)}}>*KITARAN 2022 DITANGGUH DARI 2021 KERANA COVID-19</div>
    </div>
  );
};

// ---------- L06: the OECD's own sentence, as a document zoom ----------
export const DOC = {card: 0.2, mark: [1.0, 1.8], tr: 2.0} as const;
export const OecdDoc: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  const k = ease(t, DOC.card, DOC.card + 0.5);
  const zoom = 1 + 0.08 * smooth(t, 0, 4);
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <div style={{position: 'absolute', left: 70, top: 620, width: 940, height: 760, background: '#ECEAE3', transform: `rotate(-1.5deg) scale(${zoom})`, transformOrigin: '50% 40%', opacity: k, boxShadow: '0 40px 80px rgba(0,0,0,0.6)', fontFamily: MONO, color: '#0D0D0C', padding: '34px 40px', boxSizing: 'border-box'}}>
        <div style={{fontSize: 18, letterSpacing: 2, color: '#5E5D58'}}>PISA 2025 RESULTS, COUNTRY NOTE: MALAYSIA</div>
        {Array.from({length: 3}, (_, i) => (
          <div key={i} style={{height: 12, background: '#C9C6BD', marginTop: 22, width: `${90 - i * 12}%`}} />
        ))}
        <div style={{marginTop: 40, fontSize: 40, lineHeight: 1.45, color: '#0D0D0C'}}>
          Students in Malaysia scored{' '}
          <span style={{backgroundImage: `linear-gradient(${ACCENT}, ${ACCENT})`, backgroundRepeat: 'no-repeat', backgroundSize: `${ease(t, DOC.mark[0], DOC.mark[1]) * 100}% 100%`, padding: '0 4px', fontWeight: 700}}>less than the OECD average</span>{' '}
          in mathematics, reading and science.
        </div>
        <div style={{fontSize: 18, color: '#5E5D58', marginTop: 18, letterSpacing: 1}}>OECD (2026), PISA 2025 RESULTS, COUNTRY NOTE: MALAYSIA, 8 SEP 2026</div>
        <div style={{position: 'absolute', left: 40, right: 40, top: 520}}>
          {Array.from({length: 4}, (_, i) => (
            <div key={i} style={{height: 12, background: '#C9C6BD', marginTop: 22, width: `${95 - i * 9}%`}} />
          ))}
        </div>
      </div>
      <div style={{position: 'absolute', left: 90, right: 90, top: 1480, fontFamily: SANS, fontWeight: 700, fontSize: 32, lineHeight: 1.25, color: C.ink, ...up(ease(t, DOC.tr, DOC.tr + 0.4), 14)}}>
        Maksudnya: pelajar Malaysia skor bawah purata OECD dalam matematik, bacaan dan sains.
      </div>
    </div>
  );
};
