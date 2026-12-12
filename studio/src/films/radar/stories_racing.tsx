// RADAR, 15 Nov 2026: an SPM candidate was among 17 people JPJ held in Ops Khas Ekstrem Lumba Haram around Kuala Lumpur, for a
// wheelie on the road. Bernama wire (Utusan 10.10 am, FMT 10.02 am, Sinar Harian, 15 Nov), JPJ Director-General Datuk Aedy Fadly
// Ramli at a press conference after the operation: several locations around KL, from Saturday night to about 4.30 am Sunday;
// everyone held was gathered at Jalan Sultan Ismail for checks; 17 held, 8 investigated under s.42A(1) and 42A(2) Akta 333, 9 for
// extreme motorcycle modification; 1,387 motorcycles "ditahan ... bagi tujuan pemeriksaan" (stopped for checks, not seized).
// The candidate: a Form 5 boy, held for investigation under s.42A(2); told reporters he did it "sekadar suka-suka". His name and
// school stay out (minor). Since 25 Okt the s.42A operation has 9 cases (KL 6, Selangor 2, Penang 1). s.42A in force 16 Okt: action
// without waiting for a crash. Penalty (Ministry of Transport statement via RTM, 16 Okt): first conviction RM2,000 to RM10,000 or
// up to 2 years or both; second RM5,000 to RM20,000 or up to 5 years or both. SPM written papers 23 Nov to 17 Dis (KPM via RTM,
// 18 Ogos). No source has a line to parents. Facts and claim table: research/radar_racing_facts.md.
// Open: whole KL at night with the orbit seal, one dive to Jalan Sultan Ismail, drawn from OSM. Hero: Bernama's photo of this
// operation (faces and plates blurred), then 1,387 dots pour off the road into a grid, then the 17 as helmets (8 + 9). Then the
// ink wheelie. Summary: known. Cover A (photo). Kit: tactical.
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, maskHl, stateView} from './states';
import {orbit} from './mission/orbit';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {X0, kick, rise, said} from './hpg/Targets';
import {BIKE_AT, Chip, HELD, OpPhoto, POUR_AT, Pour, RoadGlow, Wheelie} from './racing/Scenes';
import DIVE from './racing/dive.json';

type LL = [number, number];
const OPEN = stateView('Kuala Lumpur');
// The camera target lands at y ~640 on screen; aimed 140 m north of the road's middle, the whole 3.1 km road sits in y ~400 to 1000.
const LANDED = {lat: 3.1539, lon: 101.703, alt: 13, tilt: 0, head: 0};
const PIN: LL = [3.150535, 101.710571]; // a point of the OSM centre line, south of the Jalan Ampang junction: the label fits left of it, clear of the road

// Length: RADAR max 30 s with the 0.3 s cover (lengthRule); every beat is cut to its reading time at 3 words a second.
const DIVE_FROM = 2.8; // seal 0.15 to 2.75 on the still whole-KL view (calm intro)
const LAND = DIVE_FROM + 2.45;
const PHOTO_FROM = LAND + 2.3; // the mission title keeps y 900 to 1060 until then
const PHOTO_S = 2.3; // kicker 2, the line 5 words (it stays through the pour), the blur note
const POUR_FROM = PHOTO_FROM + PHOTO_S;
const POUR_S = 4.4; // the grid label 4, "17 orang ditahan." 3, two row labels 4 + 3
const BIKE_FROM = POUR_FROM + POUR_S;
const BIKE_S = 5.3; // line 7, the wheel tag 3, the SPM chip 5 (no kicker: the line says it)
const SUM_FROM = BIKE_FROM + BIKE_S;

const ASK = 'Bila patut ibu bapa turut dikenakan tindakan?'; // the user's pick, 15 Nov
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: 'Seksyen 42A sejak 16 Okt: tak perlu tunggu kemalangan.', src: 'KETUA PENGARAH JPJ, 15 NOV'},
    // the repeat-offence range is in the caption
    {text: 'Sabitan pertama: denda RM2,000 hingga RM10,000, penjara hingga 2 tahun, atau kedua-duanya.', src: 'KEMENTERIAN PENGANGKUTAN, 16 OKT'},
  ],
  unknown: [],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...STATUS.known.map((k) => k.text), ...STATUS.unknown, ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.15) * 20) / 20;
const PATCHES = divePatches(DIVE as DiveSpec).map(({height: _h, reliefKm: _r, ...p}) => p); // city, no relief

const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));

// ---------- scene 1: photo, then the pour (one line across both) ----------
const KICK_Y = 412;
const LINE_Y = 450;
const PHOTO_Y = 576; // to y 1051
const HeroScene: React.FC<{t: number; proj: OverlayProps['proj']}> = ({t, proj}) => {
  const k = life(t, PHOTO_FROM, BIKE_FROM + 0.05, 0.35, 0.25);
  if (k <= 0) return null;
  const s = t - PHOTO_FROM;
  const photoK = 1 - prog(t, POUR_FROM - 0.3, POUR_FROM + 0.05, LEAVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: KICK_Y, ...kick, opacity: prog(s, 0, 0.3, ARRIVE) * photoK}}>FOTO BERNAMA, OPERASI INI</div>
      <div style={{position: 'absolute', left: X0, top: LINE_Y, width: 790, ...said(46), ...rise(prog(s, 0.3, 0.65, ARRIVE))}}>
        <span style={{color: AMBER}}>1,387 motosikal</span> diperiksa.
      </div>
      {photoK > 0 ? (
        <div style={{opacity: photoK}}>
          <OpPhoto top={PHOTO_Y} s={s} />
        </div>
      ) : null}
      {t >= POUR_FROM - 0.05 ? <Pour s={t - POUR_FROM} proj={proj} /> : null}
    </div>
  );
};

// ---------- scene 2: the wheelie ----------
const BIKE_TOP = 670; // ground line at y 1030; the lifted rider's helmet peaks near y 588, under the line
const BikeScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, BIKE_FROM - 0.05, SUM_FROM);
  if (k <= 0) return null;
  const s = t - BIKE_FROM;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: LINE_Y, width: 790, ...said(46), ...rise(prog(s, 0.25, 0.6, ARRIVE))}}>
        Seorang <span style={{color: AMBER}}>calon SPM</span> ditahan sebab buat wheelie.
      </div>
      <Wheelie s={s} left={X0 + 20} top={BIKE_TOP} />
      <div style={{position: 'absolute', left: X0, top: 1050}}>
        <Chip text="SPM BERTULIS MULA 23 NOV" src="KPM" k={prog(s, BIKE_AT.chip, BIKE_AT.chip + 0.35, ARRIVE)} />
      </div>
    </div>
  );
};

// scrim: 0.82 under the photo, eased to 0.55 so the road shows while the dots leave it, back up to 0.86 for the rows and the bike
const scrimOf = (t: number) => {
  const inK = life(t, PHOTO_FROM, SUM_FROM, 0.4, 0.35);
  const dip = prog(t, POUR_FROM - 0.3, POUR_FROM + 0.1, ARRIVE) * (1 - prog(t, POUR_FROM + POUR_AT.start + POUR_AT.spread, POUR_FROM + POUR_AT.held, ARRIVE));
  return inK * (0.84 - 0.3 * dip);
};
const Top: React.FC<OverlayProps> = ({t, proj}) => (
  <>
    <div style={{position: 'absolute', inset: 0, background: 'rgb(5,5,5)', opacity: scrimOf(t)}} />
    <HeroScene t={t} proj={proj} />
    <BikeScene t={t} />
  </>
);
const Road: React.FC<OverlayProps> = ({t, proj, cover}) => <RoadGlow t={t} proj={proj} cover={cover} from={LAND - 0.7} to={POUR_FROM + 0.4} />;

const klLit = (t: number) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.2, LEAVE));
// gentle turn while the dots leave the road (they start from the road as drawn this frame), then a slow round under the bike
const TIP = orbit(LANDED, PHOTO_FROM, BIKE_FROM, 8, 14);
const ROUND = orbit(TIP[TIP.length - 1], BIKE_FROM, SUM_FROM, 24, 36);
const ROUND_END = ROUND[ROUND.length - 1];

export const racing: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'tactical', seed: 152},
  label: {series: 'RADAR', topic: 'JalanRaya'},
  night: () => 1,
  coverCard: {
    layout: 'A',
    kicker: 'OPS KHAS EKSTREM LUMBA HARAM, 15 NOV',
    big: [{w: 'CALON SPM DITAHAN', s: 'b'}, {w: 'SEBAB WHEELIE', s: 'a'}],
    bigSize: 104,
    sub: '17 orang ditahan JPJ dalam operasi lumba haram di KL.',
    hero: {kind: 'image', src: 'radar/racing/cover.jpg', w: 1500, top: 236},
  },
  dur: DUR,
  date: '15//NOV//2026',
  tag: 'TERKINI',
  headSize: 52,
  head: [
    [{w: 'Calon SPM ditahan JPJ', s: 'a'}],
    [{w: 'sebab buat wheelie, masa', s: 'b'}],
    [{w: 'operasi lumba haram di KL.', s: 'b'}],
  ],
  brief: 'Operasi JPJ di sekitar Kuala Lumpur itu tamat kira-kira 4.30 pagi Ahad.',
  pill: 'OPERASI JPJ',
  sources: ['utusan.com.my (Bernama, 15 Nov, 10.10 pg)', 'freemalaysiatoday.com (Bernama, 15 Nov, 10.02 pg)', 'sinarharian.com.my (15 Nov)', 'berita.rtm.gov.my (16 Okt)'],
  barcode: ['PAKSI\\RADAR', '15.11.2026', 'KUALA LUMPUR'],
  patches: [WORLD, ...PATCHES],
  hl: maskHl(PATCHES, klLit),
  mission: {tone: 'full', target: PIN, land: LAND, area: 'JALAN SULTAN ISMAIL, KUALA LUMPUR', place: 'JALAN SULTAN ISMAIL', region: 'KUALA LUMPUR', time: 'AHAD, 15 NOV'}, // the operation ran at several KL spots: no 'ended here' on this road; the pin says what happened here
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: PHOTO_FROM, ...LANDED},
    ...TIP,
    ...ROUND,
    {...ROUND_END, t: DUR, head: (ROUND_END.head ?? 0) + 12, alt: ROUND_END.alt * 1.08},
  ],
  seals: [{place: 'Kuala Lumpur', from: 0.15, to: 2.75, style: 'orbit', tag: 'OPERASI JPJ, HINGGA 4.30 PAGI AHAD'}],
  badges: [],
  pins: [{lat: PIN[0], lon: PIN[1], from: LAND - 0.2, to: PHOTO_FROM - 0.05, label: 'Jalan Sultan Ismail', sub: '17 DITAHAN DIKUMPUL DI SINI', tone: 'amber', side: 'left'}],
  locator: {
    ladder: [
      {name: 'KUALA LUMPUR', at: 0.3},
      {name: 'JALAN SULTAN ISMAIL', at: DIVE_FROM + 1.3},
    ],
    anchors: [],
    until: PHOTO_FROM,
  },
  overlay: Road,
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit:
      'SUMBER: KETUA PENGARAH JPJ (BERNAMA, 15 NOV) MELALUI UTUSAN, FMT DAN SINAR HARIAN. HUKUMAN: KEMENTERIAN PENGANGKUTAN MELALUI RTM (16 OKT). TARIKH SPM: KPM MELALUI RTM (18 OGOS). FOTO: BERNAMA, MUKA DAN PLAT DIKABURKAN PAKSI. JALAN: OPENSTREETMAP. LAMBANG: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS. CAHAYA MALAM: NASA GIBS (VIIRS BLACK MARBLE)',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.36},
    {at: LAND - 0.3, sfx: 'ping', vol: 0.26},
    {at: PHOTO_FROM + 0.05, sfx: 'cut', vol: 0.3},
    {at: POUR_FROM + POUR_AT.start, sfx: 'cascade', vol: 0.24},
    {at: POUR_FROM + POUR_AT.held, sfx: 'impact', vol: 0.26},
    ...Array.from({length: HELD.race}, (_, i) => ({at: POUR_FROM + POUR_AT.race + i * 0.06, sfx: 'tick', vol: 0.12})),
    ...Array.from({length: HELD.mod}, (_, i) => ({at: POUR_FROM + POUR_AT.mod + i * 0.06, sfx: 'tick', vol: 0.1})),
    {at: BIKE_FROM + BIKE_AT.roll, sfx: 'engine_passby', vol: 0.3},
    {at: BIKE_FROM + BIKE_AT.lift, sfx: 'hit', vol: 0.26},
    {at: BIKE_FROM + BIKE_AT.tag, sfx: 'pin', vol: 0.22},
    {at: BIKE_FROM + BIKE_AT.chip, sfx: 'tick', vol: 0.2},
  ],
};

export const RadarRacing = makeRadar(racing);
