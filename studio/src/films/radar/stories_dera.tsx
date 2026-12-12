import React from 'react';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO, PAPER, ramp, span} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {Band, Head, Rule, WORLD} from './card';
import {LL} from './fxBold';

// Facts: research/radar_dera_indonesia_facts.md (19 Okt 2026). Police (ACP Anuar Abdul Rahman, Seberang Perai Utara): an
// Indonesian woman believed abused by her employer at Kampung Tumbok, Tanjong Sepat, Selangor on 16 Okt, burns all over her
// body; six men including the employer detained 19 Okt in a raid on a tyre shop in Butterworth (Selangor CID with Kuala Langat
// police, Penang forensics); investigated under s.12 ATIPSOM 2007. No victim image, no name on screen, no suspect named:
// figures are faceless and the employer is "dipercayai" until a charge. Look v2, cover layout B (map hero).

const OPEN: [number, number] = [0, 4.0];
const ROUTE: [number, number] = [4.0, 8.8];
const SIX: [number, number] = [9.0, 15.0];
const VIRAL: [number, number] = [15.2, 20.6];
const CARD = 20.8;
const CARD_END = 27.2;
const ASK: [number, number] = [27.4, 32.2];
const DUR = 32.4;

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: '2px solid #3A3A37', padding: '14px 22px', boxSizing: 'border-box'};
const SEPAT: LL = [2.668, 101.563];
const BUTTERWORTH: LL = [5.399, 100.363];
const Scrim: React.FC = () => <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.82)'}} />;
const WEST: [number, number, number, number] = [99.4, 1.9, 103.2, 6.6];

// ---------- 0 to 4 s: the place, and the victim is safe ----------
const Opening: React.FC<OverlayProps> = ({t, proj}) => {
  const k = life(t, OPEN, 0.3, 0.4);
  if (k <= 0) return null;
  const p = proj(SEPAT[0], SEPAT[1]);
  return (
    <div style={{position: 'absolute', left: 64, top: Math.min(p.y + 70, 900), opacity: k * prog(t, 1.6, 2.0, ARRIVE), ...chipBox, borderColor: AMBER, padding: '10px 18px'}}>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, color: C.ink}}>Mangsa sudah diselamatkan</div>
      <div style={{fontFamily: MONO, fontSize: 22, color: LBL, marginTop: 4}}>KATA POLIS (BERNAMA), 19 OKT</div>
    </div>
  );
};

// ---------- 4 to 8.8 s: where it happened, where they were caught ----------
const Route: React.FC<OverlayProps> = ({t}) => {
  const k = life(t, ROUTE, 0.3, 0.4);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: 64, right: 160, top: 590, opacity: prog(t, 6.0, 6.4, ARRIVE), ...chipBox, padding: '12px 20px'}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, lineHeight: 1.15, color: C.ink}}>Ditahan 330 km dari tempat kejadian.</div>
        <div style={{fontFamily: MONO, fontSize: 22, color: LBL, marginTop: 6}}>POLIS BELUM JELASKAN KENAPA</div>
      </div>
    </div>
  );
};

/** Faceless standing figure (drawn, not a likeness). */
const Man: React.FC<{x: number; k: number; hot?: boolean}> = ({x, k, hot}) => {
  const c = hot ? AMBER : C.ink;
  return (
    <g opacity={k} transform={`translate(${x} ${(1 - k) * 18 + 610}) scale(0.78) translate(0 -668)`}>
      <circle cx={0} cy={668} r={22} fill="#2A2A25" stroke={c} strokeWidth={4} />
      <rect x={-26} y={698} width={52} height={92} rx={14} fill="#2A2A25" stroke={c} strokeWidth={4} />
      <rect x={-22} y={792} width={18} height={70} rx={6} fill="#2A2A25" stroke={c} strokeWidth={4} />
      <rect x={4} y={792} width={18} height={70} rx={6} fill="#2A2A25" stroke={c} strokeWidth={4} />
    </g>
  );
};

// ---------- 9 to 15 s: six men, the employer among them, and the law ----------
const Six: React.FC<{t: number}> = ({t}) => {
  const k = life(t, SIX);
  if (k <= 0) return null;
  const xs = [150, 306, 462, 618, 774, 930];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim />
      <div style={{position: 'absolute', left: 64, top: 548, fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL}}>19 OKT, 6.30 PTG, BUTTERWORTH</div>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {xs.map((x, i) => (
          <Man key={x} x={x - 30} k={prog(t, 9.3 + i * 0.16, 9.7 + i * 0.16, ARRIVE)} hot={i === 0} />
        ))}
      </svg>
      <div style={{position: 'absolute', left: 64, top: 784, opacity: prog(t, 10.4, 10.8, ARRIVE), display: 'flex', alignItems: 'center', gap: 14}}>
        <div style={{width: 22, height: 22, background: AMBER}} />
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, color: AMBER}}>Majikan mangsa</div>
      </div>
      <div style={{position: 'absolute', left: 64, right: 120, top: 830, opacity: prog(t, 11.0, 11.4, ARRIVE)}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.1, color: C.ink}}>6 lelaki ditahan.</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 28, lineHeight: 1.2, color: LBL, marginTop: 6}}>Disiasat bawah akta pemerdagangan orang, yang turut meliputi kerja paksa.</div>
      </div>
    </div>
  );
};

// ---------- 15.2 to 20.6 s: the viral question, answered by the police statement ----------
const Viral: React.FC<{t: number}> = ({t}) => {
  const k = life(t, VIRAL);
  if (k <= 0) return null;
  const card = (y: number, at: number, who: string, body: string, hot?: boolean) => {
    const c = prog(t, at, at + 0.4, ARRIVE);
    return (
      <div style={{position: 'absolute', left: 64, right: 120, top: y, opacity: c, transform: `translateX(${(1 - c) * -20}px)`, ...chipBox, borderColor: hot ? AMBER : '#3A3A37'}}>
        <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: hot ? AMBER : LBL}}>{who}</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.12, color: hot ? C.ink : LBL, marginTop: 8}}>{body}</div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim />
      {card(590, 15.4, 'VIDEO TULAR DI PUSAT PERNIAGAAN OREN', 'Ada orang mati?')}
      {card(760, 16.6, 'KENYATAAN POLIS, 19 OKT', 'Tiada sebut sebarang kematian. Serbuan itu untuk kes dera.', true)}
    </div>
  );
};

// ---------- 27.4 to 32.2 s: the ask ----------
export const ASK_TEXT = {premise: 'MANGSA DIPERCAYAI DIDERA MAJIKANNYA SENDIRI', q: 'Apa SOP yang patut diwajibkan untuk majikan pekerja asing?'};
const Ask: React.FC<{t: number}> = ({t}) => {
  const k = life(t, ASK);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 64, right: 64, top: 620, opacity: k, transform: `translateY(${(1 - k) * 24}px)`, ...chipBox, padding: '16px 22px'}}>
      <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL}}>{ASK_TEXT.premise}</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: 1.1, color: AMBER, marginTop: 10}}>{ASK_TEXT.q}</div>
    </div>
  );
};

const DeraOverlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <Opening {...p} />
    <Route {...p} />
    <Six t={p.t} />
    <Viral t={p.t} />
    <Ask t={p.t} />
  </div>
);

// ---------- card: what to do if you see abuse ----------
export const REPORT_ROWS: [string, string, string?][] = [
  ['KECEMASAN', 'Hubungi 999 atau pergi ke balai polis terdekat.'],
  ['PEKERJA DIEKSPLOITASI', 'Buat aduan kepada Jabatan Tenaga Kerja.', 'Melalui e-Aduan JTK.'],
];
const ReportCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const row = (y: number, at: number, who: string, body: string, small?: string) => {
    const k = prog(t, at, at + 0.35, ARRIVE);
    return (
      <div key={who} style={{position: 'absolute', left: 64, right: 64, top: y, opacity: k, transform: `translateX(${(1 - k) * -24}px)`}}>
        <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 2, background: PAPER.ink, color: AMBER, display: 'inline-block', padding: '3px 12px'}}>{who}</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 40, lineHeight: 1.16, marginTop: 8}}>{body}</div>
        {small ? <div style={{fontFamily: SANS, fontSize: 28, color: PAPER.mid, marginTop: 6, lineHeight: 1.2}}>{small}</div> : null}
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="NAMPAK DERAAN?" tag="19 OKT" t={t} frame={frame} />
      <Rule />
      {REPORT_ROWS.map(([who, body, small], i) => row(205 + i * 200, 0.4 + i * 1.2, who, body, small))}
      <Band k={ramp(t, 4.0, 4.4)} big="JANGAN DIAM" small="Buat laporan walaupun anda cuma saksi." />
    </div>
  );
};

const VIEW = {lat: 4.05, lon: 100.6, alt: 2000, tilt: 8, head: 0};
export const dera: Story = {
  motion: 'grammar',
  look: 'v2',
  label: {series: 'RADAR', topic: 'WargaAsing'},
  coverCard: {
    layout: 'B',
    kicker: 'TANJONG SEPAT, 16 OKT',
    big: [{w: 'MELECUR'}, {w: 'SELURUH BADAN', s: 'a'}],
    sub: 'Wanita Indonesia dipercayai didera majikan, 6 ditahan',
    hero: {kind: 'map', pose: {lat: 5.79, lon: 101.4, alt: 1780, tilt: 0, head: 0}, hl: {'pantaibarat_selangor.png': 0.6, 'pantaibarat_penang.png': 0.6}, marks: [{lat: SEPAT[0], lon: SEPAT[1], label: 'Tanjong Sepat', side: 'left'}, {lat: BUTTERWORTH[0], lon: BUTTERWORTH[1], label: 'Butterworth', side: 'right'}]},
  },
  dur: DUR,
  date: '19//OKT//2026',
  tag: 'TERKINI',
  headSize: 76,
  head: [
    [{w: 'Wanita Indonesia', s: 'a'}],
    [{w: 'melecur seluruh badan,', s: 'b'}],
    [{w: 'dipercayai didera', s: 'b'}],
  ],
  brief: 'Enam lelaki, termasuk majikannya, ditahan di Butterworth, 19 Okt.',
  pill: 'Polis, Bernama, Sinar Harian',
  sources: ['bernama.com/bm/jenayah_mahkamah/news.php?id=2622692', 'bernama.com/en/crime_courts/news.php?id=2622696', 'sinarharian.com.my/article/801103'],
  barcode: ['PAKSI\\RADAR', '19.10.2026', 'TANJONG SEPAT'],
  patches: [WORLD, {tex: 'pantaibarat.jpg', box: WEST, maskA: 'pantaibarat_selangor.png', maskB: 'pantaibarat_penang.png', colB: [1, 0.69, 0]}],
  cam: [
    {t: 0, lat: 3.0, lon: 101.5, alt: 700, tilt: 8},
    {t: ROUTE[0], lat: 3.0, lon: 101.5, alt: 700, tilt: 8},
    {t: ROUTE[0] + 2.6, ...VIEW},
    {t: DUR, ...VIEW, alt: 1900},
  ],
  fillAlt: [100, 2000],
  hl: {
    'pantaibarat_selangor.png': (t) => 0.6 * span(t, 0.2, DUR - 0.6, 0.5),
    'pantaibarat_penang.png': (t) => 0.6 * span(t, ROUTE[0] + 2.4, DUR - 0.6, 0.5),
  },
  badges: [],
  pins: [
    {lat: SEPAT[0], lon: SEPAT[1], from: 0.4, to: 8.7, label: 'Tanjong Sepat', sub: 'SELANGOR, 16 OKT: DIDERA', tone: 'amber', side: 'left'},
    {lat: BUTTERWORTH[0], lon: BUTTERWORTH[1], from: 6.2, to: 8.7, label: 'Butterworth', sub: '19 OKT: 6 DITAHAN', tone: 'amber', side: 'left'},
  ],
  overlay: DeraOverlay,
  hits: [1.0, 6.3, 11.0],
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: POLIS DAERAH SEBERANG PERAI UTARA (BERNAMA, SINAR HARIAN, 19 OKT 2026)', Body: ReportCard},
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.35},
    {at: 1.0, sfx: 'impact', vol: 0.5},
    {at: ROUTE[0], sfx: 'whoosh', vol: 0.35},
    {at: 1.6, sfx: 'blip', vol: 0.3},
    {at: 6.3, sfx: 'ping', vol: 0.35},
    {at: SIX[0], sfx: 'whoosh', vol: 0.35},
    ...[0, 1, 2, 3, 4, 5].map((i) => ({at: 9.3 + i * 0.16, sfx: 'blip', vol: 0.25})),
    {at: 11.0, sfx: 'impact', vol: 0.45},
    {at: VIRAL[0], sfx: 'whoosh', vol: 0.35},
    {at: 15.4, sfx: 'type', vol: 0.3},
    {at: 16.6, sfx: 'type', vol: 0.3},
    ...cardCues(CARD, CARD_END),
    {at: ASK[0] + 0.2, sfx: 'type', vol: 0.3},
  ],
};

export const RadarDeraIndonesia = makeRadar(dera);
