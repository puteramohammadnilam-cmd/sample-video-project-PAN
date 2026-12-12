// RADAR, built Fri 4 Dis 2026 night (user pick "make ecrl" from the evening recent-news list). Follow-up to the 19 Okt fare post
// (stories_ecrl.tsx) and the 1 Nov KB Sentral post. MRL statement via Bernama 3 Dis + SoyaCincau 4 Dis: ECRL tickets on sale
// online only at www.ecrl.com.my from Sat 5 Dis 12.01 tengah hari, counters from 12 Dis, service Gombak to Kota Bharu from 12 Dis,
// 30% off Economy (Express and Transit) for trips 12 Dis to 12 Jan 2027, not with concession fares. Facts
// research/radar_ecrl_tiket_facts.md. Nationwide line through 4 states: whole Malaysia lit as one (one chip), then one slow straight
// push onto the line (no state seal). Hero: TICKET (new family), paper economy ticket, both classes cut 30%. Cover C (post before: A).
// Kit stealth 266; hero SFX impact on the -30% stamp (2 posts before: hit, hit).
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {MY_VIEW, MalaysiaLand} from './malaysiaLand';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {ASK, CONC_CUES, CONC_S, ConcBeat, ROUTE_DRAW, Route, S, TICKET_CUES, TICKET_S, TicketBeat, WHERE_CUES, WHERE_S, WhereBeat} from './ecrltiket/Beats';

const MY = MY_VIEW;
const HOLD = 2.9; // still whole-Malaysia view while the outline draws and the chip lands (calm intro)
const PUSH_S = 2.8; // one slow straight push onto the line (no turn)
const ROUTE_AT = HOLD + 0.4;
const WHERE_AT = ROUTE_AT + 0.2 + ROUTE_DRAW + 1.2; // line complete, stop names held before the cards
const TICKET_AT = WHERE_AT + WHERE_S;
const CONC_AT = TICKET_AT + TICKET_S;
const SUM_FROM = CONC_AT + CONC_S;
const MY_CHIP: [number, number] = [3.4, 108.2]; // South China Sea: one chip for the whole country
const LINE_VIEW = {lat: 4.6, lon: 102.75, alt: 3300, tilt: 0, head: 0};

const STATUS: SummaryBeat = {
  kind: 'log',
  from: 0,
  to: 0,
  entries: [
    {time: '5 DIS', text: 'Tiket dijual, ecrl.com.my.'},
    {time: '12 DIS', text: 'Tren mula, kaunter dibuka.'},
    {time: '12 JAN', text: 'Diskaun 30% tamat.'},
  ],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...(STATUS.kind === 'log' ? STATUS.entries.flatMap((e) => [e.time, e.text]) : []), ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.3) * 20) / 20;
export const TIMES = {ROUTE_AT, WHERE_AT, TICKET_AT, CONC_AT, SUM_FROM, DUR};

const Over: React.FC<OverlayProps> = (p) => (
  <>
    <MalaysiaLand {...p} out={HOLD} chipAt={MY_CHIP} />
    <Route {...p} from={ROUTE_AT} to={WHERE_AT + 0.2} />
  </>
);
const Top: React.FC<OverlayProps> = ({t}) => {
  const cards = prog(t, WHERE_AT - 0.3, WHERE_AT + 0.1) * (1 - prog(t, SUM_FROM, SUM_FROM + 0.4, LEAVE));
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.86)', opacity: cards}} />
      <WhereBeat T={t - WHERE_AT} />
      <TicketBeat T={t - TICKET_AT} />
      <ConcBeat T={t - CONC_AT} />
    </>
  );
};
const myLit = (t: number) => 0.3 * prog(t, 0.6, 1.4, ARRIVE);

export const ecrltiket: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 266},
  label: {series: 'RADAR', topic: 'Pengguna'},
  coverCard: {
    layout: 'C',
    kicker: 'KENYATAAN MRL',
    big: [{w: 'TIKET ECRL'}, {w: 'DISKAUN 30%', s: 'a'}],
    bigSize: 140,
    sub: 'Dijual Sabtu 5 Dis, 12.01 tengah hari, di ecrl.com.my.',
    hero: {kind: 'image', src: 'radar/ecrltiket/cover_hero.png', w: 940, top: 1300},
  },
  dur: DUR,
  date: '04//DIS//2026',
  tag: 'KENYATAAN MRL, 3 DIS',
  headSize: 52,
  head: [[{w: S.head1, s: 'a'}], [{w: S.head2, s: 'b'}], [{w: S.head3, s: 'b'}]],
  brief: S.brief,
  pill: 'BERNAMA',
  sources: [
    'mediaselangor.com/en/2026/12/410635 (Bernama, 3 Dis): kenyataan Malaysia Rail Link (MRL)',
    'bm.soyacincau.com (4 Dis): tiket ECRL mula dijual 5 Disember',
  ],
  barcode: ['PAKSI\\RADAR', '04.12.2026', 'ECRL'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'}],
  hl: {'seasia_malaysia.png': myLit},
  cam: [
    {t: 0, ...MY},
    {t: HOLD, ...MY},
    {t: HOLD + PUSH_S, ...LINE_VIEW},
    {t: DUR, ...LINE_VIEW, alt: LINE_VIEW.alt * 0.9},
  ],
  seals: [],
  badges: [],
  pins: [],
  overlay: Over,
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: KENYATAAN MRL MELALUI BERNAMA (3 DIS), SOYACINCAU (4 DIS). HARGA EKSPRES DIKIRA PAKSI (±RM103). LALUAN ANGGARAN. TIKET: ILUSTRASI PAKSI. IMEJ SATELIT: ESRI',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: 0.9, sfx: 'ping', vol: 0.26},
    {at: HOLD, sfx: 'whoosh', vol: 0.24},
    {at: ROUTE_AT + 0.2 + ROUTE_DRAW, sfx: 'tick', vol: 0.18},
    {at: WHERE_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: WHERE_AT + WHERE_CUES.type, sfx: 'type', vol: 0.18},
    {at: WHERE_AT + WHERE_CUES.b, sfx: 'blip', vol: 0.16},
    {at: TICKET_AT + 0.1, sfx: 'cut', vol: 0.16},
    ...TICKET_CUES.cut.map((a) => ({at: TICKET_AT + a, sfx: 'tick', vol: 0.16})),
    {at: TICKET_AT + TICKET_CUES.stamp, sfx: 'impact', vol: 0.26},
    {at: TICKET_AT + TICKET_CUES.strip, sfx: 'tick', vol: 0.14},
    {at: CONC_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: CONC_AT + CONC_CUES.b, sfx: 'tick', vol: 0.14},
    {at: CONC_AT + CONC_CUES.b2, sfx: 'tick', vol: 0.14},
  ],
};

export const RadarEcrlTiket = makeRadar(ecrltiket);
