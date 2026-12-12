// RADAR, built Wed 2 Dis 2026 (user pick #16 from the 06:47 recent-news list, "make content"): 46,384 PATI sent home 1 Jan to 5 Okt 2026,
// Saifuddin's written Parliament reply to Teresa Kok (FMT 1/2 Dis): Indonesia 17,438, Myanmar 11,569, Bangladesh 5,717, Filipina 3,825,
// Thailand 1,926. Malaysia-first (memory feedback-myanmar-stance): cost card (RM1.87 juta a day for 20,775 detainees, JIM via Utusan 15 Mei;
// 1,476 Myanmar nationals home on Myanmar navy ships 29 Sep, KDN via The Star 17 Nov; no official return-cost figure found). Facts research/radar_patipulang_facts.md, plan research/plan_patipulang.md.
// Hero: globe flight family, five routes to scale (not travel routes). Cover B. Kit tactical 254.
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {ASIA, WORLD} from './card';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {ASK, COST_CUES, COST_S, CostCard, ROUTES, ROUTES_S, ROUTE_CUES, RoutesMap, RoutesSrc, RoutesText, S, routeAt} from './patipulang/Beats';

const MY_VIEW = {lat: 2.2, lon: 103.5, alt: 4200, tilt: 0, head: 0};
const SEA_VIEW = {lat: 29.5, lon: 105.0, alt: 28000, tilt: 0, head: 0}; // routes sit between the text (y 700) and the head block (y 1120)
const SEAL_TO = 2.75;
const PULL = 3.0; // pull out from Malaysia to the region
const ROUTES_AT = PULL + 2.9; // slow-camera rule: 5.5x pull-out needs ≥2.4 s
const COST_AT = ROUTES_AT + ROUTES_S;
const SUM_FROM = COST_AT + COST_S;
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: '46,384 PATI dihantar pulang, 1 Jan hingga 5 Okt.', src: 'JAWAPAN BERTULIS KDN, LAPOR FMT 1 DIS'},
    {text: 'Kos jaga tahanan depoh RM1.87 juta sehari, pada 31 Mac.', src: 'JABATAN IMIGRESEN VIA UTUSAN, 15 MEI'},
  ],
  unknown: ['Kos hantar pulang tahun ini.', 'Bilangan tahanan dalam depoh sekarang.'],
};
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK) + 1.5, 9.5) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.4) * 20) / 20;
export const TIMES = {ROUTES_AT, COST_AT, SUM_FROM, DUR};

const Under: React.FC<OverlayProps> = (p) => <RoutesMap {...p} at={ROUTES_AT} to={COST_AT + 0.2} />;
const Top: React.FC<OverlayProps> = ({t}) => {
  const top = prog(t, ROUTES_AT, ROUTES_AT + 0.5, ARRIVE) * (1 - prog(t, COST_AT, COST_AT + 0.5, LEAVE));
  const card = prog(t, COST_AT - 0.3, COST_AT + 0.1, ARRIVE) * (1 - prog(t, SUM_FROM, SUM_FROM + 0.4, LEAVE));
  return (
    <>
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 760, background: 'linear-gradient(180deg, rgba(5,5,5,0.9) 0%, rgba(5,5,5,0.8) 80%, rgba(5,5,5,0))', opacity: top}} />
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.88)', opacity: card}} />
      <RoutesText t={t} at={ROUTES_AT} to={COST_AT} />
      <RoutesSrc t={t} at={ROUTES_AT} to={COST_AT} />
      <CostCard T={t - COST_AT} />
    </>
  );
};

export const patipulang: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  floor: true,
  kit: {style: 'tactical', seed: 254},
  label: {series: 'RADAR', topic: 'PATI'},
  coverCard: {
    layout: 'B',
    kicker: 'JAWAPAN BERTULIS PARLIMEN, 1 JAN HINGGA 5 OKT',
    big: [{w: '46,384 PATI', s: 'a'}, {w: 'DIHANTAR PULANG'}],
    bigSize: 104,
    sub: 'Paling ramai Indonesia, Myanmar dan Bangladesh. Siapa tanggung kosnya?',
    hero: {kind: 'map', pose: SEA_VIEW, hl: {}},
  },
  dur: DUR,
  date: '02//DIS//2026',
  tag: 'JAWAPAN BERTULIS PARLIMEN',
  headSize: 52,
  head: [[{w: S.head1, s: 'a'}], [{w: S.head2, s: 'b'}], [{w: S.head3, s: 'b'}]],
  brief: S.brief,
  pill: 'KDN',
  sources: [
    'freemalaysiatoday.com (1 dan 2 Dis): jawapan bertulis Saifuddin kepada Teresa Kok',
    'utusan.com.my (15 Mei): kos depoh, Jabatan Imigresen',
    'thestar.com.my (17 Nov): jawapan KDN, warga Myanmar',
  ],
  barcode: ['PAKSI\\RADAR', '02.12.2026', 'PATI'],
  patches: [WORLD, {tex: 'asia.jpg', box: ASIA}],
  hl: {},
  cam: [
    {t: 0, ...MY_VIEW},
    {t: PULL, ...MY_VIEW},
    {t: ROUTES_AT - 0.2, ...SEA_VIEW},
    {t: COST_AT, ...SEA_VIEW, alt: 27000},
    {t: DUR, ...SEA_VIEW, alt: 26000},
  ],
  seals: [
    {place: 'Malaysia', from: 0.15, to: SEAL_TO, style: 'fill', tag: 'DIHANTAR PULANG DARI SINI'},
    ...ROUTES.map((r, i) => ({place: r.place, from: ROUTES_AT + routeAt(i) + 0.6, to: COST_AT, size: 84})),
  ],
  badges: [],
  pins: [],
  underlay: Under,
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: KDN VIA FMT DAN THE STAR, JABATAN IMIGRESEN VIA UTUSAN. LAMBANG DAN BENDERA: WIKIMEDIA COMMONS, DOMAIN AWAM',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.24},
    {at: PULL, sfx: 'whoosh', vol: 0.22},
    ...ROUTE_CUES.map((a) => ({at: ROUTES_AT + a, sfx: 'tick', vol: 0.16})),
    {at: COST_AT + 0.1, sfx: 'cut', vol: 0.18},
    {at: COST_AT + COST_CUES.big, sfx: 'hit', vol: 0.2},
    {at: COST_AT + COST_CUES.l2, sfx: 'tick', vol: 0.14},
  ],
};

export const RadarPatiPulang = makeRadar(patipulang);
