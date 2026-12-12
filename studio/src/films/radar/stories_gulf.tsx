// RADAR DUNIA, 15 Nov 2026: Iran's IRGC claims six drones hit a US radar at Al-Rifaa (Riffa) helicopter base, Bahrain (a CLAIM:
// no US or Bahraini confirmation of the target); Bahrain says it intercepted several Iranian attacks. Separately the Saudi-led
// coalition says it destroyed two Houthi ballistic missiles fired at Riyadh (no casualties reported). Malaysia link: Wisma Putra's
// written Dewan Rakyat answer, posted the night of 12 Nov and reported by BH 13 Nov 9.46 am (BEFORE these attacks, about Saudi
// not Bahrain): contingency plan activated at all missions, 2,334 Malaysians registered in Saudi, e-Konsular and MyWorldAlert,
// after-hours duty officer +603 8887 4570 (kln.gov.my). No Wisma Putra statement on Bahrain found: never implied.
// Look v2, stage tall, calm intro, cover C, mission (normal tone) on Riffa, summary: known. Kit: tactical.
// Beat 1 sits on one wide Gulf view then a dive that lands on Riffa; both tracks are dashed ILUSTRASI arcs. Hero (beat 2): the
// consular card, 2,334 dots fill while the number rolls. Claim table: research/radar_gulf_claims.md.
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {BahrainChip, CARD_AT, ConsularCard, LineText, Track, Verdict} from './gulf/Scenes';

type LL = [number, number];
const RIFFA: LL = [26.1315, 50.5503]; // Nominatim place=city, Riffa, Bahrain (the IRGC named the Al-Rifaa helicopter base: the town, not the base)
const RIYADH: LL = [24.7136, 46.6753];
const IRAN_FROM: LL = [29.6, 52.4]; // illustrative start: inside southern Iran, not a launch site
const YEMEN_FROM: LL = [16.94, 43.76]; // Saada area: label only YAMAN, illustrative

const A = {lat: 23.9, lon: 50.8, alt: 9800, tilt: 0, head: 0}; // wide Gulf under the first seals: Iran start y 430, Riffa y 560, both above the line band (y 738)
const B = {lat: 18.8, lon: 48.7, alt: 9600, tilt: 0, head: 0}; // Riyadh y 420, Saada y 710, Riffa y 370: all above the line band; the move lands here

// Length: RADAR max 30 s with the 0.3 s cover (lengthRule); reading time = words/3 + 0.6 per beat.
const DIVE_FROM = 2.8; // Iran and Bahrain seals 0.15 to 2.75 on the still wide view
const LAND = DIVE_FROM + 2.5;
const L1: [number, number] = [0.9, 5.2]; // 12 words: 4.6 s
const L2: [number, number] = [6.0, 10.4]; // 11 words: 4.3 s
const B2_FROM = 10.4;
const B2_S = 10.2; // 26 words to read in the card (labels, numbers and the phone line not counted): 9.3 s
const SUM_FROM = B2_FROM + B2_S;

const ASK = 'Bila Wisma Putra patut kemas kini nasihat perjalanan ke Bahrain?'; // draft: user approves before final render
const KNOWN: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  // one known row: Riyadh is already line 2, and the beat must hold its reading time inside 30 s
  known: [{text: 'Pelan kontingensi aktif di semua kedutaan Malaysia.', src: 'WISMA PUTRA, DEWAN RAKYAT 12 NOV'}],
  unknown: ['Kenyataan khusus Wisma Putra tentang Bahrain.'],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...(KNOWN.kind === 'known' ? [...KNOWN.known.map((k) => k.text), ...KNOWN.unknown] : []), ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(KNOWN, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10; // reading time, 3 words a second
const DUR = Math.round((SUM_TO + 0.15) * 20) / 20;

const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));

const Overlay: React.FC<OverlayProps> = ({t, proj, cover}) => {
  const cardK = life(t, B2_FROM, SUM_FROM, 0.4, 0.35);
  const bah = proj(RIFFA[0], RIFFA[1]);
  const riy = proj(RIYADH[0], RIYADH[1]);
  const t1 = life(t, 1.2, 6.0, 0.3, 0.4);
  const t2 = life(t, 6.2, B2_FROM + 0.2, 0.3, 0.4);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - cover}}>
      <LineText top={738} kicker="DAKWAAN IRAN, BELUM DISAHKAN" k={life(t, L1[0], L1[1])}>
        Iran dakwa <span style={{color: '#FFB000'}}>6 dron</span> kena radar AS di Al-Rifaa. Bahrain kata serangan dipintas.
      </LineText>
      <LineText top={738} kicker="PAKATAN PIMPINAN SAUDI, 15 NOV" k={life(t, L2[0], L2[1])}>
        Di Riyadh, Saudi kata <span style={{color: '#FFB000'}}>2 peluru berpandu</span> Houthi dimusnahkan. Tiada kecederaan.
      </LineText>
      <Track proj={proj} a={IRAN_FROM} b={RIFFA} draw={prog(t, 1.2, 2.7, ARRIVE)} k={t1} />
      <Verdict x={bah.x - 90} y={bah.y + 112} text="DIPINTAS" who="KATA BAHRAIN" k={prog(t, 2.9, 3.2, ARRIVE) * (1 - prog(t, 5.5, 5.9, LEAVE))} />
      <BahrainChip x={bah.x - 120} y={bah.y - 82} k={life(t, 0.3, 5.9, 0.4, 0.4)} size={76} /> {/* above the pin: beside it, it covered the last letter of the label */}
      <Track proj={proj} a={YEMEN_FROM} b={RIYADH} draw={prog(t, 6.4, 7.9, ARRIVE)} k={t2} startLabel="YAMAN" />
      <Verdict x={riy.x + 190} y={riy.y - 6} text="DIMUSNAHKAN" who="KATA PAKATAN SAUDI" k={prog(t, 8.1, 8.4, ARRIVE) * (1 - prog(t, B2_FROM - 0.4, B2_FROM, LEAVE))} rot={-6} />
      {cardK > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: cardK}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1120, background: 'rgba(5,5,5,0.84)'}} />
          <ConsularCard s={t - B2_FROM} />
        </div>
      ) : null}
    </div>
  );
};

export const gulf: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  floor: true,
  kit: {style: 'tactical', seed: 155},
  label: {series: 'RADAR', topic: 'Dunia'},
  coverCard: {
    layout: 'C',
    kicker: 'DUNIA, 15 NOV',
    big: [{w: 'BAHRAIN,', s: 'a'}, {w: 'RIYADH', s: 'a'}, {w: 'DISASAR', s: 'b'}],
    bigSize: 118, // two lines: the auto fit set one 69 px line
    sub: 'Ada keluarga di Teluk? Ini kata Wisma Putra.',
    hero: {kind: 'map', pose: {lat: 24.9, lon: 49.6, alt: 4400, tilt: 0, head: 0}, hl: {}, marks: [
      {lat: RIFFA[0], lon: RIFFA[1], label: 'Al-Rifaa', sub: 'BAHRAIN', side: 'right'},
      {lat: RIYADH[0], lon: RIYADH[1], label: 'Riyadh', sub: 'ARAB SAUDI', side: 'left'},
    ]},
  },
  dur: DUR,
  date: '15//NOV//2026',
  tag: 'DUNIA, KAITAN MALAYSIA',
  headSize: 42,
  head: [
    [{w: 'Iran dakwa serang', s: 'a'}, {w: 'pangkalan AS di Bahrain,', s: 'b'}],
    [{w: 'Riyadh pula disasar', s: 'b'}],
    [{w: 'peluru berpandu Houthi.', s: 'b'}],
  ],
  brief: 'Bahrain kata serangan dipintas, dan Saudi kata 2 peluru berpandu dimusnahkan, Ahad, 15 November.',
  pill: 'DUNIA',
  sources: ['bharian.com.my (13 Nov, 9.46 pg)', 'kln.gov.my (talian kecemasan)', 'cnbc.com (Reuters, 15 Nov)', 'aljazeera.com (15 Nov)'],
  barcode: ['PAKSI\\RADAR', '15.11.2026', 'TELUK'],
  patches: [WORLD, {tex: 'mideast.jpg', box: [34, 10, 60, 34]}],
  hl: {},
  mission: {tone: 'full', target: RIYADH, land: LAND, place: 'RIYADH', region: 'ARAB SAUDI', time: 'AHAD 15 NOV'}, // the move lands on the Riyadh view, and line 2 is Riyadh
  cam: [
    {t: 0, ...A},
    {t: DIVE_FROM, ...A},
    {t: LAND, ...B},
    {t: 10.3, ...B},
    {t: SUM_FROM, ...B, lon: 48.8, lat: 24.9, alt: 8700, head: 5},
    {t: DUR, ...B, lon: 49.2, lat: 24.7, alt: 9000, head: 8},
  ],
  seals: [
    {place: 'Iran', from: 0.15, to: 2.75, lat: 33.5, lon: 54.5, size: 150}, // ring over Iran itself: the 'fill' emblem ignores lat/lon and covered the Al-Rifaa pin
    {place: 'Arab Saudi', from: 7.6, to: 10.3, lat: 22.0, lon: 51.0, size: 150},
    {place: 'Yaman', from: 7.6, to: 10.3, lat: 16.5, lon: 49.5, size: 120},
  ],
  badges: [],
  pins: [
    {lat: RIFFA[0], lon: RIFFA[1], from: 1.0, to: 5.9, label: 'Al-Rifaa', sub: 'BAHRAIN', tone: 'amber', side: 'left'},
    {lat: RIYADH[0], lon: RIYADH[1], from: 5.8, to: B2_FROM, label: 'Riyadh', sub: 'ARAB SAUDI', tone: 'amber', side: 'left'},
  ],
  locator: undefined,
  overlay: Overlay,
  summary: {
    beats: [{...KNOWN, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: BERITA HARIAN (13 NOV, 9.46 PG), KLN.GOV.MY (TALIAN KECEMASAN), REUTERS VIA CNBC (15 NOV), AL JAZEERA (15 NOV). TRACK DAN LAKARAN PERISTIWA: ILUSTRASI. LAMBANG DAN BENDERA: WIKIMEDIA COMMONS. IMEJ: SENTINEL-2 CLOUDLESS (EOX), CC BY 4.0',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: 1.2, sfx: 'scan', vol: 0.24},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.34},
    {at: 2.9, sfx: 'stamp', vol: 0.4},
    {at: 6.4, sfx: 'scan', vol: 0.24},
    {at: 8.1, sfx: 'stamp', vol: 0.4},
    {at: B2_FROM, sfx: 'cut', vol: 0.28},
    ...Array.from({length: 8}, (_, i) => ({at: B2_FROM + CARD_AT.count[0] + i * 0.25, sfx: 'tick', vol: 0.16})),
    {at: B2_FROM + CARD_AT.stamp, sfx: 'stamp', vol: 0.42},
    {at: B2_FROM + CARD_AT.help, sfx: 'ping', vol: 0.26},
  ],
};

export const RadarGulf = makeRadar(gulf);
