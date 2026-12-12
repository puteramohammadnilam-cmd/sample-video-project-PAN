// FOKUS, built Wed 2 Dis 2026 (user pick #13 + #22 from the 12:16 list, "make content … with 3d elements"): 27.5% of 2025 bachelor's
// graduates of public universities in semi-skilled or low-skilled jobs (KPT Graduate Tracer Study, Adam Adli, Dewan Rakyat 30 Nov), by
// field (ICT 12.1 to Perkhidmatan 40.8); DOSM 32.2% for all graduates (2024); an UNOFFICIAL UMT lecturer's chart on the ILO 2025
// gen-AI exposure index (0 to 1); HR minister's 697,000 jobs at risk (AI + digital + green, 3-5 years). Facts research/fokus_graduan_facts_A/B.md,
// plan + Fable MUSTs research/plan_graduan.md. Hero: ink-line 3D columns (data columns family) + 3D floor ruler. Cover C. Kit stealth 256.
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {MY_VIEW, MalaysiaLand} from './malaysiaLand';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {ColumnsStage} from './graduan/Columns3D';
import {RULER_CUES, RULER_S, RulerStage} from './graduan/Ruler3D';
import {ASK, COLS_CUES, CTX_S, CtxCard, DOSM_S, DosmCard, FIELDS, GOV_CUES, GOV_S, GovCard, S} from './graduan/Beats';

const MY = {...MY_VIEW, lat: 5.2, lon: 109.0, alt: MY_VIEW.alt * 0.8};
const CTX_AT = 3.2;
const COLS_AT = CTX_AT + CTX_S;
const DOSM_AT = COLS_AT + FIELDS.len;
const RULER_AT = DOSM_AT + DOSM_S;
const GOV_AT = RULER_AT + RULER_S;
const SUM_FROM = GOV_AT + GOV_S;
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: '27.5% graduan ijazah universiti awam 2025 kerja separa mahir atau kemahiran rendah.', src: 'KPT, DEWAN RAKYAT 30 NOV'},
    {text: 'Paling tinggi Perkhidmatan 40.8%, paling rendah ICT 12.1%.', src: 'KPT VIA THE SUN'},
  ],
  unknown: ['Angka ikut kursus. Data sekarang hanya 10 bidang.', 'Jenis kerja separa mahir yang dikira dalam kajian ini.'],
};
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK) + 1.5, 9.5) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.4) * 20) / 20;
export const TIMES = {CTX_AT, COLS_AT, DOSM_AT, RULER_AT, GOV_AT, SUM_FROM, DUR};

const Over: React.FC<OverlayProps> = (p) => <MalaysiaLand {...p} out={CTX_AT - 0.4} />;
const stageK = (t: number, a: number, b: number) => prog(t, a - 0.2, a + 0.3, ARRIVE) * (1 - prog(t, b - 0.3, b + 0.1, LEAVE));
const Top: React.FC<OverlayProps> = ({t}) => {
  const cards = prog(t, CTX_AT - 0.3, CTX_AT + 0.1, ARRIVE) * (1 - prog(t, SUM_FROM, SUM_FROM + 0.4, LEAVE));
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.86)', opacity: cards}} />
      <CtxCard T={t - CTX_AT} />
      <ColumnsStage s={FIELDS} T={t - COLS_AT} k={stageK(t, COLS_AT, DOSM_AT)} />
      <DosmCard T={t - DOSM_AT} />
      <RulerStage T={t - RULER_AT} k={stageK(t, RULER_AT, GOV_AT)} />
      <GovCard T={t - GOV_AT} />
    </>
  );
};

export const graduan: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  floor: true,
  kit: {style: 'stealth', seed: 256},
  label: {series: 'FOKUS', topic: 'Pendidikan'},
  coverCard: {
    layout: 'C',
    kicker: 'DATA KPT 2025. GRADUAN IJAZAH UNIVERSITI AWAM',
    big: [{w: '27.5%', s: 'a'}, {w: '\nKERJA BAWAH'}, {w: '\nKEMAHIRAN'}],
    bigSize: 120,
    sub: 'Paling tinggi Perkhidmatan 40.8% dan Pendidikan 40.3%. Kerja mana terdedah kepada AI?',
    hero: {kind: 'image', src: 'graduan/cover3d.png', w: 1080, top: 0},
  },
  dur: DUR,
  date: '02//DIS//2026',
  tag: 'DEWAN RAKYAT, 30 NOV',
  headSize: 50,
  head: [[{w: S.head1, s: 'a'}], [{w: S.head2, s: 'b'}], [{w: S.head3, s: 'b'}]],
  brief: S.brief,
  pill: 'KPT',
  sources: [
    'thesun.my (30 Nov): Adam Adli, Kajian Pengesanan Graduan KPT',
    'dosm.gov.my: Statistik Siswazah 2024 (31 Okt 2025)',
    'malaysia-cooked-jobs.awanbox.com via says.com (1 Dis): carta pensyarah UMT, indeks ILO 2025',
    'thestar.com.my (24 Jun): R. Ramanan, 697,000 pekerjaan',
  ],
  barcode: ['PAKSI\\FOKUS', '02.12.2026', 'GRADUAN'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'}],
  hl: {'seasia_malaysia.png': (t) => 0.3 * prog(t, 0.6, 1.4, ARRIVE) * (1 - prog(t, CTX_AT - 0.3, CTX_AT + 0.4, LEAVE))},
  cam: [
    {t: 0, ...MY},
    {t: DUR, ...MY, lon: MY.lon + 1.2, alt: MY.alt * 0.9},
  ],
  seals: [],
  badges: [],
  pins: [],
  overlay: Over,
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: KPT VIA THE SUN, DOSM, CARTA PENSYARAH UMT (INDEKS ILO) VIA SAYS, KSM VIA THE STAR. GRAFIK 3D: ILUSTRASI DATA PAKSI',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.22},
    {at: CTX_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: COLS_AT + 0.4, sfx: 'whoosh', vol: 0.18},
    {at: COLS_AT + COLS_CUES.high, sfx: 'hit', vol: 0.2},
    {at: DOSM_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: RULER_AT + 0.3, sfx: 'whoosh', vol: 0.18},
    {at: RULER_AT + RULER_CUES.c, sfx: 'tick', vol: 0.14},
    {at: GOV_AT + GOV_CUES.big, sfx: 'hit', vol: 0.18},
    {at: GOV_AT + GOV_CUES.tip, sfx: 'tick', vol: 0.14},
  ],
};

export const FokusGraduan = makeRadar(graduan);
