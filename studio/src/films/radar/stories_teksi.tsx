import React from 'react';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO, PAPER, ramp, span} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {Band, Head, Rule, SEASIA, WORLD} from './card';
import {LL} from './fxBold';
import {emblem} from './emblems';

// Facts: research/radar_teksi_facts.md (26 Okt 2026). One-off RM1,000 for about 53,000 taxi, rental-car and school-bus drivers
// (Budget 2027, 9 Okt), paid from the H-series plate sales. No registration: drivers come from the APAD, JPJ and LPKP lists, the
// only condition is a valid PSV licence or driver's card. Ceremonies: Putrajaya 14 Okt (launch), Pulau Pinang 17 Okt, Negeri
// Sembilan "minggu lepas", Melaka today at Ayer Keroh (283 drivers), Kedah "minggu depan"; everyone else by bank transfer, more
// than 12,000 names credited this week; target before Deepavali (Sunday 8 Nov). Loke (Bernama 26 Okt) denied it is to win votes
// in the Melaka election (nomination 31 Okt, polling 14 Nov): "Bantuan ini tidak mengira tempat, selagi dia ada kad pemandu
// yang sah". Drivers left out send their names through their associations (The Star 14 Okt). Look v2, cover C (the post before
// was B). Hero device: split-flap board with who, condition and deadline.

const MAP: [number, number] = [3.6, 8.2];
const BOARD: [number, number] = [8.4, 14.6];
const PHOTO: [number, number] = [14.8, 17.8];
const CARD = 18.0;
const CARD_END = 25.4;
const ASK: [number, number] = [25.6, 30.4];
const DUR = 30.6;
const BAND_AT = 3.4;

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const DIM = '#3A3A37';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: `2px solid ${DIM}`, padding: '12px 20px', boxSizing: 'border-box'};
const Scrim: React.FC<{a?: number}> = ({a = 0.94}) => <div style={{position: 'absolute', inset: 0, background: `rgba(5,5,5,${a})`}} />;

const AYER_KEROH: LL = [2.2775618, 102.2739866]; // Kompleks CMI, Ayer Keroh (Bernama 26 Okt)
const ALOR_SETAR: LL = [6.1231908, 100.3683962]; // state capital; no venue yet
const MELAKA_VIEW = {lat: 2.3, lon: 102.25, alt: 620, tilt: 8, head: 0};
const VIEW = {lat: 5.55, lon: 99.96, alt: 4700, tilt: 6, head: 0}; // camera over the Andaman Sea: the peninsula sits right of the rollout list

// ---------- 3.6 to 8.2 s: where the handovers have been ----------
export const ROLLOUT: {when: string; where: string; now?: boolean; next?: boolean}[] = [
  {when: '14 OKT', where: 'Putrajaya'},
  {when: '17 OKT', where: 'Pulau Pinang'},
  {when: 'MINGGU LEPAS', where: 'Negeri Sembilan'},
  {when: 'HARI INI', where: 'Melaka', now: true},
  {when: 'MINGGU DEPAN', where: 'Kedah', next: true},
];
const RailBeat: React.FC<{t: number}> = ({t}) => {
  const k = life(t, MAP, 0.3, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 64, top: 392, width: 470, opacity: k, ...chipBox, padding: '14px 18px'}}>
      <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL}}>MAJLIS SERAHAN</div>
      {ROLLOUT.map((r, i) => {
        const rk = prog(t, MAP[0] + 0.4 + i * 0.4, MAP[0] + 0.75 + i * 0.4, ARRIVE);
        return (
          <div key={r.where} style={{display: 'flex', alignItems: 'baseline', gap: 14, marginTop: 10, opacity: rk, transform: `translateX(${(1 - rk) * -16}px)`}}>
            <div style={{width: 176, flexShrink: 0, fontFamily: MONO, fontSize: 22, fontWeight: 800, letterSpacing: 1, color: r.now ? AMBER : LBL}}>{r.when}</div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 32, color: r.now ? AMBER : r.next ? LBL : C.ink}}>{r.where}</div>
          </div>
        );
      })}
    </div>
  );
};

// ---------- 8.4 to 14.6 s: the board ----------
const GLYPHS = 'ABCDEFGHJKLMNOPRSTUVWXYZ0123456789';
const rnd = (a: number, b: number) => {
  const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return x - Math.floor(x);
};
type BoardRow = {label: string; value: string};
export const BOARD_ROWS: BoardRow[] = [
  {label: 'PEMANDU', value: '53,000'},
  {label: 'PERLU DAFTAR', value: 'TIDAK'},
  {label: 'SYARAT', value: 'LESEN PSV SAH'},
  {label: 'SASARAN', value: 'SEBELUM 8 NOV'},
];
const CW = 33;
const CH = 54;
const Flap: React.FC<{ch: string; lockAt: number; t: number; frame: number; seed: number; accent: boolean}> = ({ch, lockAt, t, frame, seed, accent}) => {
  const flipping = t < lockAt;
  const shown = t < lockAt - 0.55 ? ' ' : flipping ? GLYPHS[Math.floor(rnd(seed, Math.floor(frame / 3)) * GLYPHS.length)] : ch;
  return (
    <div style={{position: 'relative', width: CW, height: CH, background: '#161615', borderRadius: 3, overflow: 'hidden', boxShadow: 'inset 0 -2px 0 rgba(0,0,0,0.6)'}}>
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 36, color: accent ? AMBER : '#F2F1EC'}}>{shown}</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: CH / 2 - 1, height: 2, background: '#050505'}} />
    </div>
  );
};
const Field: React.FC<{s: string; n: number; start: number; t: number; frame: number; seed: number; accent: boolean}> = ({s, n, start, t, frame, seed, accent}) => (
  <div style={{display: 'flex', gap: 2}}>
    {s.padEnd(n).slice(0, n).split('').map((c, i) => <Flap key={i} ch={c} lockAt={start + i * 0.04 + rnd(i, seed) * 0.12} t={t} frame={frame} seed={seed * 31 + i} accent={accent} />)}
  </div>
);
const BoardBeat: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const k = life(t, BOARD, 0.4, 0.35);
  if (k <= 0) return null;
  const bt = t - BOARD[0];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim />
      <div style={{position: 'absolute', left: 64, top: 600, width: 952, background: '#0B0B0A', padding: '18px 18px 20px', boxSizing: 'border-box', borderRadius: 6, boxShadow: '0 14px 30px rgba(0,0,0,0.35)'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 24, fontWeight: 800, letterSpacing: 2, color: LBL, marginBottom: 12}}>
          <span>BANTUAN RM1,000 SEKALI BERI</span>
          <span style={{color: AMBER}}>26 OKT</span>
        </div>
        {BOARD_ROWS.map((r, i) => {
          const at = 0.5 + i * 0.5;
          return (
            <div key={r.label} style={{display: 'flex', gap: 18, marginTop: i ? 10 : 0}}>
              <Field s={r.label} n={12} start={at} t={bt} frame={frame} seed={i * 2 + 1} accent={false} />
              <Field s={r.value} n={13} start={at + 0.15} t={bt} frame={frame} seed={i * 2 + 2} accent />
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ---------- the ask (user pick 26 Okt; payment to all already has a target, before Deepavali) ----------
export const ASK_TEXT = {premise: 'TERCICIR? NAMA BOLEH DIHANTAR MELALUI PERSATUAN', lines: ['Bila patut pemandu', 'yang tercicir dibayar?']};
const Ask: React.FC<{t: number}> = ({t}) => {
  const k = life(t, ASK);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 64, right: 64, top: 620, opacity: k, transform: `translateY(${(1 - k) * 24}px)`, ...chipBox, padding: '16px 22px'}}>
      <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL, lineHeight: 1.3}}>{ASK_TEXT.premise}</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: 1.1, color: AMBER, marginTop: 10}}>
        {ASK_TEXT.lines[0]}
        <br />
        {ASK_TEXT.lines[1]}
      </div>
    </div>
  );
};

const TeksiOverlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <RailBeat t={p.t} />
    <BoardBeat t={p.t} frame={p.frame} />
    <Ask t={p.t} />
  </div>
);

// ---------- card: the vote-buying question ----------
const VoteCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const k = prog(t, 0.5, 0.85, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="PANCING UNDI?" tag="PRN MELAKA" t={t} frame={frame} />
      <Rule />
      <div style={{position: 'absolute', left: 64, right: 64, top: 205, opacity: k, transform: `translateX(${(1 - k) * -24}px)`}}>
        <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 2, background: PAPER.ink, color: AMBER, display: 'inline-block', padding: '3px 12px'}}>KATA LOKE, 26 OKT</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 50, lineHeight: 1.14, marginTop: 14}}>“Bantuan ini tidak mengira tempat, selagi dia ada kad pemandu yang sah.”</div>
      </div>
      <Band k={ramp(t, BAND_AT, BAND_AT + 0.4)} big="14 NOV" small="Hari mengundi PRN Melaka. Penamaan calon 31 Okt." />
    </div>
  );
};

const pin = (at: LL, from: number, label: string, sub: string, tone: 'amber' | 'ink', side: 'left' | 'right', place?: string) => ({
  lat: at[0], lon: at[1], from, to: MAP[1], label, sub, tone, side, ...(place ? {icon: emblem(place).file} : {}),
});

export const teksi: Story = {
  motion: 'grammar',
  look: 'v2',
  label: {series: 'RADAR', topic: 'Pengguna'},
  coverCard: {
    layout: 'C',
    kicker: 'PEMANDU TEKSI, KERETA SEWA, BAS SEKOLAH',
    big: [{w: 'RM1,000', s: 'a'}],
    sub: 'Tak perlu daftar. Sasaran sebelum Deepavali',
    hero: {kind: 'map', pose: {lat: AYER_KEROH[0], lon: AYER_KEROH[1], alt: 620, tilt: 8, head: 0}, hl: {'pantaibarat_melaka.png': 0.6}, marks: [{lat: AYER_KEROH[0], lon: AYER_KEROH[1], label: 'Ayer Keroh', sub: 'HARI INI', side: 'left'}]},
  },
  dur: DUR,
  date: '26//OKT//2026',
  tag: 'TERKINI',
  headSize: 74,
  head: [
    [{w: 'RM1,000 pemandu teksi', s: 'b'}],
    [{w: 'diserah di Melaka, Loke', s: 'b'}],
    [{w: 'nafi pancing undi', s: 'a'}],
  ],
  brief: 'Majlis ikut negeri. Pemandu lain dibayar terus ke akaun bank.',
  pill: 'Bernama, The Star',
  sources: [
    'bernama.com/bm/politik/news.php?id=2625681',
    'bernama.com/en/general/news.php?id=2620248',
    'bernama.com/bm/news.php?id=2621727',
    'thestar.com.my/news/nation/2026/10/14/no-registration-needed-for-rm1000-aid-taxi-and-school-bus-drivers-told',
  ],
  barcode: ['PAKSI\\RADAR', '26.10.2026', 'TEKSI'],
  patches: [
    WORLD,
    {tex: 'seasia.jpg', box: SEASIA},
    {tex: 'pantaibarat.jpg', box: [99.4, 1.9, 103.2, 6.6], maskA: 'pantaibarat_melaka.png', maskB: 'pantaibarat_teksi_done.png'},
  ],
  cam: [
    {t: 0, ...MELAKA_VIEW},
    {t: 1.6, ...MELAKA_VIEW}, // hold while the Melaka emblem shows, then climb out (about 4x higher in 2.6 s)
    {t: 4.2, ...VIEW},
    {t: DUR, ...VIEW, alt: 4800},
  ],
  fillAlt: [10, 3000],
  hl: {
    'pantaibarat_melaka.png': (t) => 0.6 * span(t, 0.2, MAP[1], 0.4) + 0.4 * span(t, CARD_END, DUR, 0.4),
    'pantaibarat_teksi_done.png': (t) => 0.5 * span(t, MAP[0] + 0.4, MAP[1], 0.4),
  },
  seals: [{place: 'Melaka', from: 0.2, to: 1.6, style: 'fill'}],
  badges: [],
  pins: [
    pin(AYER_KEROH, MAP[0] + 2.0, 'Melaka', 'HARI INI', 'amber', 'left', 'Melaka'),
    pin(ALOR_SETAR, MAP[0] + 2.4, 'Kedah', 'MINGGU DEPAN', 'ink', 'right'),
  ],
  overlay: TeksiOverlay,
  hits: [],
  photo: {from: PHOTO[0], to: PHOTO[1], src: 'teksi_loke_melaka.jpg', tag: 'MELAKA, HARI INI', credit: 'FOTO: BERNAMA', h: 588, reticle: [0.22, 0.24]},
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: BERNAMA (14, 17 DAN 26 OKT), THE STAR (14 OKT)', Body: VoteCard},
  cues: [
    {at: 0.4, sfx: 'whoosh', vol: 0.3},
    ...[0.4, 0.8, 1.2, 1.6, 2.0].map((d) => ({at: MAP[0] + d, sfx: 'blip', vol: 0.2})),
    {at: MAP[0] + 2.0, sfx: 'ping', vol: 0.3},
    {at: BOARD[0], sfx: 'whoosh', vol: 0.3},
    {at: BOARD[0] + 0.4, sfx: 'splitflap', vol: 0.45},
    {at: PHOTO[0] - 0.05, sfx: 'tear', vol: 0.45},
    {at: CARD + 0.5, sfx: 'type', vol: 0.3},
    {at: CARD + BAND_AT, sfx: 'impact', vol: 0.5},
    {at: CARD_END - 0.15, sfx: 'tear', vol: 0.4},
    {at: ASK[0] + 0.2, sfx: 'type', vol: 0.3},
  ],
};

export const RadarTeksi = makeRadar(teksi);
