// RADAR, Tue 1 Dis 2026: PM Anwar Ibrahim at Temu Anwar bersama warga kerja TNB, Kuala Lumpur, Tue 1 Dis (The Star 4.41 pm,
// FMT 17:49, Media Selangor): a multi-tier electricity tariff structure is being reviewed; companies with bigger profits,
// incl. data centres, can be charged different tariffs; priority: domestic tariffs not increased. Discussed Mon 30 Nov.
// Facts: research/tarifpusatdata_news.md, _official.md; primary: research/tarif/ (ST Jadual Tarif 1 Jul 2025-31 Dis 2027,
// TNB Analyst Briefing 2QFY2026). Plan + advisor: research/plan_tarifpusatdata*.md. Nationwide: Malaysia lit as one;
// tariff and load beats are tagged SEMENANJUNG. Hero family TANGGA TARIF. Cover A.
import React from 'react';
import {prog, ARRIVE, LEAVE} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {MY_VIEW, MalaysiaLand} from './malaysiaLand';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {AT, CUE_AT, HERO_S, HomeBeat, Lines, LoadBeat, QuoteBeat, StairsBeat, W0, X0, amber, life} from './tarifpusatdata/Beats';
import {MONO} from './ui';
import {SANS} from '../../lib/fonts';

const MY = MY_VIEW;
const HOLD = 2.9; // still camera while the outline draws and the MALAYSIA chip lands (calm intro)
const LINE1_AT = 3.4;
const HERO_FROM = 7.6;
const MY_CHIP: [number, number] = [3.4, 108.2];
const SUM_FROM = HERO_FROM + HERO_S;

export const ASK = 'Siapa patut bayar tarif lebih: syarikat untung besar atau pengguna elektrik besar?'; // draft; user approves before final render
const KNOWN: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  head: 'KATA PM, 1 DIS',
  known: [{text: 'Kerajaan kaji tarif berperingkat untuk syarikat untung besar, termasuk pusat data.', src: 'THE STAR, 1 DIS'}],
  unknown: ['Kadar baharu, tarikh mula, syarikat mana.'],
};
const wordsOf = (...s: string[]): number => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf('KATA PM', KNOWN.kind === 'known' ? KNOWN.known[0].text : '', 'BELUM DIKETAHUI', ...(KNOWN.kind === 'known' ? KNOWN.unknown : []), ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(KNOWN, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.15) * 20) / 20;

const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: '#A9A8A2'};
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1.1, letterSpacing: -0.6, color: '#F2F0E8', textWrap: 'balance'};

const Top: React.FC<OverlayProps> = ({t}) => {
  const T = t - HERO_FROM;
  const k = life(T, 0, HERO_S, 0.4, 0.35);
  const open = life(t, LINE1_AT, HERO_FROM, 0.4, 0.3);
  return (
    <>
      {open > 0 ? (
        <div style={{position: 'absolute', left: X0, top: 412, width: W0, opacity: open, transform: `translateY(${(1 - open) * 10}px)`}}>
          <div style={{...kick, textShadow: '0 2px 8px #050505'}}>TARIF ELEKTRIK, KATA PM</div>
          <div style={{...said, marginTop: 8, textShadow: '0 2px 10px #050505, 0 0 22px #050505'}}>
            PM mahu syarikat {amber('untung besar')} dikenakan tarif berbeza.
          </div>
        </div>
      ) : null}
      {k > 0 ? (
        <>
          <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.8)', opacity: k}} />
          <LoadBeat T={T - AT.load} />
          <QuoteBeat T={T - AT.quote} />
          <StairsBeat T={T - AT.stairs} />
          <HomeBeat T={T - AT.home} />
          <Lines T={T} />
        </>
      ) : null}
    </>
  );
};

const Over: React.FC<OverlayProps> = (p) => <MalaysiaLand {...p} out={HERO_FROM - 0.6} chipAt={MY_CHIP} />;

const myLit = (t: number): number => 0.3 * prog(t, 0.6, 1.4, ARRIVE) * (1 - prog(t, HERO_FROM - 0.3, HERO_FROM + 0.4, LEAVE)) + 0.22 * prog(t, HERO_FROM, HERO_FROM + 0.5, ARRIVE);
const PUSH_END = {...MY, alt: MY.alt * 0.86};

export const tarifpusatdata: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 250},
  label: {series: 'RADAR', topic: 'Tenaga'},
  coverCard: {
    layout: 'A',
    kicker: 'ANWAR DI TNB, 1 DIS',
    big: [{w: 'TARIF IKUT UNTUNG?'}, {w: 'TERMASUK PUSAT DATA', s: 'a'}],
    bigSize: 78,
    sub: 'Kerajaan sedang kaji. Keutamaan: tarif rumah tidak dinaikkan, kata PM.',
    hero: {kind: 'image', src: 'radar/tarifpusatdata/star_anwar_tnb.jpg', w: 1080, top: 36},
  },
  dur: DUR,
  date: '01//DIS//2026',
  tag: 'TEMU ANWAR, TNB, 1 DIS',
  headSize: 50,
  head: [
    [{w: 'Tarif elektrik berperingkat', s: 'b'}],
    [{w: 'untuk syarikat untung besar,', s: 'a'}],
    [{w: 'termasuk pusat data, kata PM.', s: 'b'}],
  ],
  brief: 'Anwar Ibrahim, Temu Anwar bersama warga TNB, Kuala Lumpur, Selasa 1 Dis. Laporan: The Star.',
  pill: 'THE STAR',
  sources: ['thestar.com.my (1 Dis, 4.41 ptg)', 'st.gov.my (jadual tarif)', 'tnb.com.my (taklimat 2QFY2026)'],
  barcode: ['PAKSI\\RADAR', '01.12.2026', 'TARIF'],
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
    beats: [{...KNOWN, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: THE STAR (1 DIS), JADUAL TARIF SURUHANJAYA TENAGA, TNB (2QFY2026), FADILLAH YUSOF (THE STAR 21 OKT, FMT 12 NOV). FOTO: THE STAR. IMEJ SATELIT: ESRI',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: 0.9, sfx: 'ping', vol: 0.24},
    {at: LINE1_AT + 0.1, sfx: 'tick', vol: 0.18},
    {at: HERO_FROM, sfx: 'cut', vol: 0.26},
    {at: HERO_FROM + CUE_AT.load, sfx: 'whoosh', vol: 0.2},
    {at: HERO_FROM + CUE_AT.peak, sfx: 'impact', vol: 0.24},
    {at: HERO_FROM + CUE_AT.quote, sfx: 'cut', vol: 0.22},
    {at: HERO_FROM + CUE_AT.chipStamp, sfx: 'stamp', vol: 0.24},
    {at: HERO_FROM + CUE_AT.stairs, sfx: 'cut', vol: 0.22},
    {at: HERO_FROM + CUE_AT.riser, sfx: 'impact', vol: 0.26},
    {at: HERO_FROM + CUE_AT.ghost, sfx: 'tick', vol: 0.2},
    {at: HERO_FROM + CUE_AT.home, sfx: 'cut', vol: 0.22},
    {at: SUM_FROM + 0.3, sfx: 'blip', vol: 0.16},
  ],
};

export const RadarTarifPusatData = makeRadar(tarifpusatdata);
