import React from 'react';
import {C} from '../../../lib/theme';
import {MONO, SANS} from '../../../lib/fonts';
import {useBeat} from '../../../lib/timeline';
import {ACCENT, ease, pop, smooth} from '../../../components/lab/hud';
import {ClipCard} from '../../../components/Cards';
import {FollowPill} from '../../../components/silent/Follow';

// PISA Part 1, detail beats: top performers, the straight-A count, the headline wall, SPM vs PISA side by side, and the
// series roadmap that replaces the closing question (user, 15 Okt: tell viewers this is part 1 of 4 and to wait for part 2).
const useT = (id: string) => {
  const {frame, fps, at} = useBeat();
  return {t: (frame - at(id)) / fps, frame};
};
const up = (k: number, d = 24) => ({opacity: k, transform: `translateY(${(1 - k) * d}px)`});
const GREY = '#3A3A37';
const BODY = 'M4 56 V30 Q4 20 18 20 Q32 20 32 30 V56 Z';

const Fig: React.FC<{x: number; y: number; s: number; part: number; id: string}> = ({x, y, s, part, id}) => (
  <svg x={x} y={y} width={36 * s} height={56 * s} viewBox="0 0 36 56" overflow="visible">
    <clipPath id={id}>
      <rect x={0} y={56 * (1 - part)} width={36} height={56 * part} />
    </clipPath>
    <g fill={GREY}>
      <circle cx={18} cy={10} r={9} />
      <path d={BODY} />
    </g>
    {part > 0 ? (
      <g fill={ACCENT} clipPath={`url(#${id})`}>
        <circle cx={18} cy={10} r={9} />
        <path d={BODY} />
      </g>
    ) : null}
  </svg>
);

// ---------- L11: top level (5 and 6), Malaysia 0.6 vs OECD 8 per 100 ----------
export const TOP = {grids: 0.3, fill: [1.0, 2.2]} as const;
export const Top: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  const f = smooth(t, TOP.fill[0], TOP.fill[1]);
  const panel = (label: string, v: number, x: number, hot: boolean) => {
    const lit = v * f;
    return (
      <g>
        {Array.from({length: 100}, (_, i) => {
          const part = Math.max(0, Math.min(1, lit - i));
          return <Fig key={i} id={`top${x}_${i}`} x={x + (i % 10) * 42} y={760 + Math.floor(i / 10) * 58} s={1} part={part} />;
        })}
        <text x={x} y={1390} fontFamily={MONO} fontSize={22} letterSpacing={2} fill={hot ? ACCENT : C.ink}>
          {label}
        </text>
      </g>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO}}>
      <div style={{position: 'absolute', left: 90, top: 700, fontSize: 19, letterSpacing: 2, color: C.mid, opacity: ease(t, 0.1, 0.4)}}>SETIAP 100 PELAJAR, TAHAP 5 DAN 6 MATEMATIK</div>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: ease(t, TOP.grids, TOP.grids + 0.4)}}>
        {panel('MALAYSIA', 0.6, 90, true)}
        {panel('PURATA OECD', 8, 570, false)}
      </svg>
      {(() => {
        const r = pop(t, TOP.fill[1] - 0.2, TOP.fill[1] + 0.2);
        return r > 0 ? (
          <>
            <div style={{position: 'absolute', left: 90 + 18 - 46, top: 760 + 28 - 46, width: 92, height: 92, borderRadius: '50%', border: `4px solid ${ACCENT}`, transform: `scale(${2 - r})`, opacity: Math.min(1, r * 2), boxShadow: `0 0 24px ${ACCENT}`}} />
            <div style={{position: 'absolute', left: 150, top: 700 + 28, fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.bg, background: ACCENT, padding: '2px 10px', opacity: Math.min(1, r * 2)}}>0.6, kurang seorang</div>
          </>
        ) : null;
      })()}
      <div style={{position: 'absolute', left: 90, top: 1420, fontFamily: SANS, fontWeight: 800, fontSize: 80, color: ACCENT, ...up(ease(t, TOP.fill[1] - 0.3, TOP.fill[1]), 16)}}>0.6%</div>
      <div style={{position: 'absolute', left: 570, top: 1420, fontFamily: SANS, fontWeight: 800, fontSize: 80, color: C.ink, ...up(ease(t, TOP.fill[1] - 0.3, TOP.fill[1]), 16)}}>8%</div>
    </div>
  );
};

// ---------- L14: 13,779 all-A candidates ----------
export const ALLA = {count: [0.2, 2.0], rain: 0.2} as const;
const RAIN = Array.from({length: 60}, (_, i) => {
  const r = (a: number) => {
    const x = Math.sin((i + 1) * a * 12.9898) * 43758.5453;
    return x - Math.floor(x);
  };
  return {x: 60 + r(1) * 940, delay: r(2) * 1.6, rot: (r(3) - 0.5) * 40, s: 0.6 + r(4) * 0.8, y: 600 + r(5) * 820};
});
export const StraightA: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  const n = smooth(t, ALLA.count[0], ALLA.count[1]);
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO}}>
      {RAIN.map((a, i) => {
        const k = pop(t, ALLA.rain + a.delay, ALLA.rain + a.delay + 0.3);
        if (k <= 0) return null;
        return (
          <div key={i} style={{position: 'absolute', left: a.x, top: a.y, width: 70 * a.s, height: 70 * a.s, border: `${3 * a.s}px solid ${ACCENT}`, color: ACCENT, fontFamily: SANS, fontWeight: 800, fontSize: 46 * a.s, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.35 * Math.min(1, k * 2), transform: `rotate(${a.rot}deg) scale(${1.6 - 0.6 * k})`}}>
            A
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 0, right: 0, top: 880, textAlign: 'center'}}>
        <div style={{display: 'inline-block', background: 'rgba(5,5,5,0.85)', padding: '20px 40px'}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 190, lineHeight: 1, letterSpacing: -8, color: C.ink, fontVariantNumeric: 'tabular-nums'}}>{Math.round(13779 * n).toLocaleString('en-US')}</div>
          <div style={{fontSize: 26, letterSpacing: 3, color: ACCENT, marginTop: 10}}>CALON DAPAT SEMUA A</div>
          <div style={{fontSize: 20, color: C.mid, marginTop: 10, opacity: ease(t, ALLA.count[1], ALLA.count[1] + 0.4)}}>3.55% daripada 413,299 calon SPM 2025</div>
        </div>
      </div>
    </div>
  );
};

// ---------- L15: the headline wall (exact headlines, rebuilt as clipping cards) ----------
const HEADS = [
  {outlet: 'The Star', when: '14 Okt 2026', headline: 'Gap between SPM results and Pisa scores puzzling, says Dr Wee', highlight: 'Gap between SPM results and Pisa scores'},
  {outlet: 'FMT', when: '13 Okt 2026', headline: 'Ministry defends SPM standard fixing as Pisa math scores hit historic low', highlight: 'historic low'},
  {outlet: 'Sinar Bestari', when: '14 Okt 2026', headline: 'KPM perkukuh usaha tangani jurang penguasaan Matematik murid', highlight: 'jurang penguasaan Matematik'},
];
export const HEADLINES = {cards: [0.2, 0.9, 1.6]} as const;
export const Headlines: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  return (
    <div style={{position: 'absolute', inset: 0, perspective: 1800}}>
      <div style={{position: 'absolute', inset: 0, transform: `rotateX(${6 - 4 * smooth(t, 0, 4)}deg) rotateY(${-6 + 8 * smooth(t, 0, 4)}deg)`, transformOrigin: '50% 900px'}}>
        {HEADS.map((h, i) => (
          <div key={h.outlet} style={{position: 'absolute', inset: 0, transform: `translateX(${(i - 1) * 26}px) rotate(${(i - 1) * 2.5}deg)`}}>
            <ClipCard outlet={h.outlet} when={h.when} headline={h.headline} highlight={h.highlight} k={ease(t, HEADLINES.cards[i], HEADLINES.cards[i] + 0.5)} x={90} y={640 + i * 250} w={900} />
          </div>
        ))}
      </div>
    </div>
  );
};

// ---------- L18: SPM and PISA side by side ----------
const ROWS: [string, string, string][] = [
  ['SIAPA', 'Semua calon Tingkatan 5\n413,299 calon', 'Sampel remaja 15 tahun\n7,624 pelajar'],
  ['UKUR', 'Penguasaan sukatan pelajaran', 'Guna ilmu dalam situasi sebenar'],
  ['MARKAH', 'Gred A+ hingga G, melalui penetapan standard', 'Skor skala antarabangsa, banding 91 negara'],
];
export const COMPARE = {head: 0.2, rows: [0.7, 1.3, 1.9]} as const;
export const Compare: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  return (
    <div style={{position: 'absolute', left: 72, top: 640, width: 936, fontFamily: MONO}}>
      <div style={{display: 'flex', gap: 16, ...up(ease(t, COMPARE.head, COMPARE.head + 0.4), 14)}}>
        <div style={{width: 150}} />
        <div style={{flex: 1, background: C.ink, color: C.bg, fontFamily: SANS, fontWeight: 800, fontSize: 52, textAlign: 'center', padding: '10px 0'}}>SPM</div>
        <div style={{flex: 1, background: ACCENT, color: C.bg, fontFamily: SANS, fontWeight: 800, fontSize: 52, textAlign: 'center', padding: '10px 0'}}>PISA</div>
      </div>
      {ROWS.map(([k, a, b], i) => {
        const r = ease(t, COMPARE.rows[i], COMPARE.rows[i] + 0.45);
        return (
          <div key={k} style={{display: 'flex', gap: 16, marginTop: 16, ...up(r, 18)}}>
            <div style={{width: 150, fontSize: 20, letterSpacing: 2, color: C.mid, paddingTop: 22}}>{k}</div>
            {[a, b].map((v, j) => (
              <div key={j} style={{flex: 1, minHeight: 150, background: 'rgba(14,14,13,0.95)', border: `2px solid ${j ? ACCENT : 'rgba(242,241,236,0.35)'}`, padding: '18px 20px', fontFamily: SANS, fontWeight: 700, fontSize: 30, lineHeight: 1.22, color: C.ink, whiteSpace: 'pre-line', boxSizing: 'border-box'}}>
                {v}
              </div>
            ))}
          </div>
        );
      })}
      <div style={{fontSize: 18, letterSpacing: 1, color: C.mid, marginTop: 22, opacity: ease(t, 2.4, 2.8)}}>SUMBER: OECD; KPM VIA BERNAMA (13 OKT 2026); LEMBAGA PEPERIKSAAN VIA RTM</div>
    </div>
  );
};

// ---------- L21: series roadmap, part 1 of 4 done ----------
const PARTS = [
  {n: 1, title: 'SPM cemerlang, PISA jatuh'},
  {n: 2, title: 'Cuba jawab soalan PISA sebenar'},
  {n: 3, title: 'Kenapa markah matematik jatuh?'},
  {n: 4, title: 'Negara lain buat apa?'},
];
export const NEXT = {head: 0.1, rows: [0.6, 1.0, 1.4, 1.8], pill: 2.6} as const;
export const Next: React.FC<{id: string}> = ({id}) => <NextCard id={id} part={1} />;
/** Series roadmap after part `part`: earlier parts done, the next one pulsing, later ones to come. */
export const NextCard: React.FC<{id: string; part: number}> = ({id, part}) => {
  const {t, frame} = useT(id);
  const pulse = 0.5 + 0.5 * Math.sin(frame / 6);
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO}}>
      <div style={{position: 'absolute', left: 72, top: 330, ...up(ease(t, NEXT.head, NEXT.head + 0.4), 20)}}>
        <div style={{fontSize: 22, letterSpacing: 4, color: ACCENT}}>PAKSI KUPAS: PISA 2025</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 84, lineHeight: 1.02, letterSpacing: -2.5, color: C.ink, marginTop: 10}}>
          {part >= 4 ? 'Siri PISA' : `Bahagian ${part} dari 4`}
          <br />
          <span style={{background: ACCENT, color: C.bg, padding: '0 14px'}}>selesai.</span>
        </div>
      </div>
      <div style={{position: 'absolute', left: 110, top: 720, width: 4, height: 3 * 170, background: '#2A2A28'}} />
      {PARTS.map((p, i) => {
        const k = ease(t, NEXT.rows[i], NEXT.rows[i] + 0.4);
        const done = p.n <= part;
        const next = p.n === part + 1;
        const state = done ? 'SELESAI' : next ? 'SETERUSNYA' : 'AKAN DATANG';
        return (
          <div key={p.n} style={{position: 'absolute', left: 72, top: 690 + i * 170, display: 'flex', alignItems: 'center', gap: 30, ...up(k, 16)}}>
            <div style={{width: 80, height: 80, borderRadius: '50%', background: done ? C.ink : next ? ACCENT : '#151514', border: `3px solid ${done ? C.ink : next ? ACCENT : '#3A3A37'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 38, color: done || next ? C.bg : C.mid, boxShadow: next ? `0 0 ${20 + 30 * pulse}px rgba(255,176,0,0.6)` : 'none'}}>
              {done ? <svg width={40} height={40} viewBox="0 0 24 24"><path d="M4 12.5 L10 18 L20 6" stroke={C.bg} strokeWidth={3.5} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg> : p.n}
            </div>
            <div>
              <div style={{fontSize: 18, letterSpacing: 3, color: next ? ACCENT : C.mid}}>BAHAGIAN {p.n}, {state}</div>
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: next ? 46 : 38, color: next ? C.ink : done ? C.mid : '#77766F', marginTop: 4}}>{p.title}</div>
            </div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 72, top: 1430, display: 'flex', alignItems: 'center', gap: 24, opacity: ease(t, NEXT.pill, NEXT.pill + 0.4)}}>
        <FollowPill t={Math.min(1, t - NEXT.pill + 0.5)} dur={99} />
        <div style={{fontSize: 22, color: C.ink, lineHeight: 1.35}}>{part >= 4 ? 'untuk isu KUPAS' : 'supaya tak terlepas'}
          <br />
          {part >= 4 ? 'seterusnya' : `bahagian ${part + 1}`}
        </div>
      </div>
    </div>
  );
};
