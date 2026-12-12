import React from 'react';
import {BRAND} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';

// Drawn props for FOKUS Kos Sara Hidup. Flat paper look, amber only where a quantity is being explained.
const CREAM = '#e7dcc2';
const INK = '#1b1710';

export const Chicken: React.FC = () => (
  <svg width={170} height={150} viewBox="0 0 170 150">
    <ellipse cx={85} cy={72} rx={66} ry={50} fill="#e9b88c" />
    <ellipse cx={85} cy={62} rx={52} ry={34} fill="#f1c9a2" />
    <ellipse cx={34} cy={118} rx={18} ry={26} fill="#dba173" transform="rotate(28 34 118)" />
    <ellipse cx={136} cy={118} rx={18} ry={26} fill="#dba173" transform="rotate(-28 136 118)" />
    <ellipse cx={26} cy={78} rx={20} ry={13} fill="#d79a6c" transform="rotate(-24 26 78)" />
    <ellipse cx={144} cy={78} rx={20} ry={13} fill="#d79a6c" transform="rotate(24 144 78)" />
    <path d="M58 48 Q85 30 112 48" stroke="#fff3df" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />
  </svg>
);

export const EggTray: React.FC = () => (
  <svg width={190} height={130} viewBox="0 0 190 130">
    <path d="M6 54 L184 54 L170 120 L20 120 Z" fill="#b9b2a2" />
    {[0, 1, 2].map((c) => [0, 1].map((r) => (
      <ellipse key={`${c}${r}`} cx={42 + c * 53 + r * 12} cy={50 + r * 34} rx={22} ry={29} fill="#f2e6cd" stroke="#d8c9a6" strokeWidth={2} />
    )))}
    <path d="M6 54 L184 54 L180 70 L10 70 Z" fill="#a39c8c" opacity={0.7} />
  </svg>
);

export const OilBottle: React.FC = () => (
  <svg width={110} height={210} viewBox="0 0 110 210">
    <rect x={40} y={0} width={30} height={20} rx={4} fill="#b3261e" />
    <path d="M42 20 L68 20 L68 36 Q100 56 100 92 L100 196 Q100 206 90 206 L20 206 Q10 206 10 196 L10 92 Q10 56 42 36 Z" fill="#f0b81c" />
    <path d="M18 98 L18 190" stroke="#ffe68a" strokeWidth={6} strokeLinecap="round" opacity={0.7} />
    <rect x={22} y={110} width={66} height={62} rx={6} fill="#faf5e6" />
    <rect x={32} y={122} width={46} height={8} fill="#b3261e" />
    <rect x={32} y={140} width={34} height={6} fill="#8a8470" />
    <rect x={32} y={152} width={40} height={6} fill="#8a8470" />
  </svg>
);

/** A market tent: striped roof, two posts. Stripe colours stay neutral so the amber tag stays the one hot thing. */
export const Tent: React.FC<{w: number; hot?: boolean}> = ({w, hot = false}) => {
  const h = w * 0.82;
  const stripes = 8;
  return (
    <svg width={w} height={h} viewBox="0 0 160 131">
      {Array.from({length: stripes}).map((_, i) => {
        const x0 = 8 + i * 18;
        return <path key={i} d={`M${80 + (x0 - 80) * 0.18} 8 L${x0} 52 L${x0 + 18} 52 L${80 + (x0 + 18 - 80) * 0.18} 8 Z`} fill={i % 2 ? (hot ? BRAND.accent : '#3a3a37') : '#d9d3c4'} />;
      })}
      <path d="M8 52 Q80 66 152 52 L152 60 Q80 74 8 60 Z" fill="#8c8c88" />
      <rect x={18} y={64} width={6} height={58} fill="#6f6a60" />
      <rect x={136} y={64} width={6} height={58} fill="#6f6a60" />
      <rect x={28} y={92} width={104} height={30} fill="#cbbf9f" />
      <rect x={28} y={92} width={104} height={6} fill="#a89b78" />
    </svg>
  );
};

/** Paper price tag, hung from (0,0) by a string; swings with `swing` degrees. */
export const Tag: React.FC<{swing: number; s?: number; big: string; small: string}> = ({swing, s = 1, big, small}) => {
  const W = 250 * s, H = 170 * s, STR = 56 * s;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 0, height: 0, transformOrigin: '0 0', transform: `rotate(${swing}deg)`}}>
      <div style={{position: 'absolute', left: -2, top: 0, width: 4, height: STR + 6, background: '#cbb88a'}} />
      <div style={{position: 'absolute', left: -W / 2, top: STR, width: W, height: H, background: CREAM, clipPath: `polygon(${28 * s}px 0, ${W - 28 * s}px 0, ${W}px ${28 * s}px, ${W}px ${H}px, 0 ${H}px, 0 ${28 * s}px)`, boxShadow: '0 18px 30px rgba(0,0,0,0.5)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{position: 'absolute', top: 12 * s, left: W / 2 - 8 * s, width: 16 * s, height: 16 * s, borderRadius: '50%', background: '#2a2118'}} />
        <div style={{marginTop: 20 * s, fontFamily: SANS, fontWeight: 800, fontSize: 70 * s, letterSpacing: -2, lineHeight: 1, color: INK}}>{big}</div>
        <div style={{marginTop: 6 * s, fontFamily: MONO, fontWeight: 500, fontSize: 24 * s, letterSpacing: 3, color: '#6b3f00'}}>{small}</div>
      </div>
    </div>
  );
};

/** Strata tax bill with a highlighted rebate row. */
export const StrataBill: React.FC<{w?: number; k: number}> = ({w = 520, k}) => {
  const h = Math.round(w * 0.74);
  return (
    <div style={{position: 'relative', width: w, height: h, background: '#ece6d8', boxShadow: '0 24px 44px rgba(0,0,0,0.6)', padding: '28px 30px', boxSizing: 'border-box'}}>
      <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 3, color: INK}}>NOTIS CUKAI PETAK</div>
      <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: '#6b665a', marginTop: 4}}>UNIT STRATA 2027</div>
      {[78, 64, 70].map((p, i) => <div key={i} style={{height: 12, width: `${p}%`, background: '#b9b2a2', marginTop: i ? 16 : 24}} />)}
      <div style={{position: 'relative', marginTop: 28, height: 56, background: '#f6dfa6'}}>
        <div style={{position: 'absolute', left: 14, top: 12, fontFamily: SANS, fontWeight: 800, fontSize: 32, color: INK}}>Rebat</div>
        <div style={{position: 'absolute', right: 14, top: 18, height: 20, width: 120, background: '#c9b886'}} />
        <div style={{position: 'absolute', left: 0, bottom: -4, height: 6, width: `${k * 100}%`, background: BRAND.accent}} />
      </div>
      <div style={{height: 12, width: '58%', background: '#b9b2a2', marginTop: 24}} />
    </div>
  );
};

/** May 2027 calendar: 1 May is a Saturday, 31 May a Monday. `ring` 0..1 draws the circle round the 31st. */
export const MayCalendar: React.FC<{w?: number; ring: number}> = ({w = 300, ring}) => {
  const cell = w / 7;
  const G = 66;
  const H = G + 6 * cell + 44;
  const heads = ['Ah', 'Is', 'Se', 'Ra', 'Kh', 'Ju', 'Sa'];
  const idx = (d: number): {c: number; r: number} => ({c: (d - 1 + 6) % 7, r: Math.floor((d - 1 + 6) / 7)});
  const p = idx(31);
  const cx = p.c * cell + cell / 2;
  const cy = G + p.r * cell + cell / 2;
  const R = cell * 0.66;
  const circ = 2 * Math.PI * R;
  return (
    <svg width={w} height={H} viewBox={`0 0 ${w} ${H}`} style={{background: '#ece6d8', boxShadow: '0 24px 44px rgba(0,0,0,0.6)'}}>
      <rect x={0} y={0} width={w} height={38} fill="#3a3a37" />
      <text x={12} y={27} fontFamily={MONO} fontSize={22} fontWeight={500} letterSpacing={2} fill="#f2f1ec">MEI 2027</text>
      {heads.map((hh, i) => <text key={hh} x={i * cell + cell / 2} y={58} textAnchor="middle" fontFamily={MONO} fontSize={16} fill="#6b665a">{hh}</text>)}
      {Array.from({length: 31}).map((_, i) => {
        const q = idx(i + 1);
        return <text key={i} x={q.c * cell + cell / 2} y={G + q.r * cell + cell / 2 + 7} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={20} fill={i + 1 === 31 ? INK : '#5a564c'}>{i + 1}</text>;
      })}
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={BRAND.accent} strokeWidth={5} strokeDasharray={circ} strokeDashoffset={circ * (1 - ring)} transform={`rotate(-90 ${cx} ${cy})`} />
      <text x={w / 2} y={H - 12} textAnchor="middle" fontFamily={MONO} fontWeight={500} fontSize={20} letterSpacing={2} fill={INK}>SEBELUM 31 MEI</text>
    </svg>
  );
};

/** Hand-drawn style stopwatch; `angle` = hand angle in degrees. */
export const Stopwatch: React.FC<{size: number; angle: number; hot?: boolean}> = ({size, angle, hot}) => (
  <svg width={size} height={size} viewBox="0 0 200 200">
    <rect x={86} y={4} width={28} height={18} rx={4} fill="#8c8c88" />
    <rect x={92} y={16} width={16} height={14} fill="#6f6a60" />
    <circle cx={100} cy={112} r={80} fill="#ece6d8" stroke="#2a2a28" strokeWidth={8} />
    {Array.from({length: 12}).map((_, i) => <line key={i} x1={100} y1={44} x2={100} y2={i % 3 ? 52 : 58} stroke="#3a3a37" strokeWidth={i % 3 ? 3 : 5} transform={`rotate(${i * 30} 100 112)`} />)}
    <line x1={100} y1={112} x2={100} y2={52} stroke={hot ? BRAND.accent : '#1b1710'} strokeWidth={6} strokeLinecap="round" transform={`rotate(${angle} 100 112)`} />
    <circle cx={100} cy={112} r={8} fill="#1b1710" />
  </svg>
);

/** A circle cut into `n` slices, `shown` of them drawn. Slices alternate shade so each reads as a share. */
export const SlicedPie: React.FC<{size: number; n: number; shown: number}> = ({size, n, shown}) => {
  const r = size / 2 - 4;
  const c = size / 2;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle cx={c} cy={c} r={r} fill="#3a3a37" />
      {Array.from({length: n}).map((_, i) => {
        if (i >= shown) return null;
        const a0 = (i / n) * Math.PI * 2 - Math.PI / 2;
        const a1 = ((i + 1) / n) * Math.PI * 2 - Math.PI / 2;
        const d = `M${c} ${c} L${c + r * Math.cos(a0)} ${c + r * Math.sin(a0)} A${r} ${r} 0 0 1 ${c + r * Math.cos(a1)} ${c + r * Math.sin(a1)} Z`;
        return <path key={i} d={d} fill={i % 2 ? BRAND.accent : '#e0a000'} stroke="#050505" strokeWidth={1.5} />;
      })}
    </svg>
  );
};

export const Pot: React.FC<{size: number; t: number}> = ({size, t}) => (
  <svg width={size} height={size} viewBox="0 0 160 160">
    {[0, 1, 2].map((i) => <path key={i} d={`M${56 + i * 24} ${50 - ((t * 20 + i * 14) % 30)} q8 -12 0 -24 q-8 -12 0 -24`} stroke="#8c8c88" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} transform="translate(0 30)" />)}
    <rect x={22} y={70} width={116} height={64} rx={14} fill="#6f6a60" />
    <rect x={14} y={62} width={132} height={14} rx={7} fill="#8c8c88" />
    <rect x={2} y={86} width={22} height={8} rx={4} fill="#6f6a60" />
    <rect x={136} y={86} width={22} height={8} rx={4} fill="#6f6a60" />
  </svg>
);
