import React, {useLayoutEffect, useRef} from 'react';
import {C} from '../../../lib/theme';
import {MONO, SANS} from '../../../lib/fonts';
import {useBeat} from '../../../lib/timeline';
import {ACCENT, ease, pop, smooth} from '../../../components/lab/hud';
import {Stamp} from '../../radar/fxBold';

// PISA Part 1 data graphics. Facts: research/kupas_pisa_p1_facts.md (OECD Malaysia country note, 8 Sep 2026).
const useT = (id: string) => {
  const {frame, fps, at} = useBeat();
  return {t: (frame - at(id)) / fps, frame};
};
const fmt = (n: number) => Math.round(n).toLocaleString('en-US');
const GREY = '#3A3A37';

// ---------- L01: 1 pixel = 1 fifteen-year-old; the 7,624 tested light up among ~413,400 ----------
const COLS = 640;
const POP = 413400;
const ROWS = Math.ceil(POP / COLS); // 646
const TESTED = 7624;
const hash = (i: number) => {
  const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};
// Stratified pick: exactly 7,624 cells, one per stride with a random offset, lit in a random order.
const STRIDE = POP / TESTED;
const PICKS = Array.from({length: TESTED}, (_, k) => ({cell: Math.min(POP - 1, Math.floor(k * STRIDE + hash(k) * STRIDE)), order: hash(k + 99991)}));
export const SAMPLE = {fill: [0.3, 1.5], lit: [2.0, 3.4], chips: 3.5} as const;

export const Sample: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  const ref = useRef<HTMLCanvasElement>(null);
  const fillRows = Math.floor(ROWS * ease(t, SAMPLE.fill[0], SAMPLE.fill[1]));
  const litK = smooth(t, SAMPLE.lit[0], SAMPLE.lit[1]);
  useLayoutEffect(() => {
    const g = ref.current?.getContext('2d');
    if (!g) return;
    const img = g.createImageData(COLS, ROWS);
    const d = img.data;
    for (let i = 0; i < Math.min(POP, fillRows * COLS); i++) {
      d[i * 4] = 0x3a;
      d[i * 4 + 1] = 0x3a;
      d[i * 4 + 2] = 0x37;
      d[i * 4 + 3] = 255;
    }
    for (const p of PICKS) {
      if (p.order > litK) continue;
      const o = p.cell * 4;
      d[o] = 0xff;
      d[o + 1] = 0xb0;
      d[o + 2] = 0x00;
      d[o + 3] = 255;
    }
    g.putImageData(img, 0, 0);
  }, [fillRows, litK]);
  const chip = (k: number) => ({opacity: k, transform: `translateY(${(1 - k) * 16}px)`});
  return (
    <div style={{position: 'absolute', left: 130, top: 730}}>
      <div style={{fontFamily: MONO, fontSize: 19, letterSpacing: 2, color: C.mid, marginBottom: 12, opacity: ease(t, 0.2, 0.5)}}>1 TITIK = 1 REMAJA 15 TAHUN</div>
      <div style={{position: 'relative', width: 820, height: 828}}>
        <canvas ref={ref} width={COLS} height={ROWS} style={{width: 820, height: 828, imageRendering: 'pixelated', display: 'block'}} />
        {t > SAMPLE.fill[0] && t < SAMPLE.fill[1] + 0.1 ? <div style={{position: 'absolute', left: -10, right: -10, top: (828 * fillRows) / ROWS - 2, height: 4, background: '#FFF3D6', boxShadow: `0 0 20px ${ACCENT}`}} /> : null}
        <div style={{position: 'absolute', left: 24, bottom: 24, display: 'flex', flexDirection: 'column', gap: 10, fontFamily: MONO}}>
          <div style={{...chip(ease(t, 1.2, 1.6)), background: 'rgba(5,5,5,0.88)', padding: '6px 14px', fontSize: 26, color: C.ink}}>
            <b style={{fontSize: 40}}>{fmt(POP * ease(t, 0.3, 1.5))}</b> remaja 15 tahun di Malaysia
          </div>
          <div style={{...chip(ease(t, SAMPLE.lit[0], SAMPLE.lit[0] + 0.4)), background: ACCENT, padding: '6px 14px', fontSize: 26, color: C.bg, fontWeight: 700}}>
            <b style={{fontSize: 40}}>{fmt(TESTED * litK)}</b> diuji, dari 157 sekolah
          </div>
        </div>
      </div>
    </div>
  );
};

// ---------- L02: three subjects against the OECD average ----------
const SUBJ = [
  {name: 'MATEMATIK', v: 397, oecd: 463, hot: true},
  {name: 'BACAAN', v: 393, oecd: 461},
  {name: 'SAINS', v: 419, oecd: 482},
];
const BASE = 1440;
const PX = 1.32; // px per PISA point
export const SCORES = {bars: 0.4, oecd: 1.6, gap: 2.6} as const;

export const Scores: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO}}>
      {SUBJ.map((s, i) => {
        const x = 150 + i * 290;
        const grow = ease(t, SCORES.bars + i * 0.15, SCORES.bars + i * 0.15 + 0.9);
        const h = s.v * PX * grow;
        const oy = BASE - s.oecd * PX;
        const ok = ease(t, SCORES.oecd + i * 0.12, SCORES.oecd + i * 0.12 + 0.4);
        const gk = pop(t, SCORES.gap + i * 0.15, SCORES.gap + i * 0.15 + 0.35);
        return (
          <React.Fragment key={s.name}>
            <div style={{position: 'absolute', left: x, top: BASE - h, width: 190, height: h, background: s.hot ? ACCENT : C.ink, opacity: s.hot ? 1 : 0.88}} />
            <div style={{position: 'absolute', left: x, top: BASE - h + 14, width: 190, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 60, color: C.bg, opacity: grow > 0.2 ? 1 : 0}}>{Math.round(s.v * grow)}</div>
            <div style={{position: 'absolute', left: x - 22, top: oy, width: 234 * ok, borderTop: `4px dashed ${C.mid}`}} />
            <div style={{position: 'absolute', left: x - 22, top: oy - 32, fontSize: 20, color: C.mid, opacity: ok, letterSpacing: 1}}>OECD {s.oecd}</div>
            {gk > 0 ? (
              <div style={{position: 'absolute', left: x + 95, top: oy + 8, transform: `translateX(-50%) scale(${0.6 + 0.4 * gk})`, opacity: Math.min(1, gk * 2), background: '#0A0A09', border: `2px solid ${s.hot ? ACCENT : C.mid}`, color: s.hot ? ACCENT : C.ink, fontWeight: 800, fontSize: 26, padding: '2px 10px', whiteSpace: 'nowrap'}}>
                {s.v - s.oecd} mata
              </div>
            ) : null}
            <div style={{position: 'absolute', left: x - 20, top: BASE + 18, width: 230, textAlign: 'center', fontSize: 24, fontWeight: 700, color: C.ink, letterSpacing: 2, opacity: ease(t, 0.2, 0.6)}}>{s.name}</div>
          </React.Fragment>
        );
      })}
      <div style={{position: 'absolute', left: 120, right: 120, top: BASE, height: 3, background: C.mid}} />
      <div style={{position: 'absolute', left: 130, top: BASE + 66, fontSize: 18, color: C.mid, letterSpacing: 1, opacity: ease(t, 3.2, 3.6)}}>BEZA DENGAN PURATA OECD (KIRAAN PAKSI)</div>
    </div>
  );
};

// ---------- L03: maths trend, 2015 greyed (not comparable), 2025 the lowest ----------
const PTS = [
  {y: '2009+', v: 404},
  {y: '2012', v: 421},
  {y: '2015', v: 446, grey: true},
  {y: '2018', v: 440},
  {y: '2022', v: 409},
  {y: '2025', v: 397, hot: true},
];
const X0 = 150;
const X1 = 930;
const Y_TOP = 820;
const Y_BOT = 1360;
const vy = (v: number) => Y_BOT - ((v - 380) / (460 - 380)) * (Y_BOT - Y_TOP);
const px = (i: number) => X0 + (i / (PTS.length - 1)) * (X1 - X0);
export const TREND = {draw: [0.3, 2.6], low: 2.7, drop: 3.6} as const;

export const Trend: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  return <TrendChart t={t} />;
};
/** Second beat: the finished chart, camera pushed into 2018 to 2025 so the 43-point fall fills the frame. */
export const TrendZoom: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  const z = smooth(t, 0, 1.4);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${1 + 0.75 * z}) translate(${-240 * z}px, ${-60 * z}px)`, transformOrigin: '50% 60%'}}>
        <TrendChart t={TREND.drop + 1 + t} />
      </div>
      <div style={{position: 'absolute', left: 0, top: 520, width: 300, height: 1100, background: `linear-gradient(90deg, ${C.bg} 60%, rgba(5,5,5,0))`, opacity: z}} />
    </>
  );
};
const TrendChart: React.FC<{t: number}> = ({t}) => {
  const d = ease(t, TREND.draw[0], TREND.draw[1]) * (PTS.length - 1);
  const solid = PTS.map((p, i) => ({...p, i})).filter((p) => !p.grey);
  const path = solid
    .filter((p) => p.i <= Math.ceil(d))
    .map((p, j) => `${j ? 'L' : 'M'}${px(p.i)} ${vy(p.v)}`)
    .join(' ');
  const lowK = ease(t, TREND.low, TREND.low + 0.5);
  const dropK = pop(t, TREND.drop, TREND.drop + 0.4);
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <line x1={X0 - 30} x2={X1 + 30} y1={vy(404)} y2={vy(404)} stroke={C.mid} strokeWidth={3} strokeDasharray="10 10" opacity={lowK} />
        <path d={path} stroke={C.ink} strokeWidth={6} fill="none" strokeLinejoin="round" />
        {PTS.map((p, i) => {
          const k = ease(t, TREND.draw[0] + (i / (PTS.length - 1)) * (TREND.draw[1] - TREND.draw[0]) - 0.1, TREND.draw[0] + (i / (PTS.length - 1)) * (TREND.draw[1] - TREND.draw[0]) + 0.2);
          return <circle key={p.y} cx={px(i)} cy={vy(p.v)} r={(p.hot ? 18 : 12) * k} fill={p.grey ? 'none' : p.hot ? ACCENT : C.ink} stroke={p.grey ? C.mid : 'none'} strokeWidth={4} strokeDasharray={p.grey ? '6 5' : undefined} />;
        })}
        {dropK > 0 ? (
          <g opacity={Math.min(1, dropK * 2)}>
            <line x1={px(3) + 40} x2={px(5) + 40} y1={vy(440)} y2={vy(440)} stroke={ACCENT} strokeWidth={3} />
            <line x1={px(5) + 40} x2={px(5) + 40} y1={vy(440)} y2={vy(397)} stroke={ACCENT} strokeWidth={5} />
          </g>
        ) : null}
      </svg>
      {PTS.map((p, i) => {
        const k = ease(t, TREND.draw[0] + (i / (PTS.length - 1)) * (TREND.draw[1] - TREND.draw[0]), TREND.draw[0] + (i / (PTS.length - 1)) * (TREND.draw[1] - TREND.draw[0]) + 0.3);
        return (
          <React.Fragment key={p.y}>
            <div style={{position: 'absolute', left: px(i) - 60, width: 120, top: vy(p.v) - (p.hot ? 92 : 62), textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: p.hot ? 60 : 38, color: p.grey ? C.mid : p.hot ? ACCENT : C.ink, opacity: k}}>{p.v}</div>
            <div style={{position: 'absolute', left: px(i) - 60, width: 120, top: Y_BOT + 40, textAlign: 'center', fontSize: 22, color: p.grey ? C.mid : C.ink, opacity: ease(t, 0.1, 0.4)}}>{p.y}</div>
          </React.Fragment>
        );
      })}
      <div style={{position: 'absolute', left: px(2) - 110, width: 220, top: Y_BOT + 76, textAlign: 'center', fontSize: 16, lineHeight: 1.3, color: C.mid, opacity: ease(t, 1.4, 1.8)}}>tak setanding, kadar respons rendah</div>
      <div style={{position: 'absolute', left: X0 - 30, top: vy(404) + 10, fontSize: 18, color: C.mid, opacity: lowK, letterSpacing: 1}}>TERENDAH SEBELUM INI: 404</div>
      {dropK > 0 ? (
        <div style={{position: 'absolute', left: px(5) + 54, top: (vy(440) + vy(397)) / 2 - 26, fontFamily: SANS, fontWeight: 800, fontSize: 44, color: ACCENT, opacity: Math.min(1, dropK * 2), transform: `scale(${0.7 + 0.3 * dropK})`, transformOrigin: '0 50%', whiteSpace: 'nowrap'}}>
          43
        </div>
      ) : null}
      <div style={{position: 'absolute', left: px(5) - 80, top: vy(397) + 34}}>
        <Stamp text="TERENDAH" k={ease(t, TREND.low + 0.4, TREND.low + 0.65)} size={26} rot={-6} />
      </div>
      <div style={{position: 'absolute', left: X0 - 30, top: Y_TOP - 70, fontSize: 19, letterSpacing: 2, color: C.mid, opacity: ease(t, 0.1, 0.4)}}>MARKAH MATEMATIK MALAYSIA DALAM PISA</div>
    </div>
  );
};

// ---------- L04: 100 students, 65 below the baseline; top level 0.6 of 1 ----------
export const BELOW = {grid: 0.3, fill: [1.0, 2.6], oecd: 3.0, top: 4.4} as const;
const Person: React.FC<{x: number; y: number; fill: string; part?: number}> = ({x, y, fill, part = 1}) => (
  <svg x={x} y={y} width={36} height={56} viewBox="0 0 36 56" overflow="visible">
    <defs>
      <clipPath id={`pc${x}_${y}`}>
        <rect x={0} y={56 * (1 - part)} width={36} height={56 * part} />
      </clipPath>
    </defs>
    <g fill={GREY}>
      <circle cx={18} cy={10} r={9} />
      <path d="M4 56 V30 Q4 20 18 20 Q32 20 32 30 V56 Z" />
    </g>
    <g fill={fill} clipPath={`url(#pc${x}_${y})`}>
      <circle cx={18} cy={10} r={9} />
      <path d="M4 56 V30 Q4 20 18 20 Q32 20 32 30 V56 Z" />
    </g>
  </svg>
);

export const Below: React.FC<{id: string}> = ({id}) => {
  const {t} = useT(id);
  const lit = Math.round(65 * smooth(t, BELOW.fill[0], BELOW.fill[1]));
  const ok = ease(t, BELOW.oecd, BELOW.oecd + 0.6);
  const bar = (label: string, v: number, k: number, hot: boolean, y: number) => (
    <div style={{position: 'absolute', left: 120, top: y, width: 840, opacity: k}}>
      <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 22, color: C.ink, letterSpacing: 1, marginBottom: 8}}>
        <span>{label}</span>
        <b style={{color: hot ? ACCENT : C.ink, fontSize: 30}}>{Math.round(v * k)}%</b>
      </div>
      <div style={{height: 26, background: '#1E1E1C'}}>
        <div style={{width: `${v * k}%`, height: '100%', background: hot ? ACCENT : C.ink}} />
      </div>
    </div>
  );
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO}}>
      <div style={{position: 'absolute', left: 120, top: 740, fontSize: 19, letterSpacing: 2, color: C.mid, opacity: ease(t, 0.1, 0.4)}}>SETIAP 100 PELAJAR KITA, MATEMATIK</div>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: ease(t, BELOW.grid, BELOW.grid + 0.5)}}>
        {Array.from({length: 100}, (_, i) => (
          <Person key={i} x={120 + (i % 20) * 42} y={790 + Math.floor(i / 20) * 66} fill={i < lit ? ACCENT : C.ink} part={i < lit ? 1 : 0} />
        ))}
      </svg>
      <div style={{position: 'absolute', left: 120, top: 1130, fontSize: 22, color: ACCENT, fontWeight: 700, opacity: ease(t, BELOW.fill[0], BELOW.fill[0] + 0.4)}}>
        {lit} bawah tahap asas
      </div>
      {bar('MALAYSIA, BAWAH TAHAP ASAS', 65, ok, true, 1200)}
      {bar('PURATA OECD', 35, ok, false, 1290)}
    </div>
  );
};
