import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO, PAPER, ramp, span} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {Band, Head, Rule, SEASIA, WORLD} from './card';
import {Locator} from './fxLocator';
import RANAU from './kinabalu/ranau_ring.json';

// Facts: research/radar_kinabalu_facts.md (agent notes: research/radar_kinabalu_agentA.md). Photos of new steep-roofed huts on
// Mount Kinabalu went viral (shared by Yahya Okit, Daily Express 31 Okt). Kundasang Tourism and Culture Association asked for an
// immediate probe (Daily Express 30 Okt); a Dusun heritage head said most villagers were not told (31 Okt). 1 Nov: Sabah Parks
// director Datuk Dr Maklarin Lakim said the huts near Sayat-Sayat are theirs, extra facilities for high-altitude training (The
// Star); minister Datuk Jafry Ariffin said the High Altitude Training Centre was approved by the Sabah Parks trustees, uses light
// prefab modules and no heavy machinery, and the ministry is weighing a full investigation (Bernama). Look v2, stage tall, locator
// dive, calm intro, cover A (the RADAR before was B). Hero device: elevation ladder, the summit trail as a height scale with the
// huts at Sayat-Sayat about 400 m below the peak (new family). Hero SFX: chart on the climb; the two posts before were flyby and stamp.

const PHOTOS: [number, number] = [7.0, 16.0];
const SWAP_AT = 11.4; // second photo
const LADDER: [number, number] = [16.0, 25.6];
const CLIMB: [number, number] = [16.8, 20.4];
const GAP_AT = 21.4;
const VOICES: [number, number] = [25.6, 35.2];
const STEP = 2.6;
const CARD = 35.4;
const CARD_END = 43.2;
const ASK: [number, number] = [43.4, 47.6];
const DUR = 47.8;
const BAND_AT = 5.2;

const CHIP_TOP = 920;
const ASK_TOP = 760;

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const DIM = '#3A3A37';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.97)', border: `2px solid ${DIM}`, padding: '12px 20px', boxSizing: 'border-box'};
const Scrim: React.FC<{a?: number}> = ({a = 0.74}) => <div style={{position: 'absolute', inset: 0, background: `rgba(5,5,5,${a})`}} />;
const BottomChip: React.FC<{k: number; children: React.ReactNode}> = ({k, children}) =>
  k > 0 ? (
    <div style={{position: 'absolute', left: 64, right: 64, top: CHIP_TOP, ...chipBox, padding: '12px 22px', opacity: k, transform: `translateY(${(1 - k) * 12}px)`}}>{children}</div>
  ) : null;
const Big: React.FC<{children: React.ReactNode; color?: string; size?: number}> = ({children, color = C.ink, size = 40}) => (
  <div style={{fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.1, color}}>{children}</div>
);
const Small: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 6}}>{children}</div>
);

// ---------- 7 to 15 s: the photos that went viral ----------
const Photo: React.FC<{src: string; k: number; credit: string; t: number; from: number; to: number}> = ({src, k, credit, t, from, to}) =>
  k > 0 ? (
    <div style={{position: 'absolute', left: 64, top: 420, width: 952, ...chipBox, padding: 10, opacity: k, transform: `translateY(${(1 - k) * 14}px)`}}>
      <div style={{width: 932, height: 400, overflow: 'hidden'}}>
        <Img src={staticFile(src)} style={{width: 932, height: 400, objectFit: 'cover', display: 'block', transform: `scale(${1.03 + 0.06 * prog(t, from, to)})`}} />
      </div>
      <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 8}}>{credit}</div>
    </div>
  ) : null;
const Photos: React.FC<{t: number}> = ({t}) => {
  const a = life(t, [PHOTOS[0] + 0.2, SWAP_AT + 0.3]);
  const b = life(t, [SWAP_AT, PHOTOS[1]]);
  const chip1 = life(t, [PHOTOS[0] + 0.6, SWAP_AT + 0.2]);
  const chip2 = life(t, [SWAP_AT + 0.2, PHOTOS[1]]);
  return (
    <>
      <Photo src="radar/kinabalu/huts_star.jpg" k={a} credit="DEKAT STESEN SAYAT-SAYAT. FOTO VIA THE STAR" t={t} from={PHOTOS[0]} to={SWAP_AT} />
      <Photo src="radar/kinabalu/hut_rockface_de.jpg" k={b} credit="FOTO TULAR, VIA DAILY EXPRESS" t={t} from={SWAP_AT} to={PHOTOS[1]} />
      <BottomChip k={chip1}>
        <Big>Pondok baharu di Gunung Kinabalu tular minggu ini</Big>
        <Small>DIKONGSI DI MEDIA SOSIAL, KATA DAILY EXPRESS</Small>
      </BottomChip>
      <BottomChip k={chip2}>
        <Big>
          Taman-Taman Sabah: pondok itu <span style={{color: AMBER}}>milik kami</span>
        </Big>
        <Small>UNTUK LATIHAN ALTITUD TINGGI, KATA PENGARAH, VIA THE STAR</Small>
      </BottomChip>
    </>
  );
};

// ---------- 15 to 24.6 s: the summit trail as a height scale; the huts 427 m below the peak ----------
// Low's Peak, Timpohon and Laban Rata: published heights; Sayat-Sayat: no official figure found, so the Copernicus GLO-30 value
// at the OSM checkpoint (3,668 m) shown as an estimate. The 30 m model reads the peak ~60 m low, so the gap is said as "kira-kira 400 m".
const STOPS: {name: string; m: number; label: string; note?: string; amber?: boolean}[] = [
  {name: 'Pintu Timpohon', m: 1866, label: '1,866 m', note: 'MULA PENDAKIAN'},
  {name: 'Laban Rata', m: 3270, label: '3,270 m', note: 'RUMAH REHAT'},
  {name: 'Sayat-Sayat', m: 3668, label: '~3,670 m', note: 'PONDOK BAHARU', amber: true},
  {name: "Low's Peak", m: 4095, label: '4,095 m', note: 'PUNCAK'},
];
const SCALE = {top: 470, bottom: 900, from: 1700, to: 4150}; // metres mapped onto the band above the chip
const ym = (m: number) => SCALE.bottom - ((m - SCALE.from) / (SCALE.to - SCALE.from)) * (SCALE.bottom - SCALE.top);
const Ladder: React.FC<{t: number}> = ({t}) => {
  const k = life(t, LADDER, 0.4, 0.35);
  if (k <= 0) return null;
  const climb = prog(t, CLIMB[0], CLIMB[1], CAMERA);
  const level = SCALE.from + climb * (4095 - SCALE.from);
  const gap = prog(t, GAP_AT, GAP_AT + 0.4, ARRIVE);
  const X = 270;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim a={0.72} />
      <div style={{position: 'absolute', left: 64, top: 410, fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL}}>LALUAN KE PUNCAK, KETINGGIAN</div>
      <div style={{position: 'absolute', left: X, top: ym(4200), width: 6, height: ym(SCALE.from) - ym(4200), background: DIM}} />
      <div style={{position: 'absolute', left: X, top: ym(level), width: 6, height: ym(SCALE.from) - ym(level), background: AMBER}} />
      {STOPS.map((s) => {
        const on = level >= s.m - 1;
        const y = ym(s.m);
        return (
          <React.Fragment key={s.name}>
            <div style={{position: 'absolute', left: X - 9, top: y - 12, width: 24, height: 24, borderRadius: 12, background: on ? (s.amber ? AMBER : C.ink) : DIM, border: s.amber ? `3px solid ${AMBER}` : 'none'}} />
            <div style={{position: 'absolute', left: 64, top: y - 16, width: X - 84, textAlign: 'right', whiteSpace: 'nowrap', fontFamily: SANS, fontWeight: 800, fontSize: 30, color: on ? (s.amber ? AMBER : C.ink) : LBL, opacity: on ? 1 : 0.5}}>
              {s.label}
            </div>
            <div style={{position: 'absolute', left: X + 44, top: y - 22, opacity: on ? 1 : 0.4}}>
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 32, color: s.amber ? AMBER : C.ink, lineHeight: 1.05}}>{s.name}</div>
              <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL}}>{s.note}</div>
            </div>
          </React.Fragment>
        );
      })}
      {gap > 0 ? (
        <div style={{position: 'absolute', left: X + 380, top: ym(4095), height: ym(3668) - ym(4095), width: 4, background: AMBER, opacity: gap}}>
          <div style={{position: 'absolute', left: 18, top: '50%', transform: 'translateY(-50%)', whiteSpace: 'nowrap', fontFamily: SANS, fontWeight: 800, fontSize: 34, color: AMBER}}>~400 m</div>
        </div>
      ) : null}
      <BottomChip k={gap}>
        <Big>
          Pondok baharu kira-kira <span style={{color: AMBER}}>400 m</span> di bawah puncak
        </Big>
        <Small>SAYAT-SAYAT: ANGGARAN PAKSI, DATA COPERNICUS</Small>
      </BottomChip>
    </div>
  );
};

// ---------- 24.6 to 34.2 s: who said what, three dated rows ----------
const ROWS: [string, string, string][] = [
  ['30 OKT', 'Persatuan pelancongan Kundasang minta siasatan segera.', 'DATUK JAPIRIL SUHAIMIN, VIA DAILY EXPRESS'],
  ['31 OKT', 'Aktivis Dusun: kebanyakan penduduk kampung tidak dimaklumkan.', 'ADRIAN SOROS, VIA DAILY EXPRESS'],
  ['1 NOV', 'Menteri: projek diluluskan, kementerian akan pantau.', 'DATUK JAFRY ARIFFIN, VIA BERNAMA'],
];
const Voices: React.FC<{t: number}> = ({t}) => {
  const k = life(t, VOICES, 0.4, 0.35);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim a={0.76} />
      <div style={{position: 'absolute', left: 64, top: 420, fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL}}>SEJAK GAMBAR TULAR</div>
      <div style={{position: 'absolute', left: 92, top: 492, width: 3, height: 3 * 160 - 40, background: DIM}} />
      {ROWS.map(([date, body, who], i) => {
        const r = prog(t, VOICES[0] + 0.5 + i * STEP, VOICES[0] + 0.9 + i * STEP, ARRIVE);
        const last = i === ROWS.length - 1;
        return (
          <div key={date} style={{position: 'absolute', left: 64, right: 64, top: 480 + i * 160, opacity: r, transform: `translateX(${(1 - r) * -20}px)`}}>
            <div style={{position: 'absolute', left: 18, top: 10, width: 22, height: 22, borderRadius: 11, background: last ? AMBER : C.ink}} />
            <div style={{marginLeft: 64}}>
              <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, letterSpacing: 2, color: last ? AMBER : LBL}}>{date}</div>
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, lineHeight: 1.12, color: C.ink, marginTop: 4}}>{body}</div>
              <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 4}}>{who}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ---------- the ask (draft, user to OK in paksi-audit) ----------
export const ASK_TEXT = {premise: 'DILULUSKAN LEMBAGA TAMAN-TAMAN SABAH, KATA MENTERI', lines: ['Siapa patut pantau', 'pembinaan di Kinabalu?']};
const Ask: React.FC<{t: number}> = ({t}) => {
  const k = life(t, ASK);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 64, right: 64, top: ASK_TOP, opacity: k, transform: `translateY(${(1 - k) * 24}px)`, ...chipBox, padding: '16px 22px'}}>
      <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL, lineHeight: 1.3}}>{ASK_TEXT.premise}</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: 1.1, color: AMBER, marginTop: 10}}>
        {ASK_TEXT.lines[0]}
        <br />
        {ASK_TEXT.lines[1]}
      </div>
    </div>
  );
};

const Overlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <Photos t={p.t} />
    <Ladder t={p.t} />
    <Voices t={p.t} />
    <Ask t={p.t} />
  </div>
);

// ---------- card: what the state says ----------
export const CARD_ROWS: [string, string][] = [
  ['DILULUSKAN', 'Lembaga Pemegang Amanah Taman-Taman Sabah.'],
  ['BINAAN', 'Ringan, pasang siap, tanpa jentera berat, kata menteri.'],
  ['SETERUSNYA', 'Kementerian timbang siasatan menyeluruh.'],
];
const KinabaluCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const row = (y: number, at: number, who: string, body: string) => {
    const k = prog(t, at, at + 0.35, ARRIVE);
    return (
      <div key={who} style={{position: 'absolute', left: 64, right: 64, top: y, opacity: k, transform: `translateX(${(1 - k) * -24}px)`}}>
        <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 2, background: PAPER.ink, color: AMBER, display: 'inline-block', padding: '3px 12px'}}>{who}</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 48, lineHeight: 1.14, marginTop: 10}}>{body}</div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="KATA KERAJAAN" tag="SABAH, 1 NOV" t={t} frame={frame} />
      <Rule />
      {CARD_ROWS.map(([who, body], i) => row(205 + i * 205, 0.4 + i * 1.2, who, body))}
      <Band k={ramp(t, BAND_AT, BAND_AT + 0.4)} big="WARISAN DUNIA" small="Taman Kinabalu, tapak UNESCO sejak 2000." />
    </div>
  );
};

// ---------- map: locator dive to Sayat-Sayat ----------
const SAYAT: [number, number] = [6.0657371, 116.5655097]; // OSM 'Sayat Sayat Hut', Kinabalu Summit Trail
const PEAK: [number, number] = [6.0750667, 116.5587]; // OSM Gunung Kinabalu (Low's Peak)
const OPEN = {lat: 6.12, lon: 116.6, alt: 170, tilt: 6, head: 0};
const VIEW = {lat: 6.0655, lon: 116.5655, alt: 9, tilt: 34, head: 0};
const WIDE_BOX: [number, number, number, number] = [116.25, 5.8, 116.85, 6.35];
const CLOSE_BOX: [number, number, number, number] = [116.48, 6.0, 116.62, 6.11];
const STAGE_RECT: [number, number, number, number] = [64, 490, 1016, 1100];

const LOC: Locator = {
  ladder: [
    {name: 'MALAYSIA', at: 0.2},
    {name: 'SABAH', at: 0.6},
    {name: 'RANAU', at: 3.3},
    {name: 'SAYAT-SAYAT', at: 4.3},
  ],
  ring: {pts: RANAU as [number, number][], from: 2.7, to: 4.8},
  box: {at: SAYAT, km: 0.35, from: 4.2, to: 7.0, into: {at: 6.0, rect: STAGE_RECT}},
  anchors: [{name: "LOW'S PEAK", at: PEAK, from: 3.2, to: 6.4, dist: 'PUNCAK\n4,095 M', origin: {at: SAYAT, from: 4.3}}],
  until: 7.0,
};

export const kinabalu: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  label: {series: 'RADAR', topic: 'Sabah'},
  coverCard: {
    layout: 'A',
    kicker: 'GUNUNG KINABALU, 1 NOV',
    big: [{w: 'PONDOK'}, {w: 'DEKAT PUNCAK', s: 'a'}],
    sub: 'di Sayat-Sayat, Gunung Kinabalu, untuk latihan altitud tinggi, kata Taman-Taman Sabah',
    hero: {kind: 'image', src: 'radar/kinabalu/hut_rockface_de.jpg', w: 1080, top: -330},
  },
  dur: DUR,
  date: '01//NOV//2026',
  tag: 'TERKINI',
  headSize: 60,
  head: [
    [{w: 'Pondok di Gunung Kinabalu', s: 'b'}],
    [{w: 'diluluskan, kata Sabah,', s: 'a'}],
    [{w: 'kementerian akan pantau', s: 'b'}],
  ],
  brief: 'Kira-kira 400 m di bawah puncak: pondok latihan altitud tinggi dekat Sayat-Sayat.',
  pill: 'Bernama',
  sources: ['bernama.com (1 Nov)', 'thestar.com.my (1 Nov)', 'dailyexpress.com.my (30, 31 Okt)'],
  barcode: ['PAKSI\\RADAR', '01.11.2026', 'SAYAT-SAYAT'],
  // relief: Copernicus GLO-30 DSM (ESA, free licence) as hillshade; Sabah mask from geoBoundaries ADM1 full (mys_adm1_full)
  patches: [
    WORLD,
    {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_sabah.png'},
    {tex: 'kbl_wide_relief.jpg', box: WIDE_BOX, maskA: 'kbl_wide_sabah.png'},
    {tex: 'kbl_close_relief.jpg', box: CLOSE_BOX, height: 'kbl_close_h.png', reliefKm: 4.1, show: 'kbl_close'},
  ],
  cam: [
    {t: 0, ...OPEN},
    {t: 2.8, ...OPEN},
    {t: 5.3, ...VIEW},
    {t: PHOTOS[1], lat: 6.064, lon: 116.568, alt: 9, tilt: 38, head: -10},
    {t: LADDER[1], lat: 6.066, lon: 116.563, alt: 10, tilt: 36, head: 8},
    {t: VOICES[1], lat: 6.065, lon: 116.566, alt: 11, tilt: 34, head: 0},
    {t: CARD_END, lat: 6.064, lon: 116.566, alt: 13, tilt: 30, head: -6},
    {t: DUR, lat: 6.063, lon: 116.567, alt: 14, tilt: 28, head: 0},
  ],
  fillAlt: [8, 3000],
  hl: (() => {
    const sabah = (t: number) => 0.4 * span(t, 0.2, PHOTOS[0] + 0.4, 0.4) + 0.18 * span(t, CARD_END, DUR, 0.4);
    return {'seasia_sabah.png': sabah, 'kbl_wide_sabah.png': sabah, kbl_close: (t: number) => prog(t, 3.6, 4.4)};
  })(),
  seals: [{place: 'Sabah', from: 0.15, to: 2.75, style: 'fill'}],
  badges: [],
  pins: [
    {lat: SAYAT[0], lon: SAYAT[1], from: 4.6, to: 6.8, label: 'Sayat-Sayat', sub: 'POS KAWALAN', tone: 'amber', side: 'right'},
    {lat: SAYAT[0], lon: SAYAT[1], from: CARD_END, to: DUR, label: 'Sayat-Sayat', sub: 'PONDOK BAHARU', tone: 'amber', side: 'right'},
  ],
  locator: LOC,
  overlay: Overlay,
  hits: [GAP_AT],
  card: {
    from: CARD,
    to: CARD_END,
    credit: 'SUMBER: BERNAMA, THE STAR (1 NOV); DAILY EXPRESS (30, 31 OKT); UNESCO. FOTO VIA THE STAR, DAILY EXPRESS. RUPA BUMI DAN KETINGGIAN SAYAT-SAYAT: COPERNICUS DEM, ANGGARAN PAKSI',
    Body: KinabaluCard,
  },
  cues: [
    {at: 0.4, sfx: 'whoosh', vol: 0.3},
    {at: 3.0, sfx: 'whoosh', vol: 0.3},
    {at: 4.6, sfx: 'ping', vol: 0.32},
    {at: PHOTOS[0], sfx: 'whoosh', vol: 0.32},
    {at: PHOTOS[0] + 0.3, sfx: 'scan', vol: 0.24},
    {at: SWAP_AT, sfx: 'scan', vol: 0.24},
    {at: LADDER[0], sfx: 'whoosh', vol: 0.32},
    {at: CLIMB[0], sfx: 'chart', vol: 0.4},
    {at: GAP_AT, sfx: 'blip', vol: 0.32},
    {at: VOICES[0], sfx: 'whoosh', vol: 0.3},
    {at: VOICES[0] + 0.5 + STEP, sfx: 'type', vol: 0.24},
    {at: VOICES[0] + 0.5 + 2 * STEP, sfx: 'type', vol: 0.26},
    ...cardCues(CARD, CARD_END).map((c) => (c.sfx === 'impact' ? {...c, at: CARD + BAND_AT} : c)),
    {at: ASK[0] + 0.2, sfx: 'type', vol: 0.3},
  ],
};

export const RadarKinabalu = makeRadar(kinabalu);
