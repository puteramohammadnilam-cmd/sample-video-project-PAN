import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, STAMP, prog} from '../../lib/motion';
import {AMBER, MONO, PAPER, Pin, decode, ramp, span} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {Head, Rule, SEASIA, WORLD, light} from './card';
import {LL, Stamp} from './fxBold';
import FIRMS from './sawit/firms.json';

// KEY-VISUAL V2 TEST COPY (17 Okt 2026, not for posting): stories_sawit.tsx with look 'v2', chips at the type floor with grey
// borders (one amber hero per frame), sans text, and an end cover card. The map layer is unchanged on purpose.
// Facts: research/radar_sawit_fahmi_facts.md (claim table, 16 Okt 2026). Reply to viewer khairudinali01 on the 59K "Jerebu:
// betul ke ada syarikat Malaysia terlibat?" film. Both answers on screen from the first second: Malaysia says its palm firms
// are not involved (a cross-check with the firms themselves); Indonesian police have 9 palm-firm suspects, names withheld.
// Hotspots: real NASA FIRMS VIIRS (NOAA-20), Indonesian Sumatera + Kalimantan, 9 to 15 Okt (34,286), context only.
// Suspect pins sit at province level (Bareskrim gave provinces only). First RADAR in motion grammar + series label.
// Was the TEMPLATE for new RADARs (stage 'tall' added 30 Okt 2026). From 30 Okt the template is stories_lpg_locator.tsx
// (stage 'tall' + hero contrast + locator dive + two-level satellite); this file stays the v2 map/card reference.

type F = {count: number; by_date: Record<string, number>; pts: [number, number, number, string][]};
const DATA = FIRMS as unknown as F;

const SUSPECTS: {at: LL; n: number; name: string; side: 'left' | 'right'}[] = [
  {at: [0.0, 111.0], n: 7, name: 'KALIMANTAN BARAT', side: 'right'},
  {at: [-1.7, 113.4], n: 1, name: 'KALIMANTAN TENGAH', side: 'right'},
  {at: [-2.9, 115.3], n: 1, name: 'KALIMANTAN SELATAN', side: 'left'},
];

const ANSWER: [number, number] = [0, 3.4];
const HOT: [number, number] = [3.6, 6.0];
const SUSP: [number, number] = [6.1, 9.6];
const NAMES_AT = 7.9;
const MY: [number, number] = [9.9, 12.2];
const CARD = 12.4;
const CARD_END = 19.4;
const ASK: [number, number] = [19.7, 23.0];
const DUR = 26;
const dayAt = (d: number) => HOT[0] + 0.2 + ((d - 9) / 6) * 1.8;

/** In with ARRIVE, out with LEAVE (one scene at a time). */
const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));

const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: '2px solid #3A3A37', padding: '14px 20px', fontFamily: MONO, boxSizing: 'border-box'};

// ---------- 0 to 3.4 s: the viewer's question, both answers at once ----------
const Side: React.FC<{k: number; icon: string; who: string; line: string; dx: number}> = ({k, icon, who, line, dx}) => (
  <div style={{flex: 1, opacity: Math.min(1, k * 2), transform: `translateX(${(1 - k) * dx}px)`, ...chipBox, display: 'flex', gap: 12, alignItems: 'flex-start'}}>
    <div style={{width: 76, height: 76, borderRadius: '50%', background: '#0B0B0A', border: '2px solid #3A3A37', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', flexShrink: 0}}>
      <Img src={staticFile(`shared/assets/${icon}`)} style={{width: 54, height: 54, objectFit: 'contain'}} />
    </div>
    <div>
      <div style={{fontSize: 22, letterSpacing: 2, color: '#A9A8A2'}}>{who}</div>
      <div style={{fontFamily: SANS, fontSize: 32, fontWeight: 800, color: C.ink, lineHeight: 1.12, marginTop: 4}}>{line}</div>
    </div>
  </div>
);
const Answer: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const k = life(t, ANSWER, 0.35);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 80, right: 80, top: 560, opacity: k, transform: `translateY(${(1 - k) * -24}px)`}}>
      <div style={{display: 'flex', gap: 16, background: 'rgba(12,12,11,0.92)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 22, padding: '16px 22px'}}>
        <div style={{width: 48, height: 48, borderRadius: '50%', background: '#3A3A37', flexShrink: 0}} />
        <div style={{fontFamily: MONO}}>
          <div style={{fontSize: 22, color: '#A9A8A2'}}>Soalan penonton</div>
          <div style={{fontFamily: SANS, fontSize: 32, lineHeight: 1.3, color: C.ink, marginTop: 4, fontWeight: 600}}>{decode('"tak kisah company malaysia ke apa, kalau bersalah hukumlah. indonesia ada hukum kan?"', prog(t, 0.1, 0.8), frame, 13)}</div>
        </div>
      </div>
      <div style={{display: 'flex', gap: 14, marginTop: 16}}>
        <Side k={prog(t, 0.9, 1.3, ARRIVE)} icon="flag_malaysia_pd.svg" who="KERAJAAN MALAYSIA" line="Tiada syarikat sawit kita terbabit" dx={-40} />
        <Side k={prog(t, 1.1, 1.5, ARRIVE)} icon="emblem_indonesia_pd.svg" who="POLIS INDONESIA" line="9 syarikat sawit jadi suspek" dx={40} />
      </div>
    </div>
  );
};

// ---------- 3.6 to 9.6 s: Indonesia's side on the map ----------
const Hotspots: React.FC<{t: number; proj: OverlayProps['proj']}> = ({t, proj}) => {
  const fade = span(t, HOT[0], MY[0] + 0.3, 0.4);
  if (fade <= 0) return null;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible', opacity: fade * 0.9}}>
      <defs>
        <radialGradient id="hs2">
          <stop offset="0" stopColor="#FFF6DA" />
          <stop offset="0.35" stopColor={AMBER} />
          <stop offset="1" stopColor={AMBER} stopOpacity={0} />
        </radialGradient>
      </defs>
      {DATA.pts.map(([la, lo, day], i) => {
        const at = dayAt(day);
        if (t < at) return null;
        const p = proj(la, lo);
        return <circle key={i} cx={p.x} cy={p.y} r={5 * (1 + 1.4 * (1 - ramp(t, at, at + 0.35)))} fill="url(#hs2)" opacity={0.8} />;
      })}
    </svg>
  );
};
const HotChip: React.FC<{t: number}> = ({t}) => {
  const k = life(t, HOT);
  if (k <= 0) return null;
  const n = Math.round(DATA.count * prog(t, HOT[0] + 0.2, HOT[0] + 2.0, ARRIVE));
  return (
    <div style={{position: 'absolute', left: 80, top: 790, opacity: k, transform: `translateY(${(1 - k) * 20}px)`, ...chipBox}}>
      <div style={{fontSize: 22, letterSpacing: 2, color: '#A9A8A2'}}>TITIK PANAS SATELIT NASA, 9 HINGGA 15 OKT</div>
      <div style={{fontSize: 58, fontWeight: 800, color: AMBER, lineHeight: 1.05}}>{n > 0 ? n.toLocaleString('en-US') : ''}</div>
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, color: C.ink}}>di Sumatera dan Kalimantan</div>
    </div>
  );
};
const Suspects: React.FC<{t: number; frame: number; proj: OverlayProps['proj']}> = ({t, frame, proj}) => {
  const k = life(t, SUSP);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: 80, top: 690, width: 440, transform: `translateY(${(1 - k) * 20}px)`, ...chipBox}}>
        <div style={{fontSize: 22, letterSpacing: 2, color: '#A9A8A2', lineHeight: 1.3}}>POLIS INDONESIA (BARESKRIM), 14 OKT</div>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 12}}>
          <span style={{fontSize: 64, fontWeight: 800, color: AMBER, lineHeight: 1.05}}>9</span>
          <span style={{fontFamily: SANS, fontSize: 34, fontWeight: 800, color: C.ink, lineHeight: 1.05}}>syarikat sawit suspek</span>
        </div>
        <div style={{fontSize: 22, color: '#A9A8A2'}}>{decode('lokasi ikut wilayah sahaja', prog(t, SUSP[0] + 0.6, SUSP[0] + 1.2), frame, 7)}</div>
      </div>
      {SUSPECTS.map((s, i) => {
        const p = proj(...s.at);
        const pk = prog(t, SUSP[0] + 0.4 + i * 0.25, SUSP[0] + 0.8 + i * 0.25, ARRIVE);
        return <Pin key={s.name} x={p.x} y={p.y} k={pk} t={t} frame={frame} label={`${s.n} SUSPEK`} sub={s.name} side={s.side} />;
      })}
      <div style={{position: 'absolute', left: 330, top: 590}}>
        <Stamp text="NAMA BELUM DIDEDAH" k={prog(t, NAMES_AT, NAMES_AT + 0.3, STAMP)} size={48} rot={-6} />
      </div>
    </div>
  );
};

// ---------- 9.9 to 12.2 s: Malaysia's side ----------
const MySide: React.FC<{t: number}> = ({t}) => {
  const k = life(t, MY);
  if (k <= 0) return null;
  const k2 = prog(t, MY[0] + 0.5, MY[0] + 0.9, ARRIVE);
  return (
    <div style={{position: 'absolute', left: 80, right: 80, top: 560, opacity: k, fontFamily: MONO}}>
      <div style={{...chipBox, transform: `translateY(${(1 - k) * 20}px)`}}>
        <div style={{fontSize: 22, letterSpacing: 2, color: '#A9A8A2'}}>FAHMI FADZIL, JURUCAKAP KERAJAAN, 16 OKT</div>
        <div style={{fontFamily: SANS, fontSize: 32, fontWeight: 800, color: C.ink, lineHeight: 1.2, marginTop: 6}}>Satu kes: ladang Genting Plantations. Api merebak dari luar, sudah dipadam.</div>
      </div>
      <div style={{display: 'inline-block', marginTop: 14, background: 'rgba(5,5,5,0.92)', border: '2px solid #3A3A37', color: C.ink, fontFamily: SANS, fontWeight: 800, fontSize: 34, padding: '8px 16px', opacity: k2, transform: `translateY(${(1 - k2) * 14}px)`}}>Kalimantan: lebih <span style={{color: AMBER}}>101 hari</span> tiada hujan</div>
    </div>
  );
};

// ---------- 19.7 to 23 s: the open question ----------
const Ask: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const k = life(t, ASK);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 80, right: 80, top: 560, opacity: k, transform: `translateY(${(1 - k) * 24}px)`, ...chipBox, borderWidth: 3}}>
      <div style={{fontSize: 22, letterSpacing: 2, color: '#A9A8A2'}}>SEMAKAN DENGAN SYARIKAT SENDIRI</div>
      <div style={{fontSize: 44, fontWeight: 800, color: AMBER, lineHeight: 1.1, marginTop: 6}}>{decode('Siapa patut buat semakan bebas?', prog(t, ASK[0] + 0.2, ASK[0] + 1.0), frame, 11)}</div>
    </div>
  );
};

/** Light haze drifting north-east (atmosphere only). */
const HazeDrift: React.FC<OverlayProps> = ({t, cover}) => {
  const k = span(t, 2.4, CARD_END + 1.2, 0.8) * (1 - cover);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 0.45 * k, pointerEvents: 'none'}}>
      {Array.from({length: 9}, (_, i) => {
        const x = ((i * 137 + t * 38) % 1500) - 300;
        const y = 1050 - ((i * 211 + t * 26) % 900);
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: 520, height: 260, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(190,184,170,0.35), rgba(190,184,170,0) 70%)', filter: 'blur(6px)'}} />;
      })}
    </div>
  );
};

const SawitMap: React.FC<OverlayProps> = ({t, frame, proj, cover}) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - cover}}>
    <Hotspots t={t} proj={proj} />
    <Answer t={t} frame={frame} />
    <HotChip t={t} />
    <Suspects t={t} frame={frame} proj={proj} />
    <MySide t={t} />
    <Ask t={t} frame={frame} />
  </div>
);

const SawitCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const row = (y: number, at: number, who: string, body: React.ReactNode) => {
    const k = prog(t, at, at + 0.35, ARRIVE);
    return (
      <div style={{position: 'absolute', left: 64, right: 64, top: y, opacity: k, transform: `translateX(${(1 - k) * -24}px)`}}>
        <div style={{fontSize: 22, fontWeight: 800, letterSpacing: 2, background: PAPER.ink, color: AMBER, display: 'inline-block', padding: '2px 10px'}}>{who}</div>
        <div style={{fontSize: 28, lineHeight: 1.28, marginTop: 8}}>{body}</div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="SIAPA CAKAP APA" tag="16 OKT" t={t} frame={frame} />
      <Rule />
      {row(196, 0.4, 'KERAJAAN MALAYSIA, 16 OKT', <>Semakan silang dengan syarikat Malaysia yang ada konsesi sawit di Indonesia: <b>kebanyakan pembakaran di luar konsesi mereka.</b></>)}
      {row(420, 1.2, 'POLIS INDONESIA, 14 OKT', <><b>9 syarikat sawit suspek</b>, 7 di Kalimantan Barat. Nama belum didedah.</>)}
      {row(610, 2.0, 'GREENPEACE, 5 OKT', <>Kumpulan KLK dalam senarai 20 entiti, 19 titik asap. KLK nafi, kata api bermula di luar konsesinya.</>)}
      <div style={{position: 'absolute', left: 0, right: 0, top: 840, height: 200, background: PAPER.ink, padding: '28px 64px', boxSizing: 'border-box', clipPath: `inset(0 ${(1 - prog(t, 3.4, 3.8, ARRIVE)) * 100}% 0 0)`}}>
        <div style={{fontSize: 46, fontWeight: 800, color: AMBER, letterSpacing: -1, lineHeight: 1.05}}>SEMAKAN, BUKAN SIASATAN BEBAS</div>
        <div style={{fontSize: 28, color: C.ink, marginTop: 10, lineHeight: 1.25}}>Dapatan kerajaan datang daripada semakan dengan syarikat. Indonesia belum namakan mana-mana syarikat.</div>
      </div>
    </div>
  );
};

const KAL = {lat: -1.3, lon: 112.9, alt: 3200, tilt: 12, head: 0};
const WIDE = {lat: 2.0, lon: 110.6, alt: 7600, tilt: 6, head: 0};
export const sawit: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  label: {series: 'RADAR', topic: 'Jerebu'},
  coverCard: {
    layout: 'A',
    kicker: 'KERAJAAN, 16 OKT',
    big: [{w: 'TIADA', s: 'a'}],
    sub: 'syarikat sawit Malaysia terbabit',
    hero: {
      kind: 'map',
      pose: {lat: -0.9, lon: 112.6, alt: 4200, tilt: 10},
      hl: {'seasia_idn.png': 1},
      marks: [
        {lat: 0.0, lon: 111.0, label: '7 SUSPEK', sub: 'KALIMANTAN BARAT', side: 'right'},
        {lat: -1.7, lon: 113.4, label: '1 SUSPEK', sub: 'KALIMANTAN TENGAH', side: 'right'},
        {lat: -2.9, lon: 115.3, label: '1 SUSPEK', sub: 'KALIMANTAN SELATAN', side: 'left'},
      ],
    },
  },
  dur: DUR,
  date: '16//OKT//2026',
  tag: 'TERKINI',
  headSize: 88,
  head: [
    [{w: 'Kerajaan:', s: 'b'}, {w: 'tiada', s: 'a'}],
    [{w: 'syarikat sawit', s: 'b'}],
    [{w: 'Malaysia terbabit', s: 'b'}],
  ],
  brief: 'Semakan dengan syarikat sendiri. Indonesia ada 9 syarikat sawit suspek.',
  pill: 'Fahmi, Bareskrim, NASA',
  sources: [
    'scoop.my/berita/300906/tiada-syarikat-perladangan-malaysia-terbabit-aktiviti-pembakaran-di-indonesia-fahmi/',
    'antaranews.com/berita/5785589/bareskrim-tetapkan-sembilan-tersangka-kasus-karhutla-korporasi',
    'greenpeace.org/malaysia/press/84676/malaysian-and-singaporean-in-top-20-entities-linked-to-fires-in-indonesia/',
    'firms.modaps.eosdis.nasa.gov (VIIRS, 9 hingga 15 Okt)',
  ],
  barcode: ['PAKSI\\RADAR', '16.10.2026', 'KUALA LUMPUR/KALIMANTAN'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_idn.png', maskB: 'seasia_malaysia.png'}],
  cam: [
    {t: 0, lat: 2.5, lon: 110.0, alt: 16000},
    {t: 3.4, lat: 1.5, lon: 111.0, alt: 12000},
    {t: 6.0, ...KAL},
    {t: 9.4, ...KAL, tilt: 14}, // hold still while the suspects land (stillness beat)
    {t: 12.0, ...WIDE},
    {t: CARD_END, ...WIDE},
    {t: 22.0, lat: 1.8, lon: 110.6, alt: 10000},
    {t: DUR, lat: 2.5, lon: 110.0, alt: 16000},
  ],
  fillAlt: [4000, 14000],
  hl: {
    'seasia_idn.png': light(3.6, 9.4),
    'seasia_malaysia.png': light(9.9, 22.0),
  },
  badges: [],
  pins: [],
  underlay: HazeDrift,
  overlay: SawitMap,
  hits: [1.2, NAMES_AT],
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: SCOOP · ANTARA · GREENPEACE · NST', Body: SawitCard},
  cues: [
    {at: 0.1, sfx: 'type', vol: 0.28},
    {at: 0.9, sfx: 'ping', vol: 0.45},
    {at: 1.2, sfx: 'impact', vol: 0.6},
    {at: HOT[0], sfx: 'whoosh', vol: 0.35},
    ...Array.from({length: 7}, (_, i) => ({at: dayAt(9 + i), sfx: 'blip', vol: 0.16})),
    {at: SUSP[0] + 0.4, sfx: 'ping', vol: 0.4},
    {at: NAMES_AT, sfx: 'impact', vol: 0.65},
    {at: MY[0], sfx: 'whoosh', vol: 0.3},
    ...cardCues(CARD, CARD_END),
    {at: ASK[0] + 0.2, sfx: 'type', vol: 0.3},
    {at: 23.0, sfx: 'whoosh', vol: 0.35},
  ],
};

export const RadarSawitFahmiV2 = makeRadar(sawit);
