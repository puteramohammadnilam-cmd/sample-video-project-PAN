// FOKUS, built Thu 3 Dis 2026 morning (user pick #1 from the 06:50 recent-news list, "make it fokus ... bold"): SPM 2026 leak
// confirmed Wed 2 Dis at IPK Perak, Ipoh (Pengarah Peperiksaan Ab Aziz Mamat + Ketua Polis Perak Mohd Alwi Zainal Abidin). 8 papers,
// one strongroom traced by kod matrik, lone entry on CCTV, sack cut and retaped, 3 teachers remanded, resit 11-21 Jan 2027.
// Follows our 25 Nov RADAR (Moral claim; LP later said Moral was not a leak). Facts research/fokus_spmbocor2_facts.md + AWANI transcript.
// Hero: ink-line 3D strongroom (3D set family, 1 in the last 5) + kod matrik trace + official presser clip. Cover A. Kit tactical 257.
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {orbit} from './mission/orbit';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './spmbocor2/dive.json';
import {VAULT_CUES, VAULT_LEN, VaultStage} from './spmbocor2/Vault3D';
import {CLIP_S, ClipBeat} from './spmbocor2/Clip';
import {ASK, RESIT_CUES, RESIT_S, ResitBeat, S, SUS_CUES, SUS_S, SuspectBeat, TRACE_CUES, TRACE_S, TraceBeat, VAULT_CHIPS, VAULT_TEXT_S} from './spmbocor2/Beats';

const IPOH: [number, number] = [4.5975, 101.0901];
const OPEN = stateView('Perak');
const LANDED = {lat: IPOH[0] - 0.02, lon: IPOH[1], alt: 40, tilt: 28, head: 0};
const PIN_FROM = 0.8;
const DIVE_FROM = 2.85;
const LAND = DIVE_FROM + 3.2;
const TRACE_AT = LAND + 1.9; // after the IPOH · PERAK landing title clears
const VAULT_AT = TRACE_AT + TRACE_S;
const VAULT_S = Math.max(VAULT_LEN, VAULT_TEXT_S);
const CLIP_AT = VAULT_AT + VAULT_S;
const SUS_AT = CLIP_AT + CLIP_S;
const RESIT_AT = SUS_AT + SUS_S;
const SUM_FROM = RESIT_AT + RESIT_S;
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: 'SOP: kunci dan kod bilik kebal dipegang dua orang berbeza.', src: 'LEMBAGA PEPERIKSAAN, SIDANG MEDIA 2 DIS'},
    {text: 'Kertas Pendidikan Moral tiada dalam senarai. LP kata dakwaan 25 Nov bukan kebocoran.', src: 'LEMBAGA PEPERIKSAAN, 25 NOV DAN 2 DIS'},
    {text: 'Disiasat bawah Akta Rahsia Rasmi, Kanun Keseksaan 203A dan Akta Komunikasi 233.', src: 'POLIS PERAK, SIDANG MEDIA 2 DIS'},
  ],
  unknown: ['Tarikh keputusan SPM 2026.', 'Sama ada mereka akan didakwa di mahkamah.'],
};
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK) + 1.5, 9.5) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.4) * 20) / 20;
const PATCHES = divePatches(DIVE as DiveSpec);
export const TIMES = {TRACE_AT, VAULT_AT, CLIP_AT, SUS_AT, RESIT_AT, SUM_FROM, DUR};

const stageK = (t: number, a: number, b: number) => prog(t, a - 0.2, a + 0.3, ARRIVE) * (1 - prog(t, b - 0.3, b + 0.1, LEAVE));
const Top: React.FC<OverlayProps> = ({t}) => {
  const cards = prog(t, TRACE_AT - 0.3, TRACE_AT + 0.1, ARRIVE) * (1 - prog(t, SUM_FROM, SUM_FROM + 0.4, LEAVE));
  return (
    <>
      {/* the landed Ipoh map keeps orbiting under the cards (moving background) */}
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.84)', opacity: cards}} />
      <TraceBeat T={t - TRACE_AT} />
      <VaultStage T={t - VAULT_AT} k={stageK(t, VAULT_AT, CLIP_AT)} chips={VAULT_CHIPS} />
      <ClipBeat t={t} at={CLIP_AT} />
      <SuspectBeat T={t - SUS_AT} />
      <ResitBeat T={t - RESIT_AT} />
    </>
  );
};

export const spmbocor2: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  floor: true,
  kit: {style: 'tactical', seed: 257},
  label: {series: 'FOKUS', topic: 'Sekolah'},
  coverCard: {
    layout: 'A',
    kicker: 'DISAHKAN LP DAN POLIS, RABU 2 DIS',
    big: [{w: '8 KERTAS SPM', s: 'a'}, {w: '\nBOCOR DARI'}, {w: '\nSATU BILIK KEBAL'}],
    bigSize: 118,
    sub: 'CCTV: seorang penyelia masuk seorang diri. 420,828 calon terjejas.',
    hero: {kind: 'image', src: 'radar/spmbocor2/cover3d.png', w: 1080, top: 0},
  },
  dur: DUR,
  date: '03//DIS//2026',
  tag: 'IPK PERAK, IPOH, RABU 2 DIS',
  headSize: 50,
  head: [[{w: S.head1, s: 'a'}], [{w: S.head2, s: 'b'}], [{w: S.head3, s: 'b'}]],
  brief: S.brief,
  pill: 'LP + POLIS',
  sources: [
    'Astro AWANI (YouTube, 2 Dis): sidang media Pengarah Peperiksaan + Ketua Polis Perak, IPK Perak',
    'kosmo.com.my (2 Dis, 6.54 hingga 11.43 mlm): LP, Polis Perak, Bernama',
    'berita.rtm.gov.my (2 Dis, 6.44 ptg): Mohd Alwi Zainal Abidin',
  ],
  barcode: ['PAKSI\\FOKUS', '03.12.2026', 'SPM BOCOR'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, (t) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.2, LEAVE))),
  mission: {tone: 'calm', target: IPOH, land: LAND, place: 'IPOH', region: 'PERAK', time: 'RABU 2 DIS'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: TRACE_AT, ...LANDED},
    ...orbit(LANDED, TRACE_AT, DUR, 36),
  ],
  seals: [{place: 'Perak', from: 0.15, to: 2.75, style: 'fill'}],
  badges: [],
  pins: [{lat: IPOH[0], lon: IPOH[1], from: PIN_FROM, to: DIVE_FROM, label: 'Bilik kebal peperiksaan', sub: 'IPOH. LOKASI TEPAT TIDAK DIDEDAHKAN', side: 'right'}],
  locator: {
    ladder: [
      {name: 'PERAK', at: DIVE_FROM + 0.4},
      {name: 'IPOH', at: DIVE_FROM + 1.8},
    ],
    anchors: [],
    until: TRACE_AT,
  },
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: LEMBAGA PEPERIKSAAN, POLIS PERAK (SIDANG MEDIA 2 DIS, ASTRO AWANI), BERNAMA, KOSMO, RTM. GRAFIK 3D: ILUSTRASI PAKSI. IMEJ SATELIT: ESRI, MAXAR',
  },
  cues: [
    {at: PIN_FROM, sfx: 'ping', vol: 0.22},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.24},
    {at: LAND, sfx: 'ping', vol: 0.18},
    {at: TRACE_AT + TRACE_CUES.code, sfx: 'decode', vol: 0.16},
    {at: TRACE_AT + TRACE_CUES.lock, sfx: 'hit', vol: 0.2},
    {at: VAULT_AT + 0.3, sfx: 'whoosh', vol: 0.18},
    {at: VAULT_AT + VAULT_CUES.one, sfx: 'blip', vol: 0.18},
    {at: VAULT_AT + VAULT_CUES.open, sfx: 'g_hit_bolt', vol: 0.2},
    {at: VAULT_AT + VAULT_CUES.cut, sfx: 'cut', vol: 0.18},
    {at: VAULT_AT + VAULT_CUES.phone, sfx: 'tick', vol: 0.16},
    {at: CLIP_AT + 0.1, sfx: 'cut', vol: 0.14},
    {at: SUS_AT + SUS_CUES.big, sfx: 'hit', vol: 0.18},
    {at: RESIT_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: RESIT_AT + RESIT_CUES.today, sfx: 'blip', vol: 0.16},
  ],
};

export const FokusSpmBocor2 = makeRadar(spmbocor2);
