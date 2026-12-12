// RADAR, 5 Nov 2026: a Threads video of a student said to be "khayal" in class; Jabatan Pendidikan Negeri Sembilan is investigating, and the student, place and
// substance are unconfirmed. Police (11 Jun) say Piu Piu mixes fentanyl and psychoactive chemicals in vape liquid. AADK's advice and line. The nationwide vape ban
// the minister targeted for 2026 at the latest has no in-force date we could find. Facts: research/radar_piupiu_facts.md.
// Picture rules: no frame of the video, no person, no device, no smoke, no liquid (the student is a minor, and the post should stay clear of TikTok's drug rules).
// Whole-Negeri Sembilan opening, calm dive to Nilai town at 12 km (no school is identifiable, no crosshair). Hero: empty ink classroom, then Sinar's sentence on a clipping (a real page capture hung). Summary: known. Cover A. Kit: stealth.
import React from 'react';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {orbit} from './mission/orbit';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {ClassroomCanvas, roomPose} from './piupiu/Classroom';
import DIVE from './piupiu/dive.json';

type LL = [number, number];
const NILAI: LL = [2.8187, 101.7985]; // Nilai town, not a school
const OPEN = stateView('Negeri Sembilan');
const LANDED = {lat: NILAI[0], lon: NILAI[1], alt: 12, tilt: 30, head: 0};
const DIVE_FROM = 3.2;
const LAND = DIVE_FROM + 3.0; // diveRule: 593 km to 12 km is 49x, needs 2.9 s

// Scene lengths: at most 3 words a second, counted over every line of the scene.
const ROOM_AT = LAND + 1.6; // the head plus brief (20 words) get 7.8 s
const ROOM_S = 8.8; // 24 words
const DOC_AT = ROOM_AT + ROOM_S;
const DOC_S = 12.4; // 37 words
const AADK_AT = DOC_AT + DOC_S;
const AADK_S = 10.0; // 29 words
const SUM_FROM = AADK_AT + AADK_S;

const ASK = 'Bila patut larangan vape berkuat kuasa?';
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: 'Menteri Kesihatan sasar larangan vape paling lewat hujung 2026.', src: 'DZULKEFLY, DIS 2025'},
    {text: 'Persatuan Perubatan Malaysia minta kerajaan umum tarikhnya.', src: 'PRESIDEN MMA, 3 NOV'},
  ],
  unknown: ['Keputusan siasatan Jabatan Pendidikan', 'Tarikh larangan vape berkuat kuasa'],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...STATUS.known.flatMap((k) => [k.text, k.src]), ...STATUS.unknown, ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = SUM_TO + 0.4;
const PATCHES = divePatches(DIVE as DiveSpec);

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const X0 = 112;
const W0 = 818; // clear of TikTok's right rail
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const said = (size: number, color = INK): React.CSSProperties => ({fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.08, letterSpacing: -size * 0.015, color});
const KICK_Y = 456;
const BODY_Y = 494;
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const TopShade: React.FC<OverlayProps> = ({t}) => <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 440, background: 'linear-gradient(180deg, rgba(5,5,5,0.88), rgba(5,5,5,0))', opacity: prog(t, LAND, LAND + 0.6, ARRIVE)}} />;
const Scrim: React.FC<{k: number}> = ({k}) => <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.82)', opacity: k}} />;

// ---------- 1. what the caption claims, over an empty room ----------
const ROOM_H = 288;
const CLAIMS: [string, number][] = [
  ['Dia calon SPM.', 0.7],
  ['Dia ambil Piu Piu.', 1.5],
  ['Di sekolah menengah di Nilai.', 2.3],
];
const STAMP_AT = 3.5;
const NOTE_AT = 4.6;
const RoomScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, ROOM_AT, DOC_AT);
  if (k <= 0) return null;
  const s = t - ROOM_AT;
  const room = prog(s, 0.1, 0.6, ARRIVE);
  const slam = prog(s, STAMP_AT, STAMP_AT + 0.14, ARRIVE);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, opacity: k}}>
        <div style={{position: 'absolute', left: X0, top: KICK_Y, ...kick, opacity: prog(s, 0.15, 0.45, ARRIVE)}}>KAPSYEN VIDEO DI THREADS KATA</div>
        <div style={{position: 'absolute', left: X0, top: BODY_Y, width: W0, height: ROOM_H, overflow: 'hidden', opacity: room}}>
          <ClassroomCanvas pose={roomPose(prog(s, 0, ROOM_S, CAMERA))} width={W0} height={ROOM_H} />
          <span style={{position: 'absolute', left: 0, bottom: 0, ...kick, fontSize: 22, color: LBL, background: 'rgba(5,5,5,0.86)', padding: '5px 10px'}}>ILUSTRASI, BUKAN BILIK DARJAH SEBENAR</span>
        </div>
        <div style={{position: 'absolute', left: X0, top: BODY_Y + ROOM_H + 14, width: W0}}>
          {CLAIMS.map(([line, at]) => (
            <div key={line} style={{...said(44), marginBottom: 2, ...rise(prog(s, at, at + 0.35, ARRIVE), 10)}}>{line}</div>
          ))}
          <div style={{position: 'absolute', right: 0, top: 22, padding: '8px 16px', border: `5px solid ${AMBER}`, color: AMBER, fontFamily: MONO, fontWeight: 700, fontSize: 34, letterSpacing: 1, lineHeight: 1.05, textAlign: 'center', background: 'rgba(5,5,5,0.86)', opacity: slam, transform: `rotate(-5deg) scale(${1.35 - 0.35 * slam})`}}>BELUM<br />DISAHKAN</div>
          <div style={{...said(31), fontWeight: 600, lineHeight: 1.14, marginTop: 8, ...rise(prog(s, NOTE_AT, NOTE_AT + 0.4, ARRIVE), 10)}}>Kami tak tayang video ini, sebab identiti pelajar kena dilindungi.</div>
        </div>
      </div>
    </>
  );
};

// ---------- 2. what the Deputy IGP said on 11 Jun: Sinar Harian's own sentence, word for word, on a paper clipping ----------
const QUOTE: [string, boolean][] = [
  ['“...dadah mengandungi ', false],
  ['campuran Fentanyl dan bahan kimia psikoaktif', true],
  [' itu boleh memberikan ', false],
  ['kesan khayal teruk seumpama “zombi”', true],
  [' kepada penggunanya.”', false],
];
const MARK_AT = [2.6, 4.6];
const LINES: [string, number][] = [
  ['Polis kata dadah ini dikesan dalam cecair vape.', 7.0],
  ['Fentanyl ialah opioid yang sangat toksik.', 9.2],
];
const PAPER = '#E9E6DC';
const DocScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, DOC_AT, AADK_AT);
  if (k <= 0) return null;
  const s = t - DOC_AT;
  let marks = -1;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, opacity: k}}>
        <div style={{position: 'absolute', left: X0, top: KICK_Y, ...kick, opacity: prog(s, 0.15, 0.45, ARRIVE)}}>TIMBALAN KETUA POLIS NEGARA, 11 JUN</div>
        <div style={{position: 'absolute', left: X0, top: BODY_Y, width: W0, background: PAPER, padding: '26px 30px 20px', boxSizing: 'border-box', ...rise(prog(s, 0.25, 0.65, ARRIVE), 12)}}>
          <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 45, lineHeight: 1.2, color: '#141414'}}>
            {QUOTE.map(([w, hot]) => {
              if (!hot) return <span key={w}>{w}</span>;
              marks += 1;
              const m = prog(s, MARK_AT[marks], MARK_AT[marks] + 0.7, CAMERA);
              return <span key={w} style={{backgroundImage: `linear-gradient(${AMBER}, ${AMBER})`, backgroundRepeat: 'no-repeat', backgroundSize: `${m * 100}% 100%`, WebkitBoxDecorationBreak: 'clone', boxDecorationBreak: 'clone'}}>{w}</span>;
            })}
          </div>
          <div style={{...kick, fontSize: 22, color: '#555', marginTop: 16}}>SINAR HARIAN, BERNAMA, 11 JUN 2026</div>
        </div>
        <div style={{position: 'absolute', left: X0, top: 874, width: W0}}>
          {LINES.map(([line, at]) => (
            <div key={line} style={{...said(38), fontWeight: 700, lineHeight: 1.1, marginBottom: 8, ...rise(prog(s, at, at + 0.4, ARRIVE), 10)}}>{line}</div>
          ))}
        </div>
      </div>
    </>
  );
};

// ---------- 3. what parents can do ----------
const AadkScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, AADK_AT, SUM_FROM);
  if (k <= 0) return null;
  const s = t - AADK_AT;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, opacity: k}}>
        <div style={{position: 'absolute', left: X0, top: KICK_Y, ...kick, opacity: prog(s, 0.15, 0.45, ARRIVE)}}>UNTUK IBU BAPA</div>
        <div style={{position: 'absolute', left: X0, top: BODY_Y, width: W0, ...said(60, AMBER), lineHeight: 1.06, ...rise(prog(s, 0.4, 0.8, ARRIVE))}}>{'“'}Ibu bapa kena tahu apa anak mereka buat, bawa. Komunikasi penting.{'”'}</div>
        <div style={{position: 'absolute', left: X0, top: BODY_Y + 216, width: W0, ...kick, fontSize: 24, color: INK, ...rise(prog(s, 2.6, 3.0, ARRIVE), 8)}}>PENGARAH PENCEGAHAN AADK, JUN 2026</div>
        <div style={{position: 'absolute', left: X0, top: BODY_Y + 278, width: W0, ...rise(prog(s, 4.2, 4.6, ARRIVE), 10)}}>
          <div style={{...said(38), fontWeight: 700}}>Nak nasihat tentang masalah dadah?</div>
          <div style={{display: 'flex', gap: 44, marginTop: 14}}>
            <div>
              <div style={{...kick, fontSize: 22}}>TALIAN AADK</div>
              <div style={{...said(50), marginTop: 2}}>1-800-22-2235</div>
            </div>
            <div>
              <div style={{...kick, fontSize: 22}}>WHATSAPP</div>
              <div style={{...said(50), marginTop: 2}}>019-626 2233</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

// One scrim across all three scenes, so the map doesn't flash bright in the gap between them.
const Top: React.FC<OverlayProps> = ({t}) => (
  <>
    <Scrim k={life(t, ROOM_AT, SUM_FROM)} />
    <RoomScene t={t} />
    <DocScene t={t} />
    <AadkScene t={t} />
  </>
);

export const piupiu: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  kit: {style: 'stealth', seed: 114},
  label: {series: 'RADAR', topic: 'Sekolah'},
  coverCard: {
    layout: 'A',
    kicker: 'VIDEO PELAJAR ‘KHAYAL’ DISIASAT',
    big: [{w: 'APA ITU PIU\u00A0PIU?', s: 'a'}],
    bigSize: 170,
    sub: 'Pelajar, lokasi dan bahan belum disahkan. Polis kata Piu Piu ada fentanyl.',
    hero: {kind: 'image', src: 'radar/piupiu/cover_room.png', w: 1080, top: 290},
  },
  dur: DUR,
  date: '05//NOV//2026',
  tag: 'TERKINI',
  headSize: 52,
  head: [
    [{w: 'Video pelajar ‘khayal’ dalam kelas', s: 'b'}],
    [{w: 'tular di Threads.', s: 'b'}],
    [{w: 'Jabatan Pendidikan Negeri Sembilan', s: 'a'}],
    [{w: 'sedang siasat.', s: 'a'}],
  ],
  brief: 'Kapsyen video sebut Piu Piu. Belum disahkan.',
  pill: 'KOSMO',
  sources: ['kosmo.com.my (5 Nov)', 'says.com, NST (5 Nov)', 'sinarharian.com.my, Bernama (11 Jun)', 'nst.com.my (1 Jul)', 'kosmo.com.my, AADK (13 Jun)', 'newswav.com, The Sun, talian AADK (12 Mac)', 'sinarharian.com.my, Bernama (16 Dis 2025)', 'thestar.com.my, MMA (3 Nov)'],
  barcode: ['PAKSI\\RADAR', '05.11.2026', 'NEGERI SEMBILAN'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, (t) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.2, LEAVE))),
  mission: {tone: 'calm', target: NILAI, land: LAND, place: 'NILAI', region: 'NEGERI SEMBILAN', time: 'LOKASI BELUM DISAHKAN'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: ROOM_AT, ...LANDED},
    ...orbit(LANDED, ROOM_AT, DUR, 60),
  ],
  seals: [{place: 'Negeri Sembilan', from: 0.15, to: 2.75, style: 'seal', lat: 3.4, lon: 102.2, size: 170}],
  badges: [],
  pins: [{lat: NILAI[0], lon: NILAI[1], from: 1.0, to: DIVE_FROM, label: 'Nilai', sub: 'LOKASI BELUM DISAHKAN', side: 'right'}],
  locator: {
    ladder: [
      {name: 'NEGERI SEMBILAN', at: DIVE_FROM + 0.4},
      {name: 'NILAI', at: DIVE_FROM + 2.0},
    ],
    anchors: [],
    until: ROOM_AT,
  },
  underlay: TopShade,
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: KOSMO, NST, SINAR HARIAN, BERNAMA, THE STAR, THE SUN. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 1.0, sfx: 'ping', vol: 0.36},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.4},
    ...CLAIMS.map(([, at]) => ({at: ROOM_AT + at, sfx: 'tick', vol: 0.3})),
    {at: ROOM_AT + STAMP_AT, sfx: 'impact', vol: 0.45},
    {at: DOC_AT + 0.2, sfx: 'paper_slide', vol: 0.36},
    {at: DOC_AT + MARK_AT[0], sfx: 'pen_write', vol: 0.36},
    {at: DOC_AT + MARK_AT[1], sfx: 'pen_write', vol: 0.36},
    {at: AADK_AT + 0.4, sfx: 'whoosh', vol: 0.3},
    {at: AADK_AT + 4.2, sfx: 'tick', vol: 0.3},
  ],
};

export const RadarPiupiu = makeRadar(piupiu);
