// RADAR PLKN, 16 Nov 2026: at the Siri 4/2026 passing-out parade in Bagan Datuk (Perak), DPM Ahmad Zahid Hamidi proposed
// extending PLKN 3.0 training from 45 days to "sekurang-kurangnya 90 hari atau 180 hari", subject to government finances
// (Bernama via The Sun, FMT 11.56, Kosmo 12.20). A cadangan: no date, no cabinet decision found.
// Facts: research/radar_plkn_facts.md. Photo: Bernama via The Sun, research/plkn_src/sun_tamat.jpg.
// Open: calm Perak with the seal and a pin on Bagan Datuk (light open, no state dive). Hero: real-date calendar (Okt 2026 to Mac 2027),
// 45 days solid, 90 and 180 hollow "contoh kiraan PAKSI jika mula 3 Okt", Zahid's name card between the two halves.
// Summary: known (45 hari now; what nobody has answered) with 45/90/180 answer chips. Cover A with the event photo. Kit: stealth 158.
import React from 'react';
import {ARRIVE, prog} from '../../lib/motion';
import {SANS} from '../../lib/fonts';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {AMBER, MONO} from './ui';
import {INK} from './hpg/Targets';
import {Cal, CalStatus, PHASE_A, PHASE_B} from './plkn/Cal';
import {CARD_AT, ZahidCard, ZahidLines} from './plkn/Card';

const BAGAN_DATUK: [number, number] = [3.9905891, 100.7864404]; // OSM town node; the parade was at Kompleks Sukan Bagan Datuk (Bernama photo caption); the 269 Hutan Melintang trainees are one of eight centres
const VIEW = {lat: 4.1, lon: 101.2, alt: 2300, tilt: 0, head: 0};

// Length: every beat is cut to its reading time at 3 words a second.
const OPEN_TO = 2.8; // seal and pin 0.15 to 2.75 on the still view (calm intro)
const A_FROM = OPEN_TO;
const CARD_FROM = A_FROM + PHASE_A.len + 0.1;
const CARD_S = 6.0; // 19 words in two lines (line 1 in at 0.9, line 2 in at 3.3)
const B_FROM = CARD_FROM + CARD_S + 0.1;
const SUM_FROM = B_FROM + PHASE_B.len + 0.1;

const ASK = 'Berapa hari patut latihan PLKN?'; // draft: the user OKs the closing question before the final render
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [{text: 'Zahid cadang 90 hingga 180 hari. Belum diputuskan.', src: 'BERNAMA, 16 NOV'}],
  unknown: ['Calon SPM 2026 dipanggil pada 2027?', 'Bertembung dengan matrikulasi atau universiti?'],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...(STATUS.kind === 'known' ? [...STATUS.known.map((k) => k.text), ...STATUS.unknown] : []), ASK);
const CHIP_HOLD = 1.0; // 45 / 90 / 180 sit under the question for this long
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10 + CHIP_HOLD;
const DUR = Math.round((SUM_TO + 0.2) * 20) / 20;

export const CHIPS_Y = 1438; // chips 1438 to ~1494: question card ends ~1417, credit starts 1514
const Chips: React.FC<{t: number}> = ({t}) => {
  const at = SUM_TO - CHIP_HOLD - 0.4;
  const k = prog(t, at, at + 0.5, ARRIVE);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 64, top: CHIPS_Y, width: 880, display: 'flex', gap: 16, opacity: k, transform: `translateY(${(1 - k) * 14}px)`}}>
      {['45', '90', '180'].map((n) => (
        <div key={n} style={{flex: 1, border: `3px solid ${AMBER}`, background: 'rgba(5,5,5,0.9)', padding: '0', textAlign: 'center'}}>
          <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, letterSpacing: -1, color: INK}}>{n}</span>
          <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, color: AMBER, marginLeft: 8}}>HARI</span>
        </div>
      ))}
    </div>
  );
};

const Top: React.FC<OverlayProps> = ({t}) => (
  <>
    <Cal t={t} from={A_FROM} phase={PHASE_A} />
    <ZahidCard t={t} from={CARD_FROM} to={CARD_FROM + CARD_S} />
    <Cal t={t} from={B_FROM} phase={PHASE_B} />
  </>
);

const CREDIT = 'SUMBER: BERNAMA (THE SUN, FMT, KOSMO), 16 NOV. FOTO: BERNAMA VIA THE SUN. LAMBANG: WIKIMEDIA COMMONS. TARIKH CONTOH: KIRAAN PAKSI';
const Credit: React.FC<{t: number}> = ({t}) => {
  const k = prog(t, SUM_FROM + 0.3, SUM_FROM + 0.8, ARRIVE);
  if (k <= 0) return null;
  return <div style={{position: 'absolute', left: 64, top: 1514, width: 890, fontFamily: MONO, fontWeight: 500, fontSize: 22, lineHeight: 1.3, letterSpacing: 0, color: '#8C8C88', opacity: k}}>{CREDIT}</div>;
};

const Front: React.FC<OverlayProps> = ({t}) => (
  <>
    <CalStatus t={t} from={A_FROM} phase={PHASE_A} />
    <ZahidLines t={t} from={CARD_FROM} to={CARD_FROM + CARD_S} />
    <CalStatus t={t} from={B_FROM} phase={PHASE_B} />
    <Chips t={t} />
    <Credit t={t} />
  </>
);

export const plkn: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  floor: true,
  kit: {style: 'stealth', seed: 158},
  label: {series: 'RADAR', topic: 'Belia'},
  coverCard: {
    layout: 'A',
    kicker: 'SEKARANG 45 HARI. BELUM DIPUTUSKAN',
    big: [{w: 'ZAHID CADANG', s: 'a'}, {w: 'PLKN 90 HINGGA', s: 'b'}, {w: '180 HARI', s: 'b'}],
    bigSize: 118,
    sub: 'Bergantung kepada kewangan kerajaan.',
    hero: {kind: 'image', src: 'radar/plkn/cover.jpg', w: 1080, top: 230},
  },
  dur: DUR,
  date: '16//NOV//2026',
  tag: 'PLKN, CADANGAN',
  headSize: 50,
  head: [
    [{w: 'Zahid cadang latihan PLKN', s: 'a'}],
    [{w: 'dipanjangkan kepada 90', s: 'b'}],
    [{w: 'hingga 180 hari.', s: 'b'}],
  ],
  brief: 'Kata Timbalan Perdana Menteri di Bagan Datuk, Isnin 16 Nov. Sekarang 45 hari. Belum diputuskan.',
  pill: 'BERNAMA',
  sources: ['thesun.my (Bernama, 16 Nov)', 'freemalaysiatoday.com (16 Nov, 11.56 pg)', 'kosmo.com.my (16 Nov, 12.20 tgh)'],
  barcode: ['PAKSI\\RADAR', '16.11.2026', 'BAGAN DATUK'],
  patches: [WORLD, {tex: 'peninsula_z9.jpg', box: [98.4, 0.6, 105.0, 7.2]}],
  hl: {},
  cam: [
    {t: 0, ...VIEW},
    {t: OPEN_TO, ...VIEW},
    {t: SUM_FROM, ...VIEW, lat: VIEW.lat + 0.1, alt: VIEW.alt * 0.97},
    {t: DUR, ...VIEW, lat: VIEW.lat + 0.2, alt: VIEW.alt * 0.93},
  ],
  seals: [{place: 'Perak', from: 0.15, to: 2.75, lat: 4.75, lon: 101.1, size: 130}],
  badges: [],
  pins: [{lat: BAGAN_DATUK[0], lon: BAGAN_DATUK[1], from: 0.15, to: 2.75, label: 'Bagan Datuk', sub: 'PERBARISAN TAMAT, 16 NOV', tone: 'amber', side: 'left'}],
  top: Top,
  front: Front,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    lift: 45, // room for the answer chips between the question card and the credit line
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: A_FROM, sfx: 'cut', vol: 0.24},
    {at: A_FROM + 0.8, sfx: 'tick', vol: 0.2},
    {at: A_FROM + 3.2, sfx: 'stamp', vol: 0.32},
    {at: CARD_FROM, sfx: 'cut', vol: 0.26},
    {at: CARD_FROM + CARD_AT.line2, sfx: 'tick', vol: 0.2},
    {at: B_FROM, sfx: 'cut', vol: 0.24},
    {at: B_FROM + 2.4, sfx: 'stamp', vol: 0.3},
    {at: B_FROM + 6.0, sfx: 'stamp', vol: 0.3},
    {at: B_FROM + 6.7, sfx: 'impact', vol: 0.3},
  ],
};

export const RadarPlkn = makeRadar(plkn);
