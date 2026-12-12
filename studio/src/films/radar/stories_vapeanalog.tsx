// RADAR, Khamis 10 Dis 2026 (user pick #19 from the 16:47 recent-news list): Pusat Racun Negara (USM) warns about nicotine
// analogues in vapes. One statement by its director Dr Nur Azzalia Kamaruzaman, carried by FMT (10 Dis 2.06 ptg) and NST
// (10 Dis 3.09 ptg, names 6-methylnicotine). Facts: research/vapeanalog_facts.md.
// Nationwide: whole Malaysia lit as one, one chip, no state zoom (feedback-national-map-one-country).
// Flag-safe (drugs/minors rules): no device, no smoke, no liquid, no brand names, no price or where to buy; plain words;
// poison centre line on screen (prn.usm.my). Every claim attributed to the centre.
// Hero: NEW FAMILY molecule diagram (nicotine vs 6-MN, the one extra CH3 lands in amber). Then claim tags, the law box
// (6-MN token outside the box of the two Acts), the equal-dose bars, the help line. Cover B (post before: A). Kit stealth 286.
import React from 'react';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, STAMP, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {MY_VIEW, MalaysiaLand} from './malaysiaLand';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';

const MY = MY_VIEW;
const MY_CHIP: [number, number] = [3.4, 108.2]; // South China Sea: one chip for the whole country
const HOLD = 2.9;
const LINE1_AT = 3.0;
const LINE1 = 'Pusat Racun Negara memberi amaran tentang analog nikotin dalam vape.';

const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const readS = (...s: string[]) => Math.round((wordsOf(...s) / 3 + 0.6) * 10) / 10;
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const inK = (t: number, a: number, d = 0.4) => (t >= a ? prog(t, a, a + d, ARRIVE) : 0);

// ---------- the lines (one at a time, y 412) ----------
type Beat = {kick: string; line: React.ReactNode; words: string; hold?: number};
const am = (s: string) => <span style={{color: AMBER}}>{s}</span>;
const BEATS: Beat[] = [
  {kick: 'KATA PUSAT RACUN NEGARA', words: 'Analog nikotin ialah molekul nikotin yang strukturnya diubah.', line: <>Analog nikotin ialah molekul nikotin yang {am('strukturnya diubah.')}</>, hold: 4.2},
  {kick: 'KATA PUSAT RACUN NEGARA', words: 'Menurut pusat itu, ia lima hingga enam kali lebih kuat.', line: <>Menurut pusat itu, ia {am('lima hingga enam kali')} lebih kuat.</>, hold: 4.0},
  {kick: 'KATA PUSAT RACUN NEGARA', words: 'Kebanyakan vape yang mengandunginya dipasarkan sebagai tanpa nikotin atau lebih selamat.', line: <>Kebanyakan vape yang mengandunginya dipasarkan sebagai {am('"tanpa nikotin"')} atau {am('"lebih selamat".')}</>, hold: 4.6},
  {kick: 'KATA PUSAT RACUN NEGARA', words: 'Strukturnya direka untuk mengelak definisi nikotin dalam dua akta ini.', line: <>Strukturnya direka untuk {am('mengelak definisi nikotin')} dalam dua akta ini.</>, hold: 5.4},
  {kick: 'KATA PUSAT RACUN NEGARA', words: 'Menurut pusat itu, pada kepekatan yang sama, analog boleh menyebabkan keracunan lebih teruk.', line: <>Menurut pusat itu, pada kepekatan yang sama, analog boleh menyebabkan {am('keracunan lebih teruk.')}</>, hold: 4.8},
  {kick: 'TALIAN PUSAT RACUN NEGARA', words: 'Syak keracunan? Hubungi Pusat Racun Negara.', line: <>Syak keracunan? Hubungi {am('Pusat Racun Negara.')}</>, hold: 4.8},
];
const HERO_FROM = Math.max(LINE1_AT + readS(LINE1), 6.6);
const AT = BEATS.reduce<number[]>((acc, b, i) => [...acc, i === 0 ? 0 : acc[i - 1] + Math.max(readS(BEATS[i - 1].words), BEATS[i - 1].hold ?? 0)], []);
const HERO_S = AT[AT.length - 1] + Math.max(readS(BEATS[BEATS.length - 1].words), BEATS[BEATS.length - 1].hold ?? 0);
const SUM_FROM = HERO_FROM + HERO_S + 0.2;
// scene windows (T = t - HERO_FROM)
const MOL: [number, number] = [AT[0], AT[2]];
const TAGS: [number, number] = [AT[2], AT[3]];
const LAWB: [number, number] = [AT[3], AT[4]];
const BARS: [number, number] = [AT[4], AT[5]];
const HELP: [number, number] = [AT[5], HERO_S];
const CH3_AT = 1.6; // the extra CH3 lands on 6-MN
const X5_AT = AT[1] + 0.6; // "5 HINGGA 6 KALI" stamp

// ---------- closing summary ----------
export const ASK = 'Bilakah undang-undang patut mengawal analog nikotin seperti nikotin biasa?'; // Fable pick, awaiting user OK
const SRC_NST = 'PUSAT RACUN NEGARA VIA NST, 10 DIS';
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [{text: 'Pusat itu mahu kawalan ikut kesan bahan, bukan nama kimia.', src: SRC_NST}],
  unknown: ['Kesan kesihatannya belum muktamad, kata pusat itu.', 'Apakah respons KKM?'],
};
const SUM_WORDS = wordsOf(...STATUS.known.map((k) => k.text), ...STATUS.unknown, ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.3) * 20) / 20;
export const TIMES = {HERO_FROM, AT, HERO_S, SUM_FROM, DUR};

// ---------- shared ----------
const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const DIM = '#3A3A37';
const X0 = 112;
const W0 = 818; // clear of TikTok's right rail
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 50, lineHeight: 1.1, letterSpacing: -0.6, color: INK, textWrap: 'balance'};
const srcS: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1, color: LBL};
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});

// ---------- HERO 1: the molecule (skeletal, schematic) ----------
// pyridine ring r 70 at (0,0): C4 top, C3 upper-right, C2 lower-right, N1 bottom, C6 lower-left, C5 upper-left
const RING: [number, number][] = [[0, -70], [60.6, -35], [60.6, 35], [0, 70], [-60.6, 35], [-60.6, -35]];
const C3: [number, number] = [60.6, -35];
const C2P: [number, number] = [121.2, -70]; // pyrrolidine C2', bonded to C3
const PYR: [number, number][] = [[121.2, -70], [128.6, -140.1], [197.6, -154.8], [232.9, -93.7], [185.7, -41.3]]; // last = N1'
const NME: [number, number] = [196, 7.6];
const C6: [number, number] = [-60.6, 35];
const ME6: [number, number] = [-103.9, 60];
const poly = (p: [number, number][]) => p.map(([x, y]) => `${x},${y}`).join(' ');

export const Molecule: React.FC<{draw: number; ch3: number; label: string; sub: string; hot?: boolean}> = ({draw, ch3, label, sub, hot}) => (
  <div style={{position: 'relative', width: 400, height: 330}}>
    <svg width={400} height={260} viewBox="-150 -180 400 260" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <g fill="none" stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
        <polygon points={poly(RING)} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
        <circle cx={0} cy={0} r={42} stroke={LBL} strokeWidth={3} opacity={draw} />
        <line x1={C3[0]} y1={C3[1]} x2={C2P[0]} y2={C2P[1]} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
        <polygon points={poly(PYR)} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
        <line x1={PYR[4][0]} y1={PYR[4][1]} x2={NME[0]} y2={NME[1]} opacity={draw} />
        {ch3 > 0 ? <line x1={C6[0]} y1={C6[1]} x2={C6[0] + (ME6[0] - C6[0]) * ch3} y2={C6[1] + (ME6[1] - C6[1]) * ch3} stroke={AMBER} strokeWidth={7} /> : null}
      </g>
      {/* atom labels on a dark knock-out */}
      {[
        {p: RING[3], s: 'N'},
        {p: PYR[4], s: 'N'},
      ].map(({p, s}, i) => (
        <g key={i} opacity={draw}>
          <circle cx={p[0]} cy={p[1]} r={19} fill="#0B0B0A" />
          <text x={p[0]} y={p[1] + 10} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={30} fill={INK}>{s}</text>
        </g>
      ))}
      <text x={NME[0] + 6} y={NME[1] + 34} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={26} fill={LBL} opacity={draw}>CH<tspan fontSize={18} dy={6}>3</tspan></text>
      {ch3 > 0 ? (
        <g transform={`translate(${ME6[0] - 34}, ${ME6[1] + 14}) scale(${1.5 - 0.5 * ch3})`} opacity={ch3}>
          <text x={0} y={0} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={34} fill={AMBER}>CH<tspan fontSize={24} dy={8}>3</tspan></text>
        </g>
      ) : null}
    </svg>
    <div style={{position: 'absolute', left: 0, right: 0, top: 268, textAlign: 'center', opacity: draw}}>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, color: hot ? AMBER : INK}}>{label}</div>
      <div style={{...srcS, marginTop: 4}}>{sub}</div>
    </div>
  </div>
);

const MolBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, MOL[0], MOL[1], 0.4, 0.3);
  if (k <= 0) return null;
  const d1 = prog(T, 0.2, 1.0, ARRIVE);
  const d2 = prog(T, 0.5, 1.3, ARRIVE);
  const ch3 = prog(T, CH3_AT, CH3_AT + 0.35, STAMP);
  const x5 = prog(T, X5_AT, X5_AT + 0.3, STAMP);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0 - 40, top: 680, display: 'flex', gap: 30}}>
        <Molecule draw={d1} ch3={0} label="NIKOTIN" sub="MOLEKUL ASAL" />
        <Molecule draw={d2} ch3={ch3} label="6-METILNIKOTIN" sub="CONTOH ANALOG (NST)" hot />
      </div>
      {/* the one change, called out */}
      <div style={{position: 'absolute', left: X0 + 390, top: 1028, ...rise(prog(T, CH3_AT + 0.3, CH3_AT + 0.7, ARRIVE) * (1 - prog(T, X5_AT - 0.3, X5_AT, LEAVE)), 10), ...srcS, color: AMBER}}>+ SATU KUMPULAN METIL (CH3)</div>
      {x5 > 0 ? (
        <div style={{position: 'absolute', left: X0 + 330, top: 590, transform: `rotate(-6deg) scale(${1.6 - 0.6 * x5})`, transformOrigin: 'center', opacity: Math.min(1, x5 * 1.6), border: `6px solid ${AMBER}`, borderRadius: 8, padding: '6px 16px 2px', fontFamily: SANS, fontWeight: 900, fontSize: 64, color: AMBER, background: 'rgba(5,5,5,0.7)'}}>
          5–6×
        </div>
      ) : null}
      <div style={{position: 'absolute', left: X0, top: 1086, width: W0, ...srcS, opacity: d1}}>RAJAH: PAKSI. SUMBER: PRN VIA FMT, NST</div>
    </div>
  );
};

// ---------- 2: the marketing words, as the centre quoted them ----------
const TagBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, TAGS[0], TAGS[1]);
  if (k <= 0) return null;
  const tag = (s: string, at: number, x: number, y: number, r: number) => {
    const v = prog(T, TAGS[0] + at, TAGS[0] + at + 0.35, STAMP);
    return (
      <div style={{position: 'absolute', left: x, top: y, transform: `rotate(${r}deg) scale(${1.4 - 0.4 * v})`, opacity: Math.min(1, v * 1.5), background: INK, color: '#050505', padding: '18px 34px', borderRadius: 10, fontFamily: SANS, fontWeight: 900, fontSize: 62, letterSpacing: -1, boxShadow: '0 14px 30px rgba(0,0,0,0.55)'}}>
        "{s}"
      </div>
    );
  };
  const note = inK(T, TAGS[0] + 1.8);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 706, ...srcS, color: INK, opacity: inK(T, TAGS[0] + 0.2)}}>DAKWAAN PEMASARAN</div>
      {tag('TANPA NIKOTIN', 0.4, X0, 750, -3)}
      {tag('LEBIH SELAMAT', 1.0, X0 + 140, 896, 2)}
      <div style={{position: 'absolute', left: X0, top: 1046, width: W0, ...rise(note, 10)}}>
        <div style={{...srcS, color: AMBER, fontSize: 26}}>"TAKTIK MENGELIRUKAN", KATA PUSAT RACUN NEGARA</div>
        <div style={{...srcS, marginTop: 8}}>SUMBER: FMT, NST, 10 DIS</div>
      </div>
    </div>
  );
};

// ---------- 3: the law box, 6-MN stays outside ----------
const BOX = {x: X0, y: 660, w: 500, h: 380};
const LawBox: React.FC<{T: number}> = ({T}) => {
  const k = life(T, LAWB[0], LAWB[1]);
  if (k <= 0) return null;
  const T0 = T - LAWB[0];
  const box = prog(T0, 0.1, 0.6, ARRIVE);
  const inside = prog(T0, 0.5, 0.9, ARRIVE);
  const out = prog(T0, 1.3, 2.4, ARRIVE); // 6-MN slides up to the edge and stops outside
  const q = inK(T0, 2.5);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: BOX.x, top: BOX.y, width: BOX.w, height: BOX.h, border: `5px solid ${INK}`, borderRadius: 14, opacity: box, transform: `scale(${0.96 + 0.04 * box})`}}>
        <div style={{position: 'absolute', left: 20, top: 18, ...srcS, color: INK, fontSize: 26}}>DIKAWAL UNDANG-UNDANG</div>
        <div style={{position: 'absolute', left: 20, top: 58, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 8}}>
          {['AKTA RACUN 1952', 'AKTA 852 (2024)'].map((s) => (
            <div key={s} style={{background: AMBER, color: '#050505', fontFamily: MONO, fontWeight: 800, fontSize: 24, padding: '4px 10px', whiteSpace: 'nowrap'}}>{s}</div>
          ))}
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 220, textAlign: 'center', ...rise(inside)}}>
          <span style={{display: 'inline-block', border: `4px solid ${INK}`, borderRadius: 40, padding: '10px 34px', fontFamily: SANS, fontWeight: 900, fontSize: 54, color: INK}}>NIKOTIN</span>
        </div>
      </div>
      <div style={{position: 'absolute', left: BOX.x + BOX.w + 24 + (1 - out) * 220, top: BOX.y + 212, opacity: Math.min(1, out * 2)}}>
        <span style={{display: 'inline-block', border: `4px dashed ${AMBER}`, borderRadius: 40, padding: '10px 26px', fontFamily: SANS, fontWeight: 900, fontSize: 54, color: AMBER}}>ANALOG</span>
        <div style={{...srcS, color: AMBER, marginTop: 14, textAlign: 'center', opacity: q}}>DI LUAR DEFINISI?</div>
      </div>
      <div style={{position: 'absolute', left: X0, top: BOX.y + BOX.h + 30, ...srcS, opacity: box}}>SUMBER: PUSAT RACUN NEGARA VIA NST, 10 DIS</div>
    </div>
  );
};

// ---------- 4: same dose, worse poisoning (no numbers: the centre gave none) ----------
const Bars: React.FC<{T: number}> = ({T}) => {
  const k = life(T, BARS[0], BARS[1]);
  if (k <= 0) return null;
  const T0 = T - BARS[0];
  const g1 = prog(T0, 0.3, 1.0, ARRIVE);
  const g2 = prog(T0, 1.6, 2.6, ARRIVE);
  const BASE = 1050;
  const bar = (x: number, h: number, g: number, c: string, name: string) => (
    <div style={{position: 'absolute', left: x, top: BASE - h, width: 110, height: h}}>
      <div style={{position: 'absolute', inset: 0, background: c, transform: `scaleY(${g})`, transformOrigin: 'bottom'}} />
      <div style={{position: 'absolute', left: -20, right: -20, top: h + 12, textAlign: 'center', ...srcS, color: c === AMBER ? AMBER : INK, fontSize: 24, opacity: g}}>{name}</div>
    </div>
  );
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 712, ...srcS, color: INK, opacity: g1}}>KEPEKATAN</div>
      {bar(X0, 180, g1, LBL, 'NIKOTIN')}
      {bar(X0 + 150, 180, g1, LBL, 'ANALOG')}
      <div style={{position: 'absolute', left: X0 + 330, top: BASE - 120, fontFamily: SANS, fontWeight: 900, fontSize: 70, color: LBL, opacity: g2}}>→</div>
      <div style={{position: 'absolute', left: X0 + 440, top: 712, ...srcS, color: INK, opacity: g2}}>KESAN KERACUNAN</div>
      {bar(X0 + 440, 120, g2, LBL, 'NIKOTIN')}
      {bar(X0 + 590, 250, g2, AMBER, 'ANALOG')}
      <div style={{position: 'absolute', left: X0 + 570, top: BASE - 296, ...srcS, color: AMBER, opacity: inK(T0, 2.6)}}>LEBIH TERUK</div>
      <div style={{position: 'absolute', left: X0, top: BASE + 50, width: W0, ...srcS, opacity: g1}}><span style={{color: INK}}>ILUSTRASI PAKSI, TANPA SKALA.</span> SUMBER: PRN VIA NST</div>
    </div>
  );
};

// ---------- 5: the help line ----------
const Help: React.FC<{T: number}> = ({T}) => {
  const k = life(T, HELP[0], HELP[1]);
  if (k <= 0) return null;
  const n = inK(T, HELP[0] + 0.5);
  return (
    <div style={{position: 'absolute', left: X0, top: 690, width: W0, opacity: k}}>
      <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 116, lineHeight: 1, color: AMBER, letterSpacing: -2, whiteSpace: 'nowrap', opacity: n, transform: `scale(${0.94 + 0.06 * n})`, transformOrigin: 'left center'}}>04-653 6999</div>
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 33, lineHeight: 1.25, color: INK, marginTop: 24, ...rise(inK(T, HELP[0] + 1.0), 10)}}>
        Isnin hingga Jumaat: 8 pagi hingga 10 malam.
        <br />
        Sabtu, Ahad, cuti umum: 8 pagi hingga 5 petang.
      </div>
      <div style={{...srcS, marginTop: 18}}>SUMBER: PRN.USM.MY</div>
    </div>
  );
};

const Lines: React.FC<{T: number}> = ({T}) => (
  <>
    {BEATS.map((b, i) => {
      const end = i + 1 < AT.length ? AT[i + 1] : HERO_S;
      const v = life(T, AT[i] + 0.05, end, 0.35, 0.28);
      return v > 0 ? (
        <React.Fragment key={i}>
          <div style={{position: 'absolute', left: X0, top: 412, ...kick, opacity: v}}>{b.kick}</div>
          <div style={{position: 'absolute', left: X0, top: 452, width: W0, ...said, ...rise(v)}}>{b.line}</div>
        </React.Fragment>
      ) : null;
    })}
  </>
);

const Top: React.FC<OverlayProps> = ({t}) => {
  const T = t - HERO_FROM;
  const k = life(T, 0, HERO_S, 0.4, 0.35);
  const open = life(t, LINE1_AT, HERO_FROM, 0.4, 0.3);
  return (
    <>
      {open > 0 ? (
        <div style={{position: 'absolute', left: X0, top: 412, width: W0, ...rise(open, 10), opacity: open}}>
          <div style={{...kick, textShadow: '0 2px 8px #050505'}}>SELURUH NEGARA</div>
          <div style={{...said, marginTop: 8, textShadow: '0 2px 10px #050505, 0 0 22px #050505'}}>{LINE1}</div>
        </div>
      ) : null}
      {k > 0 ? (
        <>
          <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.82)', opacity: k}} />
          <MolBeat T={T} />
          <TagBeat T={T} />
          <LawBox T={T} />
          <Bars T={T} />
          <Help T={T} />
          <Lines T={T} />
        </>
      ) : null}
    </>
  );
};

const Over: React.FC<OverlayProps> = (p) => <MalaysiaLand {...p} out={HERO_FROM - 1.2} chipAt={MY_CHIP} />;
const myLit = (t: number) => 0.3 * prog(t, 0.6, 1.4, ARRIVE) * (1 - prog(t, HERO_FROM - 0.3, HERO_FROM + 0.4, LEAVE)) + 0.22 * prog(t, HERO_FROM, HERO_FROM + 0.5, ARRIVE);
const PUSH_END = {...MY, alt: MY.alt * 0.86};

export const vapeanalog: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 286},
  label: {series: 'RADAR', topic: 'Kesihatan'},
  coverCard: {
    layout: 'B',
    kicker: 'PUSAT RACUN NEGARA, 10 DIS',
    big: [{w: 'ANALOG NIKOTIN'}, {w: '\n5–6 KALI', s: 'a'}, {w: '\nLEBIH KUAT', s: 'a'}],
    bigSize: 120,
    sub: 'Kebanyakannya dipasarkan sebagai "tanpa nikotin", kata pusat itu.',
    hero: {kind: 'map', pose: MY, hl: {'seasia_malaysia.png': 0.3}, marks: []},
  },
  dur: DUR,
  date: '10//DIS//2026',
  tag: 'KHAMIS 10 DIS',
  headSize: 52,
  head: [
    [{w: 'Pusat Racun Negara:', s: 'b'}],
    [{w: 'analog nikotin dalam vape', s: 'a'}],
    [{w: '5 hingga 6 kali lebih kuat.', s: 'b'}],
  ],
  brief: 'Kenyataan pengarahnya, Dr Nur Azzalia Kamaruzaman.',
  pill: 'FMT, NST',
  sources: ['freemalaysiatoday.com (10 Dis, 2.06 ptg)', 'nst.com.my (10 Dis, 3.09 ptg)', 'prn.usm.my'],
  barcode: ['PAKSI\\RADAR', '10.12.2026', 'MALAYSIA'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'}],
  hl: {'seasia_malaysia.png': myLit},
  cam: [
    {t: 0, ...MY},
    {t: HOLD, ...MY},
    {t: DUR, ...PUSH_END},
  ],
  seals: [],
  badges: [],
  pins: [],
  overlay: Over,
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    lift: 60,
    credit: 'SUMBER: KENYATAAN PUSAT RACUN NEGARA (USM) VIA FMT DAN NST (10 DIS), PRN.USM.MY. RAJAH STRUKTUR DAN CARTA: PAKSI. LAMBANG DAN BENDERA: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: 0.9, sfx: 'ping', vol: 0.26},
    {at: LINE1_AT + 0.1, sfx: 'tick', vol: 0.2},
    {at: HERO_FROM, sfx: 'cut', vol: 0.28},
    {at: HERO_FROM + 0.3, sfx: 'scan', vol: 0.22},
    {at: HERO_FROM + CH3_AT, sfx: 'pin', vol: 0.28},
    {at: HERO_FROM + X5_AT, sfx: 'hit', vol: 0.3},
    {at: HERO_FROM + TAGS[0] + 0.4, sfx: 'hit', vol: 0.24},
    {at: HERO_FROM + TAGS[0] + 1.0, sfx: 'hit', vol: 0.22},
    {at: HERO_FROM + LAWB[0], sfx: 'cut', vol: 0.24},
    {at: HERO_FROM + LAWB[0] + 2.4, sfx: 'lock', vol: 0.24},
    {at: HERO_FROM + BARS[0] + 1.6, sfx: 'tick', vol: 0.2},
    {at: HERO_FROM + HELP[0] + 0.5, sfx: 'tick', vol: 0.2},
  ],
};

export const RadarVapeAnalog = makeRadar(vapeanalog);
