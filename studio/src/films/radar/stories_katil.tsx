// RADAR, 14 Nov 2026: a foreigner hid under a bed during a JIM Selangor operation on Friday 13 Nov and was caught anyway
// (Kosmo, 14 Nov, 4.50 pm: "taktik ... bersembunyi di bawah katil gagal apabila dia dicekup", so the screen says "dicekup"; the clip is on JIM Selangor's
// official TikTok, video 7707854699155836181, which needs a login, so the frame used here is the one Kosmo printed).
// JIM Selangor's own statement (the TikTok caption, read word for word in Kosmo's embed; Media Selangor 14 Nov, 5.30 pm, cites
// the Facebook copy): 13 Nov, from 11 am, 18 officers, Ops Sapu, Ops Selera and Ops Kutip; 38 people checked, 34 foreigners
// detained, one witness summons, one employer had action taken. Ampang (food premises and business areas): 10 detained,
// 8 Myanmar, 1 Indonesia, 1 India. Hulu Langat: 1 Polish national. Kampung Baru Subang: a joint operation with JAIS, PDRM and
// MBSA; JIM says it found no immigration offence among those checked at the surau there (that part stays in the caption, in
// JIM's words only: religion, official statements only, and no JAIS statement was found).
// The statement itemises 10 + 1 = 11 of the 34. The other 23 have no place or nationality in it: shown as "tak diperinci",
// labelled as PAKSI's subtraction. The statement does not say where the bed was, so no pin claims it.
// Law (general, not this case's charge): Immigration Act 1959/63 s.55B(1), AGC reprint as at 1 Jan 2006, unchanged by the
// 2026 amending Act A1790: employing a person without a valid Pass, fine RM10,000 to RM50,000 or up to 12 months' jail or
// both, for each such employee. Facts and claim table: research/radar_katil_facts.md.
// Only Kosmo and Media Selangor carried the operation by the evening of 14 Nov (cross-check agent, 15 queries).
// Open: whole Selangor with the orbit seal, one dive to the three operation areas (mission calm: an area, not one address).
// Hero: the real frame, opened as a slit at the bed's edge, push-in to the legs. Then the tally, one flag cell per person.
// Summary: known. Cover B (the post before was A). Kit: tactical (an enforcement raid).
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {orbit} from './mission/orbit';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {X0, kick, rise, said} from './hpg/Targets';
import {BedPhoto, PHOTO_AT, PHOTO_W, TALLY, TALLY_AT, Tally} from './katil/Scenes';
import DIVE from './katil/dive.json';

type LL = [number, number];
// OSM / Nominatim, 14 Nov 2026. The statement names areas ("sekitar"), not addresses: pins mark the area, never a premises.
const SUBANG: LL = [3.1382, 101.5362]; // Kampung Baru Subang, Shah Alam (hamlet node)
const AMPANG: LL = [3.1503, 101.7602]; // Ampang (LRT station node, the town centre)
const LANGAT: LL = [3.1138, 101.816]; // Batu 14 Hulu Langat, the district's namesake town
const AIM: LL = [3.135, 101.676]; // midway: all three areas in frame
const OPEN = stateView('Selangor');
// head 20: the three areas sit on one east-west line; turned, their labels stack at three heights instead of colliding
const LANDED = {lat: AIM[0], lon: AIM[1], alt: 150, tilt: 0, head: 20};

// Length: RADAR max 30 s with the 0.3 s cover (lengthRule); every beat is cut to its reading time at 3 words a second.
const DIVE_FROM = 2.8; // seal 0.15 to 2.75 on the still whole-Selangor view (calm intro)
const LAND = DIVE_FROM + 2.45; // 842.5 km to 150 km is 5.6x: 0.75 · ln = 1.3 s, and no dive under 2.4 s (2.8 + 2.4 lands a float hair short)
const PHOTO_FROM = LAND + 2.3; // the mission title keeps y 900 to 1060 until then; the three pins hold on a still map
const PHOTO_S = 4.2; // line 5 words, two tags 3, the location note 3
const TALLY_FROM = PHOTO_FROM + PHOTO_S;
const TALLY_S = 7.3; // 22 words: the count line 4, Ampang 2 + 6, Hulu Langat 3 + 2, the rest 5 (the source line is attribution)
const SUM_FROM = TALLY_FROM + TALLY_S;

const ASK = 'Siapa lagi patut dikenakan tindakan?';
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: 'Seorang majikan turut dikenakan tindakan.', src: 'KENYATAAN JIM SELANGOR, 13 NOV'},
    // "boleh": liable on conviction; the jail alternative (up to 12 months, or both) is in the caption. The source tag says it is the general law.
    {text: 'Undang-undang am: majikan boleh didenda RM10,000 hingga RM50,000 bagi setiap pekerja tanpa pas sah.', src: 'AKTA IMIGRESEN 1959/63, SEKSYEN 55B(1)'},
  ],
  unknown: ['Jenis tindakan terhadap majikan itu.'], // JIM says only "dikenakan tindakan"; the 23 are already on the tally (no echo)
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...STATUS.known.map((k) => k.text), ...STATUS.unknown, ASK);
const ASK_HOLD = 0.1;
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10 + ASK_HOLD;
const DUR = Math.round((SUM_TO + 0.15) * 20) / 20;
const PATCHES = divePatches(DIVE as DiveSpec);

const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));

// ---------- scene 1: the real frame ----------
const KICK_Y = 412;
const LINE_Y = 450;
const PHOTO_Y = 520; // to y 1056, inside the free band of stage 'tall'
const PhotoScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, PHOTO_FROM, TALLY_FROM);
  if (k <= 0) return null;
  const s = t - PHOTO_FROM;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: KICK_Y, ...kick, opacity: prog(s, 0, 0.3, ARRIVE)}}>VIDEO JIM SELANGOR, VIA KOSMO</div>
      <div style={{position: 'absolute', left: X0, top: LINE_Y, width: PHOTO_W, ...said(46), ...rise(prog(s, 0.35, 0.7, ARRIVE))}}>
        Kosmo lapor, dia <span style={{color: AMBER}}>tetap dicekup.</span>
      </div>
      <BedPhoto top={PHOTO_Y} s={s} />
    </div>
  );
};

// ---------- scene 2: the tally ----------
const TallyScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, TALLY_FROM + 0.05, SUM_FROM);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Tally s={t - TALLY_FROM} />
    </div>
  );
};

const Top: React.FC<OverlayProps> = ({t}) => (
  <>
    {/* one scrim across both scenes: per-scene scrims dip between scenes and the map flashes */}
    <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.82)', opacity: life(t, PHOTO_FROM, SUM_FROM, 0.4, 0.35)}} />
    <PhotoScene t={t} />
    <TallyScene t={t} />
  </>
);

const lit = (t: number) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.0, LEAVE));
// the camera tips over behind the photo and keeps turning under the tally (no static frame)
const TIP = orbit(LANDED, PHOTO_FROM, TALLY_FROM, -12, 36);
const ROUND = orbit(TIP[TIP.length - 1], TALLY_FROM, SUM_FROM, 26, 42);
const ROUND_END = ROUND[ROUND.length - 1];
const PIN_TO = PHOTO_FROM - 0.05;

export const katil: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'tactical', seed: 149},
  label: {series: 'RADAR', topic: 'WargaAsing'},
  coverCard: {
    layout: 'B',
    kicker: 'VIDEO OPERASI JIM SELANGOR, 13 NOV', // the bed is in the video (Kosmo), not in JIM's written statement
    big: [{w: 'MENYOROK BAWAH KATIL,', s: 'b'}, {w: 'TETAP KANTOI', s: 'a'}],
    bigSize: 104,
    sub: `${TALLY.held} warga asing ditahan. Seorang majikan pun kena tindakan.`,
    hero: {kind: 'image', src: 'radar/katil/cover_bed.jpg', w: 860, top: 830}, // ends y 1390, above the series tag (top 1400)
  },
  dur: DUR,
  date: '14//NOV//2026',
  tag: 'TERKINI',
  headSize: 52,
  head: [
    [{w: 'Menyorok bawah katil', s: 'a'}],
    [{w: 'masa operasi Imigresen,', s: 'b'}],
    [{w: 'warga asing ini tetap kantoi.', s: 'b'}],
  ],
  brief: `${TALLY.held} warga asing ditahan atas pelbagai kesalahan imigresen pada 13 November, kata Imigresen Selangor.`, // JIM's own phrase: detained, nobody charged yet
  pill: 'IMIGRESEN',
  sources: ['kosmo.com.my (14 Nov, 4.50 ptg)', 'mediaselangor.com (14 Nov, 5.30 ptg)', 'TikTok rasmi JIM Selangor (13 Nov)'],
  barcode: ['PAKSI\\RADAR', '14.11.2026', 'SELANGOR'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, lit),
  mission: {tone: 'calm', target: AIM, land: LAND, area: 'SELANGOR', place: 'TIGA KAWASAN OPERASI', region: 'SELANGOR', time: '13 NOV, MULA 11 PAGI'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: PHOTO_FROM, ...LANDED},
    ...TIP,
    ...ROUND,
    {...ROUND_END, t: DUR, head: (ROUND_END.head ?? 0) + 14, alt: ROUND_END.alt * 1.08},
  ],
  seals: [{place: 'Selangor', from: 0.15, to: 2.75, style: 'orbit', tag: 'OPERASI IMIGRESEN, 13 NOV'}],
  badges: [],
  pins: [
    {lat: SUBANG[0], lon: SUBANG[1], from: LAND - 0.3, to: PIN_TO, label: 'Kampung Baru Subang', sub: 'TIADA KESALAHAN IMIGRESEN', tone: 'ink', side: 'right'},
    {lat: AMPANG[0], lon: AMPANG[1], from: LAND - 0.2, to: PIN_TO, label: 'Ampang', sub: `${TALLY.ampang} DITAHAN`, tone: 'amber', side: 'right'},
    {lat: LANGAT[0], lon: LANGAT[1], from: LAND - 0.1, to: PIN_TO, label: 'Hulu Langat', sub: `${TALLY.langat} DITAHAN`, tone: 'amber', side: 'left'},
  ],
  locator: {
    ladder: [
      {name: 'SELANGOR', at: 0.3},
      {name: 'LEMBAH KLANG', at: DIVE_FROM + 1.3},
    ],
    anchors: [],
    // no target box: one wide enough for the three areas crossed the date and the series chip, and its centre is in Kuala Lumpur
    until: PHOTO_FROM,
  },
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: KENYATAAN JIM SELANGOR (13 NOV), KOSMO, MEDIA SELANGOR (14 NOV). FOTO: VIDEO TIKTOK JIM SELANGOR, VIA KOSMO. AKTA IMIGRESEN 1959/63, SEKSYEN 55B(1), TEKS JABATAN PEGUAM NEGARA. LAMBANG DAN BENDERA: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.34},
    {at: LAND - 0.3, sfx: 'ping', vol: 0.26},
    {at: PHOTO_FROM + PHOTO_AT.open, sfx: 'cut', vol: 0.3},
    {at: PHOTO_FROM + PHOTO_AT.push, sfx: 'whoosh', vol: 0.18},
    {at: PHOTO_FROM + PHOTO_AT.legs, sfx: 'impact', vol: 0.24},
    {at: TALLY_FROM + TALLY_AT.line, sfx: 'cut', vol: 0.26},
    ...Array.from({length: TALLY.myanmar}, (_, i) => ({at: TALLY_FROM + TALLY_AT.cells + i * 0.1, sfx: 'tick', vol: 0.16})),
    {at: TALLY_FROM + TALLY_AT.indonesia, sfx: 'tick', vol: 0.2},
    {at: TALLY_FROM + TALLY_AT.india, sfx: 'tick', vol: 0.2},
    {at: TALLY_FROM + TALLY_AT.poland, sfx: 'impact', vol: 0.22},
    {at: TALLY_FROM + TALLY_AT.restCells, sfx: 'type', vol: 0.2},
  ],
};

export const RadarKatil = makeRadar(katil);
