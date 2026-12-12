import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {lerp, useBeat} from '../../lib/timeline';

export const RED = '#E10600';
// Source PNGs are 1024x1536; cover-fit to 1080x1920 = scale 1.25, 100px cropped each side.
export const IMG_SCALE = 1.25;
export const IMG_OFFSET_X = -100;
// Pins on 02.png, source px. Checked by eye on zoomed crops: Bahrain = island west of Qatar; Sepang = west coast of the peninsula, ~2.7°N.
const BAHRAIN = {x: 196, y: 743};
const SEPANG = {x: 697, y: 1040};

const Tag: React.FC<{children: React.ReactNode; color?: string; size?: number}> = ({children, color = C.mid, size = 20}) => (
  <div style={{fontFamily: MONO, fontSize: size, letterSpacing: 1.2, color, textTransform: 'uppercase'}}>{children}</div>
);

/** Route Bahrain → Sepang, drawn in the map image's own coordinates so it moves with the push-in. */
export const MapRoute: React.FC = () => {
  const {at, end, p, window} = useBeat();
  const o = window(at('L02', 0.2), end('L02', 0.3), 0.4);
  if (o <= 0) return null;
  const draw = p(at('L02', 0.9), at('L02', 3.4));
  const pinB = p(at('L02', 0.4), at('L02', 0.9));
  const pinS = p(at('L02', 3.2), at('L02', 3.7));
  const a = BAHRAIN;
  const b = SEPANG;
  const ctrl = {x: (a.x + b.x) / 2 + 40, y: Math.min(a.y, b.y) - 60};
  const path = `M ${a.x} ${a.y} Q ${ctrl.x} ${ctrl.y} ${b.x} ${b.y}`;
  const LEN = 760; // ≥ curve length; dash trick only needs an upper bound
  const q = (t: number, k: 'x' | 'y') => (1 - t) ** 2 * a[k] + 2 * (1 - t) * t * ctrl[k] + t ** 2 * b[k];
  const dot = {x: q(draw, 'x'), y: q(draw, 'y')};
  const km = p(at('L02', 3.0), at('L02', 3.6));
  return (
    <svg width={1024} height={1536} style={{position: 'absolute', left: 0, top: 0, opacity: o, overflow: 'visible'}}>
      <path d={path} fill="none" stroke={RED} strokeWidth={2.4} strokeDasharray={LEN} strokeDashoffset={LEN * (1 - draw)} strokeLinecap="round" />
      {draw > 0 && draw < 1 ? <circle cx={dot.x} cy={dot.y} r={6} fill="#FFE9E6" /> : null}
      {/* great-circle Manama → Sepang ≈ 6,040 km */}
      <text x={q(0.5, 'x') + 14} y={q(0.5, 'y') - 18} fill={C.ink} opacity={km} fontFamily={MONO} fontSize={19} letterSpacing={1.5}>
        ±6,000 KM
      </text>
      {[{pt: a, k: pinB, label: 'Bahrain', color: C.ink, dx: 4, anchor: 'start'}, {pt: b, k: pinS, label: 'Sepang', color: RED, dx: 18, anchor: 'start'}].map(({pt, k, label, color, dx, anchor}) => (
        <g key={label} opacity={k}>
          <circle cx={pt.x} cy={pt.y} r={5} fill={color} />
          <circle cx={pt.x} cy={pt.y} r={5 + 14 * k} fill="none" stroke={color} strokeWidth={1} opacity={1 - k * 0.6} />
          <text x={pt.x + dx} y={pt.y + 30} fill={color} fontFamily={MONO} fontSize={19} letterSpacing={1.5} textAnchor={anchor as 'end' | 'start'}>
            {label.toUpperCase()}
          </text>
        </g>
      ))}
    </svg>
  );
};

type Group = {n: number; color: string; hollow?: boolean; reveal: number; dim?: number};

/** Cost blocks, 1 block = RM10 juta. Ink = Bahrain pays; red = Malaysia's share or exposure. */
export const CostBlocks: React.FC = () => {
  const {frame, at, end, p, window} = useBeat();
  const o = Math.max(window(at('L04', 0.6), end('L06', 0.2)), window(at('L13', 0.8), end('L13', 0.3)));
  if (o <= 0) return null;
  const isPermanent = frame >= at('L13');
  const CELL = 46;
  const GAP = 8;
  const COLS = 11;
  const step = CELL + GAP;
  const x0 = 72 + 32;
  const y0 = 960;
  const ROWS = 4;
  const PANEL_W = 816; // stops short of TikTok's right-hand button rail

  const feeDim = 1 - 0.65 * p(at('L05', 0.2), at('L05', 0.8));
  const groups: Group[] = isPermanent
    ? [{n: 31, color: RED, reveal: p(at('L13', 1.0), at('L13', 3.2))}]
    : [
        {n: 28, color: C.ink, reveal: p(at('L04', 1.2), at('L04', 3.4)), dim: feeDim},
        {n: 5, color: C.ink, hollow: true, reveal: p(at('L04', 3.4), at('L04', 4.2)), dim: feeDim},
        {n: 4, color: RED, hollow: true, reveal: p(at('L05', 1.4), at('L05', 2.4))},
        {n: 1.6, color: RED, reveal: p(at('L06', 1.0), at('L06', 1.8))},
      ];

  let idx = 0;
  const cells: React.ReactNode[] = [];
  groups.forEach((g, gi) => {
    const whole = Math.ceil(g.n);
    for (let i = 0; i < whole; i++) {
      const shown = g.reveal * whole > i;
      const frac = Math.min(1, g.n - i); // 1.6 → last cell 60% wide
      const r = Math.floor(idx / COLS);
      const c = idx % COLS;
      idx++;
      if (!shown) continue;
      const x = x0 + c * step;
      const y = y0 + r * step;
      cells.push(
        g.hollow ? (
          <rect key={`${gi}-${i}`} x={x + 1} y={y + 1} width={CELL * frac - 2} height={CELL - 2} fill="none" stroke={g.color} strokeWidth={2} strokeDasharray={gi === 1 ? '5 4' : undefined} opacity={g.dim ?? 1} />
        ) : (
          <rect key={`${gi}-${i}`} x={x} y={y} width={CELL * frac} height={CELL} fill={g.color} opacity={g.dim ?? 1} />
        ),
      );
    }
    if (gi === 1) idx = Math.ceil(idx / COLS) * COLS; // shared/annual costs start on a fresh row
  });

  const legend = isPermanent
    ? [{t: 'Penganjuran tetap di Malaysia', v: 'Anggaran melebihi RM300 juta setiap edisi', c: RED, k: p(at('L13', 2.4), at('L13', 3.0))}]
    : [
        {t: 'Yuran hak penganjuran · dibayar Bahrain', v: 'RM280 juta – RM327 juta (anggaran)', c: C.ink, k: p(at('L04', 3.6), at('L04', 4.2)) * feeDim + (1 - feeDim) * 0.45},
        {t: 'Kos operasi tempatan · dikongsi', v: 'Sekitar RM40 juta', c: RED, k: p(at('L05', 2.2), at('L05', 2.8))},
        {t: 'Selenggara litar · setiap tahun', v: 'RM16 juta', c: RED, k: p(at('L06', 1.6), at('L06', 2.2))},
      ];

  return (
    <AbsoluteFill style={{opacity: o}}>
      <div style={{position: 'absolute', left: 72, top: y0 - 78, width: PANEL_W, height: ROWS * step + 78 + 40 + legend.length * 92, background: 'rgba(5,5,5,0.8)', border: `1px solid ${C.line}`}} />
      <div style={{position: 'absolute', left: x0, top: y0 - 46}}>
        <Tag>1 kotak = RM10 juta</Tag>
      </div>
      <svg width={W} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {cells}
      </svg>
      <div style={{position: 'absolute', left: x0, top: y0 + ROWS * step + 22, width: PANEL_W - 64, display: 'flex', flexDirection: 'column', gap: 14}}>
        {legend.map((l) => (
          <div key={l.t} style={{opacity: l.k, borderLeft: `3px solid ${l.c}`, paddingLeft: 14}}>
            <Tag color={l.c === RED ? '#FF4A3D' : C.mid} size={22}>{l.t}</Tag>
            <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 36, color: C.ink, marginTop: 2}}>{l.v}</div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/** BAHRAIN stamp on the fee, lands with the stamp SFX. */
export const Stamp: React.FC = () => {
  const {at, end, p, window} = useBeat();
  const o = window(at('L04', 4.5), at('L05', 0.4), 0.15);
  if (o <= 0) return null;
  const k = p(at('L04', 4.5), at('L04', 4.7));
  return (
    <div style={{position: 'absolute', left: 500, top: 870, transform: `rotate(-8deg) scale(${lerp(1.5, 1, k)})`, opacity: o * k, border: `3px solid ${C.ink}`, padding: '8px 18px', fontFamily: MONO, fontWeight: 500, fontSize: 30, letterSpacing: 4, color: C.ink}}>
      DIBAYAR BAHRAIN
    </div>
  );
};

/** 0 → 260,000 attendance counter. */
export const Counter: React.FC = () => {
  const {at, end, p, window} = useBeat();
  const o = window(at('L07', 0.4), end('L07', 0.2));
  if (o <= 0) return null;
  const v = Math.round(260000 * p(at('L07', 0.6), at('L07', 3.0)) / 1000) * 1000;
  return (
    <AbsoluteFill style={{opacity: o}}>
      <div style={{position: 'absolute', left: 0, width: W, top: 1080, textAlign: 'center'}}>
        <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 132, letterSpacing: -2, color: C.ink, textShadow: '0 4px 40px rgba(0,0,0,0.8)'}}>
          {v.toLocaleString('en-US')}
          <span style={{color: RED}}>+</span>
        </div>
        <div style={{marginTop: 8}}>
          <Tag color={C.ink}>Jumlah kehadiran · 2–4 Oktober</Tag>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** 95 free shuttle buses as a countable grid. */
export const BusGrid: React.FC = () => {
  const {at, end, p, window} = useBeat();
  const o = window(at('L08', 0.4), end('L08', 0.2));
  if (o <= 0) return null;
  const shown = Math.round(95 * p(at('L08', 0.8), at('L08', 3.2)));
  const COLS = 16; // 6 rows; keeps the grid clear of TikTok's right-hand buttons
  const w = 34;
  const h = 18;
  const gx = 12;
  const gy = 16;
  const x0 = 104;
  const y0 = 1000;
  return (
    <AbsoluteFill style={{opacity: o}}>
      <div style={{position: 'absolute', left: x0, top: y0 - 46}}>
        <Tag color={C.ink}>1 ikon = 1 bas · {shown} / 95</Tag>
      </div>
      <svg width={W} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {Array.from({length: 95}, (_, i) => {
          const x = x0 + (i % COLS) * (w + gx);
          const y = y0 + Math.floor(i / COLS) * (h + gy);
          return i < shown ? (
            <g key={i}>
              <rect x={x} y={y} width={w} height={h} rx={4} fill={C.ink} />
              <rect x={x + 4} y={y + 4} width={w - 14} height={5} fill={C.bg} opacity={0.7} />
            </g>
          ) : (
            <rect key={i} x={x + 0.5} y={y + 0.5} width={w - 1} height={h - 1} rx={4} fill="none" stroke={C.line} />
          );
        })}
      </svg>
      <div style={{position: 'absolute', left: x0, top: y0 + 6 * (h + gy) + 18, width: COLS * (w + gx)}}>
        <Tag>Setiap 10–15 minit · KLIA T2 · Mitsui Outlet Park · Bandar Baru Enstek</Tag>
      </div>
    </AbsoluteFill>
  );
};

/** Clock sweeping 5.45 pm → 9.00 pm; the red sector is the elapsed time. */
export const Clock: React.FC = () => {
  const {at, end, p, window} = useBeat();
  const o = window(at('L10', 0.3), end('L10', 0.2));
  if (o <= 0) return null;
  const t = p(at('L10', 0.8), at('L10', 5.0));
  const startMin = 17 * 60 + 45; // 5.45 pm
  const mins = startMin + t * 195; // 3h15m
  const hourDeg = ((mins / 60) % 12) * 30;
  const minDeg = (mins % 60) * 6;
  const startDeg = ((startMin / 60) % 12) * 30;
  const R = 150;
  const cx = W / 2;
  const cy = 1030;
  const pt = (deg: number, r: number) => [cx + r * Math.sin((deg * Math.PI) / 180), cy - r * Math.cos((deg * Math.PI) / 180)];
  const [sx, sy] = pt(startDeg, R - 6);
  const [ex, ey] = pt(hourDeg, R - 6);
  const large = hourDeg - startDeg > 180 ? 1 : 0;
  const elapsed = Math.round(t * 195);
  const hh = Math.floor(mins / 60);
  const mm = Math.floor(mins % 60);
  return (
    <AbsoluteFill style={{opacity: o}}>
      <svg width={W} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <circle cx={cx} cy={cy} r={R} fill="rgba(5,5,5,0.72)" stroke={C.ink} strokeWidth={2} />
        {t > 0.001 ? <path d={`M ${cx} ${cy} L ${sx} ${sy} A ${R - 6} ${R - 6} 0 ${large} 1 ${ex} ${ey} Z`} fill={RED} opacity={0.55} /> : null}
        {Array.from({length: 12}, (_, i) => {
          const [x1, y1] = pt(i * 30, R - 4);
          const [x2, y2] = pt(i * 30, R - 18);
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.mid} strokeWidth={2} />;
        })}
        <line x1={cx} y1={cy} x2={pt(hourDeg, 82)[0]} y2={pt(hourDeg, 82)[1]} stroke={C.ink} strokeWidth={6} strokeLinecap="round" />
        <line x1={cx} y1={cy} x2={pt(minDeg, 124)[0]} y2={pt(minDeg, 124)[1]} stroke={C.ink} strokeWidth={3} strokeLinecap="round" />
        <circle cx={cx} cy={cy} r={6} fill={RED} />
      </svg>
      <div style={{position: 'absolute', left: 0, width: W, top: cy + R + 30, textAlign: 'center'}}>
        <div style={{fontFamily: MONO, fontSize: 44, color: C.ink}}>
          {hh > 12 ? hh - 12 : hh}.{String(mm).padStart(2, '0')} {hh < 19 ? 'PTG' : 'MLM'}
        </div>
        <div style={{fontFamily: MONO, fontSize: 32, color: '#FF4A3D', marginTop: 8}}>
          +{Math.floor(elapsed / 60)} jam {String(elapsed % 60).padStart(2, '0')} minit
        </div>
      </div>
      <QueueBar t={t} top={cy + R + 190} />
    </AbsoluteFill>
  );
};

const BAR_W = 640;
const BAR_MIN = 195; // 5.45 pm → 9.00 pm

/** Elapsed-time bar under the clock, with hour ticks at 6, 7, 8 and 9 pm. */
const QueueBar: React.FC<{t: number; top: number}> = ({t, top}) => {
  const x0 = (W - BAR_W) / 2;
  return (
    <div style={{position: 'absolute', left: x0, top, width: BAR_W}}>
      <div style={{position: 'relative', height: 12, background: C.faint, border: `1px solid ${C.line}`}}>
        <div style={{position: 'absolute', inset: 0, background: RED, transform: `scaleX(${t})`, transformOrigin: '0 0'}} />
        {[15, 75, 135].map((m) => (
          <div key={m} style={{position: 'absolute', left: (m / BAR_MIN) * BAR_W, top: -6, width: 2, height: 24, background: C.ink, opacity: 0.6}} />
        ))}
      </div>
      <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 10}}>
        <Tag color={C.ink}>5.45 ptg · keluar litar</Tag>
        <Tag color={C.ink}>9.00 mlm · naik bas</Tag>
      </div>
    </div>
  );
};
