// FOKUS, built Thu 3 Dis 2026 night (user pick #1 from the 19:50 recent-news list, closing question A): Sarawak DAP chairman
// Chong Chieng Jen hands the 2 May 2023 Falcon 8X lease agreement, Hornbill board minutes and SSM searches to SPRM Kuching (3 Dis);
// Hornbill (state-owned) says wet lease, above board; PwC says its report is no verification; Premier's dept and Uggah say procedure
// was followed; PBB's Abdul Karim says report it. SPRM silent on record. Polls 12 Dis, early vote 8 Dis. Follow-up to RADAR
// 'Sarawak Chong Digantung' (15 Okt). Facts research/fokus_jetsarawak_facts.md + _assets.md. Hero: claims ledger (claims-board
// family, not in the last 5). Cover A (Borneo Post photo at SPRM). Kit stealth 262.
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {orbit} from './mission/orbit';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './jetswk/dive.json';
import {
  ASK, CHONG_CUES, CHONG_S, ChongBeat, JET_CUES, JET_S, JetBeat, LEASE_CUES, LEASE_S, LeaseBeat, LEDGER_CUES, LEDGER_S, LedgerBeat,
  RAIL_CUES, RAIL_S, RailBeat, S, STATE_CUES, STATE_S, StateBeat,
} from './jetswk/Beats';

const KUCHING: [number, number] = [1.5535, 110.3442];
const OPEN = stateView('Sarawak');
const LANDED = {lat: KUCHING[0] - 0.02, lon: KUCHING[1], alt: 40, tilt: 28, head: 0};
const PIN_FROM = 0.8;
const DIVE_FROM = 2.85;
const LAND = DIVE_FROM + 3.8;
const CHONG_AT = LAND + 2.6; // after the KUCHING landing title clears
const JET_AT = CHONG_AT + CHONG_S;
const LEASE_AT = JET_AT + JET_S;
const LEDGER_AT = LEASE_AT + LEASE_S;
const STATE_AT = LEDGER_AT + LEDGER_S;
const RAIL_AT = STATE_AT + STATE_S;
const SUM_FROM = RAIL_AT + RAIL_S;
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: 'Chong serah perjanjian sewa 2023 kepada SPRM Kuching, 3 Dis.', src: 'CHONG VIA FMT, THE BORNEO POST'},
    {text: 'Hornbill dan kerajaan negeri kata sewaan itu ikut prosedur.', src: 'HORNBILL VIA FMT; UGGAH, DUN 21 OKT'},
  ],
  unknown: ['Sama ada SPRM buka siasatan.', 'Isi sebenar perjanjian: sewa basah atau sewa kering.'],
};
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK) + 1.5, 9.5) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.4) * 20) / 20;
const PATCHES = divePatches(DIVE as DiveSpec);
export const TIMES = {CHONG_AT, JET_AT, LEASE_AT, LEDGER_AT, STATE_AT, RAIL_AT, SUM_FROM, DUR};

const Top: React.FC<OverlayProps> = ({t}) => {
  const cards = prog(t, CHONG_AT - 0.3, CHONG_AT + 0.1, ARRIVE) * (1 - prog(t, SUM_FROM, SUM_FROM + 0.4, LEAVE));
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.86)', opacity: cards}} />
      <ChongBeat T={t - CHONG_AT} />
      <JetBeat T={t - JET_AT} />
      <LeaseBeat T={t - LEASE_AT} />
      <LedgerBeat T={t - LEDGER_AT} />
      <StateBeat T={t - STATE_AT} />
      <RailBeat T={t - RAIL_AT} />
    </>
  );
};

export const jetswk: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  floor: true,
  kit: {style: 'stealth', seed: 262},
  label: {series: 'FOKUS', topic: 'PRN Sarawak'},
  coverCard: {
    layout: 'A',
    kicker: 'PRN SARAWAK. KHAMIS 3 DIS',
    big: [{w: 'JET VVIP SARAWAK', s: 'a'}, {w: '\nDIBAWA KE SPRM'}],
    bigSize: 104,
    sub: 'DAP serah dokumen. Hornbill kata sewaan ikut prosedur.',
    hero: {kind: 'image', src: 'radar/jetswk/chong_borneopost.jpg', w: 1080, top: 300},
  },
  dur: DUR,
  date: '03//DIS//2026',
  tag: 'SPRM KUCHING, KHAMIS 3 DIS',
  headSize: 48,
  head: [[{w: S.head1, s: 'a'}], [{w: S.head2, s: 'b'}], [{w: S.head3, s: 'b'}]],
  brief: S.brief,
  pill: 'SPRM',
  sources: [
    'freemalaysiatoday.com (3 Dis, 11.53 pg dan 2.52 ptg): Hornbill Skyways, PwC, Jabatan Premier, Chong Chieng Jen',
    'theborneopost.com (3 Dis): Chong di SPRM Kuching, gambar Chimon Upon',
    'thestar.com.my (3 Dis, 6.22 ptg): Abdul Karim Rahman Hamzah; (21 Okt): Uggah, angka sewa Chong; (15 Okt)',
    'themalaysiapress.com (3 Dis): Hornbill, laporan PwC untuk cadangan Falcon 7X',
  'dayakdaily.com (Okt): US$71.77 juta, kira-kira RM295.7 juta',
    'Wikimedia Commons: Falcon 8X (foto fail), Uggah (domain awam), Abdul Karim (CC BY 2.0, UNIMAS)',
  ],
  barcode: ['PAKSI\\FOKUS', '03.12.2026', 'PRN SARAWAK'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, (t) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.2, LEAVE))),
  mission: {tone: 'full', target: KUCHING, land: LAND, place: 'KUCHING', region: 'SARAWAK', time: 'KHAMIS 3 DIS'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: CHONG_AT, ...LANDED},
    ...orbit(LANDED, CHONG_AT, DUR, 36),
  ],
  seals: [{place: 'Sarawak', from: 0.15, to: 2.75, style: 'fill'}],
  badges: [],
  pins: [{lat: KUCHING[0], lon: KUCHING[1], from: PIN_FROM, to: DIVE_FROM, label: 'Kuching', sub: 'DOKUMEN DISERAH KEPADA SPRM, 3 DIS', side: 'right'}],
  locator: {
    ladder: [
      {name: 'SARAWAK', at: DIVE_FROM + 0.4},
      {name: 'KUCHING', at: DIVE_FROM + 2.2},
    ],
    anchors: [],
    until: CHONG_AT,
  },
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: FMT, THE BORNEO POST, THE STAR, DAYAKDAILY, THE MALAYSIA PRESS. GAMBAR: THE BORNEO POST (CHIMON UPON), WIKIMEDIA COMMONS. IMEJ SATELIT: ESRI, MAXAR',
  },
  cues: [
    {at: PIN_FROM, sfx: 'ping', vol: 0.22},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.24},
    {at: CHONG_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: CHONG_AT + CHONG_CUES.b, sfx: 'tick', vol: 0.14},
    {at: JET_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: JET_AT + JET_CUES.b, sfx: 'tick', vol: 0.14},
    {at: LEASE_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: LEASE_AT + LEASE_CUES.dry + 0.3, sfx: 'whoosh', vol: 0.16},
    {at: LEASE_AT + LEASE_CUES.c, sfx: 'tick', vol: 0.14},
    {at: LEDGER_AT + 0.1, sfx: 'cut', vol: 0.16},
    ...LEDGER_CUES.map((a) => ({at: LEDGER_AT + a, sfx: 'tick', vol: 0.14})),
    {at: STATE_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: STATE_AT + STATE_CUES.c, sfx: 'tick', vol: 0.14},
    {at: RAIL_AT + 0.1, sfx: 'cut', vol: 0.16},
    ...RAIL_CUES.map((a, i) => ({at: RAIL_AT + a, sfx: i === RAIL_CUES.length - 1 ? 'hit' : 'tick', vol: i === RAIL_CUES.length - 1 ? 0.2 : 0.14})),
  ],
};

export const FokusJetSwk = makeRadar(jetswk);
