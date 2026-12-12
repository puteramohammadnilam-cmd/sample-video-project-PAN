// RADAR, 25 Nov 2026: a viral Threads post claims SPM 2026 Bahasa Inggeris (24 Nov) and Pendidikan Moral (25 Nov) papers leaked;
// screenshots said to show a WhatsApp chat with an image believed to be the question paper and a marking-scheme-like document
// (Kosmo 25 Nov 3.49 pm; Lobak Merah 4.51 pm). LP replied on its official Threads: "Terima kasih atas makluman. DM (mesej peribadi)
// kami untuk maklumat dan siasatan lanjut". Kosmo: authenticity "masih belum dapat dipastikan". No KPM/police statement as of ~17:20.
// Facts: research/radar_spmbocor_facts.md; plan research/plan_spmbocor.md.
// Nationwide: whole Malaysia lit as one, MALAYSIA chip + 420,879 CALON SPM 2026 (RTM 18 Ogos, KPM), still then a push-in.
// Hero (family CLAIMS BOARD): four earlier leak claims since Dis 2024, each DINAFIKAN with its source; today's card in dashed
// outline, BELUM ADA KEPUTUSAN (Moral only, S5). Akta beat cut after Fable review (S3). Summary: known, head SETAKAT INI. Cover B.
// Never on screen: the viral screenshots, the poster's handle, exam times, "bocor" as fact, any OSA penalty for sharers.
import React from 'react';
import {prog, ARRIVE, LEAVE} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {MY_VIEW, MalaysiaLand} from './malaysiaLand';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {BoardBeat, CUE_AT, HERO_S, KOSMO_S, KosmoBeat, Lines, W0, X0, life} from './spmbocor/Beats';
import {SANS} from '../../lib/fonts';

const MY = MY_VIEW;
const HOLD = 2.9; // still camera while the outline draws and the chips land (calm intro)
const LINE1_AT = 3.7; // after the series tag shrinks to a chip (3.0-3.6)
const HERO_FROM = 10.4; // 3 kicker + 14 line + 3 source words over 6.7 s
const MY_CHIP: [number, number] = [3.4, 108.2]; // South China Sea: one chip for the whole country
const SUM_FROM = HERO_FROM + HERO_S;

export const ASK = 'Bila patut Lembaga Peperiksaan beri penjelasan rasmi kepada calon SPM?'; // Fable Q4 ('rasmi' vs the Threads reply); user approves before final render
const KNOWN: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  head: 'SETAKAT INI', // S4: DISAHKAN would read as 'bocor disahkan'
  known: [{text: 'LP minta maklumat di Threads untuk siasatan lanjut.', src: 'THREADS RASMI LP, MELALUI KOSMO, 25 NOV'}],
  unknown: ['Belum pasti sama ada dokumen yang tular itu tulen.'], // V11
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf('SETAKAT INI', KNOWN.kind === 'known' ? KNOWN.known[0].text : '', 'BELUM DIKETAHUI', KNOWN.kind === 'known' ? KNOWN.unknown[0] : '', ASK);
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
          <div style={{...kick, textShadow: '0 2px 8px #050505'}}>APA YANG TULAR</div>
          <div style={{...said, marginTop: 8, textShadow: '0 2px 10px #050505, 0 0 22px #050505'}}>
            Tangkap layar yang tular dipercayai {amber('kertas soalan')} dan dokumen seperti {amber('skema pemarkahan')} Moral.
          </div>
          <div style={{...kick, fontSize: 22, marginTop: 14, display: 'inline-block', padding: '2px 8px', background: 'rgba(5,5,5,0.75)'}}>SUMBER: KOSMO, 25 NOV</div>
        </div>
      ) : null}
      {k > 0 ? (
        <>
          <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.8)', opacity: k}} />
          <KosmoBeat T={T} />
          <BoardBeat T={T - KOSMO_S} />
          <Lines T={T} />
        </>
      ) : null}
    </>
  );
};

// MALAYSIA chip (shared) + one amber count chip under it, both in the South China Sea
const Over: React.FC<OverlayProps> = (p) => {
  const c = p.proj(MY_CHIP[0], MY_CHIP[1]);
  const k = prog(p.t, 1.2, 1.6, ARRIVE) * (1 - prog(p.t, HERO_FROM - 0.6, HERO_FROM, LEAVE));
  return (
    <>
      <MalaysiaLand {...p} out={HERO_FROM - 0.6} chipAt={MY_CHIP} />
      {k > 0 ? (
        <div style={{position: 'absolute', left: c.x - 200, width: 400, top: c.y + 84, display: 'flex', justifyContent: 'center', opacity: k, transform: `translateY(${(1 - k) * 8}px)`}}>
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
            <div style={{background: AMBER, color: '#050505', fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 1.5, padding: '5px 14px', whiteSpace: 'nowrap'}}>420,879 CALON SPM 2026</div>
            <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: '#F2F0E8', textShadow: '0 2px 8px #050505', whiteSpace: 'nowrap'}}>SUMBER: KPM, 18 OGOS</div>
          </div>
        </div>
      ) : null}
    </>
  );
};

// the whole country lit amber as one, dimmer under the hero scrim
const myLit = (t: number) => 0.3 * prog(t, 0.6, 1.4, ARRIVE) * (1 - prog(t, HERO_FROM - 0.3, HERO_FROM + 0.4, LEAVE)) + 0.22 * prog(t, HERO_FROM, HERO_FROM + 0.5, ARRIVE);
const PUSH_END = {...MY, alt: MY.alt * 0.86};

export const spmbocor: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 229},
  label: {series: 'RADAR', topic: 'SPM'},
  coverCard: {
    layout: 'B',
    kicker: 'SPM 2026, RABU 25 NOV',
    big: [{w: 'SOALAN SPM'}, {w: 'MORAL'}, {w: 'DIDAKWA', s: 'a'}, {w: 'BOCOR', s: 'a'}],
    bigSize: 112,
    sub: 'Lembaga Peperiksaan balas di Threads, minta maklumat untuk siasatan lanjut.', // Fable Q2 + V14
    hero: {kind: 'map', pose: MY, hl: {'seasia_malaysia.png': 0.42}}, // V13
  },
  dur: DUR,
  date: '25//NOV//2026',
  tag: 'DAKWAAN DI THREADS, 25 NOV',
  headSize: 52,
  head: [
    [{w: 'Soalan SPM Pendidikan Moral', s: 'b'}],
    [{w: 'didakwa bocor,', s: 'a'}, {w: 'belum disahkan.', s: 'b'}],
  ],
  brief: 'Hantaran tular di Threads, Rabu, 25 Nov. Laporan: Kosmo.',
  pill: 'KOSMO',
  sources: ['kosmo.com.my (25 Nov 2026, 3.49 ptg)'],
  barcode: ['PAKSI\\RADAR', '25.11.2026', 'SPM'],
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
    credit: 'SUMBER: KOSMO (3 DAN 25 NOV 2026), LOBAK MERAH (25 NOV 2026), THE STAR (19 DIS 2024, 9 JAN 2025, 3 NOV 2026), MALAYSIA GAZETTE (11 NOV 2025), RTM (18 OGOS 2026, KENYATAAN KPM). IMEJ SATELIT: ESRI',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: 0.9, sfx: 'ping', vol: 0.24}, // MALAYSIA chip lands
    {at: 1.3, sfx: 'tick', vol: 0.18}, // count chip
    {at: LINE1_AT + 0.1, sfx: 'tick', vol: 0.18},
    {at: HERO_FROM, sfx: 'cut', vol: 0.26},
    {at: HERO_FROM + 1.0, sfx: 'whoosh', vol: 0.16}, // highlight sweeps LP's reply
    {at: HERO_FROM + CUE_AT.board, sfx: 'cut', vol: 0.24},
    ...CUE_AT.land.map((a) => ({at: HERO_FROM + a, sfx: 'whoosh', vol: 0.14})),
    ...CUE_AT.stamp.map((a) => ({at: HERO_FROM + a, sfx: 'stamp', vol: 0.24})),
    {at: HERO_FROM + CUE_AT.now, sfx: 'cut', vol: 0.22}, // today's card: a different sound from the stamps (Fable)
    {at: HERO_FROM + CUE_AT.now + 0.7, sfx: 'ping', vol: 0.22},
    {at: SUM_FROM + 0.3, sfx: 'blip', vol: 0.16},
  ],
};

export const RadarSpmBocor = makeRadar(spmbocor);
