// RADAR, built Selasa 8 Dis 2026 (user pick #2 from the 09:45 recent-news list). KDN written reply dated 7 Dis (Saifuddin Nasution,
// to Ramkarpal Singh PH-Bukit Gelugor; Kosmo 8 Dis verbatim, The Star 8 Dis): no official confirmation the US tried to topple the
// government; police opened an investigation paper (foreign interference, sovereignty); 12 reports, statements recorded incl. Hadi.
// Claim: Hadi, Muktamar PAS ke-72, Kota Bharu, Sabtu 5 Sep (Malaysiakini 783614, verbatim checked 8 Dis). Facts
// research/radar_hadias_facts.md, plan research/plan_hadias.md. Nationwide: whole Malaysia lit as one, slow push to Putrajaya.
// Hero: NEW FAMILY case file (12 report forms file into one investigation paper). Cover B (post before: C). Kit stealth 276
// (politics = stealth); hero SFX paper_slide on the forms (2 posts before: scan, receipt).
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {MY_VIEW, MalaysiaLand} from './malaysiaLand';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {
  ASK, CLAIM_CUES, CLAIM_S, ClaimBeat, DENY_CUES, DENY_S, DenyBeat, FILE_CUES, FILE_S, FileBeat, KDN_CUES, KDN_S, KdnBeat, S,
} from './hadias/Beats';

const HOLD = 2.9;
const CLAIM_AT = 5.8; // head (12 words) + brief (7) read over the map from frame 0
const DENY_AT = CLAIM_AT + CLAIM_S;
const FILE_AT = DENY_AT + DENY_S;
const KDN_AT = FILE_AT + FILE_S;
const SUM_FROM = KDN_AT + KDN_S;
const MY_CHIP: [number, number] = [3.4, 108.2];
const PUTRAJAYA = {lat: 3.6, lon: 102.2, alt: 3000, tilt: 0, head: 0};

const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: 'Polis menerima 12 laporan.', src: 'KDN, 7 DIS'},
    {text: 'Keterangan Abdul Hadi telah dirakam.', src: 'KDN, 7 DIS'},
    {text: 'Kedutaan AS menafikan dakwaan itu.', src: 'KDN, 7 DIS'},
  ],
  unknown: ['Bilakah siasatan polis akan selesai?', 'Apakah hasil siasatan polis?'],
};
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK) + 0.5, 8) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.4) * 20) / 20;
export const TIMES = {CLAIM_AT, DENY_AT, FILE_AT, KDN_AT, SUM_FROM, DUR};

const Over: React.FC<OverlayProps> = (p) => <MalaysiaLand {...p} out={HOLD} chipAt={MY_CHIP} />;
const Top: React.FC<OverlayProps> = ({t}) => {
  const cards = prog(t, CLAIM_AT - 0.3, CLAIM_AT + 0.1) * (1 - prog(t, SUM_FROM, SUM_FROM + 0.4, LEAVE));
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.86)', opacity: cards}} />
      <ClaimBeat T={t - CLAIM_AT} />
      <DenyBeat T={t - DENY_AT} />
      <FileBeat T={t - FILE_AT} />
      <KdnBeat T={t - KDN_AT} />
    </>
  );
};
const myLit = (t: number) => 0.3 * prog(t, 0.6, 1.4, ARRIVE);

export const hadias: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 276},
  label: {series: 'RADAR', topic: 'Politik'},
  coverCard: {
    layout: 'B',
    kicker: 'JAWAPAN BERTULIS KDN, 7 DIS',
    big: [{w: 'DAKWAAN HADI: AS PERNAH'}, {w: '\nCUBA JATUHKAN KERAJAAN BN'}, {w: '\nSIASATAN POLIS MASIH BERJALAN', s: 'a'}],
    bigSize: 70,
    sub: 'KDN: belum ada pengesahan rasmi. Kedutaan AS menafikan.',
    hero: {kind: 'image', src: 'radar/hadias/hadi_star_4251610.jpg', w: 860, top: 830},
  },
  dur: DUR,
  date: '08//DIS//2026',
  tag: 'PARLIMEN, JAWAPAN BERTULIS 7 DIS',
  headSize: 56,
  head: [[{w: S.head1, s: 'a'}], [{w: S.head2, s: 'a'}], [{w: S.head3, s: 'b'}]],
  brief: S.brief,
  pill: 'KDN',
  sources: [
    'kosmo.com.my (8 Dis): Polis terima 12 laporan, dakwaan Hadi AS cuba jatuhkan kerajaan',
    'thestar.com.my (8 Dis): No definitive conclusion yet on Hadi\'s US interference claim, probe ongoing, Parliament told',
    'malaysiakini.com (5 Sep): ucapan penggulungan Muktamar PAS ke-72',
    'thestar.com.my (7 Sep): US denies interference in M\'sian leadership (penafian Kedutaan AS, 6 Sep)',
  ],
  barcode: ['PAKSI\\RADAR', '08.12.2026', 'PARLIMEN'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'}],
  hl: {'seasia_malaysia.png': myLit},
  cam: [
    {t: 0, ...MY_VIEW},
    {t: HOLD, ...MY_VIEW},
    {t: DUR, ...PUTRAJAYA},
  ],
  seals: [],
  badges: [],
  pins: [],
  overlay: Over,
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: JAWAPAN BERTULIS KDN DI PARLIMEN (7 DIS 2026), DIPETIK KOSMO DAN THE STAR (8 DIS 2026); MALAYSIAKINI (5 SEP 2026); PENAFIAN KEDUTAAN AS, THE STAR (7 SEP 2026). FOTO: THE STAR. IMEJ SATELIT: ESRI',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.12}, // 0.3 peaked 5 dB over the rest and capped loudnorm at -17 LUFS
    {at: HOLD, sfx: 'whoosh', vol: 0.22},
    {at: CLAIM_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: CLAIM_AT + CLAIM_CUES.q, sfx: 'type', vol: 0.14},
    {at: CLAIM_AT + CLAIM_CUES.ctx, sfx: 'tick', vol: 0.15},
    {at: DENY_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: DENY_AT + DENY_CUES.q, sfx: 'type', vol: 0.14},
    {at: FILE_AT + 0.1, sfx: 'cut', vol: 0.16},
    ...FILE_CUES.slips.map((s) => ({at: FILE_AT + s, sfx: 'paper_slide', vol: 0.13})),
    {at: FILE_AT + FILE_CUES.fold, sfx: 'file_drop', vol: 0.24},
    {at: FILE_AT + FILE_CUES.fold + 0.7, sfx: 'stamp', vol: 0.2},
    {at: FILE_AT + FILE_CUES.reason, sfx: 'tick', vol: 0.15},
    {at: KDN_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: KDN_AT + KDN_CUES.q, sfx: 'type', vol: 0.14},
    {at: KDN_AT + KDN_CUES.status, sfx: 'tick', vol: 0.16},
  ],
};

export const RadarHadiAs = makeRadar(hadias);
