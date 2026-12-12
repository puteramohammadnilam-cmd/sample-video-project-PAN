import React from 'react';
import {C} from '../../../lib/theme';
import {MONO, SANS} from '../../../lib/fonts';
import {useBeat} from '../../../lib/timeline';
import {ACCENT, ease, pop, smooth} from '../../../components/lab/hud';
import {Stamp} from '../../radar/fxBold';

// PISA Part 2 "Cuba jawab soalan PISA sebenar". Facts: research/kupas_pisa_p2_facts.md.
// Levels and cut-offs: OECD (2023), PISA 2022 Results Vol I, Table I.3.1 p. 92; item difficulties Table I.3.2 p. 93.
// Item: TRIANGULAR PATTERN (CMA150), OECD (2023) PISA 2022 Released Main Survey New Mathematics Items, pp. 9 to 14.
// The pattern is redrawn by PAKSI (adaptation); question text stays in the original English (no commercial translation).
const useT = (id: string) => {
  const {frame, fps, at} = useBeat();
  return {t: (frame - at(id)) / fps, frame};
};
const up = (k: number, d = 24) => ({opacity: k, transform: `translateY(${(1 - k) * d}px)`});
export const RED = '#D9481F';
export const BLUE = '#3C7FD9';

// ---------- the proficiency ladder ----------
const LEVELS: [string, number][] = [
  ['1c', 233],
  ['1b', 295],
  ['1a', 358],
  ['2', 420],
  ['3', 482],
  ['4', 545],
  ['5', 607],
  ['6', 669],
];
const Y0 = 1430;
const Y1 = 660;
const V0 = 233;
const V1 = 730;
const vy = (v: number) => Y0 - ((v - V0) / (V1 - V0)) * (Y0 - Y1);
export type Mark = {v: number; label: string; at: number; hot?: boolean; side?: 'left' | 'right'};

export const Ladder: React.FC<{t: number; marks: Mark[]; base?: number; build?: boolean; focus?: string}> = ({t, marks, base = 0, build = true, focus}) => (
  <div style={{position: 'absolute', inset: 0, fontFamily: MONO}}>
    {LEVELS.map(([name, from], i) => {
      const to = LEVELS[i + 1]?.[1] ?? V1;
      const k = build ? ease(t, 0.1 + i * 0.06, 0.35 + i * 0.06) : 1;
      const isBase = name === '2';
      const dim = focus && focus !== name ? 0.45 : 1;
      return (
        <React.Fragment key={name}>
          <div style={{position: 'absolute', left: 250, width: 420 * k, top: vy(to) + 3, height: vy(from) - vy(to) - 6, background: isBase && base > 0 ? `rgba(255,176,0,${0.18 + 0.5 * base})` : `rgba(242,241,236,${0.05 + i * 0.022})`, border: isBase && base > 0 ? `2px solid ${ACCENT}` : '1px solid rgba(242,241,236,0.12)', opacity: dim}} />
          <div style={{position: 'absolute', left: 90, width: 140, top: (vy(from) + vy(to)) / 2 - 16, textAlign: 'right', fontSize: 26, fontWeight: 700, color: isBase && base > 0 ? ACCENT : C.ink, opacity: k * dim}}>TAHAP {name}</div>
          <div style={{position: 'absolute', left: 682, top: vy(from) - 12, fontSize: 18, color: C.mid, opacity: k}}>{from}</div>
        </React.Fragment>
      );
    })}
    {base > 0 ? (
      <>
        <div style={{position: 'absolute', left: 230, width: 480, top: vy(420) - 2, height: 5, background: ACCENT, boxShadow: `0 0 20px ${ACCENT}`, transform: `scaleX(${base})`, transformOrigin: '0 50%'}} />
        <div style={{position: 'absolute', left: 250, top: vy(420) + 8, fontSize: 19, fontWeight: 700, color: C.bg, background: ACCENT, padding: '2px 8px', opacity: base}}>GARIS ASAS OECD</div>
      </>
    ) : null}
    {marks.map((m) => {
      const k = pop(t, m.at, m.at + 0.4);
      if (k <= 0) return null;
      const y = vy(m.v);
      return (
        <div key={m.label} style={{position: 'absolute', left: 250, top: y - 2, width: 420 + 40, height: 4, opacity: Math.min(1, k * 2)}}>
          <div style={{position: 'absolute', left: 0, right: 40, top: 0, height: 4, background: m.hot ? ACCENT : C.ink, transform: `scaleX(${Math.min(1, k)})`, transformOrigin: '0 50%'}} />
          <div style={{position: 'absolute', left: 470, top: -24, whiteSpace: 'nowrap', background: m.hot ? ACCENT : C.ink, color: C.bg, fontWeight: 800, fontSize: 24, padding: '4px 12px', transform: `scale(${0.7 + 0.3 * Math.min(1, k)})`, transformOrigin: '0 50%'}}>
            {m.label} <span style={{fontFamily: SANS}}>{m.v}</span>
          </div>
          <div style={{position: 'absolute', left: -14, top: -10, width: 24, height: 24, borderRadius: '50%', background: m.hot ? ACCENT : C.ink}} />
        </div>
      );
    })}
  </div>
);

// ---------- the triangle pattern (row n: n red pointing up, n-1 blue pointing down) ----------
export const Pattern: React.FC<{rows: number; t: number; build?: [number, number]; cx: number; top: number; side: number; countBlue?: number; rowTags?: number; ghostRow?: number}> = ({rows, t, build = [0, 0.001], cx, top, side, countBlue = 0, rowTags = 0, ghostRow}) => {
  const h = (side * Math.sqrt(3)) / 2;
  const tris: {r: number; i: number; up: boolean; pts: string; cx: number; cy: number}[] = [];
  for (let r = 0; r < rows; r++) {
    const y = top + r * h;
    const x0 = cx - (r * side) / 2;
    for (let i = 0; i < 2 * r + 1; i++) {
      const up = i % 2 === 0;
      const xi = x0 + (i / 2) * side;
      const pts = up ? `${xi},${y} ${xi - side / 2},${y + h} ${xi + side / 2},${y + h}` : `${xi - side / 2},${y} ${xi + side / 2},${y} ${xi},${y + h}`;
      tris.push({r, i, up, pts, cx: xi, cy: y + (up ? (2 * h) / 3 : h / 3)});
    }
  }
  const blues = tris.filter((x) => !x.up);
  const total = tris.length;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      {tris.map((tr, j) => {
        const k = ease(t, build[0] + (j / total) * (build[1] - build[0]), build[0] + (j / total) * (build[1] - build[0]) + 0.25);
        const ghost = ghostRow !== undefined && tr.r === ghostRow;
        const bi = blues.indexOf(tr);
        const counted = !tr.up && bi >= 0 && bi < countBlue;
        return (
          <g key={j} opacity={k * (ghost ? 0.85 : 1)}>
            <polygon points={tr.pts} fill={tr.up ? RED : BLUE} stroke={C.bg} strokeWidth={3} strokeDasharray={ghost ? '8 6' : undefined} />
            {counted ? (
              <text x={tr.cx} y={tr.cy + 11} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={side * 0.32} fill="#FFFFFF">
                {bi + 1}
              </text>
            ) : null}
          </g>
        );
      })}
      {Array.from({length: rows}, (_, r) => {
        const k = pop(t, 0.2 + r * 0.22, 0.45 + r * 0.22) * (rowTags > 0 ? 1 : 0) * (r < rowTags ? 1 : 0);
        if (k <= 0) return null;
        const y = top + r * h + h / 2 + 8;
        return (
          <g key={`tag${r}`} opacity={Math.min(1, k)}>
            <text x={cx + ((r + 1) * side) / 2 + 30} y={y} fontFamily={MONO} fontSize={26} fill={C.ink}>
              <tspan fill={RED} fontWeight={800}>{r + 1}</tspan> merah, <tspan fill={BLUE} fontWeight={800}>{r}</tspan> biru
            </text>
          </g>
        );
      })}
    </svg>
  );
};

// ---------- the question card with options and a countdown ring ----------
export const QuizCard: React.FC<{t: number; frame: number; title: string; question: string; options: string[]; hint: string; count: [number, number]; reveal?: number; answer?: number}> = ({t, frame, title, question, options, hint, count, reveal = -1, answer = -1}) => {
  const k = ease(t, 0.1, 0.5);
  const p = smooth(t, count[0], count[1]);
  const secs = Math.max(0, Math.ceil(count[1] - t));
  const r = 54;
  const shown = t >= count[0] && t < count[1] + 0.3;
  return (
    <div style={{position: 'absolute', left: 72, top: 1000, width: 936, fontFamily: MONO, ...up(k, 30)}}>
      <div style={{background: '#ECEAE3', color: '#0D0D0C', padding: '22px 28px', boxShadow: '0 30px 60px rgba(0,0,0,0.55)'}}>
        <div style={{fontSize: 17, letterSpacing: 2, color: '#5E5D58'}}>{title}</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, lineHeight: 1.25, marginTop: 8}}>{question}</div>
        <div style={{display: 'flex', gap: 12, marginTop: 16, flexWrap: 'wrap'}}>
          {options.map((o, i) => {
            const right = reveal >= 0 && i === answer;
            const wrong = reveal >= 0 && i !== answer;
            return (
              <div key={o} style={{flex: '1 0 20%', textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 30, padding: '10px 0', border: '2px solid #0D0D0C', background: right ? ACCENT : 'transparent', opacity: wrong ? 1 - 0.6 * reveal : 1, transform: right ? `scale(${1 + 0.08 * Math.sin(Math.min(1, reveal) * Math.PI)})` : undefined}}>
                {o}
              </div>
            );
          })}
        </div>
      </div>
      <div style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 18}}>
        <div style={{fontSize: 24, color: C.ink, flex: 1, lineHeight: 1.3}}>
          <span style={{color: ACCENT, fontWeight: 700}}>Petunjuk: </span>
          {hint}
        </div>
        {shown ? (
          <svg width={2 * r + 12} height={2 * r + 12} viewBox={`0 0 ${2 * r + 12} ${2 * r + 12}`}>
            <circle cx={r + 6} cy={r + 6} r={r} stroke="#2A2A28" strokeWidth={10} fill="none" />
            <circle cx={r + 6} cy={r + 6} r={r} stroke={ACCENT} strokeWidth={10} fill="none" strokeDasharray={`${2 * Math.PI * r}`} strokeDashoffset={`${2 * Math.PI * r * p}`} transform={`rotate(-90 ${r + 6} ${r + 6})`} />
            <text x={r + 6} y={r + 22} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={48} fill={secs <= 3 && frame % 30 < 15 ? ACCENT : C.ink}>
              {secs}
            </text>
          </svg>
        ) : null}
      </div>
    </div>
  );
};

// ---------- the marking rubric for question 2 (ITEMS p. 14) ----------
const RUBRIC = [
  {a: '“Yes.”', note: 'Tiada sebab', mark: 'TIADA MARKAH', k: 0},
  {a: '“Yes. Because the first row has only a red triangle.”', note: 'Sebab tak lengkap', mark: 'SEPARUH MARKAH', k: 1},
  {a: '“He is correct because there is always one more red triangle than blue triangle in each row.”', note: 'Mesti sebut “setiap baris”', mark: 'MARKAH PENUH', k: 2},
];
export const RUBRIC_T = {rows: [0.2, 0.8, 1.4]} as const;
export const Rubric: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  return (
    <div style={{position: 'absolute', left: 72, top: 600, width: 936, fontFamily: MONO}}>
      <div style={{fontSize: 19, letterSpacing: 2, color: C.mid, ...up(ease(t, 0.1, 0.4), 10)}}>CONTOH JAWAPAN DALAM PANDUAN MARKAH OECD</div>
      {RUBRIC.map((r, i) => {
        const k = ease(t, RUBRIC_T.rows[i], RUBRIC_T.rows[i] + 0.45);
        const s = ease(t, RUBRIC_T.rows[i] + 0.4, RUBRIC_T.rows[i] + 0.6);
        return (
          <div key={r.mark} style={{position: 'relative', marginTop: 22, padding: '22px 26px', background: 'rgba(14,14,13,0.95)', border: `2px solid ${r.k === 2 ? ACCENT : 'rgba(242,241,236,0.3)'}`, ...up(k, 20)}}>
            <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, lineHeight: 1.25, color: C.ink, maxWidth: 600}}>{r.a}</div>
            <div style={{fontSize: 19, color: r.k === 2 ? ACCENT : C.mid, marginTop: 10, letterSpacing: 1}}>{r.note.toUpperCase()}</div>
            <div style={{position: 'absolute', right: 150, top: '50%'}}>
              <Stamp text={r.mark} k={s} size={24} rot={-8} color={r.k === 2 ? ACCENT : r.k === 1 ? C.ink : '#E0402A'} />
            </div>
          </div>
        );
      })}
      <div style={{fontSize: 17, color: C.mid, marginTop: 18, letterSpacing: 1, opacity: ease(t, 2.0, 2.3)}}>SUMBER: OECD (2023), PISA 2022 RELEASED MATHEMATICS ITEMS, HLM. 14</div>
    </div>
  );
};
