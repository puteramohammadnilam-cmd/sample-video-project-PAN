// RADAR, 18 Nov 2026: MCMC appointed TM Technology Services to build SALAM (Sambungan Kabel Dasar Laut MADANI), a ~5,500 km undersea
// cable linking the Peninsula, Sarawak and Sabah, 10 new landing points, RM2.7 bilion from the USP fund, works from mid-Dec 2026,
// phased completion by Q1 2030 (on screen: awal 2030); the existing cable (since 2017) is ~85% used. Sources: FMT/Bernama and SAYS, 17 Nov (secondary; the
// 17 Nov MCMC release was not on mcmc.gov.my yet). Real artifact: MCMC media statement of 12 Oct 2026 (Belanjawan 2027), SALAM sentence.
// Facts: research/radar_salam_facts.md. Spec: research/plan_18nov_batch.md section 3. Never on screen: the Anwar/Macron Singapore
// cable, "internet lebih murah/laju", a drawn route, RM2 bilion / 3,190 km (caption only, as history).
// Open: nationwide, as stories_sarakredit.tsx (v2): whole Malaysia lit as one, one MALAYSIA chip, slow push-in, no state seal or zoom.
// Hero (family LANDING-POINT MAP): 10 pins light one by one on the real map. Then the existing cable bar, the 4 reserved fibre pairs,
// the real MCMC statement. Summary: panel then known. Cover A. Kit: stealth 172.
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {MY_VIEW, MalaysiaLand} from './malaysiaLand';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {MapChips, PinsLayer, pinAt} from './salam/PinsLayer';
import {BarBeat, DOC_S, DocBeat, FIB_S, FibreBeat, WHY_S} from './salam/Beats';
import {X0, W0, kick, life, rise, said} from './salam/style';

const MY = {...MY_VIEW, lat: 7.7, lon: 110.2, alt: MY_VIEW.alt * 0.86}; // closer than the stock view so the 10 pins and names spread out
const HOLD = 2.9; // still camera while the outline draws and the MALAYSIA chip lands (calm intro)
const MAP_FROM = HOLD; // landing pins start on the whole-country view
const MAP_S = 8.6; // 10 pins (0.4 s apart) + two lines of 12 words (kicker included)
const WHY_FROM = MAP_FROM + MAP_S;
const FIB_FROM = WHY_FROM + WHY_S;
const DOC_FROM = FIB_FROM + FIB_S;
const SUM_FROM = DOC_FROM + DOC_S;
const MY_CHIP: [number, number] = [7.6, 107.2]; // South China Sea, between the Peninsula and Borneo: one chip for the whole country

const ASK = 'Bila patut pengguna Sabah dan Sarawak rasa bezanya?'; // draft, user approves before final render
const KNOWN: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [{text: 'TM Technology Services dilantik bina SALAM, RM2.7 bilion.', src: 'MCMC, LAPOR BERNAMA 17 NOV'}],
  unknown: ['Kesan pada harga atau kelajuan internet pengguna.'],
};
const KNOWN_FROM = SUM_FROM;
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const KNOWN_WORDS = wordsOf(...(KNOWN.kind === 'known' ? [...KNOWN.known.map((k) => k.text), ...KNOWN.unknown] : []), ASK);
const SUM_TO = KNOWN_FROM + Math.ceil(Math.max(minSOf(KNOWN, ASK), KNOWN_WORDS / 3 + 0.6) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.15) * 20) / 20;

const amber = (s: string) => <span style={{color: AMBER}}>{s}</span>;
const SH = '0 2px 8px #050505, 0 0 18px #050505';

/** The lines (y 412 to ~600): kicker + one line at a time. */
const Lines: React.FC<{t: number}> = ({t}) => {
  const items: [number, number, string, React.ReactNode, boolean][] = [
    [MAP_FROM + 0.2, MAP_FROM + 4.6, 'KATA MCMC, LAPOR BERNAMA', <>Projek SALAM bernilai {amber('RM2.7\u00a0bilion,')} dibiayai dana USP.</>, true],
    [MAP_FROM + 4.6, WHY_FROM, 'KATA MCMC, LAPOR BERNAMA', <>Kerja dijadual mula {amber('pertengahan Disember,')} siap berperingkat menjelang awal 2030.</>, true],
    [WHY_FROM + 0.1, FIB_FROM, 'LAPOR BERNAMA', <>Kabel sedia ada sejak 2017 sudah kira-kira {amber('85% digunakan.')} Kapasiti baharu akan sokong 5G, cloud dan AI.</>, false],
    [FIB_FROM + 0.1, DOC_FROM, 'KATA MCMC, LAPOR BERNAMA', <>Empat pasang gentian optik dikhaskan untuk {amber('keperluan strategik negara.')}</>, false],
    [DOC_FROM + 0.1, SUM_FROM, 'KENYATAAN MEDIA MCMC, 12 OKT', <>MCMC dah sebut SALAM pada 12 Okt: {amber('tambah kapasiti')} dan daya tahan rangkaian.</>, false],
  ];
  return (
    <>
      {items.map(([a, b, k, node, shade], i) => {
        const v = life(t, a + 0.05, b, 0.35, 0.28);
        return v > 0 ? (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: X0, top: 412, ...kick, opacity: v, textShadow: shade ? SH : undefined}}>{k}</div>
            <div style={{position: 'absolute', left: X0, top: 452, width: W0, ...said, ...rise(v), textShadow: shade ? SH : undefined}}>{node}</div>
          </React.Fragment>
        ) : null;
      })}
    </>
  );
};

const Top: React.FC<OverlayProps> = ({t}) => {
  const k = life(t, WHY_FROM, SUM_FROM, 0.4, 0.35);
  return (
    <>
      <div style={{opacity: 1 - prog(t, WHY_FROM - 0.4, WHY_FROM, LEAVE)}}>
        <MapChips T={t - MAP_FROM} y={1010} />
      </div>
      {k > 0 ? <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.8)', opacity: k}} /> : null}
      <BarBeat T={t - WHY_FROM} />
      <FibreBeat T={t - FIB_FROM} />
      <DocBeat T={t - DOC_FROM} />
      <Lines t={t} />
    </>
  );
};

const Over: React.FC<OverlayProps> = (p) => (
  <>
    <MalaysiaLand {...p} out={WHY_FROM - 0.6} chipAt={MY_CHIP} />
    <PinsLayer {...p} from={MAP_FROM} to={WHY_FROM + 0.2} />
  </>
);

// the whole country lit amber as one (Peninsula, Sabah, Sarawak in one mask), dimmer under the scrim
const myLit = (t: number) => 0.3 * prog(t, 0.6, 1.4, ARRIVE) * (1 - prog(t, WHY_FROM - 0.3, WHY_FROM + 0.4, LEAVE)) + 0.22 * prog(t, WHY_FROM, WHY_FROM + 0.5, ARRIVE);
// one slow straight push-in over the whole country (no turn: Malaysia stays upright, no zoom onto any one state)
const PUSH_END = {...MY, alt: MY.alt * 0.9};

export const salam: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 172},
  label: {series: 'RADAR', topic: 'Digital'},
  coverCard: {
    layout: 'A',
    kicker: 'KATA MCMC, LAPOR BERNAMA 17 NOV',
    big: [{w: 'KABEL DASAR LAUT', s: 'b'}, {w: 'RM2.7 BILION', s: 'a'}],
    bigSize: 112,
    sub: 'Kira-kira 5,500 km, sambung Semenanjung, Sabah dan Sarawak. Siap berperingkat menjelang awal 2030.',
    hero: {kind: 'image', src: 'radar/salam/cover_hero.jpg', w: 940, top: 600},
  },
  dur: DUR,
  date: '17//NOV//2026',
  tag: 'SELASA 17 NOV',
  headSize: 52,
  head: [
    [{w: 'Kabel dasar laut', s: 'a'}],
    [{w: 'kira-kira 5,500 km sambung', s: 'b'}],
    [{w: 'Semenanjung, Sabah dan Sarawak.', s: 'b'}],
  ],
  brief: 'MCMC lantik TM Technology Services bina SALAM. Kerja dijadual mula pertengahan Disember.',
  pill: 'MCMC',
  sources: ['freemalaysiatoday.com (17 Nov, Bernama)', 'says.com/my (17 Nov)', 'mcmc.gov.my (kenyataan media 12 Okt)'],
  barcode: ['PAKSI\\RADAR', '17.11.2026', 'DIGITAL'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'}],
  hl: {'seasia_malaysia.png': myLit},
  cam: [
    {t: 0, ...MY},
    {t: HOLD, ...MY},
    {t: DUR, ...PUSH_END},
  ],
  seals: [],
  badges: [],
  pins: [],
  overlay: Over,
  top: Top,
  summary: {
    beats: [
      {...KNOWN, from: KNOWN_FROM, to: SUM_TO},
    ],
    ask: ASK,
    credit: 'SUMBER: MCMC, LAPOR FMT, BERNAMA DAN SAYS (17 NOV). KENYATAAN MEDIA MCMC, 12 OKT 2026 (TANGKAP LAYAR PDF). LAMBANG DAN BENDERA: WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: 0.9, sfx: 'ping', vol: 0.26}, // MALAYSIA chip lands
    ...Array.from({length: 10}, (_, i) => ({at: MAP_FROM + pinAt(i), sfx: 'tick', vol: 0.16})),
    {at: MAP_FROM + pinAt(9) + 0.9, sfx: 'blip', vol: 0.2}, // no-route chip
    {at: WHY_FROM, sfx: 'cut', vol: 0.28},
    {at: WHY_FROM + 0.8, sfx: 'whoosh', vol: 0.22},
    {at: WHY_FROM + 1.9, sfx: 'impact', vol: 0.24},
    {at: FIB_FROM, sfx: 'cut', vol: 0.26},
    {at: FIB_FROM + 1.8, sfx: 'blip', vol: 0.2},
    {at: DOC_FROM, sfx: 'cut', vol: 0.26},
    {at: DOC_FROM + 2.2, sfx: 'ping', vol: 0.22},
  ],
};

export const RadarSalam = makeRadar(salam);
