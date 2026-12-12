import React from 'react';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, STAMP, prog} from '../../lib/motion';
import {AMBER, MONO, PAPER, ramp, span} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {Band, Head, Rule, WORLD} from './card';
import {LL, Stamp} from './fxBold';

// Facts: research/radar_pn_stay_facts.md (22 Okt 2026). KL High Court, Justice Azizan Md Arshad: RoS's 20 Okt deregistration of
// PN stayed until PN's judicial review is fully disposed of, no costs; "no prejudice" (FMT 15:33). PN counsel: RoS deregistered
// before the 30-day notice ran out; senior federal counsel: PN should file a fresh review. PN may contest PRN Melaka under its
// own logo (FMT "under its banner"; Harian Metro "guna lambang"). Case still in court: official facts only, neutral colours, no
// "Kenapa". Closing (user pick 22 Okt): 'Pengundi Melaka: pilih ikut lambang atau ikut calon?'. Look v2, cover layout C (map hero). New device: a status stamp ladder, each stamp slams over the last.

const OPEN: [number, number] = [0, 4.8];
const LADDER: [number, number] = [5.0, 13.0];
const WHY: [number, number] = [13.2, 19.4];
const CARD = 19.6;
const CARD_END = 24.8;
const ASK: [number, number] = [25.0, 28.4];
const DUR = 28.6;

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: '2px solid #3A3A37', padding: '14px 22px', boxSizing: 'border-box'};
const KL: LL = [3.152, 101.695];
const MELAKA: LL = [2.25, 102.25];
const Scrim: React.FC = () => <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.84)'}} />;
const WEST: [number, number, number, number] = [99.4, 1.9, 103.2, 6.6];

// ---------- 0 to 4.8 s: the court, and how long the stay lasts ----------
const Opening: React.FC<OverlayProps> = ({t}) => {
  const k = life(t, OPEN, 0.3, 0.4);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 64, width: 510, top: 330, opacity: k * prog(t, 1.4, 1.8, ARRIVE), ...chipBox, borderColor: AMBER, padding: '12px 20px'}}>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, lineHeight: 1.15, color: C.ink}}>Berkuat kuasa sehingga semakan kehakiman PN diputuskan.</div>
      <div style={{fontFamily: MONO, fontSize: 22, color: LBL, marginTop: 6}}>MAHKAMAH TINGGI KL, 22 OKT</div>
    </div>
  );
};

// ---------- 5 to 13 s: PN's status, one stamp over the last ----------
const STAMPS: {date: string; text: string; at: number; rot: number; hot?: boolean}[] = [
  {date: '22 SEP', text: 'NOTIS TUNJUK SEBAB', at: 5.6, rot: -6},
  {date: '23 SEP', text: 'DIGANTUNG', at: 7.2, rot: 5},
  {date: '20 OKT', text: 'DIBATALKAN', at: 8.8, rot: -4},
  {date: '22 OKT', text: 'DITANGGUH MAHKAMAH', at: 10.6, rot: -8, hot: true},
];
const Ladder: React.FC<{t: number}> = ({t}) => {
  const k = life(t, LADDER);
  if (k <= 0) return null;
  const active = STAMPS.reduce((a, s, i) => (t >= s.at ? i : a), -1);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim />
      <div style={{position: 'absolute', left: 64, top: 560, fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL}}>STATUS PENDAFTARAN PN</div>
      <div style={{position: 'absolute', left: 64, right: 64, top: 600, height: 300, border: '2px solid #3A3A37', background: 'rgba(5,5,5,0.6)'}} />
      {STAMPS.map((s, i) => {
        const sk = prog(t, s.at, s.at + 0.45, STAMP);
        if (sk <= 0) return null;
        const old = i < active;
        return (
          <div key={s.text} style={{position: 'absolute', inset: 0, opacity: old ? 0.12 : 1}}>
            <Stamp text={s.text} k={sk} size={s.hot ? 58 : 54} rot={s.rot} color={s.hot ? AMBER : C.ink} style={{left: 540 + (i - 1.5) * 14, top: 750 + (i - 1.5) * 10}} />
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 64, right: 64, top: 924, display: 'flex', justifyContent: 'space-between'}}>
        {STAMPS.map((s, i) => (
          <div key={s.date} style={{fontFamily: MONO, fontSize: 26, letterSpacing: 2, padding: '4px 10px', color: i === active ? C.bg : i < active ? C.ink : '#3A3A37', background: i === active ? (s.hot ? AMBER : C.ink) : 'transparent', border: `2px solid ${i <= active ? (s.hot && i === active ? AMBER : C.ink) : '#3A3A37'}`}}>{s.date}</div>
        ))}
      </div>
    </div>
  );
};

// ---------- 13.2 to 19.4 s: the two arguments in court ----------
const Why: React.FC<{t: number}> = ({t}) => {
  const k = life(t, WHY);
  if (k <= 0) return null;
  const card = (y: number, at: number, who: string, body: string, hot?: boolean) => {
    const c = prog(t, at, at + 0.4, ARRIVE);
    return (
      <div style={{position: 'absolute', left: 64, right: 120, top: y, opacity: c, transform: `translateX(${(1 - c) * -20}px)`, ...chipBox, borderColor: hot ? AMBER : '#3A3A37'}}>
        <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: hot ? AMBER : LBL}}>{who}</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 38, lineHeight: 1.12, color: C.ink, marginTop: 8}}>{body}</div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim />
      {card(570, 13.4, 'PEGUAM PN', 'RoS batalkan sebelum tempoh notis 30 hari tamat.', true)}
      {card(770, 15.6, 'PEGUAM KERAJAAN', 'PN patut failkan semakan kehakiman baharu.')}
    </div>
  );
};

// ---------- 25 to 28.4 s: the ask ----------
export const ASK_TEXT = {premise: 'PN BOLEH GUNA LAMBANG. BERSATU GUNA LOGO SENDIRI', q: 'Pengundi Melaka: pilih ikut lambang atau ikut calon?'};
const Ask: React.FC<{t: number}> = ({t}) => {
  const k = life(t, ASK);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 64, right: 64, top: 620, opacity: k, transform: `translateY(${(1 - k) * 24}px)`, ...chipBox, padding: '16px 22px'}}>
      <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL, lineHeight: 1.3}}>{ASK_TEXT.premise}</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: 1.1, color: AMBER, marginTop: 10}}>{ASK_TEXT.q}</div>
    </div>
  );
};

const PnOverlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <Opening {...p} />
    <Ladder t={p.t} />
    <Why t={p.t} />
    <Ask t={p.t} />
  </div>
);

// ---------- card: what it means for PRN Melaka ----------
export const MELAKA_ROWS: [string, string][] = [
  ['31 OKT', 'Penamaan calon'],
  ['14 NOV', 'Hari mengundi, 28 kerusi'],
];
const MelakaCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const row = (y: number, at: number, when: string, body: string) => {
    const k = prog(t, at, at + 0.35, ARRIVE);
    return (
      <div key={when} style={{position: 'absolute', left: 64, right: 64, top: y, opacity: k, transform: `translateX(${(1 - k) * -24}px)`, display: 'flex', alignItems: 'baseline', gap: 26}}>
        <div style={{fontSize: 30, fontWeight: 800, letterSpacing: 2, background: PAPER.ink, color: AMBER, padding: '3px 12px'}}>{when}</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 44, lineHeight: 1.1}}>{body}</div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="PRN MELAKA" tag="SPR" t={t} frame={frame} />
      <Rule />
      {MELAKA_ROWS.map(([when, body], i) => row(230 + i * 130, 0.4 + i * 0.8, when, body))}
      <div style={{position: 'absolute', left: 64, right: 64, top: 520, fontFamily: SANS, fontWeight: 700, fontSize: 32, lineHeight: 1.25, color: PAPER.mid, opacity: prog(t, 2.0, 2.4, ARRIVE)}}>Bersatu bertanding dengan logo sendiri, kata Azmin Ali.</div>
      <Band k={ramp(t, 2.8, 3.2)} big="PN BOLEH GUNA LAMBANG" small="Selepas keputusan mahkamah 22 Okt." />
    </div>
  );
};

const VIEW = {lat: 2.62, lon: 102.05, alt: 820, tilt: 10, head: 0};
export const pnstay: Story = {
  motion: 'grammar',
  look: 'v2',
  label: {series: 'RADAR', topic: 'Mahkamah'},
  coverCard: {
    layout: 'C',
    kicker: 'MAHKAMAH TINGGI KL, 22 OKT',
    big: [{w: 'PN BOLEH'}, {w: 'BERTANDING', s: 'a'}],
    sub: 'Pembatalan oleh RoS ditangguh, PRN Melaka 14 Nov',
    hero: {kind: 'map', pose: {lat: MELAKA[0], lon: MELAKA[1], alt: 620, tilt: 10, head: 0}, hl: {'pantaibarat_melaka.png': 0.6}, marks: [{lat: MELAKA[0], lon: MELAKA[1], label: 'Melaka', side: 'left'}]},
  },
  dur: DUR,
  date: '22//OKT//2026',
  tag: 'TERKINI',
  headSize: 80,
  head: [
    [{w: 'Mahkamah tangguh', s: 'b'}],
    [{w: 'pembatalan PN', s: 'a'}],
  ],
  brief: 'PN boleh bertanding PRN Melaka dengan lambang sendiri, buat masa ini.',
  pill: 'FMT, Harian Metro, SPR',
  sources: ['freemalaysiatoday.com/category/nation/2026/10/22/court-stays-pn-s-deregistration', 'hmetro.com.my/utama/2026/10/1426443', 'malaysiakini.com/news/886429'],
  barcode: ['PAKSI\\RADAR', '22.10.2026', 'KUALA LUMPUR'],
  patches: [WORLD, {tex: 'pantaibarat.jpg', box: WEST, maskA: 'pantaibarat_melaka.png'}],
  cam: [
    {t: 0, lat: 3.15, lon: 101.7, alt: 520, tilt: 8},
    {t: 2.4, lat: 3.15, lon: 101.7, alt: 520, tilt: 8},
    {t: 4.8, ...VIEW},
    {t: DUR, ...VIEW, alt: 900},
  ],
  fillAlt: [100, 2000],
  hl: {
    'pantaibarat_melaka.png': (t) => 0.6 * span(t, 2.6, DUR - 0.6, 0.5),
  },
  badges: [],
  pins: [
    {lat: KL[0], lon: KL[1], from: 0.4, to: 2.7, label: 'Mahkamah Tinggi KL', sub: '22 OKT: DITANGGUH', tone: 'amber', side: 'left'},
    {lat: MELAKA[0], lon: MELAKA[1], from: 3.4, to: 4.9, label: 'Melaka', sub: 'PRN 14 NOV', tone: 'amber', side: 'right'},
  ],
  overlay: PnOverlay,
  hits: [1.0, 10.6],
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: SPR (MALAYSIAKINI, 7 OKT), FMT DAN HARIAN METRO 22 OKT, THE STAR 5 OKT', Body: MelakaCard},
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.35},
    {at: 1.0, sfx: 'impact', vol: 0.5},
    {at: 2.4, sfx: 'whoosh', vol: 0.3},
    {at: 3.4, sfx: 'ping', vol: 0.3},
    {at: LADDER[0], sfx: 'whoosh', vol: 0.35},
    ...STAMPS.map((s) => ({at: s.at, sfx: s.hot ? 'impact' : 'tear', vol: s.hot ? 0.5 : 0.35})),
    {at: WHY[0], sfx: 'whoosh', vol: 0.35},
    {at: 13.4, sfx: 'type', vol: 0.3},
    {at: 15.6, sfx: 'type', vol: 0.3},
    ...cardCues(CARD, CARD_END),
    {at: ASK[0] + 0.2, sfx: 'type', vol: 0.3},
  ],
};

export const RadarPnStay = makeRadar(pnstay);
