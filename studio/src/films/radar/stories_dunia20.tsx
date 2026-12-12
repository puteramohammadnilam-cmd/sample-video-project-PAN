// RADAR DUNIA Jumaat 20 Nov 2026: 3 stops (Myanmar ICJ, Vietnam, Indonesia + China), one globe flight, ~5 to 7 s per stop with the seal
// and the card together (feedback-roundup-5s-per-country). Ends on the sign-off, no question. Template: stories_dunia12.tsx.
// Facts + claim table: research/radar_dunia20_facts.md. Real artifact: screenshot of the ICJ case page (press release 2026/30).
import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, STAMP, prog} from '../../lib/motion';
import {AMBER, EmblemChip, MONO, PAPER} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {ASIA, Head, Row, Rule, SEASIA, WORLD} from './card';
import {Stamp} from './fxBold';
import {emblem} from './emblems';
import {projector} from './globe';

type Pose = {lat: number; lon: number; alt: number};
type StopDef = {
  place: string; // emblems.json key, also the on-screen country name
  alt: number;
  delay?: number; // card enters this long after the seal lands (default CARD_IN)
  hold: number; // seconds the stop stays on screen (seal + card together)
  seal?: {lat?: number; lon?: number};
  chips?: [string, string][]; // second countries: [emblems.json key, label]
  textChip?: string; // a text chip (the ICJ is a court, not a country: no UN emblem)
  art?: string; // real artifact image, public/ path
  title: string;
  para: string;
  link: string; // the Malaysia link
  src: string;
};

// ---------- the words ----------
const STOPS: StopDef[] = [
  {
    place: 'Myanmar',
    alt: 3600,
    hold: 9.9,
    delay: 2.9,
    textChip: 'ICJ',
    art: 'radar/dunia20/icj_release.png',
    title: 'ICJ: Myanmar mesti benarkan Rohingya pulang',
    para: 'Khamis 19 Nov, ICJ putuskan Myanmar lakukan genosid terhadap Rohingya dan mesti benarkan mereka pulang dengan selamat. Myanmar kata keputusan itu tidak adil.',
    link: 'Kira-kira 126,000 Rohingya berdaftar UNHCR di Malaysia (hujung Feb 2026, lapor Reuters)',
    src: 'FMT, 19 DAN 20 NOV. AL JAZEERA, 19 NOV. REUTERS VIA BDNEWS24. TANGKAPAN SKRIN ICJ-CIJ.ORG',
  },
  {
    place: 'Vietnam',
    alt: 2900,
    hold: 7.5,
    title: 'Vietnam mansuh hukuman mati bagi 6 jenayah',
    para: 'Jumaat 20 Nov, Perhimpunan Kebangsaan lulus pindaan: hukuman mati bagi edar dadah dimansuh, tetapi kekal bagi menghasilkan dadah haram.',
    link: 'Malaysia mansuh hukuman mati mandatori sejak 4 Jul 2023. Edar dadah masih boleh dihukum mati (HRW)',
    src: 'VNEXPRESS, 20 NOV. MALAYSIA: THE STAR 3 JUL 2023, HRW',
  },
  {
    place: 'Indonesia',
    alt: 4300,
    hold: 8.2,
    seal: {lat: 3.9, lon: 108.3}, // Natuna Besar, on the edge of the South China Sea
    chips: [['China', 'CHINA']],
    title: 'Prabowo dan Xi bincang Laut China Selatan',
    para: 'Jumaat 20 Nov, mereka bincang rundingan kawasan pembangunan bersama, lapor Reuters. Xinhua tidak menyebut Laut China Selatan.',
    link: 'Tuntutan China bertindih dengan zon ekonomi eksklusif Malaysia. Kod Tatakelakuan ASEAN dan China belum siap, lapor Al Jazeera (16 Nov)',
    src: 'REUTERS VIA FMT, 20 NOV. AL JAZEERA, 16 NOV',
  },
];
const N = STOPS.length;

// ---------- timeline (story seconds) ----------
const OPEN_S = 2.4; // headline over the still globe
const MOVE_S = 2.5; // slow-camera rule: a 4x dive takes at least 2.4 s
const CARD_IN = 0.4;
type Timed = StopDef & {mv: number; land: number; at: number; end: number};
const TIMED: Timed[] = STOPS.reduce<Timed[]>((acc, s) => {
  const mv = acc.length ? acc[acc.length - 1].end : OPEN_S;
  const land = mv + MOVE_S;
  return [...acc, {...s, mv, land, at: land + (s.delay ?? CARD_IN), end: land + s.hold}];
}, []);

// ---------- seal placement ----------
const SEAL_SIZE = 200;
const SEAL_AT = {x: 330, y: 440};
const sealLL = (s: StopDef): [number, number] => {
  const e = emblem(s.place);
  return [s.seal?.lat ?? e.lat, s.seal?.lon ?? e.lon];
};
const aim = (s: StopDef): Pose => {
  const [la, lo] = sealLL(s);
  let c: Pose = {lat: la, lon: lo, alt: s.alt};
  for (let i = 0; i < 12; i++) {
    const p = projector({...c, tilt: 0, head: 0})(la, lo);
    const kmPx = (0.3 * c.alt) / 1080;
    c = {...c, lat: c.lat - ((p.y - SEAL_AT.y) * kmPx) / 111, lon: c.lon + ((p.x - SEAL_AT.x) * kmPx) / (111 * Math.cos(c.lat * (Math.PI / 180)))};
  }
  return c;
};
const AIM = TIMED.map(aim);
const LAST = TIMED[N - 1];
const CARD_AT = LAST.end + 0.2;
const CARD_S = 5.2;
const DUR = Math.round((CARD_AT + CARD_S + 0.3) * 20) / 20;

// ---------- look ----------
const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const X0 = 112;
const W0 = 790;
const life = (t: number, a: number, b: number, i = 0.4, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const rise = (k: number, px = 16): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});

const TextChip: React.FC<{label: string; k: number}> = ({label, k}) => (
  <div style={{padding: '6px 16px', borderRadius: 10, border: `2px solid ${AMBER}`, background: 'rgba(8,8,8,0.85)', fontFamily: MONO, fontWeight: 800, fontSize: 28, letterSpacing: 2, color: INK, opacity: k}}>{label}</div>
);

/** The real artifact in its own beat: a readable band (900 px) under the seal, gone before the card arrives. */
const ArtBand: React.FC<{src: string; t: number; a: number; b: number}> = ({src, t, a, b}) => {
  const k = life(t, a, b, 0.4, 0.3);
  if (k <= 0) return null;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(5,5,5,0) 0px, rgba(5,5,5,0) 480px, rgba(5,5,5,1) 560px, rgba(5,5,5,1) 1000px, rgba(5,5,5,1) 100%)', opacity: k}} />
      <div style={{position: 'absolute', left: 90, top: 600, width: 900, background: '#ECE8DA', padding: 10, boxSizing: 'border-box', opacity: k, boxShadow: '0 8px 20px rgba(0,0,0,0.6)', transform: `translateY(${(1 - k) * 14}px)`}}>
        <Img src={staticFile(src)} style={{width: '100%', display: 'block'}} />
      </div>
      <div style={{position: 'absolute', left: 90, top: 830, fontFamily: MONO, fontSize: 24, letterSpacing: 1, color: LBL, opacity: k}}>SIARAN MEDIA ICJ, 19 NOV 2026</div>
    </>
  );
};

const StopCard: React.FC<{s: Timed; i: number; t: number}> = ({s, i, t}) => {
  const k = life(t, s.at, s.end + 0.15, 0.35, 0.3);
  const art = s.art ? <ArtBand src={s.art} t={t} a={s.land + 0.3} b={s.at - 0.2} /> : null;
  if (k <= 0) return art;
  const kTitle = prog(t, s.at + 0.1, s.at + 0.5, ARRIVE);
  const kPara = prog(t, s.at + 0.35, s.at + 0.75, ARRIVE);
  const kLink = prog(t, s.at + 2.4, s.at + 2.9, ARRIVE);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(5,5,5,0) 0px, rgba(5,5,5,0) 530px, rgba(5,5,5,0.88) 620px, rgba(5,5,5,1) 1000px, rgba(5,5,5,1) 100%)', opacity: k}} />
      <div style={{position: 'absolute', left: X0, width: W0, top: 585, opacity: k}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, letterSpacing: 2, color: AMBER}}>
            {i + 1}/{N}
          </div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1, color: INK}}>{s.place}</div>
          <div style={{flex: 1}} />
          {s.textChip ? <TextChip label={s.textChip} k={k} /> : null}
          {(s.chips ?? []).map(([place, label]) => (
            <div key={place} style={{display: 'flex', alignItems: 'center', gap: 6}}>
              <EmblemChip src={emblem(place).file} size={72} k={k} />
              <div style={{fontFamily: MONO, fontSize: 28, color: LBL}}>{label}</div>
            </div>
          ))}
        </div>
        <div style={{marginTop: 16, fontFamily: SANS, fontWeight: 800, fontSize: 50, lineHeight: 1.06, letterSpacing: -0.8, color: C.ink, textWrap: 'balance', ...rise(kTitle)}}>{s.title}</div>
        <div style={{marginTop: 14, fontFamily: SANS, fontWeight: 600, fontSize: 32, lineHeight: 1.24, color: '#DAD8D0', ...rise(kPara, 10)}}>{s.para}</div>
        <div style={{display: 'flex', alignItems: 'flex-start', gap: 12, marginTop: 16, ...rise(kLink, 10)}}>
          <EmblemChip src={emblem('Malaysia').file} size={44} k={kLink} />
          <div>
            <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 2, color: AMBER}}>KAITAN MALAYSIA</div>
            <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, lineHeight: 1.2, color: AMBER, marginTop: 2}}>{s.link}</div>
          </div>
        </div>
        <div style={{marginTop: 12, fontFamily: MONO, fontSize: 22, letterSpacing: 1, color: LBL, opacity: kPara}}>SUMBER: {s.src}</div>
      </div>
    </>
  );
};

const Top: React.FC<OverlayProps> = ({t, cover}) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - cover}}>
    {TIMED.map((s, i) => (
      <StopCard key={i} s={s} i={i} t={t} />
    ))}
  </div>
);

// ---------- sign-off card (no question) ----------
const RECAP: [string, string][] = [
  ['MYANMAR', 'ICJ: genosid terhadap Rohingya'],
  ['VIETNAM', '6 jenayah tidak lagi dihukum mati'],
  ['INDONESIA', 'Prabowo dan Xi bincang Laut China Selatan'],
];
const SignCard: React.FC<{t: number; frame: number}> = ({t, frame}) => (
  <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
    <Head title="BERITA DUNIA" tag="20 NOV" t={t} frame={frame} />
    <Rule />
    <div style={{position: 'absolute', left: 64, right: 64, top: 220, fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: 1.08, opacity: prog(t, 0.2, 0.6, ARRIVE)}}>
      3 berita dunia, Jumaat 20 Nov.
    </div>
    {RECAP.map(([a, b], i) => (
      <Row key={a} y={340 + i * 110} k={prog(t, 0.6 + i * 0.3, 1.0 + i * 0.3, ARRIVE)} left={a}>
        {b}
      </Row>
    ))}
    <Stamp text="SELESAI" k={prog(t, 2.2, 2.65, STAMP)} size={80} rot={-6} style={{left: 200, top: 820}} />
  </div>
);

// ---------- map ----------
const P = (tex: string, box: [number, number, number, number]) => ({tex: `dunia20/${tex}.jpg`, box});
const PATCHES = [WORLD, {tex: 'asia.jpg', box: ASIA}, {tex: 'seasia.jpg', box: SEASIA}, P('myanmar', [92, 8, 102, 29]), P('vietnam', [102, 8, 112, 24]), P('scs', [104, -4, 122, 12])];
const WIDE = {lat: 16, lon: 100, alt: 9000, tilt: 0, head: 0};
const pose = (c: Pose, f = 1) => ({lat: c.lat, lon: c.lon, alt: c.alt * f, tilt: 0, head: 0});
const DRIFT = 0.97;
const CAM = TIMED.flatMap((s, i) => [{t: s.mv, ...(i ? pose(AIM[i - 1], DRIFT) : WIDE)}, {t: s.land, ...pose(AIM[i])}]);

export const dunia20: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  floor: true,
  kit: {style: 'stealth', seed: 203},
  label: {series: 'RADAR', topic: 'Dunia'},
  coverCard: {
    layout: 'C',
    kicker: '3 BERITA DUNIA, JUMAAT 20 NOV',
    big: [{w: 'ICJ: MYANMAR MESTI'}, {w: 'BENARKAN ROHINGYA', s: 'a'}, {w: 'PULANG', s: 'a'}],
    bigSize: 100,
    sub: '',
    hero: {kind: 'map', pose: {lat: 20, lon: 98, alt: 9000, tilt: 0, head: 0}},
  },
  dur: DUR,
  date: '20//NOV//2026',
  tag: 'BERITA DUNIA',
  headSize: 50,
  head: [
    [{w: '3 berita dunia, Jumaat 20 Nov:', s: 'a'}],
    [{w: 'ICJ putuskan Myanmar', s: 'b'}],
    [{w: 'lakukan genosid, dan 2 lagi.', s: 'b'}],
  ],
  brief: 'ICJ, Rohingya, hukuman mati Vietnam dan Laut China Selatan.',
  pill: 'FMT, VNEXPRESS, REUTERS',
  sources: ['icj-cij.org (19 Nov)', 'freemalaysiatoday.com (19 dan 20 Nov)', 'e.vnexpress.net (20 Nov)', 'hrw.org (11 Apr 2023)', 'aljazeera.com (16 dan 19 Nov)', 'thestar.com.my (3 Jul 2023, 8 Apr 2023)', 'bdnews24.com (Reuters, Jul 2026)'],
  barcode: ['PAKSI\\RADAR', '20.11.2026', '3 NEGARA'],
  patches: PATCHES,
  cam: [{t: 0, ...WIDE}, ...CAM, {t: LAST.end, ...pose(AIM[N - 1], DRIFT)}, {t: DUR, ...pose(AIM[N - 1], DRIFT * 0.98)}],
  fillAlt: [400, 26000],
  hl: {},
  seals: TIMED.map((s) => {
    const [lat, lon] = sealLL(s);
    return {place: s.place, from: s.land, to: s.end, size: SEAL_SIZE, lat, lon};
  }),
  badges: [],
  pins: [],
  front: Top, // above the text block: the card covers the headline once the first stop lands
  card: {
    from: CARD_AT,
    to: DUR + 2, // never exits: the sign-off holds sharp to the last frame
    credit: 'SUMBER: FMT, VNEXPRESS, REUTERS, AL JAZEERA (NOV 2026). HRW, THE STAR (2023). TANGKAPAN SKRIN ICJ-CIJ.ORG. LAMBANG: WIKIMEDIA COMMONS. PETA: AWS TERRAIN TILES',
    Body: SignCard,
  },
  cues: [
    ...TIMED.flatMap((s) => [
      {at: s.mv + 0.05, sfx: 'whoosh', vol: 0.3},
      {at: s.land + 0.1, sfx: 'ping', vol: 0.28},
      {at: s.at + 0.1, sfx: 'type', vol: 0.22},
    ]),
    {at: TIMED[0].land + 0.35, sfx: 'stamp', vol: 0.4}, // hero SFX: the ICJ page lands
    ...cardCues(CARD_AT, CARD_AT + CARD_S).filter((c) => c.sfx !== 'impact' && c.at < DUR - 0.2),
    {at: CARD_AT + 2.2, sfx: 'impact', vol: 0.5},
  ],
};

export const RadarDunia20 = makeRadar(dunia20);
