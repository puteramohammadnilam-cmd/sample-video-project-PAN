// FOKUS on the RADAR engine, built Rabu 9 Dis 2026 (user pick #16 from the 14:20 recent-news list). Peg: KPM written Dewan Rakyat
// replies dated Selasa 8 Dis (The Star 9 Dis): anonymous bullying channels kept "100%" confidential, no leaks reported; CCTV 333
// asrama; 300 warden assistants. Facts research/fokus_buli_facts.md, _qa.md, _counter.md; plan + Fable MUSTs research/plan_buli.md.
// Nationwide: whole Malaysia lit as one, one chip, slow push toward Putrajaya. Hero: NEW FAMILY "envelope: sealed complaint"
// (ILUSTRASI) + real artifacts (KPM Aduan Buli panel, SISPAA form). Cover C (post before: A). Kit stealth 280; hero SFX lock
// (2 posts before: decode, paper_slide).
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {MY_VIEW, MalaysiaLand} from './malaysiaLand';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {ASKED_S, AskedBeat, CTR_S, CounterBeat, ENV_CUES, ENV_S, EnvelopeBeat, S} from './buli/Beats';
import {ASK, ASRAMA_CUES, ASRAMA_S, AsramaBeat, FORM_CUES, FORM_S, FormBeat, NEXT_CUES, NEXT_S, NextBeat, PANEL_CUES, PANEL_S, PanelBeat} from './buli/Proof';

const HOLD = 2.9;
const ASKED_AT = 6.6; // head (9 words) + brief (8) read over the map from frame 0
const ENV_AT = ASKED_AT + ASKED_S;
const CTR_AT = ENV_AT + ENV_S;
const PANEL_AT = CTR_AT + CTR_S;
const FORM_AT = PANEL_AT + PANEL_S;
const ASRAMA_AT = FORM_AT + FORM_S;
const NEXT_AT = ASRAMA_AT + ASRAMA_S;
const SUM_FROM = NEXT_AT + NEXT_S;
const MY_CHIP: [number, number] = [3.4, 108.2];
const PUTRAJAYA = {lat: 3.6, lon: 102.2, alt: 3000, tilt: 0, head: 0};

const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: 'KPM berkata tiada kebocoran maklumat pengadu dilaporkan.', src: 'JAWAPAN BERTULIS, 8 DIS'},
    {text: 'Borang SISPAA meminta nama, nombor pengenalan dan alamat.', src: 'DISEMAK PAKSI, 9 DIS'},
    {text: 'Tribunal Antibuli beroperasi sejak 16 Jun 2026.', src: 'RTM, 16 JUN'},
  ],
  unknown: ['Saluran tanpa nama manakah yang dimaksudkan KPM?', 'Berapakah aduan yang diterima melalui saluran tanpa nama?'],
};
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK) + 0.5, 9) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.4) * 20) / 20;
export const TIMES = {ASKED_AT, ENV_AT, CTR_AT, PANEL_AT, FORM_AT, ASRAMA_AT, NEXT_AT, SUM_FROM, DUR};

const Over: React.FC<OverlayProps> = (p) => <MalaysiaLand {...p} out={HOLD} chipAt={MY_CHIP} />;
const Top: React.FC<OverlayProps> = ({t}) => {
  const cards = prog(t, ASKED_AT - 0.3, ASKED_AT + 0.1) * (1 - prog(t, SUM_FROM, SUM_FROM + 0.4, LEAVE));
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.86)', opacity: cards}} />
      <AskedBeat T={t - ASKED_AT} />
      <EnvelopeBeat T={t - ENV_AT} />
      <CounterBeat T={t - CTR_AT} />
      <PanelBeat T={t - PANEL_AT} />
      <FormBeat T={t - FORM_AT} />
      <AsramaBeat T={t - ASRAMA_AT} />
      <NextBeat T={t - NEXT_AT} />
    </>
  );
};
const myLit = (t: number) => 0.3 * prog(t, 0.6, 1.4, ARRIVE);
const cut = (at: number) => ({at: at + 0.1, sfx: 'cut', vol: 0.16});

export const buli: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 280},
  label: {series: 'FOKUS', topic: 'Pendidikan'},
  coverCard: {
    layout: 'C',
    kicker: 'DEWAN RAKYAT, 8 DIS',
    big: [{w: 'ADUAN BULI', s: 'a'}, {w: '\nTANPA NAMA'}, {w: '\nKPM: TIADA KEBOCORAN'}, {w: '\nDILAPORKAN'}],
    bigSize: 72,
    sub: 'Dakwaan KPM dalam jawapan bertulis.',
    hero: {kind: 'image', src: 'radar/buli/cover_hero.jpg', w: 1300, top: 140, tag: {text: 'ILUSTRASI', x: 112, y: 640}},
  },
  dur: DUR,
  date: '09//DIS//2026',
  tag: 'DEWAN RAKYAT, SELASA 8 DIS',
  headSize: 56,
  head: [[{w: S.head1, s: 'a'}], [{w: S.head2, s: 'a'}], [{w: S.head3, s: 'b'}]],
  brief: S.brief,
  pill: 'THE STAR',
  sources: [
    'thestar.com.my (9 Dis): No leaks in channels to report bullying, says Edu Ministry',
    'thestar.com.my (9 Dis): CCTV coverage, centralised monitoring among steps to curb bullying in schools, says Edu Ministry',
    'thestar.com.my (21 Nov 2025): School complaint boxes failing, students left feeling exposed, town hall told',
    'aduanbuli.moe.gov.my dan moe.spab.gov.my (disemak 9 Dis)',
    'berita.rtm.gov.my (16 Jun 2026): Akta Antibuli 2026 berkuat kuasa hari ini',
  ],
  barcode: ['PAKSI\\FOKUS', '09.12.2026', 'PUTRAJAYA'],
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
    credit: 'SUMBER: JAWAPAN BERTULIS KPM, 8 DIS 2026 (THE STAR, 9 DIS); THE STAR (21 NOV 2025); RTM (16 JUN 2026). TANGKAPAN SKRIN: LAMAN KPM, 9 DIS. SAMPUL: ILUSTRASI PAKSI. IMEJ SATELIT: ESRI',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: HOLD, sfx: 'whoosh', vol: 0.22},
    cut(ASKED_AT),
    cut(ENV_AT),
    {at: ENV_AT + ENV_CUES.lock1, sfx: 'lock', vol: 0.3},
    {at: ENV_AT + ENV_CUES.lock2, sfx: 'tick', vol: 0.18},
    {at: ENV_AT + ENV_CUES.gap, sfx: 'blip', vol: 0.16},
    cut(CTR_AT),
    cut(PANEL_AT),
    ...PANEL_CUES.rows.map((s) => ({at: PANEL_AT + s, sfx: 'tick', vol: 0.14})),
    {at: PANEL_AT + PANEL_CUES.limit, sfx: 'blip', vol: 0.16},
    cut(FORM_AT),
    ...FORM_CUES.rows.map((s) => ({at: FORM_AT + s, sfx: 'tick', vol: 0.14})),
    cut(ASRAMA_AT),
    ...ASRAMA_CUES.bars.map((s) => ({at: ASRAMA_AT + s, sfx: 'tick', vol: 0.16})),
    {at: ASRAMA_AT + ASRAMA_CUES.l2, sfx: 'blip', vol: 0.14},
    cut(NEXT_AT),
    ...NEXT_CUES.c.map((s) => ({at: NEXT_AT + s, sfx: 'tick', vol: 0.14})),
  ],
};

export const FokusBuli = makeRadar(buli);
