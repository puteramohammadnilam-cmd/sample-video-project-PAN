// RADAR, 14 Nov 2026 (polling day, PRN Melaka): a voter in DUN N27 Merlimau says that when he came to vote at SK Merlimau 2
// (saluran 2) at about 11.45 am, the SPR officer found his name (number 730) already struck off and told him he had already
// voted; he said he had not, and that his finger had no ink. He lodged a police report at Balai Polis Merlimau at 12.53 pm
// "untuk rujukan pihak SPR" (the report itself, photo via MalaysiaGazette, 3.10 pm; he is 37). PH candidate Rahayu Hamzah
// raised it; she and the BN candidate, Dr Muhamad Akmal Saleh, both asked the authorities to investigate quickly (FMT, 3.36 pm).
// Jasin police chief Supt Lee Robert confirmed a report was received (Sinar Harian, 3.50 pm; Sinar Daily's English copy 5.59 pm).
// ONE voter in every source, not two.
// The rule: regulation 19A(2), Peraturan-Peraturan Pilihan Raya (Penjalanan Pilihan Raya) 1981 (official reprint as at
// 1 Jan 2022, on spr.gov.my): name marked in the roll + no ink on the finger = the presiding officer "hendaklah enggan
// mengeluarkan kertas undi" and records it in Borang 10A. No SPR explanation found by the evening of 14 Nov.
// Not shown, on purpose: the voter's name, IC number, address, phone and job; who (if anyone) used the name is unknown.
// Facts and claim table: research/radar_merlimau_facts.md.
// Earlier this year the same kind of complaint was reported at PRN Johor (SMK Senggarang, 11 Jul, Bernama via The Star) and
// PRN Negeri Sembilan (SMK Senawang, 1 Ogos, Sinar Harian); both read word for word on 14 Nov.
// Open: whole Melaka with the orbit seal, one dive to the polling centre (mission full). Hero: the two real documents in a
// paper frame, the camera pushing in on the marked words (the police report's own words, then the regulation's).
// Summary: known. Cover A (the RADAR before was B). Kit: stealth (politics, a police report).
// v2 after the double check (14 Nov): headline "walaupun dia belum mengundi" (v1 "sebelum dia mengundi" could read as if he
// voted later), "katanya" on the ink line of the cover, push-in on both documents (v1 held them still for 12 s), the two
// drawn tiles dropped (a reviewer could not read them), the two earlier cases added, 30.0 s with the cover (v1 30.3).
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
import {DOC_W, REG_H, REG_MARK_AT, REPORT_AT, RegCard, ReportCard, docLabel} from './merlimau/Docs';
import DIVE from './merlimau/dive.json';

type LL = [number, number];
const SCHOOL: LL = [2.16139, 102.43025]; // SK Merlimau Dua, Jalan Muhibbah 4: centre of the school compound (OSM way 1447429399, 50 m from the name node 13265245341)
const OPEN = stateView('Melaka');
const LANDED = {lat: SCHOOL[0], lon: SCHOOL[1], alt: 6.5, tilt: 0, head: 0};

// Length: RADAR max 30 s with the 0.3 s cover (lengthRule); every beat is cut to its reading time.
const DIVE_FROM = 2.8; // seal 0.15 to 2.75 on the still whole-Melaka view (calm intro)
const LAND = DIVE_FROM + 2.85; // 269.8 km to 6.5 km is 41.5x: 0.75 · ln = 2.8 s (diveRule)
const SAY_FROM = LAND + 2.3; // the mission title keeps y 900 to 1060 until then; the pin holds on a still map
const SAY1_S = 2.8; // quote 4 words; the page pushes in to "telah dipotong" (marked by +1.9)
const SAY2_AT = SAY_FROM + SAY1_S;
const SAY2_S = 3.2; // quote 7 words; the page slides to the finger line (marked by +1.35)
const RULE_FROM = SAY2_AT + SAY2_S;
const RULE_S = 6.0; // three marks while the page drifts in; plain line 15 words from +1.0 (5.0 s up)
const SUM_FROM = RULE_FROM + RULE_S;

const ASK = 'Apa patut SPR ubah lepas kes ini?'; // "patut buat" was the SPM post's verb (14 Nov), so not repeated
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: 'Polis Jasin sahkan terima laporan itu.', src: 'KETUA POLIS DAERAH JASIN, VIA SINAR HARIAN'},
    {text: 'Aduan serupa dilaporkan pada PRN Johor dan Negeri Sembilan tahun ini.', src: 'BERNAMA (11 JUL), SINAR HARIAN (1 OGOS)'},
  ],
  unknown: ['Penjelasan SPR.'],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...STATUS.known.map((k) => k.text), ...STATUS.unknown, ASK);
const ASK_HOLD = 0.3; // on top of the reading time; the question is up from about 3 s into the beat
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10 + ASK_HOLD;
const DUR = Math.round((SUM_TO + 0.15) * 20) / 20;
const PATCHES = divePatches(DIVE as DiveSpec);

const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const amber: React.CSSProperties = {color: AMBER};

// ---------- scene 1: his police report, in his own words ----------
const KICK_Y = 412;
const QUOTE_Y = 452;
const REPORT_Y = 590;
const SayScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, SAY_FROM, RULE_FROM);
  if (k <= 0) return null;
  const s = t - SAY_FROM;
  const q1 = life(t, SAY_FROM + 0.3, SAY2_AT, 0.35, 0.25);
  const q2 = life(t, SAY2_AT + 0.05, RULE_FROM, 0.35, 0.3);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: KICK_Y, ...kick, opacity: prog(s, 0, 0.3, ARRIVE)}}>LAPORAN POLISNYA, VIA MALAYSIAGAZETTE</div>
      {q1 > 0 ? (
        <div style={{position: 'absolute', left: X0, top: QUOTE_Y, width: DOC_W, ...said(46), ...rise(q1)}}>
          “…nama saya… <span style={amber}>telah dipotong</span>…”
        </div>
      ) : null}
      {q2 > 0 ? (
        <div style={{position: 'absolute', left: X0, top: QUOTE_Y, width: DOC_W, ...said(46), ...rise(q2)}}>
          “…jari saya masih <span style={amber}>belum dicelup dakwat</span> mengundi.”
        </div>
      ) : null}
      <ReportCard top={REPORT_Y} s={s} inkAt={SAY1_S} />
    </div>
  );
};

// ---------- scene 2: the rule, official text ----------
const REG_Y = 462;
const RuleScene: React.FC<{t: number}> = ({t}) => {
  const k = life(t, RULE_FROM + 0.05, SUM_FROM);
  if (k <= 0) return null;
  const s = t - RULE_FROM;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: KICK_Y, ...kick, opacity: prog(s, 0, 0.3, ARRIVE)}}>PERATURAN PILIHAN RAYA 1981, 19A(2)</div>
      <RegCard top={REG_Y} s={s} />
      <div style={{position: 'absolute', left: X0, top: REG_Y + REG_H + 12, ...docLabel, opacity: prog(s, 0.4, 0.7)}}>TEKS RASMI, CETAKAN SEMULA 2022, DI LAMAN SPR</div>
      <div style={{position: 'absolute', left: X0, top: REG_Y + REG_H + 48, width: DOC_W, ...said(34), ...rise(prog(s, 1.0, 1.4, ARRIVE), 10)}}>
        Kalau nama sudah bertanda tapi jari tiada dakwat, petugas <span style={amber}>tak boleh beri kertas undi.</span>
      </div>
    </div>
  );
};

const Top: React.FC<OverlayProps> = ({t}) => (
  <>
    {/* one scrim across both document scenes: per-scene scrims dip between scenes and the map flashes */}
    <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.84)', opacity: life(t, SAY_FROM, SUM_FROM, 0.4, 0.35)}} />
    <SayScene t={t} />
    <RuleScene t={t} />
  </>
);

const lit = (t: number) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.0, LEAVE));
const ORBIT = orbit(LANDED, SAY_FROM, SUM_FROM, 36, 30); // still under the pin, then a slow orbit under the documents
const ORBIT_END = ORBIT[ORBIT.length - 1];

export const merlimau: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 148},
  label: {series: 'RADAR', topic: 'PRN'},
  coverCard: {
    layout: 'A',
    kicker: 'DAKWAAN PENGUNDI MERLIMAU, 14 NOV',
    big: [{w: 'NAMA DIPOTONG,', s: 'b'}, {w: 'DIA BELUM MENGUNDI', s: 'a'}],
    bigSize: 104,
    sub: 'Katanya jari dia tiada dakwat. Laporan polis dibuat hari itu juga.',
    hero: {kind: 'image', src: 'radar/merlimau/cover_report.png', w: 1080, top: 300},
  },
  dur: DUR,
  date: '14//NOV//2026',
  tag: 'TERKINI',
  headSize: 52,
  head: [
    [{w: 'Pengundi Merlimau dakwa', s: 'b'}],
    [{w: 'nama dia sudah dipotong', s: 'a'}],
    [{w: 'walaupun dia belum mengundi.', s: 'b'}],
  ],
  brief: 'Calon PH dan calon BN sama-sama minta pihak berkuasa siasat segera.',
  pill: 'SPR',
  sources: ['malaysiagazette.com (14 Nov, 3.10 ptg)', 'freemalaysiatoday.com (14 Nov, 3.36 ptg)', 'sinarharian.com.my (14 Nov, 3.50 ptg)', 'spr.gov.my (Peraturan 1981)'],
  barcode: ['PAKSI\\RADAR', '14.11.2026', 'MERLIMAU, MELAKA'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, lit),
  mission: {tone: 'full', target: SCHOOL, land: LAND, place: 'SK MERLIMAU 2', region: 'MERLIMAU, JASIN, MELAKA', time: '14 NOV, KIRA-KIRA 11.45 PAGI'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: SAY_FROM, ...LANDED},
    ...ORBIT,
    {...ORBIT_END, t: DUR, alt: ORBIT_END.alt * 1.1},
  ],
  seals: [{place: 'Melaka', from: 0.15, to: 2.75, style: 'orbit', tag: 'PRN MELAKA, HARI MENGUNDI'}],
  badges: [],
  pins: [{lat: SCHOOL[0], lon: SCHOOL[1], from: LAND - 0.3, to: SAY_FROM - 0.05, label: 'SK Merlimau 2', sub: 'PUSAT MENGUNDI, DUN MERLIMAU', tone: 'amber', side: 'left'}],
  locator: {
    ladder: [
      {name: 'MELAKA', at: 0.3},
      {name: 'JASIN', at: DIVE_FROM + 1.0},
      {name: 'MERLIMAU', at: DIVE_FROM + 1.9},
    ],
    anchors: [],
    box: {at: SCHOOL, km: 0.6, from: 0.4, to: LAND + 0.4},
    until: SAY_FROM,
  },
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: MALAYSIAGAZETTE, FMT, SINAR HARIAN (14 NOV); BERNAMA VIA THE STAR (11 JUL), SINAR HARIAN (1 OGOS). LAPORAN POLIS VIA MALAYSIAGAZETTE. PERATURAN-PERATURAN PILIHAN RAYA (PENJALANAN PILIHAN RAYA) 1981, CETAKAN SEMULA 1 JAN 2022, LAMAN SPR. LAMBANG DAN BENDERA: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.34},
    {at: LAND - 0.3, sfx: 'ping', vol: 0.26},
    {at: SAY_FROM, sfx: 'paper_slide', vol: 0.28},
    {at: SAY_FROM + REPORT_AT.push, sfx: 'whoosh', vol: 0.18},
    {at: SAY_FROM + REPORT_AT.cut, sfx: 'tick', vol: 0.28},
    {at: SAY2_AT + 0.05, sfx: 'type', vol: 0.22},
    {at: SAY2_AT + REPORT_AT.ink, sfx: 'tick', vol: 0.26},
    {at: RULE_FROM + 0.05, sfx: 'cut', vol: 0.26},
    ...REG_MARK_AT.map((at) => ({at: RULE_FROM + at, sfx: 'scan', vol: 0.2})),
  ],
};

export const RadarMerlimau = makeRadar(merlimau);
