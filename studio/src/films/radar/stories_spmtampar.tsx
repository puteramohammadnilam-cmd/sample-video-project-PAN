// RADAR, 14 Nov 2026: a mother's Threads post (13 Nov) says her daughter, an SPM candidate at a school in Kubang Semang, Bukit
// Mertajam, was slapped repeatedly, pinched until bruised and insulted by her teacher over her Prinsip Perakaunan marks; the girl
// is afraid to go to school and said she does not want to sit SPM (Bernama, Harian Metro, Kosmo, Buletin TV3, 13 Nov). The mother
// also wrote that the family lodged a police report on 12 Nov and that the slapping was called "tampar-tampar manja" (Harian Metro,
// 5.49 pm). Education Minister Fadhlina Sidek replied on Threads "Saya minta JPN siasat segera" (screenshot in Kosmo, 6.47 pm).
// Penang education director Mohamad Dziauddin Mat Saad: PPD told to investigate, PPD met the pupil and family that afternoon
// (Bernama, 10.55 pm). Mother's update: she may sit SPM at another location (Buletin TV3, 10.45 pm). SPM written papers start
// 23 Nov (KPM statement, Bernama via RTM, 18 Ogos). The teacher's account has not been reported.
// Not shown, on purpose: the pupil's name, the mother's handle, the bruise photos, the school's name (JPN did not name it).
// Facts: research/spm_tampar_facts.md. Open: whole Penang with the orbit seal, calm dive to Kubang Semang (mission calm, place
// name instead of coordinates). Hero: ink-line 3D exam hall, one take, the empty desk amber (ILUSTRASI). Real artifact: the
// minister's Threads reply. Summary: known. Cover A (the post before was B). Kit: stealth (a pupil, an investigation).
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {orbit} from './mission/orbit';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {HALL_BOX, HallCanvas, HallKey, hallPose} from './spmtampar/Hall3D';
import DIVE from './spmtampar/dive.json';

type LL = [number, number];
const TOWN: LL = [5.39956, 100.46475]; // Kubang Semang (OSM / Nominatim, village node). The school itself is not pinned.
const OPEN = stateView('Pulau Pinang');
const LANDED = {lat: TOWN[0], lon: TOWN[1], alt: 12.5, tilt: 0, head: 0}; // whole Penang (306 km) to 12.5 km is 24.5x: 0.75 · ln = 2.4 s

// Length: RADAR max 30 s with the 0.3 s cover, so every beat is cut to its reading time (words / 3 + 0.6) and no more.
const DIVE_FROM = 2.8; // seal 0.15 to 2.75 on the still whole-state view (calm intro)
const LAND = DIVE_FROM + 2.45;
const HALL_FROM = LAND + 2.3; // the mission title keeps y 900 to 1060 free until land + 2.3; the pin holds on a still map till then
const SAY1_S = 4.4; // kicker 4, line 9 words
const SAY2_S = 2.6; // 5 words under the same kicker
const SAY2_AT = HALL_FROM + SAY1_S;
const REPLY_AT = SAY2_AT + SAY2_S;
const REPLY_S = 3.4; // kicker 3, the reply 5 words, her handle
const OTHER_AT = REPLY_AT + REPLY_S;
const OTHER_S = 4.0; // kicker 3, line 8 words
const SUM_FROM = OTHER_AT + OTHER_S;

const ASK = 'Sebelum SPM 23 November, apa JPN patut buat?'; // user's pick, 14 Nov
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [{text: 'PPD sudah jumpa pelajar dan keluarganya.', src: 'PENGARAH PENDIDIKAN PULAU PINANG, 13 NOV'}],
  unknown: ['Versi guru itu.', 'Hasil siasatan PPD.'],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...STATUS.known.map((k) => k.text), ...STATUS.unknown, ASK);
const ASK_HOLD = 0.3;
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10 + ASK_HOLD;
const DUR = Math.round((SUM_TO + 0.15) * 20) / 20;
const PATCHES = divePatches(DIVE as DiveSpec);

const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const X0 = 112;
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const said = (size: number): React.CSSProperties => ({fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.1, letterSpacing: -size * 0.012, color: INK, textWrap: 'balance'});
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});

// ---------- hero: the exam hall, one take ----------
const B = 26; // hall B's centre x (Hall3D B_X)
const HALL_KEYS: HallKey[] = [
  {t: HALL_FROM, pos: [1.7, 4.0, 6.6], target: [0, 0.9, -2.2], fov: 36}, // over the back rows: the board, the candidates, the empty desk
  {t: SAY2_AT, pos: [1.3, 2.9, 4.9], target: [0, 0.85, 0.2], fov: 36}, // down to the empty desk
  {t: OTHER_AT, pos: [-1.6, 2.7, 4.7], target: [0, 0.85, 0.3], fov: 36}, // slow turn round it
  {t: OTHER_AT + 2.7, pos: [B + 0.8, 3.6, 6.4], target: [B - 1, 0.85, 0.2], fov: 36}, // along the walkway to the other hall
  {t: SUM_FROM + 0.6, pos: [B + 0.2, 3.1, 5.6], target: [B - 1, 0.85, 0.5], fov: 36}, // settles on the dashed desk
];
const Hall: React.FC<{t: number}> = ({t}) => {
  const k = life(t, HALL_FROM, SUM_FROM, 0.4, 0.35);
  if (k <= 0) return null;
  const pose = hallPose(t, HALL_KEYS);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <HallCanvas pose={pose} hot={prog(t, HALL_FROM + 0.5, HALL_FROM + 1.1, ARRIVE)} path={prog(t, OTHER_AT + 0.1, OTHER_AT + 2.3)} other={prog(t, OTHER_AT + 2.2, OTHER_AT + 2.8, ARRIVE)} />
      <div style={{position: 'absolute', left: X0, top: HALL_BOX.top + HALL_BOX.h - 96, padding: '2px 10px', background: 'rgba(5,5,5,0.74)', fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: LBL}}>ILUSTRASI</div>
    </div>
  );
};

// ---------- the lines over the hall (y 410 to 560, above the canvas) ----------
const Lines: React.FC<{t: number}> = ({t}) => {
  const momK = life(t, HALL_FROM + 0.1, REPLY_AT);
  const l1 = life(t, HALL_FROM + 0.3, SAY2_AT, 0.35, 0.25);
  const l2 = life(t, SAY2_AT + 0.05, REPLY_AT, 0.35, 0.25);
  const rep = life(t, REPLY_AT + 0.05, OTHER_AT, 0.35, 0.25);
  const oth = life(t, OTHER_AT + 0.05, SUM_FROM, 0.35, 0.3);
  return (
    <>
      {momK > 0 ? <div style={{position: 'absolute', left: X0, top: 412, ...kick, opacity: momK}}>KATA IBUNYA DI THREADS</div> : null}
      {l1 > 0 ? (
        <div style={{position: 'absolute', left: X0, top: 452, width: 700, ...said(48), ...rise(l1)}}>
          Dia takut ke sekolah dan <span style={{color: AMBER}}>tak nak ambil SPM.</span>
        </div>
      ) : null}
      {l2 > 0 ? (
        <div style={{position: 'absolute', left: X0, top: 452, width: 760, ...said(48), ...rise(l2)}}>
          Tamparan itu dikatakan sekadar <span style={{color: AMBER, whiteSpace: 'nowrap'}}>“tampar-tampar manja”.</span>
        </div>
      ) : null}
      {rep > 0 ? (
        <div style={{position: 'absolute', left: X0, top: 412, opacity: rep}}>
          <div style={kick}>MENTERI PENDIDIKAN BALAS</div>
          {/* Real artifact: the minister's own reply, cropped from the Threads screenshot Kosmo published on 13 Nov (858 x 202) */}
          <div style={{marginTop: 12, width: 760, height: 179, overflow: 'hidden', borderRadius: 6, background: '#fff', boxShadow: '0 16px 32px rgba(0,0,0,0.7)', ...rise(prog(t, REPLY_AT + 0.1, REPLY_AT + 0.5, ARRIVE), 18)}}>
            <Img src={staticFile('radar/spmtampar/menteri_reply.png')} style={{width: 760, height: 179, display: 'block'}} />
          </div>
          <div style={{display: 'inline-block', marginTop: 8, padding: '2px 10px', background: 'rgba(5,5,5,0.8)', fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: LBL}}>TANGKAPAN SKRIN THREADS, VIA KOSMO</div>
        </div>
      ) : null}
      {oth > 0 ? (
        <div style={{position: 'absolute', left: X0, top: 412, width: 700, opacity: oth}}>
          <div style={kick}>KEMAS KINI IBUNYA</div>
          <div style={{marginTop: 12, ...said(48), ...rise(prog(t, OTHER_AT + 0.15, OTHER_AT + 0.5, ARRIVE))}}>
            Dia dibenarkan ambil SPM di <span style={{color: AMBER}}>lokasi lain.</span>
          </div>
        </div>
      ) : null}
    </>
  );
};

const Top: React.FC<OverlayProps> = ({t}) => (
  <>
    {/* one scrim across every hall scene: per-scene scrims dip between scenes and the map flashes */}
    <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.88)', opacity: life(t, HALL_FROM, SUM_FROM, 0.4, 0.35)}} />
    <Hall t={t} />
    <Lines t={t} />
  </>
);

const lit = (t: number) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.0, LEAVE));
const ORBIT = orbit(LANDED, HALL_FROM, SUM_FROM, 40, 26); // the map keeps turning slowly under the hall
const ORBIT_END = ORBIT[ORBIT.length - 1];

export const spmtampar: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 144},
  label: {series: 'RADAR', topic: 'Sekolah'},
  coverCard: {
    layout: 'A',
    kicker: 'BUKIT MERTAJAM, 13 NOV',
    big: [{w: 'IBU DAKWA', s: 'b'}, {w: 'CALON SPM DITAMPAR GURU', s: 'a'}], // the mother alleges, not the pupil (fact-check, 14 Nov)
    bigSize: 112,
    sub: 'Kata ibunya, dia tak nak ambil SPM. Menteri minta JPN siasat segera.',
    hero: {kind: 'image', src: 'radar/spmtampar/cover_hall.png', w: 1080, top: 470},
  },
  dur: DUR,
  date: '14//NOV//2026',
  tag: 'TERKINI',
  headSize: 52,
  head: [
    [{w: 'Ibu dakwa anaknya, calon SPM,', s: 'b'}],
    [{w: 'ditampar guru kerana markah.', s: 'a'}],
    [{w: 'Menteri minta JPN siasat segera.', s: 'b'}],
  ],
  brief: 'Subjeknya Prinsip Perakaunan, sekolah di Bukit Mertajam. Ujian bertulis SPM mula 23 November.',
  pill: 'JPN',
  sources: ['bernama.com (13 Nov, 10.55 mlm)', 'hmetro.com.my (13 Nov, 5.49 ptg)', 'kosmo.com.my (13 Nov, 6.47 ptg)', 'buletintv3.my (13 Nov, 10.45 mlm)'],
  barcode: ['PAKSI\\RADAR', '14.11.2026', 'KUBANG SEMANG, PULAU PINANG'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, lit),
  mission: {tone: 'calm', target: TOWN, land: LAND, place: 'KUBANG SEMANG', region: 'BUKIT MERTAJAM, PULAU PINANG', time: 'DAKWAAN TULAR 13 NOV', area: 'KUBANG SEMANG'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: HALL_FROM, ...LANDED},
    ...ORBIT,
    {...ORBIT_END, t: DUR, alt: ORBIT_END.alt * 1.1},
  ],
  seals: [{place: 'Pulau Pinang', from: 0.15, to: 2.75, style: 'orbit', tag: 'DAKWAAN TULAR 13 NOV'}],
  badges: [],
  pins: [{lat: TOWN[0], lon: TOWN[1], from: LAND - 0.3, to: HALL_FROM - 0.05, label: 'Kubang Semang', sub: 'LOKASI SEKOLAH TAK DITUNJUK', tone: 'amber', side: 'right'}],
  locator: {
    ladder: [
      {name: 'PULAU PINANG', at: 0.3},
      {name: 'SEBERANG PERAI TENGAH', at: DIVE_FROM + 1.0},
      {name: 'KUBANG SEMANG', at: DIVE_FROM + 1.9},
    ],
    anchors: [],
    box: {at: TOWN, km: 2.2, from: 0.4, to: LAND + 0.4},
    until: HALL_FROM,
  },
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: BERNAMA, HARIAN METRO, KOSMO, BULETIN TV3 (13 NOV). TANGKAPAN SKRIN THREADS VIA KOSMO. DEWAN PEPERIKSAAN: ILUSTRASI. LAMBANG DAN BENDERA: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.34},
    {at: LAND - 0.3, sfx: 'ping', vol: 0.26},
    {at: HALL_FROM, sfx: 'cut', vol: 0.28},
    {at: HALL_FROM + 0.5, sfx: 'tick', vol: 0.26},
    {at: SAY2_AT + 0.05, sfx: 'type', vol: 0.24},
    {at: REPLY_AT + 0.1, sfx: 'cut', vol: 0.26},
    {at: OTHER_AT + 0.1, sfx: 'whoosh', vol: 0.26},
    {at: OTHER_AT + 2.2, sfx: 'tick', vol: 0.26},
  ],
};

export const RadarSpmTampar = makeRadar(spmtampar);
