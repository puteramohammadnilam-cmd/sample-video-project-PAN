// RADAR, 25 Nov 2026: Agriculture and Food Security Minister Mohamad Sabu, written parliamentary reply Tue 24 Nov (to Muslimin
// Yahaya, PN-Sungai Besar), via The Star 25 Nov 09:38: blending local and imported white rice plus a wholesaler rebate programme
// (Bernas) keep retail rice at RM2.60-RM2.80/kg, against an estimated RM3-RM3.20/kg set by current local production costs.
// Rebate amount not given. Facts: research/radar_beras_facts.md; artifacts: research/radar_beras_artifacts.md.
// Nationwide: whole Malaysia lit as one, one MALAYSIA chip, still then a straight push-in (template stories_sarakredit.tsx).
// Hero (family PRICE TAGS): shelf tags, real range on paper vs the minister's estimate as a dashed ghost tag, then kilo -> 10 kg
// bag (kiraan PAKSI), then the real Star paragraph with both ranges highlighted. Summary: known. Cover A (Codex sack, ILUSTRASI).
// Never on screen: a Cabinet date (Star 7 Nov 2025 vs FMT 7 Dec 2025), "beras campuran" as the scope of the range, any complaint
// line (rice ceiling sits under Act 522 / KPKM; complaint routing not verified).
import React from 'react';
import {prog, ARRIVE, LEAVE} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {MY_VIEW, MalaysiaLand} from './malaysiaLand';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {CUE_AT, HERO_S, Lines, StarBeat, TagsBeat, TAGS_S, BAG_S, W0, X0, life} from './beras/Beats';
import {SANS} from '../../lib/fonts';

const MY = MY_VIEW;
const HOLD = 2.9; // still camera while the outline draws and the MALAYSIA chip lands (calm intro)
const LINE1_AT = 3.7; // after the series tag shrinks to a chip (3.0-3.6); 2 kicker + 11 line words, 4.4 s
const HERO_FROM = 8.4; // 2 kicker + 12 line words over 4.7 s
const MY_CHIP: [number, number] = [3.4, 108.2]; // South China Sea: one chip for the whole country
const SUM_FROM = HERO_FROM + HERO_S;

export const ASK = 'Bila patut kerajaan umum jumlah rebat beras ini?'; // Fable B13 ('dedah' implied hiding); user approves before final render
const KNOWN: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [{text: 'Menteri kata harga beras di kedai kekal RM2.60 hingga RM2.80 sekilo.', src: 'JAWAPAN BERTULIS PARLIMEN, 24 NOV, MELALUI THE STAR'}], // Fable B4
  unknown: ['Jumlah rebat kepada pemborong.'],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf('DISAHKAN', KNOWN.kind === 'known' ? KNOWN.known[0].text : '', 'BELUM DIKETAHUI', 'Jumlah rebat kepada pemborong.', ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(KNOWN, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.15) * 20) / 20;

const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: '#A9A8A2'};
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1.1, letterSpacing: -0.6, color: '#F2F0E8', textWrap: 'balance'};
const amber = (s: string) => <span style={{color: AMBER}}>{s}</span>;

const Top: React.FC<OverlayProps> = ({t}) => {
  const T = t - HERO_FROM;
  const k = life(T, 0, HERO_S, 0.4, 0.35);
  const open = life(t, LINE1_AT, HERO_FROM, 0.4, 0.3);
  return (
    <>
      {open > 0 ? (
        <div style={{position: 'absolute', left: X0, top: 412, width: W0, opacity: open, transform: `translateY(${(1 - open) * 10}px)`}}>
          <div style={{...kick, textShadow: '0 2px 8px #050505'}}>SELURUH NEGARA</div>
          <div style={{...said, marginTop: 8, textShadow: '0 2px 10px #050505, 0 0 22px #050505'}}>
            Kata menteri, beras tempatan {amber('dicampur beras import,')} ditambah program rebat untuk pemborong.
          </div>
        </div>
      ) : null}
      {k > 0 ? (
        <>
          <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.8)', opacity: k}} />
          <TagsBeat T={T} />
          <StarBeat T={T - TAGS_S - BAG_S} />
          <Lines T={T} />
        </>
      ) : null}
    </>
  );
};

const Over: React.FC<OverlayProps> = (p) => <MalaysiaLand {...p} out={HERO_FROM - 0.6} chipAt={MY_CHIP} />;

// the whole country lit amber as one, dimmer under the hero scrim
const myLit = (t: number) => 0.3 * prog(t, 0.6, 1.4, ARRIVE) * (1 - prog(t, HERO_FROM - 0.3, HERO_FROM + 0.4, LEAVE)) + 0.22 * prog(t, HERO_FROM, HERO_FROM + 0.5, ARRIVE);
const PUSH_END = {...MY, alt: MY.alt * 0.86};

export const beras: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'tactical', seed: 228},
  label: {series: 'RADAR', topic: 'Beras'},
  coverCard: {
    layout: 'A',
    kicker: 'MENTERI PERTANIAN, 24 NOV',
    big: [{w: 'HARGA BERAS'}, {w: 'RM2.60–2.80', s: 'a'}],
    bigSize: 124,
    sub: 'Ikut kos pengeluaran, anggaran RM3 hingga RM3.20 sekilo.', // Fable B3
    hero: {kind: 'image', src: 'radar/beras/cover_sack.jpg', w: 1080, top: 36},
  },
  dur: DUR,
  date: '24//NOV//2026',
  tag: 'JAWAPAN BERTULIS, 24 NOV',
  headSize: 52,
  head: [
    [{w: 'Harga beras di kedai kekal', s: 'b'}],
    [{w: 'RM2.60 hingga RM2.80', s: 'a'}, {w: 'sekilo,', s: 'b'}],
    [{w: 'kata Menteri Pertanian.', s: 'b'}],
  ],
  brief: 'Jawapan bertulis Parlimen, Selasa, 24 Nov. Laporan: The Star.', // Fable B5
  pill: 'THE STAR',
  sources: ['thestar.com.my (25 Nov 2026, 9.38 pagi)'],
  barcode: ['PAKSI\\RADAR', '25.11.2026', 'BERAS'],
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
    credit: 'SUMBER: JAWAPAN BERTULIS MENTERI PERTANIAN DAN KETERJAMINAN MAKANAN DI PARLIMEN, 24 NOV, MELALUI THE STAR (25 NOV). KIRAAN BEG 10 KILO: PAKSI. GAMBAR KAMPIT: ILUSTRASI PAKSI. IMEJ SATELIT: ESRI',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: 0.9, sfx: 'ping', vol: 0.24}, // MALAYSIA chip lands
    {at: LINE1_AT + 0.1, sfx: 'tick', vol: 0.18},
    {at: HERO_FROM, sfx: 'cut', vol: 0.26},
    {at: HERO_FROM + CUE_AT.tag1, sfx: 'whoosh', vol: 0.2},
    {at: HERO_FROM + CUE_AT.tag2, sfx: 'whoosh', vol: 0.18},
    {at: HERO_FROM + CUE_AT.gap, sfx: 'impact', vol: 0.24},
    {at: HERO_FROM + CUE_AT.roll, sfx: 'tick', vol: 0.18},
    {at: HERO_FROM + CUE_AT.star, sfx: 'cut', vol: 0.24},
    {at: SUM_FROM + 0.3, sfx: 'blip', vol: 0.16},
  ],
};

export const RadarBeras = makeRadar(beras);
