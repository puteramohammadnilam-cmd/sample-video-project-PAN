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

// FOKUS POLITIK 24 Jam, Sabtu 5 Dis 2026 (news window Khamis 3 Dis 23:30 to Jumaat 4 Dis 23:30). User asked for political news
// per state; the scan found items in Sarawak, Sabah, Kelantan and Putrajaya only, the other 12 are named as quiet in the recap.
// Same octagon room as films/politik (14 Nov), new screens. Claims: research/politik_2026-12-04/facts_*.md. Kit stealth 267.

const NoViz: React.FC<{id: string}> = () => null;
const COVER_S = 0.5;

const SUMMARY = [
  'Kerajaan Sarawak mohon tindakan menghina mahkamah terhadap Chong Chieng Jen, dikatakan ulang kenyataan yang dihalang injunksi.',
  'Polis siasat hantaran Facebook yang ugut bunuh seorang pemimpin Sarawak yang menang tanpa bertanding.',
  'PBK dakwa kerja kuil RM173,365 diberi kepada syarikat saudara calon DAP Michael Kong. Kong kata dia tak sentuh satu sen pun.',
  'Sabah bentang Bajet 2027: belanja RM7.106 bilion; penjawat awam negeri dapat 1.5 bulan gaji, minimum RM3,000.',
  'Warisan kata RM900 juta dari Putrajaya belum selesaikan hak 40% Sabah.',
  'MB Kelantan dilaporkan ditendang ketika solat di surau di Pasir Mas; suspek 29 tahun direman 4 hari.',
  'Loke masih bercuti dan tak hadir mesyuarat kabinet Jumaat, kata Fahmi.',
  'KDN: tahanan Myanmar yang takut dianiaya boleh mohon suaka, tapi mahu terus kerja tak halang hantar pulang.',
];

const CREDITS =
  'Sumber: FMT, Dayak Daily, The Borneo Post, Daily Express, Sinar Harian, Kosmo, The Star, Harian Metro (melalui FMT). Foto: FMT, Bernama melalui FMT, Dayak Daily, The Borneo Post, Kedutaan AS (domain awam). Lambang: Wikimedia Commons.';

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

// ---------- sound: Stealth kit, seed 267. One pattern per screen: the turn, the landing, the stamp. ----------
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
  ...[0.9, 1.6, 2.3, 3.0].map((at) => ({line: 'S1', at: DROP_S + at, sfx: 'tick', vol: 0.2})),
  ...[1.6, 2.3, 3.0].map((at) => ({line: 'S7', at: TURN_S + at, sfx: 'tick', vol: 0.2})),
  {line: 'R', at: 0, sfx: 'whoosh', vol: 0.34},
  {line: 'R', at: RISE_S - 0.3, sfx: 'stamp', vol: 0.42},
  {line: 'R', at: RISE_S + 0.2, sfx: 'stamp', vol: 0.42},
  {line: 'Q', at: 0, sfx: 'impact', vol: 0.5},
];

/** Cover card: the room from above with three faces to the lens, headline inside the 3:4 grid crop. */
const Politik2Cover: React.FC = () => (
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
      <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1, color: C.mid, textTransform: 'uppercase', marginTop: 22}}>Foto: FMT, Bernama, Dayak Daily</div>
    </div>
    <Grain opacity={0.1} />
  </AbsoluteFill>
);

export const Politik2Film = makeSilentFilm({
  script: SCRIPT,
  viz: {none: NoViz},
  cues: CUES,
  impacts: [],
  ducks: [],
  audioDir: 'bil',
  backdrop: Room,
  cover: {component: Politik2Cover, seconds: COVER_S, sfx: 'impact', label: {series: 'FOKUS', topic: 'Politik'}},
  follow: {midLine: 'S4', midAt: 4},
  kit: {style: 'stealth', seed: 267},
  floor: true,
  motion: 'grammar',
});
export const politik2Timeline = (fps: number): {total: number} => silentTimeline(SCRIPT.lines, fps, COVER_S);
