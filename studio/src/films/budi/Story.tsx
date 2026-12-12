import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ACCENT, Brackets, GLASS, clamp, ease, pop} from '../../components/lab/hud';
import {Seg7} from './Seg7';
import price from './price.json';
import licenses from '../../../public/shared/assets/licenses.json';

const lic = licenses as unknown as Record<string, {credit: string}>; // '_rules' entry is a string; only asset keys are read

// ---------- L03: the quota so far (road timeline) ----------
type Stop = {date: string; title: string; litres: string; img: string; w: number; h: number; at: number};
const STOPS: Stop[] = [
  {date: 'Jul 2025', title: 'RON95 RM2.05 untuk semua', litres: '', img: 'petronas_telupid_prices_2025-07-18_cc0.jpg', w: 480, h: 390, at: 0.4},
  {date: '30 Sep 2025', title: 'BUDI95: RM1.99, kuota 300 liter', litres: '300', img: 'mof_budi95_rm260_2025-09-29.jpg', w: 720, h: 200, at: 1.9},
  {date: '1 Apr 2026', title: 'Dipotong: krisis Asia Barat', litres: '200', img: 'paultan_budi200_2026-03-26.jpg', w: 585, h: 120, at: 3.6},
  {date: '1 Sep 2026', title: 'Kembali 300 liter', litres: '300', img: 'paultan_budi300_2026-08-30.jpg', w: 585, h: 110, at: 5.3},
];
export const STOP_AT = STOPS.map((s) => s.at);
const ROW = {top: 640, h: 178, imgW: 480, x: 262};

export const Timeline: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const road = interpolate(t, [0.2, 6.0], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 72 + 152, top: ROW.top + 20, width: 6, height: (STOPS.length - 1) * ROW.h * road + 10, background: ACCENT, boxShadow: '0 0 20px rgba(255,176,0,0.6)'}} />
      {STOPS.map((s, i) => {
        const k = ease(t, s.at, s.at + 0.45);
        if (k <= 0) return null;
        const y = ROW.top + i * ROW.h;
        const imgH = Math.min(118, (ROW.imgW * s.h) / s.w);
        const imgW = (imgH * s.w) / s.h;
        return (
          <div key={s.date} style={{position: 'absolute', left: 72, top: y, width: W - 144, height: ROW.h - 14, opacity: Math.min(1, k * 1.6), transform: `translateX(${(1 - k) * 60}px)`}}>
            <div style={{position: 'absolute', left: 142, top: 14, width: 26, height: 26, borderRadius: 13, background: C.bg, border: `5px solid ${ACCENT}`}} />
            <div style={{position: 'absolute', left: 0, top: 16, width: 130, fontFamily: MONO, fontWeight: 500, fontSize: 17, color: ACCENT, textTransform: 'uppercase', textAlign: 'right', lineHeight: 1.3}}>{s.date}</div>
            <div style={{position: 'absolute', left: ROW.x - 72 + 28, top: 0, fontFamily: SANS, fontWeight: 800, fontSize: 30, color: C.ink, letterSpacing: -0.5}}>{s.title}</div>
            <Img src={staticFile(`shared/assets/${s.img}`)} style={{position: 'absolute', left: ROW.x - 72 + 28, top: 44, width: imgW, height: imgH, objectFit: 'cover', border: `2px solid ${C.ink}`, boxShadow: '0 16px 40px rgba(0,0,0,0.6)'}} />
            {s.litres ? (
              <div style={{position: 'absolute', right: 0, top: 40, ...GLASS, padding: '10px 14px', display: 'flex', alignItems: 'flex-end', gap: 6, borderColor: s.litres === '200' ? '#8C8C88' : ACCENT}}>
                <Seg7 text={s.litres} h={52} color={s.litres === '200' ? '#F2F1EC' : ACCENT} off="rgba(255,255,255,0.04)" />
                <div style={{fontFamily: MONO, fontSize: 18, color: C.mid}}>L</div>
              </div>
            ) : null}
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 72, top: ROW.top + STOPS.length * ROW.h - 6, fontFamily: MONO, fontSize: 14, color: C.mid, textTransform: 'uppercase', opacity: ease(t, 5.6, 6.0), width: W - 144}}>
        {lic['petronas_telupid_prices_2025-07-18_cc0.jpg'].credit} · MOF · paultan.org
      </div>
    </AbsoluteFill>
  );
};

// ---------- L05: unsubsidised price, last 11 weeks, against the flat RM1.99 ----------
export const CHART_DRAW = {from: 0.4, to: 3.4};
export const GAP_AT = 3.7;
export const LAUNCH_AT = 5.2;
export const TIMES_AT = 6.6;
const CH = {x: 130, y: 650, w: W - 230, h: 330, lo: 1.5, hi: 5.0};
const px = (i: number) => CH.x + (i / (price.weeks.length - 1)) * CH.w;
const py = (v: number) => CH.y + CH.h - ((v - CH.lo) / (CH.hi - CH.lo)) * CH.h;

export const PriceChart: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const draw = interpolate(t, [CHART_DRAW.from, CHART_DRAW.to], [0, 1], clamp);
  const n = price.weeks.length;
  const upto = draw * (n - 1);
  const pts = price.weeks.map((w, i) => ({x: px(i), y: py(w.ron95)}));
  const vis = pts.filter((_, i) => i <= Math.floor(upto));
  const head = Math.floor(upto) < n - 1 ? (() => {
    const i = Math.floor(upto);
    const f = upto - i;
    return {x: pts[i].x + (pts[i + 1].x - pts[i].x) * f, y: pts[i].y + (pts[i + 1].y - pts[i].y) * f};
  })() : null;
  const line = [...vis, ...(head ? [head] : [])];
  const flatY = py(price.budi95);
  const area = line.length > 1 ? `M${line[0].x},${flatY} ${line.map((p) => `L${p.x},${p.y}`).join(' ')} L${line[line.length - 1].x},${flatY} Z` : '';
  const gap = pop(t, GAP_AT, GAP_AT + 0.3);
  const last = pts[n - 1];
  const launch = ease(t, LAUNCH_AT, LAUNCH_AT + 0.5);
  const times = pop(t, TIMES_AT, TIMES_AT + 0.3);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 72, top: 610, fontFamily: MONO, fontSize: 17, color: C.mid, textTransform: 'uppercase', letterSpacing: 1, opacity: ease(t, 0.2, 0.5)}}>RON95 tanpa subsidi · mingguan</div>
      <svg width={W} height={1100} style={{position: 'absolute', left: 0, top: 0}}>
        {[2, 3, 4, 5].map((v) => (
          <g key={v}>
            <line x1={CH.x} x2={CH.x + CH.w} y1={py(v)} y2={py(v)} stroke="#2A2A28" strokeWidth={1} />
            <text x={CH.x - 14} y={py(v) + 6} fill="#8C8C88" fontFamily={MONO} fontSize={16} textAnchor="end">{v.toFixed(2)}</text>
          </g>
        ))}
        {area ? <path d={area} fill="rgba(255,176,0,0.16)" /> : null}
        <line x1={CH.x} x2={CH.x + CH.w} y1={flatY} y2={flatY} stroke="#F2F1EC" strokeWidth={3} strokeDasharray="10 8" />
        {line.length > 1 ? <polyline points={line.map((p) => `${p.x},${p.y}`).join(' ')} fill="none" stroke={ACCENT} strokeWidth={5} /> : null}
        {vis.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={6} fill={ACCENT} />)}
        {price.weeks.map((w, i) => (i % 2 === 0 || i === n - 1 ? <text key={w.from} x={px(i)} y={CH.y + CH.h + 30} fill="#8C8C88" fontFamily={MONO} fontSize={15} textAnchor="middle">{w.from}</text> : null))}
      </svg>
      <div style={{position: 'absolute', left: CH.x + 6, top: flatY + 8, fontFamily: MONO, fontWeight: 500, fontSize: 20, color: C.ink}}>BUDI95 RM1.99</div>
      {draw > 0.02 ? <div style={{position: 'absolute', left: pts[0].x - 10, top: pts[0].y - 40, fontFamily: SANS, fontWeight: 800, fontSize: 26, color: C.ink}}>RM{price.weeks[0].ron95.toFixed(2)}</div> : null}
      {gap > 0 ? (
        <>
          <div style={{position: 'absolute', left: last.x + 14, top: last.y, width: 4, height: (flatY - last.y) * gap, background: ACCENT}} />
          <div style={{position: 'absolute', left: last.x - 400, top: last.y - 70, transform: `scale(${gap})`, transformOrigin: '100% 100%', background: ACCENT, color: C.bg, fontFamily: SANS, fontWeight: 800, fontSize: 34, padding: '2px 12px', whiteSpace: 'nowrap'}}>RM4.67 · subsidi RM2.68</div>
        </>
      ) : null}
      {launch > 0 ? (
        <div style={{position: 'absolute', left: 72, top: 1090, width: W - 144, opacity: launch, transform: `translateY(${(1 - launch) * 40}px)`}}>
          <div style={{display: 'flex', gap: 14, alignItems: 'center', marginBottom: 10}}>
            <div style={{background: C.ink, color: C.bg, fontFamily: MONO, fontWeight: 500, fontSize: 18, padding: '3px 10px'}}>SEP 2025</div>
            <div style={{fontFamily: MONO, fontSize: 18, color: C.mid, textTransform: 'uppercase'}}>Semasa pelancaran: RON95 tanpa subsidi RM2.60</div>
          </div>
          <div style={{position: 'relative', width: W - 144}}>
            <Img src={staticFile('shared/assets/mof_budi95_rm061_2025-09-29.jpg')} style={{display: 'block', width: W - 144, border: `2px solid ${C.ink}`}} />
            <Brackets x={-8} y={-8} w={W - 144 + 16} h={((W - 144) * 93) / 720 + 16} size={18} o={launch} />
          </div>
          <div style={{fontFamily: MONO, fontSize: 14, color: C.mid, textTransform: 'uppercase', marginTop: 8}}>{lic['mof_budi95_rm061_2025-09-29.jpg'].credit}</div>
        </div>
      ) : null}
      {times > 0 ? (
        <div style={{position: 'absolute', right: 72, top: 1300, transform: `scale(${1.5 - 0.5 * times}) rotate(-3deg)`, transformOrigin: '100% 50%', background: ACCENT, color: C.bg, fontFamily: SANS, fontWeight: 800, fontSize: 40, padding: '4px 16px', boxShadow: '0 0 50px rgba(255,176,0,0.5)', whiteSpace: 'nowrap'}}>RM0.61 → RM2.68 seliter</div>
      ) : null}
    </AbsoluteFill>
  );
};
