// RADAR, 11 Nov 2026: MINDEF will speed up setting up the ATM Cyber Force, the fourth branch after land, sea and air, first
// planned to launch in 2030; a nucleus team is already drafting its structure; no new date given; details withheld for security.
// Defence Minister Mohamed Khaled Nordin at a press conference in Kuala Lumpur, Wed 11 Nov, after pinning the honorary Brigadier
// General rank on Perlis MB Abu Bakar Hamzah (Bernama BM 2.31 ptg, EN 4.18 ptg; RTM 3.02 ptg; Utusan). Context: NACSA raised the
// national cyber threat level from Low to Medium on 4 Nov (Bernama, MKN statement). Facts: research/radar_siber_facts.md.
// Open: whole KL with the orbit seal, dive to Wisma Pertahanan (Mindef HQ, Kementah; OSM), mission full + slow orbit. Then
// Khaled's own words (Harian Metro video, word-timed subs), then the force's dossier with the DIPERCEPAT stamp (hero), then
// known/unknown. Cover A (the post before was C). Kit: tactical (defence).
import React from 'react';
import {OffthreadVideo, Sequence, staticFile} from 'remotion';
import {FPS} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {orbit} from './mission/orbit';
import {Dossier, DossierProps, dossierCues} from './mission/Dossier';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './mindef/dive.json';

type LL = [number, number];
const MINDEF: LL = [3.1753, 101.7253]; // Wisma Pertahanan, Jalan Hulubalang, Kementah (OSM / Nominatim)
const OPEN = stateView('Kuala Lumpur');
const LANDED = {lat: MINDEF[0], lon: MINDEF[1], alt: 7, tilt: 0, head: 0}; // 2.4 m patch ≤ 1.5 px from about 5.7 km up

const DIVE_FROM = 2.85; // seal 0.15 to 2.75 on the still whole-KL view (calm intro)
const LAND = DIVE_FROM + 2.5; // 139 km to 7 km: 0.75 · ln(20) = 2.2 s, slow-camera floor 2.4 s
const CLIP_AT = LAND + 2.35; // after the landing title card (y 900+, up to land + 2.3); the pin has been up 2.6 s
const CLIP_LEN = 7.5; // public/radar/siber/khaled.mp4
const DOS_FROM = CLIP_AT + CLIP_LEN + 0.1;
const DOS_S = 5.2; // title + 3 rows (9 words) + stamp; dossierMinS(3, stamp) = 4.07
const SUM_FROM = DOS_FROM + DOS_S + 0.1;

const ASK = 'Bila patut Pasukan Siber ATM mula beroperasi?';
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [{text: 'Tahap ancaman siber negara naik ke Sederhana.', src: 'NACSA, 4 NOV'}],
  unknown: ['Tarikh baharu pasukan ini beroperasi.'],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...STATUS.known.map((k) => k.text), ...STATUS.unknown, ASK);
const ASK_HOLD = 1.0; // the question stays ≥ 6 s after it finishes typing (reading-time rule)
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10 + ASK_HOLD;
const DUR = Math.round((SUM_TO + 0.4) * 20) / 20;
const PATCHES = divePatches(DIVE as DiveSpec);

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));

// ---------- Khaled's own words: Harian Metro's video of the press conference, word-timed (Whisper on the cut file) ----------
type W = [string, number, boolean?];
// The word before "akan" reads as Jadi, So or sebab on three Whisper passes, so it is left out of the subtitle (the audio keeps it).
const SUBS: W[][] = [
  [['Kita', 0.32], ['ada', 0.6], ['darat,', 0.88, true]],
  [['laut', 2.7, true], ['dan', 2.86], ['udara.', 3.24, true]],
  [['Akan', 4.3], ['ada', 4.5], ['satu', 4.78, true], ['lagi,', 4.96, true]],
  [['Force', 5.85, true], ['Cyber.', 6.4, true]],
];
const Subs: React.FC<{lines: W[][]; ct: number}> = ({lines, ct}) => {
  const line = lines.filter((l) => ct >= l[0][1] - 0.08).pop();
  if (!line) return null;
  return (
    <>
      {line.map(([w, at, hl], i) => (
        <span key={w + at} style={{opacity: ct >= at - 0.05 ? 1 : 0.55, color: hl && ct >= at - 0.05 ? AMBER : INK}}>
          {w}
          {i < line.length - 1 ? ' ' : ''}
        </span>
      ))}
    </>
  );
};
const CARD_Y = 536;
const CARD_H = 460;
const Clip: React.FC<{t: number}> = ({t}) => {
  const k = life(t, CLIP_AT, CLIP_AT + CLIP_LEN, 0.25, 0.25);
  if (k <= 0) return null;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.86)', opacity: k}} />
      <div style={{position: 'absolute', left: 112, top: CARD_Y - 92, width: 818, opacity: k}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.1, color: INK}}>
          Apa itu <span style={{color: AMBER}}>Pasukan Siber</span> ATM?
        </div>
        <div style={{marginTop: 6, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: LBL}}>SIDANG MEDIA, 11 NOV. VIDEO: HARIAN METRO</div>
      </div>
      <div style={{position: 'absolute', left: 112, top: CARD_Y, width: 818, height: CARD_H, opacity: k, overflow: 'hidden', background: '#000', outline: `3px solid ${INK}`}}>
        <Sequence from={Math.round(CLIP_AT * FPS)} durationInFrames={Math.round(CLIP_LEN * FPS)} layout="none">
          {/* slow push-in on Khaled over the whole clip, so the one take never sits still */}
          <OffthreadVideo src={staticFile('radar/siber/khaled.mp4')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.2 + 0.18 * prog(t, CLIP_AT, CLIP_AT + CLIP_LEN)})`, transformOrigin: '50% 30%'}} />
        </Sequence>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, padding: '60px 24px 18px', background: 'linear-gradient(180deg, rgba(5,5,5,0), rgba(5,5,5,0.94) 45%)', fontFamily: SANS, fontWeight: 800, fontSize: 52, lineHeight: 1.12, letterSpacing: -0.5}}>
          <Subs lines={SUBS} ct={t - CLIP_AT} />
        </div>
        <div style={{position: 'absolute', left: 12, top: 10, background: AMBER, padding: '2px 8px', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: '#050505'}}>MOHAMED KHALED NORDIN, MENTERI PERTAHANAN</div>
      </div>
    </>
  );
};

// ---------- hero: the force's file, stamped DIPERCEPAT ----------
const FILE: Omit<DossierProps, 't' | 'from' | 'to'> = {
  kind: 'PASUKAN',
  title: 'PASUKAN SIBER ATM',
  img: {src: 'radar/siber/khaled_presser.jpg', credit: 'VIDEO: HARIAN METRO', crop: [0.5, 0.4]},
  rows: [
    {k: 'CABANG', v: 'Keempat dalam ATM', src: 'KHALED NORDIN, 11 NOV'},
    {k: 'SASARAN ASAL', v: '2030', src: 'BERNAMA, 11 NOV'},
    {k: 'SEKARANG', v: 'Pasukan nukleus sudah wujud', src: 'BERNAMA, 11 NOV'}, // drafts the structure; a longer value ran off the card
  ],
  stamp: 'DIPERCEPAT',
};

const Over: React.FC<OverlayProps> = ({t}) => <Dossier {...FILE} t={t} from={DOS_FROM} to={DOS_FROM + DOS_S} />;
const Top: React.FC<OverlayProps> = ({t}) => <Clip t={t} />;

const klLit = (t: number) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.0, LEAVE));
const HOLD_TO = CLIP_AT; // still under the pin and lock-on, then a slow orbit round the HQ under the clip and the file
const ORBIT = orbit(LANDED, HOLD_TO, SUM_FROM, 36, 30);
const ORBIT_END = ORBIT[ORBIT.length - 1];

export const siber: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'tactical', seed: 135},
  label: {series: 'RADAR', topic: 'Siber'},
  coverCard: {
    layout: 'A',
    kicker: 'MENTERI PERTAHANAN, 11 NOV',
    big: [{w: 'PASUKAN SIBER', s: 'b'}, {w: 'DIPERCEPAT', s: 'a'}],
    bigSize: 128,
    sub: 'Cabang keempat ATM. Asalnya sasaran 2030.',
    hero: {kind: 'image', src: 'radar/siber/cover_presser.jpg', w: 1080, top: 520}, // under the series tag, faces above the words at 1040
  },
  dur: DUR,
  date: '11//NOV//2026',
  tag: 'TERKINI',
  headSize: 52,
  head: [
    [{w: 'Mindef percepat penubuhan', s: 'b'}],
    [{w: 'Pasukan Siber ATM,', s: 'a'}],
    [{w: 'asalnya sasaran 2030.', s: 'b'}],
  ],
  brief: 'Cabang keempat ATM, kata Menteri Pertahanan Khaled Nordin.',
  pill: 'MINDEF',
  sources: ['bernama.com (11 Nov, 2.31 ptg)', 'berita.rtm.gov.my (11 Nov, 3.02 ptg)', 'utusan.com.my (11 Nov)', 'youtu.be/M0LktVX-Pn8 (Harian Metro)', 'bernama.com (NACSA, 4 Nov)'],
  barcode: ['PAKSI\\RADAR', '11.11.2026', 'KEMENTAH, KUALA LUMPUR'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, klLit),
  mission: {tone: 'full', target: MINDEF, land: LAND, place: 'KEMENTERIAN PERTAHANAN', region: 'KUALA LUMPUR', time: 'RABU 11 NOV'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: HOLD_TO, ...LANDED},
    ...ORBIT,
    {...ORBIT_END, t: DUR, alt: ORBIT_END.alt * 1.12},
  ],
  seals: [{place: 'Kuala Lumpur', from: 0.15, to: 2.75, style: 'orbit', tag: 'IBU PEJABAT MINDEF'}],
  badges: [],
  pins: [{lat: MINDEF[0], lon: MINDEF[1], from: LAND - 0.3, to: CLIP_AT - 0.05, label: 'Wisma Pertahanan', sub: 'IBU PEJABAT MINDEF', tone: 'amber', side: 'right'}],
  locator: {
    ladder: [
      {name: 'KUALA LUMPUR', at: 0.3},
      {name: 'KEMENTAH', at: DIVE_FROM + 1.4},
    ],
    anchors: [],
    box: {at: MINDEF, km: 1.5, from: 0.4, to: LAND + 0.4},
    until: LAND + 0.6,
  },
  overlay: Over,
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: BERNAMA, RTM, UTUSAN (11 NOV). VIDEO: HARIAN METRO. TAHAP ANCAMAN: NACSA MELALUI MKN, BERNAMA (4 NOV). LAMBANG: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.34},
    {at: LAND - 0.3, sfx: 'ping', vol: 0.26},
    {at: CLIP_AT, sfx: 'cut', vol: 0.26},
    {at: DOS_FROM, sfx: 'cut', vol: 0.26},
    ...dossierCues({from: DOS_FROM, rows: FILE.rows, stamp: FILE.stamp}),
  ],
};

export const RadarSiber = makeRadar(siber);
