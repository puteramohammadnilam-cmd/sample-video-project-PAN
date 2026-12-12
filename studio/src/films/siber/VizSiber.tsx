import React from 'react';
import {interpolateColors} from 'remotion';
import {C, W} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../lib/motion';
import {EmblemChip} from '../radar/ui';
import {emblem} from '../radar/emblems';
import {DocZoom} from '../cukai/DocViz';
import {AMBER, Src, big, kick, rise, useT} from '../waze/VizA';

// 2D graphics for FOKUS DUNIA Edisi Khas (siber), chapters 3 to 5 plus the premise.
// Claims: research/fokus_siber_facts.md. Documents are the real MCF and BBK pages (public/siber/*.png), never redrawn.

/** Kick type at the 24 px floor (the shared kick is 22). */
const K: React.CSSProperties = {...kick, fontSize: 24, letterSpacing: 1.5};
/** Bold sans for running lines: lighter than `big`, looser tracking. */
const line = (size: number, color: string = C.ink): React.CSSProperties => ({fontFamily: SANS, fontWeight: 700, fontSize: size, lineHeight: 1.2, letterSpacing: -0.4, color});
const COL_W = W - 144; // 936; below y 900 content stays left of x 910, so those blocks use ROW_W
const ROW_W = 836;
const X0 = 72;
const BG = 'rgba(5,5,5,0.94)';
const TOP = 622; // first content row, under the engine's four text lines (end about y 575)

/** Absolutely placed block that rises in with k (0..1). */
const At: React.FC<{x?: number; y: number; w?: number; k: number; style?: React.CSSProperties; children: React.ReactNode}> = ({x = X0, y, w, k, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, ...rise(k), ...style}}>{children}</div>
);

/** A credit set in flow (Src is absolute), same type as Src. */
const SrcFlow: React.FC<{text: string; k: number; mt?: number}> = ({text, k, mt = 14}) => (
  <div style={{...kick, fontSize: 19, color: C.mid, marginTop: mt, opacity: k}}>{text}</div>
);

// ---------- the 12-star ring, drawn: the EU has no emblem in the registry ----------
const starPoints = (cx: number, cy: number, r: number): string =>
  Array.from({length: 10}, (_, i) => {
    const a = (-90 + i * 36) * (Math.PI / 180);
    const rr = i % 2 === 0 ? r : r * 0.42;
    return `${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`;
  }).join(' ');

const EuChip: React.FC<{size: number; k: number}> = ({size, k}) => {
  const c = size / 2;
  const ring = size * 0.3;
  return (
    <div style={{width: size, height: size, flexShrink: 0, borderRadius: '50%', background: 'rgba(8,8,8,0.85)', border: `2px solid ${AMBER}`, boxSizing: 'border-box', opacity: prog(k, 0.1, 0.6), boxShadow: '0 6px 16px rgba(0,0,0,0.6)'}}>
      <svg width={size - 4} height={size - 4} viewBox={`0 0 ${size} ${size}`} style={{display: 'block'}}>
        {Array.from({length: 12}, (_, i) => {
          const a = (i * 30 - 90) * (Math.PI / 180);
          return <polygon key={i} points={starPoints(c + ring * Math.cos(a), c + ring * Math.sin(a), size * 0.085)} fill="#D9D8D2" />;
        })}
      </svg>
    </div>
  );
};

// ---------- S14: the two reasons ----------
const REASONS = [
  {n: '1', title: 'Digital dan pusat data', quote: '“boleh menyaingi Eropah”', kick: 'ANWAR TAK BERI ANGKA', at: 0.6, y: 640},
  {n: '2', title: 'Pendirian tentang Palestin dan Gaza', quote: '', kick: 'KONTROVERSI BAGI SESETENGAH NEGARA, KATANYA', at: 2.8, y: 1080},
];

const Reasons: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const older = prog(t, 2.8, 3.2);
  return (
    <>
      {REASONS.map((r, i) => {
        const k = prog(t, r.at, r.at + 0.45, ARRIVE);
        return (
          <At key={r.n} y={r.y} w={ROW_W} k={k} style={{display: 'flex', gap: 22, alignItems: 'flex-start', opacity: k * (i === 0 ? 1 - 0.28 * older : 1)}}>
            <div style={{...big(240, AMBER), width: 140, textAlign: 'center', lineHeight: 0.85, letterSpacing: -6, flex: 'none'}}>{r.n}</div>
            <div style={{flex: 1}}>
              <div style={{...big(80), lineHeight: 1.04, letterSpacing: -2, textWrap: 'balance'}}>{r.title}</div>
              {r.quote ? <div style={{...line(54, AMBER), marginTop: 18}}>{r.quote}</div> : null}
              <div style={{...K, color: C.ink, marginTop: 18}}>{r.kick}</div>
            </div>
          </At>
        );
      })}
      <div style={{position: 'absolute', left: X0, top: 1020, width: ROW_W, height: 2, background: C.line, opacity: prog(t, 2.7, 3.1)}} />
      <Src text="ANWAR IBRAHIM, DEWAN RAKYAT, 3 NOV" y={1380} k={prog(t, 3.4, 3.8)} />
    </>
  );
};

// ---------- S15: a door that closes ----------
const DOOR = {x: X0, y: 650, w: 330, h: 560};

const ClosedDoor: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const open = 1 - prog(t, 0.5, 1.7, CAMERA); // 1 open, 0 shut
  const kTitle = prog(t, 0.3, 0.8, ARRIVE);
  const kKick = prog(t, 1.5, 2.0, ARRIVE);
  const kRow = prog(t, 3.0, 3.5, ARRIVE);
  return (
    <>
      <div style={{position: 'absolute', left: DOOR.x, top: DOOR.y, width: DOOR.w, height: DOOR.h, perspective: 1300, opacity: prog(t, 0, 0.4)}}>
        <div style={{position: 'absolute', inset: 0, boxSizing: 'border-box', border: `8px solid ${C.mid}`, background: `linear-gradient(to top, rgba(255,176,0,${0.6 * open}), rgba(255,176,0,${0.1 * open}))`}} />
        <div style={{position: 'absolute', left: 8, top: 8, right: 8, bottom: 8, boxSizing: 'border-box', transformOrigin: '0% 50%', transform: `rotateY(${-open * 80}deg)`, background: '#141413', border: `3px solid ${C.dim}`}}>
          <div style={{position: 'absolute', left: 34, right: 34, top: 36, height: 190, boxSizing: 'border-box', border: `3px solid ${C.line}`}} />
          <div style={{position: 'absolute', left: 34, right: 34, top: 262, bottom: 36, boxSizing: 'border-box', border: `3px solid ${C.line}`}} />
          <div style={{position: 'absolute', right: 26, top: 238, width: 30, height: 30, borderRadius: '50%', background: AMBER, boxShadow: '0 0 18px rgba(255,176,0,0.55)'}} />
        </div>
        <div style={{position: 'absolute', left: 8, right: 8, bottom: 0, height: 5, background: AMBER, opacity: 0.9 * (1 - open), boxShadow: '0 0 26px rgba(255,176,0,0.8)'}} />
      </div>
      <At x={450} y={650} w={458} k={kTitle}>
        <div style={{...big(86), letterSpacing: -2, lineHeight: 1.02}}>Taklimat tertutup</div>
      </At>
      <At x={450} y={870} w={458} k={kKick}>
        <div style={{...K, color: C.ink, lineHeight: 1.45}}>SEMUA MP, DALAM SATU DUA HARI, KALAU KEDUA-DUA PIHAK SETUJU</div>
      </At>
      <At y={1262} w={ROW_W} k={kRow} style={{boxSizing: 'border-box', background: BG, borderLeft: `8px solid ${AMBER}`, padding: '20px 28px'}}>
        <div style={{...line(46), lineHeight: 1.18, textWrap: 'balance'}}>Laporan taklimat itu belum nampak lagi.</div>
      </At>
    </>
  );
};

export const TwoReasons: React.FC<{id: string}> = ({id}) => (id === 'S15' ? <ClosedDoor id={id} /> : <Reasons id={id} />);

// ---------- S16: the neighbours ----------
const NEIGHBOURS = [
  {place: 'Singapura', label: 'SINGAPURA', big: '4 syarikat telco', kick: 'M1, SIMBA, SINGTEL, STARHUB', text: 'Operasi lebih 11 bulan. Perkhidmatan tak terganggu, kata agensi siber Singapura.', src: 'CSA SINGAPURA, 9 FEB 2026', at: 1.2, y: TOP},
  {place: 'Indonesia', label: 'INDONESIA', big: 'Pusat data nasional', kick: 'JUN 2024', text: 'Imigresen terganggu, lapangan terbang beratur. Tebusan 131 bilion rupiah diminta.', src: 'THE REGISTER, 24 JUN 2024', at: 3.6, y: 1056},
];

export const Neighbours: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const older = prog(t, 3.6, 4.0);
  return (
    <>
      {NEIGHBOURS.map((n, i) => {
        const k = prog(t, n.at, n.at + 0.45, ARRIVE);
        return (
          <At key={n.place} y={n.y} w={ROW_W} k={k} style={{opacity: k * (i === 0 ? 1 - 0.3 * older : 1)}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
              <EmblemChip src={emblem(n.place).silver} size={84} k={k} />
              <div style={{...K, color: C.ink, fontSize: 28, letterSpacing: 3}}>{n.label}</div>
            </div>
            <div style={{...big(78), letterSpacing: -2, marginTop: 20}}>{n.big}</div>
            <div style={{...K, color: AMBER, marginTop: 12}}>{n.kick}</div>
            <div style={{...line(36), marginTop: 14}}>{n.text}</div>
            <SrcFlow text={n.src} k={prog(t, n.at + 0.5, n.at + 0.9)} />
          </At>
        );
      })}
      <div style={{position: 'absolute', left: X0, top: 1024, width: ROW_W, height: 2, background: C.line, opacity: prog(t, 3.5, 3.9)}} />
    </>
  );
};

// ---------- S17: the home record, two sources kept apart ----------
export const HomeRecord: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const kHead = prog(t, 0.1, 0.5, ARRIVE);
  const rows = [
    {at: 0.8, y: 810, bar: AMBER, a: 'Anwar: penggodam minta ', b: 'US$10 juta.', bColor: AMBER},
    {at: 2.6, y: 1120, bar: C.ink, a: 'MAHB dan agensi siber negara: operasi KLIA tak terjejas.', b: '', bColor: C.ink},
  ];
  return (
    <>
      <At y={TOP} k={kHead} style={{display: 'flex', alignItems: 'center', gap: 22}}>
        <EmblemChip src={emblem('Malaysia').silver} size={100} k={kHead} />
        <div style={{...K, color: C.ink, fontSize: 30, letterSpacing: 2.5}}>23 MAC 2025, KLIA</div>
      </At>
      {rows.map((r) => {
        const k = prog(t, r.at, r.at + 0.45, ARRIVE);
        return (
          <At key={r.y} y={r.y} w={ROW_W} k={k} style={{boxSizing: 'border-box', background: BG, borderLeft: `8px solid ${r.bar}`, padding: '34px 32px 38px'}}>
            <div style={{...big(66), lineHeight: 1.12, letterSpacing: -1.5}}>
              {r.a}
              <span style={{color: r.bColor}}>{r.b}</span>
            </div>
          </At>
        );
      })}
      <Src text="ANWAR, 25 MAC 2025; KENYATAAN BERSAMA MAHB DAN NACSA" y={1436} k={prog(t, 3.0, 3.4)} />
    </>
  );
};

// ---------- S18: the five steps ----------
const STEPS = ['Selaraskan kementerian dan agensi', 'Bersedia hadapi ancaman dalam dan luar negara', 'Lindungi tenaga, pengangkutan, kewangan, makanan', 'Kesiapsiagaan rakyat', 'Kukuhkan agensi dan teknologi'];
const STEP_AT = [0.5, 1.8, 3.1, 4.4, 5.7];
const STEP_PITCH = 166;
const PICK = 3; // the step the film returns to
const PICK_AT = 7.0;

export const FiveSteps: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const pick = prog(t, PICK_AT, PICK_AT + 0.4);
  return (
    <>
      {STEPS.map((s, i) => {
        const k = prog(t, STEP_AT[i], STEP_AT[i] + 0.45, ARRIVE);
        const isPick = i === PICK;
        const dim = isPick ? 1 : 1 - 0.4 * pick;
        const color = isPick ? interpolateColors(pick, [0, 1], [C.ink, AMBER]) : C.ink;
        return (
          <At key={s} y={TOP + i * STEP_PITCH} w={ROW_W} k={k} style={{height: STEP_PITCH - 14, boxSizing: 'border-box', borderTop: `2px solid ${C.dim}`, display: 'flex', alignItems: 'center', gap: 22, opacity: k * dim, background: isPick ? `rgba(255,176,0,${0.13 * pick})` : undefined}}>
            <div style={{...big(104, AMBER), width: 96, textAlign: 'center', letterSpacing: -2, flex: 'none'}}>{i + 1}</div>
            <div style={{...big(48), fontWeight: 700, lineHeight: 1.1, letterSpacing: -0.8, color, flex: 1}}>{s}</div>
          </At>
        );
      })}
      <Src text="ANWAR IBRAHIM, DEWAN RAKYAT, 3 NOV" y={1476} k={prog(t, 6.2, 6.6)} />
    </>
  );
};

// ---------- S19: the order from the chief secretary, and the central bank ----------
export const OrderKSN: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const kTop = prog(t, 0.5, 0.95, ARRIVE);
  const kRule = prog(t, 1.9, 2.3, ARRIVE);
  const kBot = prog(t, 3.4, 3.85, ARRIVE);
  const kMuted = prog(t, 4.4, 4.8, ARRIVE);
  const older = prog(t, 3.4, 3.8);
  return (
    <>
      <At y={700} w={ROW_W} k={kTop} style={{boxSizing: 'border-box', borderLeft: `8px solid ${AMBER}`, paddingLeft: 28, opacity: kTop * (1 - 0.2 * older)}}>
        <div style={{...K, color: C.ink}}>KETUA SETIAUSAHA NEGARA, PETANG 3 NOV. LAPORAN FMT</div>
        <div style={{...big(68), lineHeight: 1.06, letterSpacing: -1.6, marginTop: 16}}>Kalau komunikasi, tenaga atau pengangkutan terganggu</div>
        <div style={{...line(46, AMBER), lineHeight: 1.16, marginTop: 24, ...rise(kRule)}}>Fungsi penting kerajaan mesti terus jalan.</div>
      </At>
      <At y={1180} w={ROW_W} k={kBot} style={{boxSizing: 'border-box', borderLeft: `8px solid ${C.mid}`, paddingLeft: 28}}>
        <div style={{...K, color: C.ink}}>BANK NEGARA</div>
        <div style={{...line(48), lineHeight: 1.16, marginTop: 14}}>Sidang khas dengan institusi kewangan.</div>
        <div style={{...line(36, C.mid), marginTop: 22, ...rise(kMuted)}}>Hasil sidang belum ada dalam laporan.</div>
      </At>
    </>
  );
};

// ---------- S21: Zahid and the six months ----------
export const Zahid: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const kKick = prog(t, 0.1, 0.5, ARRIVE);
  const kNum = prog(t, 0.3, 0.8, ARRIVE);
  return (
    <>
      <At y={604} k={kKick}>
        <div style={{...K, color: C.ink}}>STOK MAKANAN, KATA ZAHID, 2 NOV</div>
      </At>
      <At y={652} k={kNum} style={{display: 'flex', alignItems: 'baseline', gap: 30, whiteSpace: 'nowrap'}}>
        <span style={{...big(420, AMBER), letterSpacing: -14, lineHeight: 0.88}}>6</span>
        <span style={{...big(184, AMBER), letterSpacing: -5}}>bulan</span>
      </At>
      <At y={1110} k={prog(t, 2.4, 2.85, ARRIVE)}>
        <div style={{...big(66), letterSpacing: -1.4}}>Tiada darurat, katanya.</div>
      </At>
      <At y={1262} w={ROW_W} k={prog(t, 3.4, 3.85, ARRIVE)} style={{boxSizing: 'border-box', border: `2px solid ${AMBER}`, background: BG, padding: '22px 28px'}}>
        <div style={{...K, color: C.ink}}>ANWAR PUN TAK SURUH RAKYAT SIMPAN STOK.</div>
      </At>
      <Src text="BERNAMA, 2 NOV; MALAYSIAKINI, 3 NOV" y={1384} k={prog(t, 3.8, 4.2)} />
    </>
  );
};

// ---------- S22: days of supplies, one true scale ----------
interface DayRow {
  name: string;
  chip: string | null; // null draws the EU ring
  solid: number;
  to: number;
  value: string;
  at: number;
  hot?: boolean;
}
const DAY_ROWS: DayRow[] = [
  {name: 'EU', chip: null, solid: 3, to: 3, value: '3 hari', at: 0.4},
  {name: 'Kanada', chip: 'Kanada', solid: 3, to: 3, value: '3 hari', at: 1.2},
  {name: 'Jepun', chip: 'Jepun', solid: 3, to: 7, value: '3 hingga 7 hari', at: 2.0},
  {name: 'Sweden', chip: 'Sweden', solid: 7, to: 7, value: 'seminggu', at: 2.9},
  {name: 'Jerman', chip: 'Jerman', solid: 10, to: 10, value: '10 hari', at: 3.8, hot: true},
];
const PER_DAY = ROW_W / 10; // 83.6 px per day
const AXIS_Y = 628;
const ROW0_Y = 694;
const ROW_PITCH = 126;
const CHIP = 60;
const TRACK_H = 38;
const PAPER = '#D8D6CF';

const DayTrack: React.FC<{row: DayRow; y: number; t: number}> = ({row, y, t}) => {
  const g = prog(t, row.at, row.at + 0.7, CAMERA);
  const len = row.to * PER_DAY * g;
  const solidW = Math.min(len, row.solid * PER_DAY);
  const bandW = Math.max(0, len - row.solid * PER_DAY);
  const color = row.hot ? AMBER : PAPER;
  const kRow = prog(t, row.at - 0.1, row.at + 0.3, ARRIVE);
  return (
    <>
      <div style={{position: 'absolute', left: X0, top: y, width: ROW_W, height: CHIP, display: 'flex', alignItems: 'center', gap: 16, opacity: kRow}}>
        {row.chip ? <EmblemChip src={emblem(row.chip).silver} size={CHIP} k={kRow} /> : <EuChip size={CHIP} k={kRow} />}
        <div style={{...big(40), flex: 1, letterSpacing: -0.8}}>{row.name}</div>
        <div style={{...line(38, row.hot ? AMBER : C.ink), fontWeight: 800}}>{row.value}</div>
      </div>
      <div style={{position: 'absolute', left: X0, top: y + CHIP + 12, width: ROW_W, height: TRACK_H, background: C.faint, opacity: kRow}}>
        {Array.from({length: 11}, (_, d) => (
          <div key={d} style={{position: 'absolute', left: d * PER_DAY - 1, top: 0, width: 2, height: TRACK_H, background: d === 3 || d === 7 || d === 10 ? C.dim : C.line}} />
        ))}
      </div>
      <div style={{position: 'absolute', left: X0, top: y + CHIP + 12, width: solidW, height: TRACK_H, background: color}} />
      {bandW > 0 ? <div style={{position: 'absolute', left: X0 + row.solid * PER_DAY, top: y + CHIP + 12, width: bandW, height: TRACK_H, boxSizing: 'border-box', background: 'rgba(216,214,207,0.28)', borderTop: `2px solid ${color}`, borderBottom: `2px solid ${color}`}} /> : null}
      {g > 0 ? <div style={{position: 'absolute', left: X0 + len - 3, top: y + CHIP + 6, width: 3, height: TRACK_H + 12, background: color}} /> : null}
    </>
  );
};

export const DaysBars: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const kAxis = prog(t, 0.1, 0.5);
  const kKick = prog(t, 5.0, 5.45, ARRIVE);
  return (
    <>
      <div style={{position: 'absolute', left: X0, top: AXIS_Y - 40, ...K, color: C.mid, opacity: kAxis}}>HARI</div>
      {Array.from({length: 11}, (_, d) => (
        <div key={d} style={{position: 'absolute', left: X0 + d * PER_DAY - 20, top: AXIS_Y, width: 40, textAlign: 'center', ...K, letterSpacing: 0, color: d === 3 || d === 7 || d === 10 ? C.ink : C.mid, opacity: kAxis}}>{d}</div>
      ))}
      {DAY_ROWS.map((r, i) => (
        <DayTrack key={r.name} row={r} y={ROW0_Y + i * ROW_PITCH} t={t} />
      ))}
      <At y={1352} w={ROW_W} k={kKick} style={{boxSizing: 'border-box', borderLeft: `8px solid ${AMBER}`, background: BG, padding: '14px 24px'}}>
        <div style={{...K, color: C.ink, lineHeight: 1.4}}>ANWAR KATA NEGARA LAIN NASIHAT 3 HINGGA 10 HARI. ANGKA 10 ADA DALAM PANDUAN JERMAN.</div>
      </At>
      <div style={{position: 'absolute', left: X0, top: 1448, width: ROW_W}}>
        <Src text="SURUHANJAYA EROPAH, KERAJAAN KANADA, MAFF JEPUN, MCF SWEDEN, BBK JERMAN" y={0} x={0} k={prog(t, 5.3, 5.7)} />
      </div>
    </>
  );
};

// ---------- documents: the real pages, upright and full width ----------
const DOC_VIEW_Y = 650;
const DOC_VIEW_H = 560;

/** Item that lights as the document highlight lands (lit 0..1). */
const KitItem: React.FC<{text: string; x: number; y: number; k: number; lit: number}> = ({text, x, y, k, lit}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 410, height: 92, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 16, padding: '0 18px', background: BG, border: `2px solid ${lit > 0.5 ? AMBER : C.dim}`, ...rise(k)}}>
    <div style={{width: 16, height: 16, flex: 'none', background: lit > 0.5 ? AMBER : C.dim}} />
    <div style={{...line(31, lit > 0.5 ? C.ink : C.mid), lineHeight: 1.12, fontWeight: 700}}>{text}</div>
  </div>
);

// S23: Sweden's guide. p16 has the radio and the paper list; p17 the cash.
const KIT: {text: string; at: number}[] = [
  {text: 'Air 3 liter sehari', at: 0.5},
  {text: 'Radio bateri', at: 1.0},
  {text: 'Nombor atas kertas', at: 1.6},
  {text: 'Tunai 1,000 krona seorang', at: 3.9},
];
const TURN_AT = 3.0;
const FULL: React.CSSProperties = {position: 'absolute', left: 0, top: 0, width: W, height: 1920};

export const GuideKit: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const turn = prog(t, TURN_AT, TURN_AT + 0.6, CAMERA);
  const kKick = prog(t, 0.1, 0.5, ARRIVE);
  return (
    <>
      <At y={600} k={kKick}>
        <div style={{...K, color: C.ink}}>PANDUAN SWEDEN, JUN 2026. BUKAN ARAHAN MALAYSIA.</div>
      </At>
      {turn < 1 ? (
        <div style={{...FULL, transform: `translateX(${-W * turn}px)`}}>
          <DocZoom
            id={id}
            src="siber/msb_p16.png"
            view={{x: 0, y: DOC_VIEW_Y, w: W, h: DOC_VIEW_H}}
            keys={[{t: 0, cx: 658, cy: 1255, s: 0.9}]}
            tilt={0}
            marks={[
              {t: 1.0, x: 265, y: 1160, w: 196, h: 33}, // Radio powered
              {t: 1.6, x: 617, y: 1413, w: 298, h: 33}, // written down on paper
            ]}
            credit=""
          />
        </div>
      ) : null}
      {t >= TURN_AT - 0.1 ? (
        <div style={{...FULL, transform: `translateX(${W * (1 - turn)}px)`}}>
          <DocZoom
            id={id}
            src="siber/msb_p17.png"
            view={{x: 0, y: DOC_VIEW_Y, w: W, h: DOC_VIEW_H}}
            keys={[{t: 0, cx: 658, cy: 1470, s: 0.9}]}
            tilt={0}
            marks={[
              {t: 3.9, x: 377, y: 1509, w: 139, h: 27}, // 1,000 SEK
              {t: 4.4, x: 525, y: 1508, w: 203, h: 24}, // in cash at home
            ]}
            credit=""
          />
        </div>
      ) : null}
      <Src text="MCF SWEDEN, HLM 15 HINGGA 17" y={1226} k={prog(t, 0.4, 0.8)} />
      {KIT.map((it, i) => (
        <KitItem key={it.text} text={it.text} x={X0 + (i % 2) * 426} y={1292 + Math.floor(i / 2) * 106} k={prog(t, 0.4 + i * 0.1, 0.8 + i * 0.1, ARRIVE)} lit={prog(t, it.at, it.at + 0.3)} />
      ))}
    </>
  );
};

// S24: Germany's guide, the payments paragraph.
export const GuideCash: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return (
    <>
      <At y={600} k={prog(t, 0.1, 0.5, ARRIVE)}>
        <div style={{...K, color: C.ink}}>PANDUAN JERMAN (BBK), NOV 2025. BUKAN ARAHAN MALAYSIA.</div>
      </At>
      <DocZoom
        id={id}
        src="siber/bbk_p7.png"
        view={{x: 0, y: DOC_VIEW_Y, w: 880, h: DOC_VIEW_H}}
        keys={[{t: 0, cx: 358, cy: 752, s: 1.55}]}
        tilt={0}
        marks={[
          {t: 0.9, x: 104, y: 580, w: 257, h: 33}, // Zahlungsverkehr
          {t: 1.4, x: 160, y: 739, w: 199, h: 27}, // Abhebungen an
          {t: 1.7, x: 105, y: 778, w: 252, h: 21}, // Bankautomaten und
          {t: 2.0, x: 104, y: 817, w: 290, h: 27}, // das Bezahlen per Karte
          {t: 2.3, x: 171, y: 856, w: 78, h: 27}, // Handy
        ]}
        credit=""
      />
      <Src text="BBK JERMAN, HLM 5" y={1226} k={prog(t, 0.4, 0.8)} />
      <At y={1292} w={ROW_W} k={prog(t, 2.6, 3.05, ARRIVE)} style={{boxSizing: 'border-box', background: BG, borderLeft: `8px solid ${AMBER}`, padding: '20px 28px'}}>
        <div style={{...line(44), lineHeight: 1.2}}>Sistem pembayaran elektronik gagal. Mesin ATM, kad dan telefon tak boleh guna.</div>
      </At>
    </>
  );
};

// ---------- S25: what Malaysia has said, as a status list ----------
const Dot: React.FC<{known: boolean; k: number}> = ({known, k}) => (
  <div style={{width: 52, height: 52, flex: 'none', boxSizing: 'border-box', borderRadius: '50%', border: known ? `4px solid ${C.ink}` : `4px dashed ${AMBER}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${k})`}}>
    {known ? <div style={{width: 20, height: 20, borderRadius: '50%', background: C.ink}} /> : <div style={{...big(30, AMBER), letterSpacing: 0}}>?</div>}
  </div>
);

const MY_ROWS = [
  {text: 'Panduan asas isi rumah: antara keutamaan kerajaan', kick: 'BERNAMA, 3 NOV', at: 0.5, known: true},
  {text: 'Beg kecemasan: garis panduan Nadma untuk banjir', kick: 'THE STAR, 31 OKT', at: 1.8, known: true},
  {text: 'Tarikh panduan baharu: tiada dalam laporan', kick: '', at: 3.1, known: false},
];

export const MyGuide: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const kHead = prog(t, 0.1, 0.5, ARRIVE);
  return (
    <>
      <At y={TOP} k={kHead} style={{display: 'flex', alignItems: 'center', gap: 22}}>
        <EmblemChip src={emblem('Malaysia').silver} size={100} k={kHead} />
        <div style={{...K, color: C.ink, fontSize: 30, letterSpacing: 3}}>MALAYSIA</div>
      </At>
      {MY_ROWS.map((r, i) => {
        const k = prog(t, r.at, r.at + 0.45, ARRIVE);
        return (
          <At key={r.text} y={800 + i * 236} w={ROW_W} k={k} style={{height: 212, boxSizing: 'border-box', borderTop: `2px solid ${C.dim}`, paddingTop: 22, display: 'flex', gap: 24, alignItems: 'flex-start'}}>
            <Dot known={r.known} k={k} />
            <div style={{flex: 1}}>
              {r.kick ? <div style={{...K, color: C.mid, marginBottom: 10}}>{r.kick}</div> : null}
              <div style={{...big(56), fontWeight: 800, lineHeight: 1.1, letterSpacing: -1.2, color: r.known ? C.ink : AMBER}}>{r.text}</div>
            </div>
          </At>
        );
      })}
    </>
  );
};

// ---------- S26: the premise above the question ----------
export const Premise: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return (
    <div style={{position: 'absolute', left: 72, top: 440, width: COL_W, ...kick, fontSize: 28, color: AMBER, lineHeight: 1.4, ...rise(prog(t, 0.1, 0.5, ARRIVE))}}>
      Bernama lapor panduan isi rumah antara keutamaan kerajaan. Negara lain dah terbitkan.
    </div>
  );
};
