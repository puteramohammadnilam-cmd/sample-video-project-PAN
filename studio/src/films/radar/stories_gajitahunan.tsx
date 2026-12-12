// RADAR, built Sat 5 Dis 2026 (user pick #12 from the 01:00 recent-news list, "ask fable"). Court of Appeal written judgment
// 6 Nov 2026 (FMT 3 Dis): annual increments not automatic, may be tied to performance; Grand Millennium hotel CA 2015-2018.
// Facts research/radar_gaji_facts.md, plan + Fable MUSTs research/plan_gaji.md. Nationwide ruling: whole Malaysia lit as one,
// one chip, slow push toward Putrajaya, no seal. Hero: PAYSLIP (new family). Cover A (post before: B). Kit stealth 269;
// hero SFX gavel (hit job) on IKUT PRESTASI (2 posts before: impact, impact).
import React from 'react';
import {LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {MY_VIEW, MalaysiaLand} from './malaysiaLand';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {ARRIVE} from '../../lib/motion';
import {ASK, CASE_CUES, CASE_S, CaseBeat, PAY_CUES, PAY_S, PayBeat, QUOTE_CUES, QUOTE_S, QuoteBeat, S, SCOPE_CUES, SCOPE_S, ScopeBeat} from './gajitahunan/Beats';

const HOLD = 2.9;
const HEAD_READ = (4 + 8 + 13) / 3 + 0.6; // head + brief words read over the map
const CASE_AT = Math.round((HOLD + HEAD_READ - 1.6) * 20) / 20;
const PAY_AT = CASE_AT + CASE_S;
const QUOTE_AT = PAY_AT + PAY_S;
const SCOPE_AT = QUOTE_AT + QUOTE_S; // seniority beat dropped: without the pay figure it confused more than it explained (62 s)
const SUM_FROM = SCOPE_AT + SCOPE_S;
const MY_CHIP: [number, number] = [3.4, 108.2];
const PUTRAJAYA = {lat: 3.6, lon: 102.2, alt: 3000, tilt: 0, head: 0};

const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: 'Rayuan kesatuan ditolak sebulat suara (penghakiman bertulis 6 November).', src: 'FMT, 3 DIS'},
    {text: 'Mahkamah menerima sistem penilaian prestasi hotel itu.', src: 'FMT, 3 DIS'},
  ],
  unknown: ['Adakah kesatuan akan merayu ke Mahkamah Persekutuan?', 'Apakah reaksi kesatuan sekerja dan persatuan majikan?', 'PAKSI belum menemui teks penuh penghakiman.'],
};
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK) + 1.5, 10) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.4) * 20) / 20;
export const TIMES = {CASE_AT, PAY_AT, QUOTE_AT, SCOPE_AT, SUM_FROM, DUR};

const Over: React.FC<OverlayProps> = (p) => <MalaysiaLand {...p} out={HOLD} chipAt={MY_CHIP} />;
const Top: React.FC<OverlayProps> = ({t}) => {
  const cards = prog(t, CASE_AT - 0.3, CASE_AT + 0.1) * (1 - prog(t, SUM_FROM, SUM_FROM + 0.4, LEAVE));
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.86)', opacity: cards}} />
      <CaseBeat T={t - CASE_AT} />
      <PayBeat T={t - PAY_AT} />
      <QuoteBeat T={t - QUOTE_AT} />
      <ScopeBeat T={t - SCOPE_AT} />
    </>
  );
};
const myLit = (t: number) => 0.3 * prog(t, 0.6, 1.4, ARRIVE);

export const gajitahunan: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 269},
  label: {series: 'RADAR', topic: 'Pekerja'},
  coverCard: {
    layout: 'A',
    kicker: 'KEPUTUSAN MAHKAMAH RAYUAN',
    big: [{w: 'KENAIKAN GAJI TAHUNAN'}, {w: 'TIDAK AUTOMATIK', s: 'a'}],
    sub: 'Patut ikut prestasi, kata mahkamah dalam kes pekerja hotel.',
    hero: {kind: 'image', src: 'radar/gaji/cover_hero.png', w: 1080, top: 520},
  },
  dur: DUR,
  date: '03//DIS//2026',
  tag: 'KEPUTUSAN MAHKAMAH RAYUAN',
  headSize: 56,
  head: [[{w: S.head1, s: 'a'}], [{w: S.head2, s: 'a'}], [{w: S.head3, s: 'b'}]],
  brief: S.brief,
  pill: 'FMT',
  sources: [
    'freemalaysiatoday.com (3 Dis): Kenaikan gaji tahunan perlu berdasarkan merit, kata Mahkamah Rayuan',
    'freemalaysiatoday.com (3 Dis): Annual increments must be based on merit, says appeals court',
  ],
  barcode: ['PAKSI\\RADAR', '03.12.2026', 'PUTRAJAYA'],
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
    credit: 'SUMBER: FMT (3 DIS 2026), PETIKAN PENGHAKIMAN BERTULIS 6 NOV. SLIP GAJI: ILUSTRASI PAKSI. FOTO: WOLFIEWHITE, WIKIMEDIA COMMONS, CC0. IMEJ SATELIT: ESRI',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: HOLD, sfx: 'whoosh', vol: 0.22},
    {at: CASE_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: CASE_AT + CASE_CUES.b, sfx: 'tick', vol: 0.14},
    {at: PAY_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: PAY_AT + PAY_CUES.strike, sfx: 'tick', vol: 0.16},
    {at: PAY_AT + PAY_CUES.stamp, sfx: 'gavel', vol: 0.26},
    {at: QUOTE_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: QUOTE_AT + QUOTE_CUES.q, sfx: 'type', vol: 0.14},
    {at: SCOPE_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: SCOPE_AT + SCOPE_CUES.t1, sfx: 'tick', vol: 0.14},
    {at: SCOPE_AT + SCOPE_CUES.t2, sfx: 'tick', vol: 0.14},
  ],
};

export const RadarGajiTahunan = makeRadar(gajitahunan);
