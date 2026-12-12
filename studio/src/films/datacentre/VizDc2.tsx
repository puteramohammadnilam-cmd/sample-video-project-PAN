import React from 'react';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../lib/motion';
import {RollingNumber} from '../../components/motion/RollingNumber';
import {AMBER, big, kick, rise, useT} from '../waze/VizA';
import {LabelChip, RED, SealChip, SourceLine, WATER, WW, X, useRollBlur} from './dcKit';
import {Img, staticFile} from 'remotion';

// Data devices for FOKUS Pusat Data (v2), all drawn over the moving plate. Every number is in research/fokus_datacentre_agentA.md
// (coordinator fact-check, 10 Nov). Text that may change later sits in the constants at the top of each block.

const CARD = 'rgba(5,5,5,0.9)';
/** Solid red for 'not approved': dark text on it reads far better than thin red on the plate. */
const BAN_RED = '#E0502A';

// ---------- D04: all the electricity, twice, with the data-centre slice growing from 7% to 31% ----------
const BAR_H = 700;
const BAR_BASE = 1440;
const BAR_W = 200;
const BAR_X1 = X;
const BAR_X2 = X + BAR_W + 40;
export const Grid: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const k1 = prog(t, 0.4, 1.0, ARRIVE);
  const s1 = prog(t, 1.0, 2.0, CAMERA); // slice 1 -> 7 %
  const k2 = prog(t, 3.6, 4.2, ARRIVE);
  const s2 = prog(t, 4.2, 5.4, CAMERA); // slice 7 -> 31 %, 1.2 s
  const val = (u: number) => (u < 4.1 ? 1 + 6 * prog(u, 1.0, 2.0, CAMERA) : 7 + 24 * prog(u, 4.2, 5.4, CAMERA));
  const shown = val(t);
  const blur = useRollBlur(val, t, 240);
  const sl1 = ((1 + 6 * s1) / 100) * BAR_H;
  const sl2 = ((7 + 24 * s2) / 100) * BAR_H;
  const bar = (x: number, k: number, slice: number, year: string, tag: string) => (
    <>
      <div style={{position: 'absolute', left: x, top: BAR_BASE - BAR_H, width: BAR_W, height: BAR_H, background: 'rgba(34,34,31,0.92)', border: `3px solid ${C.mid}`, boxSizing: 'border-box', transformOrigin: '50% 100%', transform: `scaleY(${k})`, opacity: Math.min(1, k * 2)}}>
        <div style={{position: 'absolute', left: -3, bottom: -3, width: BAR_W, height: Math.max(0, slice) + 3, background: AMBER}} />
      </div>
      <div style={{position: 'absolute', left: x - 20, top: BAR_BASE + 14, width: BAR_W + 40, textAlign: 'center', opacity: k}}>
        <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 36, letterSpacing: 2, color: C.ink, textShadow: '0 0 10px #000'}}>{year}</div>
        <div style={{...kick, fontSize: 22, color: C.ink, marginTop: 2, textShadow: '0 0 10px #000'}}>{tag}</div>
      </div>
    </>
  );
  return (
    <>
      <div style={{position: 'absolute', left: X, top: 650, opacity: prog(t, 0.1, 0.5)}}><LabelChip text="SEMENANJUNG" color={C.bg} border={AMBER} size={26} style={{background: AMBER}} /></div>
      <div style={{position: 'absolute', left: X + 250, top: 660, ...kick, fontSize: 22, color: C.ink, opacity: prog(t, 0.2, 0.6), textShadow: '0 0 10px #000'}}>SEMUA ELEKTRIK = 100%</div>
      {bar(BAR_X1, k1, sl1, '2026', '(ANGGARAN)')}
      {t >= 3.5 ? bar(BAR_X2, k2, sl2, '2035', '(UNJURAN)') : null}
      <div style={{position: 'absolute', left: 540, top: 980, width: 468, opacity: prog(t, 1.0, 1.4)}}>
        <div style={{...kick, fontSize: 30, color: AMBER, textShadow: '0 0 10px #000'}}>PUSAT DATA</div>
        <div style={{display: 'flex', alignItems: 'flex-start', marginTop: 4}}>
          <RollingNumber value={shown} digits={2} size={240} blur={blur} />
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 140, lineHeight: 1, color: AMBER, marginTop: 40, marginLeft: 6}}>%</div>
        </div>
        <div style={{...kick, fontSize: 24, color: C.ink, marginTop: 8, lineHeight: 1.4, textShadow: '0 0 10px #000'}}>DARIPADA SEMUA ELEKTRIK</div>
      </div>
      <div style={{position: 'absolute', left: BAR_X2 + BAR_W, top: BAR_BASE - sl2 - 2, width: 540 - BAR_X2 - BAR_W - 14, height: 0, borderTop: `4px solid ${AMBER}`, opacity: t >= 3.5 ? s2 : 0}} />
    </>
  );
};

// ---------- D05 / D08: two ring gauges, what is used against what was contracted or approved ----------
const POWER = {used: 1374, total: 2346};
const WATERUSE = {used: 28.68, total: 55.83};
const R = 196;
const STROKE = 44;
const BOX = 2 * R + STROKE + 8;
const CIRC = 2 * Math.PI * R;
const CXP = X + BOX / 2 - 4;
const CXW = W - X - BOX / 2 + 4;
const pPct = (POWER.used / POWER.total) * 100;
const wPct = (WATERUSE.used / WATERUSE.total) * 100;
const num = (n: number, d = 0) => n.toLocaleString('en-US', {minimumFractionDigits: d, maximumFractionDigits: d});

const Ring: React.FC<{cx: number; cy: number; fill: number; color: string; dim?: boolean; ghost?: boolean}> = ({cx, cy, fill, color, dim, ghost}) => {
  const c = BOX / 2;
  return (
    <svg width={BOX} height={BOX} style={{position: 'absolute', left: cx - c, top: cy - c, opacity: dim ? 0.6 : 1}}>
      <g transform={`rotate(-90 ${c} ${c})`}>
        <circle cx={c} cy={c} r={R} fill="rgba(5,5,5,0.72)" stroke={ghost ? '#555550' : '#33332F'} strokeWidth={STROKE} strokeDasharray={ghost ? '10 14' : undefined} />
        <circle cx={c} cy={c} r={R} fill="none" stroke={color} strokeWidth={STROKE} strokeDasharray={`${CIRC * fill} ${CIRC}`} />
      </g>
    </svg>
  );
};
const GaugeTitle: React.FC<{cx: number; title: string; when: string; k: number; cy: number}> = ({cx, title, when, k, cy}) => (
  <div style={{position: 'absolute', left: cx - 230, top: cy - R - 150, width: 460, textAlign: 'center', ...rise(k)}}>
    <div style={{...big(68), letterSpacing: -1.5, textShadow: '0 0 14px #000'}}>{title}</div>
    <div style={{...kick, fontSize: 26, color: AMBER, marginTop: 8, textShadow: '0 0 10px #000'}}>{when}</div>
  </div>
);
const Centre: React.FC<{cx: number; cy: number; pct: number; blur: number}> = ({cx, cy, pct, blur}) => (
  <div style={{position: 'absolute', left: cx - 150, top: cy - 70, width: 300, display: 'flex', justifyContent: 'center', alignItems: 'flex-start'}}>
    <RollingNumber value={pct} digits={2} size={140} blur={blur} />
    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 76, lineHeight: 1, color: AMBER, marginTop: 16, marginLeft: 4}}>%</div>
  </div>
);
/** Under a ring: what is used (big, amber), then what it is out of. */
const Under: React.FC<{cx: number; cy: number; r?: number; used: string; of: string; word: string; k: number; k2: number}> = ({cx, cy, r = R, used, of, word, k, k2}) => (
  <div style={{position: 'absolute', left: cx - 220, top: cy + r + 40, width: 440, textAlign: 'center'}}>
    <div style={{...big(60, AMBER), opacity: k2, textShadow: '0 0 14px #000'}}>{used}</div>
    <div style={{...kick, fontSize: 22, color: C.ink, marginTop: 10, opacity: k, lineHeight: 1.4, whiteSpace: 'pre-line', textShadow: '0 0 10px #000'}}>DARIPADA {of}{'\n'}{word}</div>
  </div>
);

const P_R = 215; // the lone ring of D05 (D08 shows two at R)
const P_CY = 930;
export const POWER_SUB = {of: '2,346 MW', word: 'DALAM KONTRAK'};
export const GaugePower: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const fill = prog(t, 1.4, 2.6, CAMERA);
  const used = POWER.used * fill;
  const blur = useRollBlur((u) => pPct * prog(u, 1.4, 2.6, CAMERA), t, 140);
  const cx = W / 2;
  const c = P_R + STROKE / 2 + 4;
  return (
    <>
      <div style={{position: 'absolute', left: cx - 230, top: P_CY - P_R - 150, width: 460, textAlign: 'center', ...rise(prog(t, 0.2, 0.6, ARRIVE))}}>
        <div style={{...big(68), letterSpacing: -1.5, textShadow: '0 0 14px #000'}}>ELEKTRIK</div>
        <div style={{...kick, fontSize: 26, color: AMBER, marginTop: 8, textShadow: '0 0 10px #000'}}>OGOS 2026</div>
      </div>
      <svg width={2 * c} height={2 * c} style={{position: 'absolute', left: cx - c, top: P_CY - c}}>
        <g transform={`rotate(-90 ${c} ${c})`}>
          <circle cx={c} cy={c} r={P_R} fill="rgba(5,5,5,0.72)" stroke="#33332F" strokeWidth={STROKE} />
          <circle cx={c} cy={c} r={P_R} fill="none" stroke={AMBER} strokeWidth={STROKE} strokeDasharray={`${2 * Math.PI * P_R * ((fill * pPct) / 100)} ${2 * Math.PI * P_R}`} />
        </g>
      </svg>
      {fill > 0 ? <Centre cx={cx} cy={P_CY} pct={fill >= 1 ? Math.round(pPct) : Math.max(1, pPct * fill)} blur={blur} /> : null}
      <Under cx={cx} cy={P_CY} r={P_R} used={`${num(Math.max(1, Math.round(used)))} MW`} of={POWER_SUB.of} word={POWER_SUB.word} k={prog(t, 0.5, 0.9, ARRIVE)} k2={prog(t, 1.4, 1.8)} />
      {/* below the date rail (y 1340-1430) so the rail dot never sits on it */}
      <SourceLine text="FADILLAH YUSOF, DEWAN RAKYAT, 28 OKT (THE STAR, 29 OKT)" y={1462} k={prog(t, 0.8, 1.2)} />
    </>
  );
};

const W_CY = 1020;
export const GaugeWater: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const fill = prog(t, 0.8, 2.0, CAMERA);
  const used = WATERUSE.used * fill;
  const blur = useRollBlur((u) => wPct * prog(u, 0.8, 2.0, CAMERA), t, 140);
  return (
    <>
      <GaugeTitle cx={CXP} cy={W_CY} title="ELEKTRIK" when="OGOS 2026" k={0.6} />
      <GaugeTitle cx={CXW} cy={W_CY} title="AIR" when="JAN 2026" k={prog(t, 0.1, 0.5, ARRIVE)} />
      <Ring cx={CXP} cy={W_CY} fill={pPct / 100} color={AMBER} dim />
      <Ring cx={CXW} cy={W_CY} fill={(fill * wPct) / 100} color={WATER} />
      <div style={{position: 'absolute', left: CXP - 150, top: W_CY - 70, width: 300, display: 'flex', justifyContent: 'center', opacity: 0.6}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 140, lineHeight: 1, color: AMBER, letterSpacing: -3}}>{Math.round(pPct)}%</div>
      </div>
      {fill > 0 ? <Centre cx={CXW} cy={W_CY} pct={fill >= 1 ? Math.round(wPct) : Math.max(1, wPct * fill)} blur={blur} /> : null}
      <Under cx={CXW} cy={W_CY} used={`${num(Math.max(0.1, used), 2)} juta liter`} of={`${num(WATERUSE.total, 2)} JUTA LITER`} word="SEHARI, SUDAH BEROPERASI" k={prog(t, 0.3, 0.7, ARRIVE)} k2={prog(t, 0.8, 1.2)} />
      <div style={{position: 'absolute', left: X, top: 1452, width: WW, textAlign: 'center', ...kick, fontSize: 26, color: C.ink, opacity: prog(t, 3.0, 3.4), textShadow: '0 0 10px #000'}}>KEDUA-DUANYA BARU LEBIH SEPARUH</div>
      <SourceLine text="AIR: FADILLAH YUSOF, JAWAPAN PARLIMEN, 24 JUN" y={1498} k={prog(t, 0.6, 1.0)} />
    </>
  );
};

// ---------- D06: the minister's written answer is the picture (a quote card, verbatim English as The Vibes printed it) ----------
export const BILL_QUOTE = {
  text: '…will have to bear the additional electricity and water infrastructure costs',
  hl: 'bear the additional electricity and water infrastructure costs',
  text2: '…tariff adjustments would remain subject to regulatory reviews',
  who: 'FADILLAH YUSOF, TIMBALAN PERDANA MENTERI',
  src: 'JAWAPAN BERTULIS, VIA THE VIBES, 4 NOV',
};
/** The highlighted phrase is ONE block: a single amber rectangle sweeps in behind the wrapped text (the dark copy is clipped to it),
 * so there are no per-line fragments or stair edges where the phrase wraps. */
const QUOTE_BLOCK_W = WW - 12 - 72 + 28; // card content width (borders 10 + 2, padding 2 x 36) plus the 14 px bleed each side
const QuoteMarkBlock: React.FC<{text: string; k: number; size: number}> = ({text, k, size}) => {
  const style: React.CSSProperties = {fontFamily: SANS, fontWeight: 700, fontSize: size, lineHeight: 1.2, letterSpacing: -size * 0.02, padding: '8px 14px', boxSizing: 'border-box', width: QUOTE_BLOCK_W};
  return (
    <div style={{position: 'relative', marginLeft: -14, width: QUOTE_BLOCK_W}}>
      <div style={{...style, color: C.ink}}>{text}</div>
      <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${k * 100}%`, background: AMBER, overflow: 'hidden'}}>
        <div style={{...style, color: C.bg, position: 'absolute', left: 0, top: 0}}>{text}</div>
      </div>
    </div>
  );
};
export const Bill: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const k = prog(t, 0.3, 0.9, ARRIVE);
  const mark = prog(t, 2.8, 4.4, CAMERA);
  const second = prog(t, 6.4, 7.0, ARRIVE);
  const i = BILL_QUOTE.text.indexOf(BILL_QUOTE.hl);
  return (
    <div style={{position: 'absolute', left: X, top: 724, width: WW, background: CARD, border: `2px solid ${C.dim}`, borderLeft: `10px solid ${AMBER}`, boxSizing: 'border-box', padding: '26px 36px 24px', ...rise(k)}}>
      <LabelChip text={BILL_QUOTE.who} color={C.bg} border={AMBER} size={24} style={{background: AMBER}} />
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 58, lineHeight: 1.2, letterSpacing: -1.2, color: C.ink, marginTop: 14}}>“{BILL_QUOTE.text.slice(0, i).trim()}</div>
      <QuoteMarkBlock text={`${BILL_QUOTE.hl}”`} k={mark} size={58} />
      <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 36, lineHeight: 1.25, letterSpacing: -0.5, color: C.ink, marginTop: 16, paddingTop: 18, borderTop: `2px solid ${C.dim}`, opacity: second, transform: `translateY(${(1 - second) * 16}px)`}}>“{BILL_QUOTE.text2}”</div>
      <div style={{...kick, fontSize: 22, color: C.ink, marginTop: 16}}>{BILL_QUOTE.src}</div>
    </div>
  );
};

// ---------- pools: Olympic pool (50 x 25 m, 2.5 million litres) as a top-down icon filling with water ----------
const POOL_ML = 2.5;
const Pool: React.FC<{x: number; y: number; w: number; fill: number; lanes?: boolean}> = ({x, y, w, fill, lanes = true}) => {
  const h = w / 2;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} fill="#10161A" stroke="#8798A1" strokeWidth={Math.max(1.5, w / 50)} />
      <rect y={h * (1 - fill)} width={w} height={h * fill} fill={WATER} opacity={0.92} />
      {lanes ? Array.from({length: 7}, (_, i) => <line key={i} x1={0} x2={w} y1={(h * (i + 1)) / 8} y2={(h * (i + 1)) / 8} stroke="rgba(255,255,255,0.45)" strokeWidth={Math.max(1, w / 110)} />) : null}
    </g>
  );
};
const PoolHead: React.FC<{value: number; blur: number; digits: number; sub: string; k: number}> = ({value, blur, digits, sub, k}) => (
  <div style={{position: 'absolute', left: X, top: 640, width: WW, display: 'flex', alignItems: 'flex-end', gap: 24, opacity: k}}>
    <RollingNumber value={value} digits={digits} size={180} blur={blur} />
    <div style={{paddingBottom: 16}}>
      <div style={{...big(52), textShadow: '0 0 14px #000'}}>kolam Olimpik</div>
      <div style={{...kick, fontSize: 24, color: C.ink, marginTop: 8, textShadow: '0 0 10px #000'}}>{sub}</div>
    </div>
  </div>
);

/** D07: 28.68 million litres is 11.47 pools: eleven fill one by one, the twelfth to almost half. 3 columns x 4 rows inside the 72..1008 margins. */
const PW = 300;
const PGAP = 18;
const PTOP = 850;
export const Pools: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const total = WATERUSE.used / POOL_ML; // 11.47
  const start = 1.0;
  const per = 0.09; // eleven pools and the number roll within about 1.3 s
  const fillOf = (u: number, i: number) => prog(u, start + i * per, start + i * per + 0.3, CAMERA) * (i === 11 ? total - 11 : 1);
  const count = (u: number) => Math.min(11, Math.max(1, Array.from({length: 12}, (_, i) => fillOf(u, i)).reduce((a, b) => a + b, 0))); // the headline says 11: the twelfth pool's 47% never shows as a fraction
  const blur = useRollBlur(count, t, 180);
  return (
    <>
      <PoolHead value={count(t)} digits={2} blur={blur} sub="1 KOLAM = 2.5 JUTA LITER" k={prog(t, start - 0.2, start + 0.2)} />
      <svg width={W} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {Array.from({length: 12}, (_, i) => (
          <Pool key={i} x={X + (i % 3) * (PW + PGAP)} y={PTOP + Math.floor(i / 3) * (PW / 2 + PGAP)} w={PW} fill={fillOf(t, i)} />
        ))}
      </svg>
    </>
  );
};

/** D09: the same 3 x 4 block at the same size and place, then the camera zooms out and the pools multiply to 178 (445 million litres). */
const TOTAL_POOLS = 178;
const MCOLS = 12;
const MW = 72;
const MGAP = MW * (PGAP / PW); // same gap proportion as D07, so frame 0 matches D07's last frame
const BLOCK_W = 3 * (MW + MGAP) - MGAP;
const START_SCALE = WW / BLOCK_W;
export const Pools2: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const out = prog(t, 3.4, 5.6, CAMERA);
  const scale = START_SCALE - (START_SCALE - 1) * out;
  const wave = (i: number) => prog(t, 3.8 + (i / TOTAL_POOLS) * 0.9, 4.1 + (i / TOTAL_POOLS) * 0.9, CAMERA); // all 178 fill within ~1.2 s
  const count = (u: number) => Math.max(11, 11 + (TOTAL_POOLS - 11) * prog(u, 3.8, 5.0, CAMERA));
  const blur = useRollBlur(count, t, 180);
  return (
    <>
      <PoolHead value={Math.round(count(t))} digits={3} blur={blur} sub="445 JUTA LITER SEHARI, 3 NEGERI" k={prog(t, 0.2, 0.6, ARRIVE)} />
      <div style={{position: 'absolute', left: X, top: PTOP, width: WW, height: 660, overflow: 'hidden'}}>
        <svg width={W} height={660} style={{position: 'absolute', left: -X, top: 0}}>
          <g transform={`translate(${X} 0) scale(${scale}) translate(${-X} 0)`}>
            {Array.from({length: MCOLS * 15}, (_, i) => {
              const col = i % MCOLS;
              const row = Math.floor(i / MCOLS);
              const inBlock = col < 3 && row < 4; // the D07 block
              const b = row * 3 + col;
              const f = i >= TOTAL_POOLS ? 0 : inBlock ? (b < 11 ? 1 : WATERUSE.used / POOL_ML - 11) : wave(i);
              return <Pool key={i} x={X + col * (MW + MGAP)} y={row * (MW / 2 + MGAP)} w={MW} fill={f} lanes={scale < 2} />;
            })}
          </g>
        </svg>
      </div>
      <div style={{position: 'absolute', left: X, top: 1520, ...kick, fontSize: 24, color: C.ink, opacity: prog(t, 5.6, 6.0), textShadow: '0 0 10px #000'}}>1 KOLAM = 2.5 JUTA LITER</div>
    </>
  );
};

// ---------- D10: what Tier 1 and 2 could use, as 20 Olympic pools (50 million litres) ----------
export const RULE_SRC = 'JAFNI SHUKOR, EXCO JOHOR, NOV 2025. ANGKA 50 JUTA LITER: BLOOMBERG VIA THE STAR';
export const Rule: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const per = 0.17;
  const fillOf = (u: number, i: number) => prog(u, 3.0 + i * per, 3.0 + i * per + 0.4, CAMERA); // only the icons fill; the equation is static and always true
  const w = 134;
  const gap = 10;
  const gx = (WW - 5 * w - 4 * gap) / 2 + X;
  const ka = prog(t, 0.2, 0.7, ARRIVE);
  const ban = prog(t, 1.9, 2.4, ARRIVE);
  return (
    <>
      <SealChip size={92} k={ka} style={{left: X, top: 650}} />
      <div style={{position: 'absolute', left: X + 112, top: 660, opacity: ka}}>
        <div style={{...big(44), textShadow: '0 0 14px #000'}}>Johor</div>
        <div style={{...kick, fontSize: 22, color: C.ink, marginTop: 4}}>SEJAK HUJUNG 2025</div>
      </div>
      {['TIER 1', 'TIER 2'].map((c, i) => (
        <div key={c} style={{position: 'absolute', left: 470 + i * 160, top: 660, opacity: prog(t, 0.6 + i * 0.3, 1.0 + i * 0.3, ARRIVE)}}>
          <LabelChip text={c} color={C.ink} border={C.ink} size={28} style={{background: 'rgba(5,5,5,0.92)'}} />
        </div>
      ))}
      <div style={{position: 'absolute', left: X, top: 756, background: BAN_RED, color: C.bg, fontFamily: SANS, fontWeight: 800, fontSize: 42, letterSpacing: -0.5, lineHeight: 1, padding: '10px 20px 12px', whiteSpace: 'nowrap', opacity: ban, transform: `translateX(${(1 - ban) * -60}px)`}}>TIDAK DILULUSKAN LAGI</div>
      <div style={{position: 'absolute', left: X, top: 842, width: WW, display: 'flex', alignItems: 'center', gap: 22, opacity: prog(t, 0.8, 1.3)}}>
        <div style={{...big(190, AMBER), letterSpacing: -7, textShadow: '0 0 24px rgba(0,0,0,0.6)'}}>50</div>
        <div style={{...big(50), lineHeight: 1.05, textShadow: '0 0 14px #000', whiteSpace: 'pre-line'}}>{'juta liter air sehari,\nsetiap satu'}</div>
      </div>
      <div style={{position: 'absolute', left: X, top: 1046, display: 'flex', alignItems: 'baseline', gap: 16, opacity: prog(t, 2.4, 2.8)}}>
        <div style={{...big(56), textShadow: '0 0 14px #000'}}>=</div>
        <div style={{...big(96, AMBER), letterSpacing: -3, textShadow: '0 0 14px #000'}}>20</div>
        <div style={{...big(50), textShadow: '0 0 14px #000'}}>kolam Olimpik</div>
      </div>
      <SourceLine text={RULE_SRC} y={1158} k={prog(t, 3.0, 3.4)} />
      <svg width={W} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {Array.from({length: 20}, (_, i) => <Pool key={i} x={gx + (i % 5) * (w + gap)} y={1244 + Math.floor(i / 5) * (w / 2 + gap)} w={w} fill={fillOf(t, i)} />)}
      </svg>
    </>
  );
};

// ---------- D12: the one figure the line builds to: investment per job (our arithmetic: RM225.97 bil / 4,053 = RM55.76 juta) ----------
const JOBS_BIL = 225.97;
const JOBS_N = 4053;
export const JOBS_PER = Math.round(((JOBS_BIL * 1000) / JOBS_N) * 10) / 10; // RM juta, 55.8
export const Jobs: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const val = (u: number) => 1 + (JOBS_PER - 1) * prog(u, 0.6, 1.8, CAMERA);
  const blur = useRollBlur(val, t, 300);
  const k = prog(t, 0.4, 0.9, ARRIVE);
  return (
    <>
      <div style={{position: 'absolute', left: X, top: 720, display: 'flex', alignItems: 'flex-start', opacity: k}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 130, lineHeight: 1, color: AMBER, marginTop: 40, marginRight: 14, letterSpacing: -4}}>RM</div>
        <RollingNumber value={val(t)} digits={2} decimals={1} size={300} blur={blur} />
      </div>
      <div style={{position: 'absolute', left: X, top: 1030, fontFamily: SANS, fontWeight: 800, fontSize: 150, lineHeight: 1, letterSpacing: -5, color: AMBER, opacity: prog(t, 1.8, 2.2, ARRIVE), textShadow: '0 0 24px rgba(0,0,0,0.6)'}}>JUTA</div>
      <div style={{position: 'absolute', left: X, top: 1220, width: WW, ...big(64), lineHeight: 1.1, whiteSpace: 'pre-line', opacity: prog(t, 2.2, 2.7, ARRIVE), textShadow: '0 0 14px #000'}}>{'pelaburan untuk setiap\npeluang kerja'}</div>
      <div style={{position: 'absolute', left: X, top: 1400, opacity: prog(t, 3.0, 3.5, ARRIVE)}}>
        <LabelChip text={`RM225.97 bilion ÷ 4,053, kiraan PAKSI`} color={C.ink} border={C.mid} size={26} />
      </div>
    </>
  );
};

// ---------- D12B: residents' voice. Kota Damansara petition (AFP via FMT, 8 Nov). The plate behind is blurred: it is Johor imagery. ----------
export const PETITION = {
  place: 'KOTA DAMANSARA, SELANGOR',
  n: 9000,
  label: 'TANDATANGAN PETISYEN',
  quote: '…for large-scale projects that could affect the residents’ lives, the people must have a say',
  who: 'RAMANAN RAMAKRISHNAN, MENTERI SUMBER MANUSIA',
  src: 'AFP, VIA FMT, 8 NOV',
};
export const Petition: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const roll = (u: number) => 1 + 8 * prog(u, 0.7, 1.9, CAMERA); // the 9 rolls 1 -> 9 in 1.2 s; ',000+' sits still
  const blur = useRollBlur(roll, t, 220);
  const ka = prog(t, 0.2, 0.7, ARRIVE);
  const kq = prog(t, 3.4, 4.0, ARRIVE);
  return (
    <>
      <div style={{position: 'absolute', left: X, top: 650, display: 'flex', alignItems: 'center', gap: 20, opacity: ka, transform: `translateY(${(1 - ka) * 20}px)`}}>
        <div style={{position: 'relative', width: 92, height: 92}}>
          <SelangorSeal size={92} />
        </div>
        <LabelChip text={PETITION.place} color={C.bg} border={AMBER} size={28} style={{background: AMBER}} />
      </div>
      <div style={{position: 'absolute', left: X, top: 770, display: 'flex', alignItems: 'flex-start', opacity: prog(t, 0.5, 0.9)}}>
        <RollingNumber value={roll(t)} digits={1} size={230} blur={blur} />
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 230, lineHeight: 1, letterSpacing: -230 * 0.024, color: AMBER, textShadow: '0 0 24px rgba(0,0,0,0.6)'}}>,000+</div>
      </div>
      <div style={{position: 'absolute', left: X, top: 1020, ...kick, fontSize: 30, color: C.ink, textShadow: '0 0 10px #000', opacity: prog(t, 1.9, 2.3)}}>{PETITION.label}</div>
      <div style={{position: 'absolute', left: X, top: 1090, width: WW, background: CARD, border: `2px solid ${C.dim}`, borderLeft: `10px solid ${AMBER}`, boxSizing: 'border-box', padding: '24px 32px 22px', opacity: kq, transform: `translateY(${(1 - kq) * 24}px)`}}>
        <LabelChip text={PETITION.who} color={C.bg} border={AMBER} size={22} style={{background: AMBER, whiteSpace: 'normal'}} />
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 44, lineHeight: 1.2, letterSpacing: -0.9, color: C.ink, marginTop: 16}}>“{PETITION.quote}”</div>
        <div style={{...kick, fontSize: 22, color: C.ink, marginTop: 16}}>{PETITION.src}</div>
      </div>
    </>
  );
};
const SelangorSeal: React.FC<{size: number}> = ({size}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: size, height: size, borderRadius: size / 2, background: 'rgba(5,5,5,0.92)', border: `4px solid ${AMBER}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <Img src={staticFile('datacentre/seal_selangor.png')} style={{width: size * 0.6, height: size * 0.82, objectFit: 'contain'}} />
  </div>
);
