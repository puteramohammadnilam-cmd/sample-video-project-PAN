import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO, PAPER, decode, ramp, span} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {Rule, WORLD} from './card';
import {LL, Stamp} from './fxBold';

// Facts: research/radar_stra_facts.md (26 Okt 2026). Dewan Rakyat question time, about 10.41 am: Datuk Aiman Athirah Sabu,
// Deputy Housing and Local Government Minister, answering Syerleena Abdul Rashid (PH-Bukit Bendera) and Bakri. From the
// recording: the 180-night cap is a proposal the government is assessing as part of the whole STRA framework ("kerajaan
// menilainya"); any cap must weigh owners' income, tourism and residents' safety. Draft guidelines (PLANMalaysia with MOTAC,
// states and councils): only registered premises that meet council licensing may operate; strata premises stay under their
// JMB or MC by-laws (Strata Management Act 2013); platforms to check licences before listing and take unlicensed ones down.
// Now waiting on MOTAC, then the Cabinet, then the National Council for Local Government (chaired by the PM), then states
// and councils adopt it. Syerleena named Batu Feringgi, Tanjung Bungah and Pulau Tikus (noise, safety, strangers in strata
// homes). Penang's own by-law in force from 1 Ogos 2026; in MBPP's area strata homes may not run as private homestays
// (The Star, 21 Ogos). Look v2, cover B (the post before was A). Hero device: 365 squares, 180 lit, BELUM DIPUTUSKAN stamp.

const MAP: [number, number] = [3.6, 7.6];
const CAL: [number, number] = [7.8, 15.0];
const FILL: [number, number] = [8.4, 10.8];
const REST_AT = 11.1;
const STAMP_AT = 12.2;
const CARD = 15.2;
const CARD_END = 24.6;
const ASK: [number, number] = [24.8, 29.8];
const DUR = 30.0;

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const DIM = '#3A3A37';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: `2px solid ${DIM}`, padding: '12px 20px', boxSizing: 'border-box'};
const SLOT: React.CSSProperties = {position: 'absolute', left: 64, top: 392, maxWidth: 560};
const Scrim: React.FC<{a?: number}> = ({a = 0.94}) => <div style={{position: 'absolute', inset: 0, background: `rgba(5,5,5,${a})`}} />;

const BATU_FERINGGI: LL = [5.4708863, 100.2485887]; // OSM, Nominatim "Batu Feringgi, Penang"
const TANJUNG_BUNGAH: LL = [5.4647757, 100.284463];
const PULAU_TIKUS: LL = [5.4318216, 100.3117683];
const PENANG: [number, number, number, number] = [100.15, 5.22, 100.45, 5.52];
const WEST: [number, number, number, number] = [99.4, 1.9, 103.2, 6.6];
const OPEN_VIEW = {lat: 5.0, lon: 100.6, alt: 900, tilt: 6, head: 0};
const VIEW = {lat: 5.478, lon: 100.27, alt: 80, tilt: 16, head: 0}; // the three areas sit under the chip, above the text

// ---------- 3.6 to 7.6 s: where the complaint came from ----------
const MapBeat: React.FC<OverlayProps> = ({t}) => {
  const k = life(t, MAP, 0.3, 0.3);
  if (k <= 0) return null;
  const ck = prog(t, MAP[0] + 0.6, MAP[0] + 1.0, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{...SLOT, ...chipBox, opacity: ck, transform: `translateY(${(1 - ck) * 14}px)`}}>
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL}}>KATA AHLI PARLIMEN BUKIT BENDERA</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, lineHeight: 1.15, color: C.ink, marginTop: 6}}>Penduduk kondo berdepan bising, isu keselamatan, orang tak dikenali</div>
      </div>
    </div>
  );
};

// ---------- 7.8 to 15 s: 365 nights, 180 lit ----------
const COLS = 30;
const NIGHTS = 365;
const CAP = 180; // exactly 6 rows of 30
const CW = (952 - (COLS - 1) * 3) / COLS;
const CH = 22;
const GAP = 3;
const GRID_TOP = 622;
const CalBeat: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const k = life(t, CAL, 0.4, 0.35);
  if (k <= 0) return null;
  const step = (FILL[1] - FILL[0]) / NIGHTS;
  const shown = Math.max(0, Math.min(NIGHTS, Math.floor((t - FILL[0]) / step)));
  const lit = Math.min(CAP, shown);
  const ck = prog(t, CAL[0] + 0.2, CAL[0] + 0.6, ARRIVE);
  const restK = prog(t, REST_AT, REST_AT + 0.4, ARRIVE);
  const stampK = ramp(t, STAMP_AT, STAMP_AT + 0.5);
  const restTop = GRID_TOP + 6 * (CH + GAP) + 18;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim />
      <div style={{...SLOT, ...chipBox, opacity: ck, transform: `translateY(${(1 - ck) * 14}px)`, display: 'flex', gap: 18, alignItems: 'center', padding: 12}}>
        <div style={{width: 176, flexShrink: 0}}>
          <Img src={staticFile('radar/stra/aiman.png')} style={{width: 176, height: 132, objectFit: 'cover', display: 'block', border: `2px solid ${DIM}`}} />
        </div>
        <div>
          <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, lineHeight: 1.25}}>CADANGAN HAD SETAHUN</div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 66, lineHeight: 1.0, color: AMBER, marginTop: 4, opacity: lit > 0 ? 1 : 0}}>{lit} malam</div>
          <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1, color: LBL, marginTop: 8, lineHeight: 1.25}}>TIMBALAN MENTERI KPKT,</div>
          <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1, color: LBL, lineHeight: 1.25}}>DEWAN RAKYAT 26 OKT</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 64, top: GRID_TOP - 40, fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: LBL, opacity: ck}}>365 MALAM SETAHUN</div>
      <div style={{position: 'absolute', left: 64, top: GRID_TOP, width: 952}}>
        {Array.from({length: NIGHTS}, (_, i) => {
          if (i >= shown) return null;
          const on = i < CAP;
          const r = Math.floor(i / COLS);
          const c = i % COLS;
          const y = r * (CH + GAP) + (r >= 6 ? 18 : 0); // a small gap after the 180th night
          return <div key={i} style={{position: 'absolute', left: c * (CW + GAP), top: y, width: CW, height: CH, background: on ? AMBER : '#141413', border: on ? 'none' : `1.5px solid ${DIM}`, boxSizing: 'border-box'}} />;
        })}
      </div>
      <div style={{position: 'absolute', left: 64, top: restTop + 36, width: 952, display: 'flex', justifyContent: 'center', opacity: restK, transform: `translateY(${(1 - restK) * 10}px)`}}>
        <div style={{background: 'rgba(5,5,5,0.92)', border: `2px solid ${DIM}`, padding: '8px 18px', fontFamily: SANS, fontWeight: 800, fontSize: 34, color: C.ink}}>185 malam lagi: tiada sewaan jangka pendek</div>
      </div>
      <div style={{position: 'absolute', left: 540, top: GRID_TOP + 3 * (CH + GAP)}}>
        <Stamp text={decode('BELUM DIPUTUSKAN', ramp(t, STAMP_AT, STAMP_AT + 0.3), frame, 61)} k={stampK} size={52} rot={-7} />
      </div>
    </div>
  );
};

// ---------- the ask (user pick 26 Okt; 'Bila' would have been three posts in a row) ----------
export const ASK_TEXT = {premise: 'HAD 180 MALAM MASIH DINILAI KERAJAAN', lines: ['Berapa malam setahun', 'patut dibenarkan?']};
const Ask: React.FC<{t: number}> = ({t}) => {
  const k = life(t, ASK);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 64, right: 64, top: 620, opacity: k, transform: `translateY(${(1 - k) * 24}px)`, ...chipBox, padding: '16px 22px'}}>
      <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL, lineHeight: 1.3}}>{ASK_TEXT.premise}</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: 1.1, color: AMBER, marginTop: 10}}>
        {ASK_TEXT.lines[0]}
        <br />
        {ASK_TEXT.lines[1]}
      </div>
    </div>
  );
};

const StraOverlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <MapBeat {...p} />
    <CalBeat t={p.t} frame={p.frame} />
    <Ask t={p.t} />
  </div>
);

// ---------- card: where the guidelines stand ----------
export const STATUS_ROWS: [string, string][] = [
  ['PERINGKAT SEKARANG', 'Tunggu input MOTAC, kemudian Kabinet dan Majlis Negara Kerajaan Tempatan.'],
  ['KONDO', 'Kini ikut undang-undang kecil JMB atau MC.'],
  ['PULAU PINANG', 'Di kawasan MBPP, kondo kediaman tak dibenarkan sejak Ogos.'],
];
const StatusCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const row = (y: number, at: number, tag: string, body: string) => {
    const k = prog(t, at, at + 0.35, ARRIVE);
    return (
      <div key={tag} style={{position: 'absolute', left: 64, right: 64, top: y, opacity: k, transform: `translateX(${(1 - k) * -24}px)`}}>
        <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 2, background: PAPER.ink, color: AMBER, display: 'inline-block', padding: '3px 12px'}}>{tag}</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 42, lineHeight: 1.14, marginTop: 10}}>{body}</div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <div style={{position: 'absolute', left: 64, top: 64, right: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
        <div style={{fontSize: 72, fontWeight: 800, letterSpacing: -2}}>{decode('STATUS', ramp(t, 0.1, 0.6), frame, 51)}</div>
        <div style={{background: PAPER.ink, color: AMBER, fontSize: 22, fontWeight: 800, letterSpacing: 2, padding: '6px 12px'}}>GARIS PANDUAN</div>
      </div>
      <Rule />
      {STATUS_ROWS.map(([tag, body], i) => row(205 + i * 215, 0.4 + i * 1.6, tag, body))}
    </div>
  );
};

export const stra: Story = {
  motion: 'grammar',
  look: 'v2',
  label: {series: 'RADAR', topic: 'Pengguna'},
  coverCard: {
    layout: 'B',
    kicker: 'SEWAAN ALA AIRBNB, CADANGAN KPKT',
    big: [{w: '180', s: 'a'}, {w: 'MALAM'}],
    sub: 'setahun? Belum diputuskan',
    hero: {kind: 'image', src: 'radar/stra/cover_grid.png', w: 940, top: 980},
  },
  dur: DUR,
  date: '26//OKT//2026',
  tag: 'TERKINI',
  headSize: 74,
  head: [
    [{w: 'Had 180 malam setahun', s: 'b'}],
    [{w: 'untuk sewaan ala Airbnb', s: 'b'}],
    [{w: 'sedang dinilai kerajaan', s: 'a'}],
  ],
  brief: 'Kata Timbalan Menteri KPKT di Dewan Rakyat. Draf garis panduan: hanya premis berlesen PBT.',
  pill: 'Rakaman Dewan Rakyat, The Star, Bernama',
  sources: [
    'youtu.be/Lp9TVFQ06T0 (Dewan Rakyat, 26 Okt)',
    'thestar.com.my/news/nation/2026/10/26/guidelines-to-regulate-short-term-rental-accommodation-being-finalised',
    'thestar.com.my/news/nation/2026/08/21/penang-homestay-operators-need-local-authority-licences-as-new-by-law-comes-into-force',
    'bernama.com/en/news.php?id=2598391',
  ],
  barcode: ['PAKSI\\RADAR', '26.10.2026', 'STRA'],
  patches: [
    WORLD,
    {tex: 'pantaibarat.jpg', box: WEST, maskA: 'pantaibarat_penang.png'},
    {tex: 'penang.jpg', box: PENANG, height: 'penang_h.png', reliefKm: 3, maskA: 'penang_pg.png'},
  ],
  cam: [
    {t: 0, ...OPEN_VIEW},
    {t: 1.6, ...OPEN_VIEW}, // hold while the Penang emblem shows, then dive (about 13x lower in 2.8 s)
    {t: 4.4, ...VIEW},
    {t: DUR, ...VIEW, alt: 86},
  ],
  fillAlt: [10, 3000],
  hl: {
    'pantaibarat_penang.png': (t) => 0.5 * span(t, 0.2, 3.0, 0.5),
    'penang_pg.png': (t) => 0.45 * span(t, 0.2, MAP[1], 0.4) + 0.3 * span(t, CARD_END, DUR, 0.4),
  },
  seals: [{place: 'Pulau Pinang', from: 0.2, to: 1.6, style: 'fill'}],
  badges: [],
  pins: [
    {lat: BATU_FERINGGI[0], lon: BATU_FERINGGI[1], from: MAP[0] + 0.2, to: MAP[1], label: 'Batu Feringgi', tone: 'ink', side: 'left'},
    {lat: TANJUNG_BUNGAH[0], lon: TANJUNG_BUNGAH[1], from: MAP[0] + 0.4, to: MAP[1], label: 'Tanjung Bungah', tone: 'ink', side: 'right'},
    {lat: PULAU_TIKUS[0], lon: PULAU_TIKUS[1], from: MAP[0] + 0.6, to: MAP[1], label: 'Pulau Tikus', tone: 'ink', side: 'left'},
  ],
  overlay: StraOverlay,
  hits: [],
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: RAKAMAN DEWAN RAKYAT 26 OKT; THE STAR (26 OKT, 21 OGOS); BERNAMA', Body: StatusCard},
  cues: [
    {at: 0.4, sfx: 'whoosh', vol: 0.3},
    {at: MAP[0] + 0.2, sfx: 'ping', vol: 0.3},
    {at: MAP[0] + 0.6, sfx: 'type', vol: 0.25},
    {at: CAL[0], sfx: 'whoosh', vol: 0.32},
    ...Array.from({length: 8}, (_, i) => ({at: FILL[0] + i * 0.3, sfx: 'blip', vol: 0.16})),
    {at: REST_AT, sfx: 'type', vol: 0.25},
    {at: STAMP_AT, sfx: 'stamp', vol: 0.5},
    {at: CARD - 0.05, sfx: 'tear', vol: 0.5},
    {at: CARD + 0.5, sfx: 'type', vol: 0.3},
    {at: CARD + 2.0, sfx: 'type', vol: 0.28},
    {at: CARD + 3.6, sfx: 'type', vol: 0.28},
    {at: CARD_END - 0.15, sfx: 'tear', vol: 0.4},
    {at: ASK[0] + 0.2, sfx: 'type', vol: 0.3},
  ],
};

export const RadarStra = makeRadar(stra);
