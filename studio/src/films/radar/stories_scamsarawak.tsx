// RADAR, 6 Nov 2026: Sarawak lost RM384.92 juta to 12,452 online scam cases, 2022 to Aug 2026; the biggest victim group is aged 21 to
// 30. Home Minister Saifuddin's written reply to Larry Sng (Julau), reported by FMT 5 Nov 23:49 (only source found; Parliament's
// written-answer page loads through a form). Facts: research/radar_scamsarawak_facts.md. No site, so no dive and no mission layer.
// Opening (user's ORBIT "Mapped" reference): whole Malaysia on a tilted globe, Sarawak filled with its emblem and a label chip,
// then the whole state, then Sibu, Kuching and Miri as true-area circles. Hero: data columns (years to scale) and one money bar
// to scale. Cover B (the post before was A). Kit: tactical.
import React from 'react';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {statePatch, stateView} from './states';
import {MY_VIEW, MalaysiaLand} from './malaysiaLand';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';

type LL = [number, number];
const MY = MY_VIEW;
const SWK = stateView('Sarawak');
const MOVE: [number, number] = [3.7, 7.0];
const SWK_AT = 1.0; // Sarawak lights up inside the Malaysia outline

// Scene lengths: at most 3 words a second, counted over every line of the scene.
const DIST_AT = MOVE[1];
const YEAR_AT = DIST_AT + 8.4; // chips, then the 11-word Sibu line from 4.6 s
const YEAR_S = 8.0; // 15 words plus the column labels
const MONEY_AT = YEAR_AT + YEAR_S;
const MONEY_S = 9.6; // 29 words, most of them amounts
const WHO_AT = MONEY_AT + MONEY_S;
const WHO_S = 6.8; // 20 words
const HELP_AT = WHO_AT + WHO_S;
const HELP_S = 6.8; // 20 words
const SUM_FROM = HELP_AT + HELP_S;

const ASK = 'Siapa patut tanggung rugi mangsa scam?';
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [{text: '12,452 kes, RM384.92 juta hilang.', src: 'MENTERI DALAM NEGERI'}],
  unknown: ['Berapa wang diselamatkan', 'Berapa suspek ditangkap'],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...STATUS.known.flatMap((k) => [k.text, k.src]), ...STATUS.unknown, ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = SUM_TO + 0.4;

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const DIM = '#3A3936';
const X0 = 112;
const W0 = 818; // clear of TikTok's right rail
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const said = (size: number, color = INK): React.CSSProperties => ({fontFamily: SANS, fontWeight: 700, fontSize: size, lineHeight: 1.08, letterSpacing: -size * 0.015, color, textWrap: 'balance'});
const KICK_Y = 456;
const BODY_Y = 500;
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const n0 = (v: number) => Math.round(v).toLocaleString('en-US');
const Scrim: React.FC<{k: number}> = ({k}) => <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.84)', opacity: k}} />;

// ORBIT-style label chip: white name box over a yellow note
const Chip: React.FC<{name: string; note: string; k: number}> = ({name, note, k}) => (
  <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, ...rise(k, 10)}}>
    <div style={{background: '#fff', color: '#050505', fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 2, padding: '5px 14px', boxShadow: '0 3px 10px rgba(0,0,0,0.6)'}}>{name}</div>
    <div style={{background: '#FFD400', color: '#050505', fontFamily: MONO, fontWeight: 700, fontSize: 22, padding: '3px 10px'}}>{note}</div>
  </div>
);

// ---------- 1. the three districts with most cases, as circles of true area ----------
const DISTRICTS: {name: string; at: LL; cases: number; at0: number; side: 'l' | 'r' | 'u'}[] = [
  {name: 'SIBU', at: [2.2873, 111.8305], cases: 2314, at0: 0.4, side: 'r'},
  {name: 'KUCHING', at: [1.5535, 110.3593], cases: 2267, at0: 2.2, side: 'r'},
  {name: 'MIRI', at: [4.3995, 113.9914], cases: 1916, at0: 3.9, side: 'l'},
];
const R_MAX = 64;
const Districts: React.FC<OverlayProps> = ({t, proj, cover}) => {
  const k = life(t, DIST_AT, YEAR_AT + 0.2) * (1 - cover);
  if (k <= 0) return null;
  const s = t - DIST_AT;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: 64, top: 300, display: 'flex', alignItems: 'center', gap: 12, ...rise(prog(s, 0.1, 0.4, ARRIVE), 8)}}>
        <span style={{width: 22, height: 22, borderRadius: 11, background: AMBER}} />
        <span style={{...kick, color: INK, fontSize: 24}}>KES PALING BANYAK, IKUT DAERAH</span>
      </div>
      {DISTRICTS.map((dd, i) => {
        const p = proj(dd.at[0], dd.at[1]);
        const a = prog(s, dd.at0, dd.at0 + 0.5, ARRIVE);
        const r = R_MAX * Math.sqrt(dd.cases / DISTRICTS[0].cases) * a;
        const pulse = ((s - dd.at0) * 0.8) % 1;
        const dx = dd.side === 'l' ? -r - 16 : r + 16;
        return (
          <React.Fragment key={dd.name}>
            <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
              <circle cx={p.x} cy={p.y} r={r} fill={AMBER} fillOpacity={0.35} stroke={AMBER} strokeWidth={3} />
              {a > 0.9 ? <circle cx={p.x} cy={p.y} r={r * (1 + pulse * 0.8)} fill="none" stroke={AMBER} strokeWidth={2} opacity={1 - pulse} /> : null}
              <circle cx={p.x} cy={p.y} r={5} fill="#fff" opacity={a} />
            </svg>
            <div style={{position: 'absolute', top: p.y - 40, ...(dd.side === 'l' ? {right: 1080 - p.x - dx} : {left: p.x + dx})}}>
              <Chip name={`${i + 1}. ${dd.name}`} note={`${n0(dd.cases * Math.min(1, prog(s, dd.at0 + 0.2, dd.at0 + 1.0, ARRIVE)))} KES`} k={prog(s, dd.at0 + 0.2, dd.at0 + 0.6, ARRIVE)} />
            </div>
          </React.Fragment>
        );
      })}
      <div style={{position: 'absolute', left: X0, top: 960, width: W0, ...said(34), textShadow: '0 2px 8px #050505, 0 0 18px #050505', ...rise(prog(s, 4.6, 5.0, ARRIVE), 10)}}>
        Penduduk Sibu lebih sikit daripada Kuching, <span style={{color: AMBER}}>tapi kes Sibu paling banyak.</span>
      </div>
    </div>
  );
};

// ---------- 2. cases by year, columns to scale ----------
const YEARS: {y: string; v: number; at: number; part?: boolean; hot?: boolean}[] = [
  {y: '2022', v: 1865, at: 0.6},
  {y: '2023', v: 2318, at: 1.0},
  {y: '2024', v: 2271, at: 1.4},
  {y: '2025', v: 3338, at: 1.8, hot: true},
  {y: '2026', v: 2660, at: 2.2, part: true},
];
const COL_H = 300;
const COL_W = 118;
const COL_GAP = (W0 - COL_W * YEARS.length) / (YEARS.length - 1);
const YearScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, YEAR_AT, MONEY_AT);
  if (k <= 0) return null;
  const s = t - YEAR_AT;
  const base = BODY_Y + 40 + COL_H;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: KICK_Y, ...kick, opacity: prog(s, 0.15, 0.45, ARRIVE)}}>KES SCAM ONLINE, IKUT TAHUN</div>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <defs>
          <pattern id="part" width={12} height={12} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width={12} height={12} fill={INK} fillOpacity={0.25} />
            <line x1={0} y1={0} x2={0} y2={12} stroke={INK} strokeWidth={4} />
          </pattern>
        </defs>
        {YEARS.map((c, i) => {
          const h = (c.v / 3338) * COL_H * prog(s, c.at, c.at + 0.6, ARRIVE);
          const x = X0 + i * (COL_W + COL_GAP);
          return <rect key={c.y} x={x} y={base - h} width={COL_W} height={h} fill={c.hot ? AMBER : c.part ? 'url(#part)' : INK} />;
        })}
        <line x1={X0} x2={X0 + W0} y1={base} y2={base} stroke={LBL} strokeWidth={2} />
      </svg>
      {YEARS.map((c, i) => {
        const x = X0 + i * (COL_W + COL_GAP);
        const p = prog(s, c.at, c.at + 0.6, ARRIVE);
        const h = (c.v / 3338) * COL_H * p;
        return (
          <React.Fragment key={c.y}>
            <div style={{position: 'absolute', left: x - 20, width: COL_W + 40, top: base - h - 42, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 32, color: c.hot ? AMBER : INK, opacity: p}}>{n0(c.v * p)}</div>
            <div style={{position: 'absolute', left: x - 20, width: COL_W + 40, top: base + 10, textAlign: 'center', ...kick, fontSize: 24, color: c.hot ? AMBER : INK, opacity: p}}>{c.y}</div>
            {c.part ? <div style={{position: 'absolute', left: x - 30, width: COL_W + 60, top: base + 40, textAlign: 'center', ...kick, fontSize: 20, opacity: p}}>JAN-OGOS</div> : null}
          </React.Fragment>
        );
      })}
      <div style={{position: 'absolute', left: X0, top: base + 86, width: W0}}>
        <div style={{...said(36), marginBottom: 10, ...rise(prog(s, 3.0, 3.4, ARRIVE), 10)}}>
          2025 paling teruk: <span style={{color: AMBER}}>3,338 kes, RM116.36 juta hilang.</span>
        </div>
        <div style={{...said(36), ...rise(prog(s, 5.0, 5.4, ARRIVE), 10)}}>2026, baru 8 bulan, sudah 2,660 kes.</div>
      </div>
    </div>
  );
};

// ---------- 3. where the money went: one bar, RM384.92 juta, to scale ----------
const TOTAL = 384.92;
const TYPES: {name: string; hint: string; v: number; col: string; at: number}[] = [
  {name: 'Pelaburan tak wujud', hint: 'JANJI UNTUNG BESAR, CEPAT', v: 165.09, col: AMBER, at: 1.0},
  {name: 'Telekomunikasi', hint: 'PANGGILAN TELEFON PALSU', v: 125.56, col: INK, at: 2.2},
  {name: 'E-dagang', hint: 'BAYAR, BARANG TAK SAMPAI', v: 41.03, col: '#8C8B86', at: 3.2},
  {name: 'Jenis lain', hint: 'BAKI, KIRAAN KAMI', v: TOTAL - 165.09 - 125.56 - 41.03, col: '#55544F', at: 3.9},
];
const rm = (v: number) => `RM${v.toFixed(2)} juta`;
const MoneyScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, MONEY_AT, WHO_AT);
  if (k <= 0) return null;
  const s = t - MONEY_AT;
  let x = 0;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: KICK_Y, ...kick, opacity: prog(s, 0.15, 0.45, ARRIVE)}}>RM384.92 JUTA HILANG, IKUT JENIS SCAM</div>
      <div style={{position: 'absolute', left: X0, top: BODY_Y, width: W0, height: 96, background: '#151514'}}>
        {TYPES.map((ty) => {
          const w = (ty.v / TOTAL) * W0;
          const left = x;
          x += w;
          return <div key={ty.name} style={{position: 'absolute', left, top: 0, height: 96, width: w * prog(s, ty.at - 0.4, ty.at + 0.2, ARRIVE), background: ty.col, borderRight: '3px solid #050505', boxSizing: 'border-box'}} />;
        })}
      </div>
      <div style={{position: 'absolute', left: X0, top: BODY_Y + 120, width: W0}}>
        {TYPES.map((ty) => (
          <div key={ty.name} style={{display: 'flex', alignItems: 'flex-start', gap: 18, marginBottom: 14, ...rise(prog(s, ty.at - 0.2, ty.at + 0.2, ARRIVE), 8)}}>
            <span style={{width: 26, height: 26, background: ty.col, flexShrink: 0, marginTop: 8}} />
            <div style={{flex: 1}}>
              <div style={{...said(38, ty.col === AMBER ? AMBER : INK)}}>{ty.name}</div>
              <div style={{...kick, fontSize: 22, marginTop: 2}}>{ty.hint}</div>
            </div>
            <span style={{...said(38, ty.col === AMBER ? AMBER : INK), fontWeight: 800}}>{rm(ty.v)}</span>
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', left: X0, top: BODY_Y + 470, width: W0}}>
        <div style={{...said(38, AMBER), marginBottom: 10, ...rise(prog(s, 5.0, 5.4, ARRIVE), 10)}}>Pelaburan tak wujud, paling banyak duit hilang.</div>
      </div>
    </div>
  );
};

// ---------- 4. who loses: the two age groups the reply names, against all 12,452 cases ----------
const AGES: {name: string; v: number; at: number; hot?: boolean}[] = [
  {name: '21 HINGGA 30', v: 3370, at: 0.6, hot: true},
  {name: '31 HINGGA 40', v: 3262, at: 1.4},
];
const WhoScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, WHO_AT, HELP_AT);
  if (k <= 0) return null;
  const s = t - WHO_AT;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: KICK_Y, ...kick, opacity: prog(s, 0.15, 0.45, ARRIVE)}}>UMUR MANGSA, DARIPADA 12,452 KES</div>
      {AGES.map((a, i) => {
        const p = prog(s, a.at, a.at + 0.6, ARRIVE);
        const y = BODY_Y + i * 150;
        return (
          <div key={a.name} style={{position: 'absolute', left: X0, top: y, width: W0, opacity: p}}>
            <div style={{...kick, fontSize: 26, color: a.hot ? AMBER : INK}}>UMUR {a.name}</div>
            <div style={{position: 'relative', marginTop: 10, height: 70, width: W0, background: '#151514'}}>
              <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: (a.v / 12452) * W0 * p, background: a.hot ? AMBER : INK}} />
              <div style={{position: 'absolute', left: (a.v / 12452) * W0 * p + 14, top: 6, fontFamily: SANS, fontWeight: 800, fontSize: 48, color: a.hot ? AMBER : INK}}>{n0(a.v * p)} kes</div>
            </div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: X0, top: BODY_Y + 330, width: W0, ...said(44), ...rise(prog(s, 2.6, 3.0, ARRIVE), 10)}}>
        Umur 21 hingga 30 paling ramai, <span style={{color: AMBER}}>lebih satu daripada empat kes.</span>
      </div>
    </div>
  );
};

// ---------- 5. what to do ----------
const HelpScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, HELP_AT, SUM_FROM);
  if (k <= 0) return null;
  const s = t - HELP_AT;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: KICK_Y, ...kick, opacity: prog(s, 0.15, 0.45, ARRIVE)}}>KENA SCAM?</div>
      <div style={{position: 'absolute', left: X0, top: BODY_Y, width: W0, ...said(40), ...rise(prog(s, 0.3, 0.7, ARRIVE), 10)}}>Telefon secepat mungkin, supaya akaun dan transaksi boleh disekat.</div>
      <div style={{position: 'absolute', left: X0, top: BODY_Y + 120, display: 'flex', alignItems: 'flex-end', gap: 28, ...rise(prog(s, 1.0, 1.4, ARRIVE), 10)}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 132, lineHeight: 0.9, color: AMBER, letterSpacing: 0}}>997</div>
        <div style={{...kick, fontSize: 26, lineHeight: 1.35, paddingBottom: 6}}>TALIAN NSRC<br />24 JAM</div>
      </div>
      <div style={{position: 'absolute', left: X0, top: BODY_Y + 290, width: W0, ...rise(prog(s, 3.0, 3.4, ARRIVE), 10)}}>
        <div style={{...said(34)}}>Semak nombor atau akaun dulu:</div>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 32, color: AMBER, marginTop: 6}}>semakmule.rmp.gov.my</div>
      </div>
    </div>
  );
};

const Top: React.FC<OverlayProps> = ({t}) => (
  <>
    <Scrim k={life(t, YEAR_AT, SUM_FROM)} />
    <YearScene t={t} />
    <MoneyScene t={t} />
    <WhoScene t={t} />
    <HelpScene t={t} />
  </>
);

const Over: React.FC<OverlayProps> = (p) => (
  <>
    <MalaysiaLand {...p} out={MOVE[0]} />
    <Districts {...p} />
  </>
);

const SWK_PATCH = {...statePatch('Sarawak'), show: 'swk_show'}; // the sharp state texture fades in late in the zoom, so its edge never shows
const swkLit = (t: number) => 0.55 * prog(t, MOVE[0] - 0.4, MOVE[0] + 0.4, ARRIVE) * (1 - prog(t, YEAR_AT - 0.3, YEAR_AT + 0.4, LEAVE)) + 0.25 * prog(t, YEAR_AT, YEAR_AT + 0.5, ARRIVE);

export const scamsarawak: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  kit: {style: 'tactical', seed: 118},
  label: {series: 'RADAR', topic: 'Scam'},
  coverCard: {
    layout: 'B',
    kicker: 'SCAM ONLINE DI SARAWAK, SEJAK 2022',
    big: [{w: 'RM384.92 JUTA', s: 'a'}],
    sub: '12,452 kes scam online. Mangsa paling ramai umur 21 hingga 30.',
    hero: {kind: 'map', pose: {...SWK, lat: SWK.lat + 0.6, alt: SWK.alt * 1.05}, hl: {'seasia_sarawak.png': 0.7, 'states/sarawak_mask.png': 0.7}},
  },
  dur: DUR,
  date: '06//NOV//2026',
  tag: 'TERKINI',
  headSize: 52,
  head: [
    [{w: 'Mangsa scam online di Sarawak', s: 'b'}],
    [{w: 'rugi RM384.92 juta sejak 2022.', s: 'a'}],
    [{w: 'Paling ramai umur 21 hingga 30.', s: 'b'}],
  ],
  brief: 'Data Menteri Dalam Negeri, jawapan bertulis Parlimen, hingga Ogos 2026.',
  pill: 'FMT',
  sources: ['freemalaysiatoday.com (5 Nov), jawapan bertulis Menteri Dalam Negeri kepada MP Julau'],
  barcode: ['PAKSI\\RADAR', '06.11.2026', 'SARAWAK'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_sarawak.png', maskB: 'seasia_malaysia.png'}, SWK_PATCH],
  hl: {
    'seasia_malaysia.png': (t) => 0.35 * prog(t, 0.1, 0.8, ARRIVE) * (1 - prog(t, MOVE[0], MOVE[1], LEAVE)),
    'seasia_sarawak.png': swkLit,
    'states/sarawak_mask.png': swkLit,
    swk_show: (t) => prog(t, MOVE[1] - 0.5, MOVE[1], ARRIVE), // its west edge (108.15° E) is off frame only this late
  },
  cam: [
    {t: 0, ...MY},
    {t: MOVE[0], ...MY},
    {t: MOVE[1], ...SWK},
    {t: DUR, ...SWK, alt: SWK.alt * 0.9},
  ],
  seals: [{place: 'Sarawak', from: SWK_AT, to: MOVE[0], style: 'orbit', tag: '12,452 KES SCAM ONLINE'}],
  badges: [],
  pins: [],
  overlay: Over,
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: JAWAPAN BERTULIS PARLIMEN, MENTERI DALAM NEGERI, DILAPOR FMT 5 NOV. LAMBANG DAN BENDERA: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.4},
    {at: SWK_AT + 0.2, sfx: 'ping', vol: 0.36},
    {at: MOVE[0] + 0.1, sfx: 'whoosh', vol: 0.4},
    ...DISTRICTS.map((d) => ({at: DIST_AT + d.at0, sfx: 'ping', vol: 0.32})),
    ...YEARS.map((c) => ({at: YEAR_AT + c.at, sfx: 'tick', vol: 0.28})),
    {at: MONEY_AT + 0.6, sfx: 'whoosh', vol: 0.3},
    ...TYPES.map((ty) => ({at: MONEY_AT + ty.at, sfx: 'tick', vol: 0.28})),
    {at: WHO_AT + 2.6, sfx: 'impact', vol: 0.4},
    {at: HELP_AT + 1.0, sfx: 'tick', vol: 0.3},
  ],
};

export const RadarScamSarawak = makeRadar(scamsarawak);
