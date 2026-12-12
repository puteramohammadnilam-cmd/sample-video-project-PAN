import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Cue, SilentLine, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {PaksiLockup} from '../../components/PaksiLogo';
import {Grain} from '../../components/fx';
import {BRAND, C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CLOSING, HOOK, RECAP} from './copy';
import {DROP_S, RISE_S, Room, RoomView, TURN_S, hero} from './Room';
import {SCREENS} from './screens';

// FOKUS POLITIK, Sabtu 14 Nov 2026: eight political stories of the last 24 hours in one room, sorted by one rule:
// BERLAKU (it happened) or CAKAP (somebody said it). Claims: research/politik_2026-11-14/ (a_melaka, b_najib, c_others,
// d_malay_originals). Hero device: 3D diorama, the octagon room of live screens in one take (none like it in the last 5).
// Dropped from the user's list: Hannah Yeoh on a ministry for seniors (no report dated 12 to 14 Nov found). The Sarawak
// item is two screens (Abang Johari on fares, DAP's Gen Z candidate): two separate reports. Royal institution (screen 5):
// reported speech only, in Sinar Harian's headline wording. Closing question and posting on polling day with both campaign-eve items: the user's picks, 14 Nov. Kit: tactical 145.

const NoViz: React.FC<{id: string}> = () => null;
const COVER_S = 0.5;

const SUMMARY = [
  'Melaka mengundi hari ini: 28 kerusi, 79 calon, 240 pusat mengundi, 675,166 pengundi biasa. Tinjauan Ilham Centre: BN dan PN mendahului di 24 kerusi.',
  'Anwar ajak pengundi Melaka tolak penunggang agama dan perasuah, dalam hantaran Facebook sebagai Pengerusi PH.',
  'Najib berada di luar rumah selama 8 jam pada Jumaat, 10.25 pagi hingga 6.25 petang: Hospital Kuala Lumpur dan Penjara Kajang. Jabatan Penjara kata ikut SOP.',
  'Ong Kian Ming tanya DAP, apa sebenarnya masalah dengan tahanan rumah Najib.',
  'Hishammuddin: politik ada batasnya, jangan sampai perlekeh institusi diraja.',
  'Abang Johari: diskaun tambang khas untuk pengundi boleh ditafsir sebagai insentif.',
  'DAP Sarawak harap dapat letak seorang calon Gen Z, lahir selepas tahun 2000. PRN Sarawak mengundi 12 Disember.',
  'Bekas timbalan menteri, Datuk Zahidi Zainul Abidin, meninggal dunia pada usia 65 tahun.',
];

const CREDITS =
  'Sumber: SPR, Jabatan Penjara Malaysia, Ilham Centre; laporan Sinar Harian, Bernama, RTM, FMT, Kosmo, The Vibes, Malaysiakini, Dayak Daily. Foto: Wikimedia Commons (CC BY), Kedutaan AS, UNIMAS, The Star, The Edge, mStar, Dayak Daily. Lambang: Wikimedia Commons.';

const stories: SilentLine[] = SCREENS.map((s, i) => ({id: s.id, dur: (i ? TURN_S : DROP_S) + s.hold, style: 'none', text: SUMMARY[i], viz: 'none'}));

const SCRIPT: SilentScript = {
  chapters: [], // one take: the room carries its own progress mark, and nothing wipes
  disclosure: '',
  lines: [
    {id: 'H', dur: 4.4, style: 'none', text: `${HOOK.top} ${HOOK.big} ${HOOK.sub}`, viz: 'none'},
    ...stories,
    {id: 'R', dur: RISE_S + 4.4, style: 'none', text: RECAP, viz: 'none'},
    {id: 'Q', dur: 5.0, style: 'none', text: `${CLOSING.pre} ${CLOSING.q}`, viz: 'none'},
    {id: 'CR', dur: 8.0, style: 'credits', text: CREDITS, viz: 'none'},
  ],
};

// ---------- sound: Tactical kit, seed 145. One pattern per screen: the turn, the landing, the stamp. ----------
const perScreen: Cue[] = SCREENS.flatMap((s, i) => {
  const move = i ? TURN_S : DROP_S;
  return [
    {line: s.id, at: 0, sfx: 'whoosh', vol: i ? 0.28 : 0.36},
    {line: s.id, at: move, sfx: 'pin', vol: 0.3},
    {line: s.id, at: move + s.stampAt, sfx: s.soft ? 'tick' : 'stamp', vol: s.soft ? 0.2 : 0.4},
  ];
});
const CUES: Cue[] = [
  {line: 'H', at: 0.55, sfx: 'impact', vol: 0.5},
  ...perScreen,
  ...[0, 1, 2, 3, 4].map((k) => ({line: 'S1', at: DROP_S + 4.7 + k * 0.36, sfx: 'counter', vol: 0.2})),
  ...[0.5, 1.3, 2.1].map((at) => ({line: 'S3', at: TURN_S + at, sfx: 'tick', vol: 0.22})),
  {line: 'R', at: 0, sfx: 'whoosh', vol: 0.34},
  {line: 'R', at: RISE_S - 0.3, sfx: 'stamp', vol: 0.42},
  {line: 'R', at: RISE_S + 0.2, sfx: 'stamp', vol: 0.42},
  {line: 'Q', at: 0, sfx: 'impact', vol: 0.5},
];

/** Cover card: the room from above with three faces to the lens, headline inside the 3:4 grid crop. */
const PolitikCover: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
    <RoomView pose={{...hero(90), d: 3700, h: 1700, pitch: 22}} cells={SCREENS.map(() => ({live: 0, u: 0, stamp: 0}))} active={-1} cy={640} />
    <AbsoluteFill style={{background: `linear-gradient(to bottom, ${C.bg} 0%, rgba(5,5,5,0) 14%, rgba(5,5,5,0) 46%, rgba(5,5,5,0.9) 52%, ${C.bg} 58%)`}} />
    <div style={{position: 'absolute', left: 72, top: 268}}>
      <PaksiLockup height={46} color={C.ink} accent={BRAND.accent} />
    </div>
    <div style={{position: 'absolute', left: 72, top: 1040, width: W - 144}}>
      <div style={{display: 'inline-block', background: BRAND.accent, color: C.bg, fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 2, padding: '5px 14px', textTransform: 'uppercase'}}>{HOOK.kicker}</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 96, lineHeight: 1, letterSpacing: -3, color: C.ink, marginTop: 22}}>POLITIK 24 JAM</div>
      <div style={{marginTop: 10}}>
        <span style={{display: 'inline-block', fontFamily: SANS, fontWeight: 800, fontSize: 150, lineHeight: 1, letterSpacing: -6, color: C.bg, background: BRAND.accent, padding: '0 18px 8px', marginLeft: -18}}>8 CERITA</span>
      </div>
      <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1, color: C.mid, textTransform: 'uppercase', marginTop: 22}}>Foto: The Star, Wikimedia Commons, The Edge</div>
    </div>
    <Grain opacity={0.1} />
  </AbsoluteFill>
);

export const PolitikFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {none: NoViz},
  cues: CUES,
  impacts: [],
  ducks: [],
  audioDir: 'bil',
  backdrop: Room,
  cover: {component: PolitikCover, seconds: COVER_S, sfx: 'impact', label: {series: 'FOKUS', topic: 'Politik'}},
  follow: {midLine: 'S4', midAt: 4},
  kit: {style: 'tactical', seed: 145},
  floor: true,
  motion: 'grammar',
});
export const politikTimeline = (fps: number): {total: number} => silentTimeline(SCRIPT.lines, fps, COVER_S);
