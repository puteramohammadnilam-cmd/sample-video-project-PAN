import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {RollingNumber} from '../../components/motion/RollingNumber';
import {AMBER, MONO, PAPER, ramp, span} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {Band, Head, Rule, SEASIA, WORLD} from './card';
import {emblem} from './emblems';

// Facts: research/radar_zetrix_facts.md (27 Okt 2026). Loke winding up the MOT budget debate in the Dewan Rakyat (Malay Mail
// 27 Okt): the government is taking legal action against Zetrix AI Bhd (formerly MyEG), including a civil suit, after it
// failed to remit RM314 juta of JPJ collections for 19 Mei to 30 Sep 2026 (Zetrix confirmed the figure to Bursa, 7 Okt).
// A post-dated RHB cheque for RM231 juta, handed over 21 Ogos and dated 30 Sep, was not processed on the company's
// instruction (Loke, 5 Okt). Agent services stopped 5 Okt. Look v2, cover B (the post before was A). Hero device:
// document zoom, the cheque (ILUSTRASI) stamped TIDAK DIPROSES. Hero SFX: stamp. Real artifact: The Star photo of Zetrix Tower.

const WHO: [number, number] = [3.6, 9.0];
const OWED: [number, number] = [9.2, 14.8];
const CHQ: [number, number] = [15.0, 21.4];
const CHQ_IN = CHQ[0] + 0.3;
const STAMP_AT = 17.4;
const WHY_AT = 18.1; // "atas arahan syarikat, kata Loke"
const CARD = 21.6;
const CARD_END = 29.6;
const BAND_AT = 4.4; // card-local
const ASK: [number, number] = [29.8, 34.0];
const DUR = 34.2;

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const DIM = '#3A3A37';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: `2px solid ${DIM}`, padding: '12px 20px', boxSizing: 'border-box'};
const SLOT: React.CSSProperties = {position: 'absolute', left: 64, top: 392, maxWidth: 640};
const Scrim: React.FC<{a?: number}> = ({a = 0.8}) => <div style={{position: 'absolute', inset: 0, background: `rgba(5,5,5,${a})`}} />;

// ---------- 3.6 to 8.4 s: who, and what stopped ----------
const WhoBeat: React.FC<OverlayProps> = ({t}) => {
  const k = life(t, WHO, 0.3, 0.3);
  if (k <= 0) return null;
  const ck = prog(t, WHO[0] + 0.2, WHO[0] + 0.6, ARRIVE);
  const sk = prog(t, WHO[0] + 1.4, WHO[0] + 1.8, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{...SLOT, ...chipBox, opacity: ck, transform: `translateY(${(1 - ck) * 14}px)`, display: 'flex', gap: 18, alignItems: 'center', padding: 12}}>
        <div style={{width: 176, height: 146, overflow: 'hidden', border: `2px solid ${DIM}`, flexShrink: 0}}>
          <Img src={staticFile('radar/zetrix/tower.jpg')} style={{width: 176, height: 146, objectFit: 'cover', objectPosition: '50% 20%', display: 'block', transform: `scale(${1 + 0.08 * prog(t, WHO[0], WHO[1])})`, transformOrigin: '50% 25%'}} />
        </div>
        <div>
          <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL}}>EJEN KUTIPAN JPJ</div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1.05, color: C.ink, marginTop: 4}}>Zetrix AI</div>
          <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 800, letterSpacing: 1.5, color: AMBER, marginTop: 8}}>DULU MYEG</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 64, top: 600, ...chipBox, padding: '14px 22px', opacity: sk, transform: `translateY(${(1 - sk) * 12}px)`}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 52, lineHeight: 1.05, color: AMBER}}>Dihentikan sejak 5 Okt</div>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 32, lineHeight: 1.2, color: C.ink, marginTop: 8}}>Khidmat road tax, lesen dan saman JPJ</div>
      </div>
    </div>
  );
};

// ---------- 8.6 to 14 s: the arrears, both sides agree on the figure ----------
const OwedBeat: React.FC<{t: number}> = ({t}) => {
  const k = life(t, OWED, 0.4, 0.35);
  if (k <= 0) return null;
  const tk = prog(t, OWED[0] + 0.2, OWED[0] + 0.6, ARRIVE);
  const n = prog(t, OWED[0] + 0.4, OWED[0] + 1.6, ARRIVE);
  const nk = prog(t, OWED[0] + 0.4, OWED[0] + 0.6, ARRIVE);
  const pk = prog(t, OWED[0] + 1.8, OWED[0] + 2.2, ARRIVE);
  const zk = prog(t, OWED[0] + 3.2, OWED[0] + 3.6, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim />
      <div style={{position: 'absolute', left: 64, top: 392, width: 560, fontFamily: MONO, fontSize: 24, letterSpacing: 2, lineHeight: 1.3, color: LBL, opacity: tk}}>BELUM DISERAH KEPADA KERAJAAN</div>
      <div style={{position: 'absolute', left: 64, top: 570, display: 'flex', alignItems: 'baseline', gap: 18, opacity: nk}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 150, lineHeight: 1, letterSpacing: -5, color: AMBER}}>RM</div>
        {n >= 1 ? (
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 150, lineHeight: 1, letterSpacing: -5, color: AMBER}}>314</div>
        ) : (
          <RollingNumber value={314 * n} digits={3} size={150} color={AMBER} />
        )}
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 84, lineHeight: 1, color: AMBER}}>juta</div>
      </div>
      <div style={{position: 'absolute', left: 64, right: 64, top: 736, fontFamily: SANS, fontWeight: 700, fontSize: 40, lineHeight: 1.2, color: C.ink, opacity: pk, transform: `translateY(${(1 - pk) * 12}px)`}}>
        Kutipan 19 Mei hingga 30 Sep 2026
      </div>
      <div style={{position: 'absolute', left: 64, top: 470, width: 560, ...chipBox, padding: '10px 18px', opacity: zk, transform: `translateX(${(1 - zk) * -20}px)`}}>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 32, lineHeight: 1.15, color: C.ink}}>Zetrix sahkan jumlah ini kepada Bursa, 7 Okt</div>
      </div>
    </div>
  );
};

// ---------- 14.2 to 20.6 s: the cheque (ILUSTRASI) ----------
const CHEQUE = {x: 64, y: 576, w: 952, h: 250};
const CHQ_PAPER = '#E9E6DC';
const Cheque: React.FC<{t: number}> = ({t}) => {
  const ik = prog(t, CHQ_IN, CHQ_IN + 0.6, ARRIVE);
  const sk = prog(t, STAMP_AT, STAMP_AT + 0.22, ARRIVE);
  const settle = prog(t, STAMP_AT, STAMP_AT + 0.5, ARRIVE);
  // a slow push-in after the stamp so the frame keeps moving
  const push = 1 + 0.03 * prog(t, STAMP_AT, CHQ[1]);
  const field = (label: string, value: string, x: number, y: number, size = 30) => (
    <div style={{position: 'absolute', left: x, top: y}}>
      <div style={{fontFamily: MONO, fontSize: 18, letterSpacing: 1.5, color: PAPER.mid}}>{label}</div>
      <div style={{fontFamily: MONO, fontSize: size, fontWeight: 800, color: PAPER.ink, marginTop: 2}}>{value}</div>
    </div>
  );
  return (
    <div style={{position: 'absolute', left: CHEQUE.x, top: CHEQUE.y, width: CHEQUE.w, height: CHEQUE.h, opacity: ik, transform: `translateY(${(1 - ik) * 60}px) rotate(${-1.2 * (1 - ik) - 0.6}deg) scale(${push})`, transformOrigin: '50% 50%'}}>
      <div style={{position: 'absolute', inset: 0, background: CHQ_PAPER, boxShadow: '0 24px 40px rgba(0,0,0,0.55)', overflow: 'hidden'}}>
        {/* fine security lines, the only texture */}
        <svg width={CHEQUE.w} height={CHEQUE.h} style={{position: 'absolute', inset: 0, opacity: 0.18}}>
          {Array.from({length: 14}, (_, i) => (
            <path key={i} d={`M0 ${20 + i * 17} Q ${CHEQUE.w / 4} ${10 + i * 17} ${CHEQUE.w / 2} ${20 + i * 17} T ${CHEQUE.w} ${20 + i * 17}`} stroke={PAPER.mid} strokeWidth={1} fill="none" />
          ))}
        </svg>
        {field('BANK', 'RHB', 28, 22, 34)}
        {field('TARIKH', '30 . 09 . 2026', 610, 22, 34)}
        <div style={{position: 'absolute', left: 28, top: 104, width: 560, borderBottom: `2px solid ${PAPER.line}`, paddingBottom: 6, fontFamily: MONO, fontSize: 20, fontWeight: 700, letterSpacing: 1, color: PAPER.ink}}>DUA RATUS TIGA PULUH SATU JUTA RINGGIT SAHAJA</div>
        <div style={{position: 'absolute', left: 610, top: 96, width: 314, height: 64, border: `3px solid ${PAPER.ink}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 34, fontWeight: 800, color: PAPER.ink}}>RM231,000,000</div>
        <div style={{position: 'absolute', right: 28, top: 206, fontFamily: MONO, fontSize: 20, fontWeight: 700, letterSpacing: 1.5, color: PAPER.mid}}>ILUSTRASI</div>
      </div>
      {/* the stamp: lands at STAMP_AT */}
      <div style={{position: 'absolute', left: 24, top: 128, opacity: sk, transform: `rotate(-6deg) scale(${1.6 - 0.6 * settle})`, transformOrigin: '50% 50%', border: `6px solid ${AMBER}`, padding: '6px 22px', background: 'rgba(5,5,5,0.86)'}}>
        <div style={{fontFamily: MONO, fontSize: 54, fontWeight: 800, letterSpacing: 3, color: AMBER, whiteSpace: 'nowrap'}}>TIDAK DIPROSES</div>
      </div>
    </div>
  );
};

const ChequeBeat: React.FC<{t: number}> = ({t}) => {
  const k = life(t, CHQ, 0.4, 0.35);
  if (k <= 0) return null;
  const tk = prog(t, CHQ[0] + 0.2, CHQ[0] + 0.6, ARRIVE);
  const wk = prog(t, WHY_AT, WHY_AT + 0.4, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim />
      <div style={{position: 'absolute', left: 64, top: 392, width: 560, fontFamily: MONO, fontSize: 24, letterSpacing: 2, lineHeight: 1.3, color: LBL, opacity: tk}}>CEK DISERAH 21 OGOS, BERTARIKH 30 SEP</div>
      <div style={{position: 'absolute', left: 64, top: 470, width: 560, ...chipBox, padding: '10px 18px', opacity: wk, transform: `translateY(${(1 - wk) * 12}px)`}}>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 32, lineHeight: 1.15, color: C.ink}}>Bank tak proses atas arahan syarikat, kata Loke</div>
      </div>
      <Cheque t={t} />
    </div>
  );
};

// ---------- the ask (user pick, 27 Okt) ----------
export const ASK_TEXT = {premise: 'KEMENTERIAN KAJI HASIL TERUS KE PERBENDAHARAAN', lines: ['Siapa patut pegang duit', 'road tax rakyat?']};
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

const ZetrixOverlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <WhoBeat {...p} />
    <OwedBeat t={p.t} />
    <ChequeBeat t={p.t} />
    <Ask t={p.t} />
  </div>
);

// ---------- card: what happened, what's next, what to do ----------
export const CARD_ROWS: [string, string][] = [
  ['HARI INI, DEWAN RAKYAT', 'Kerajaan ambil tindakan undang-undang, termasuk saman sivil.'],
  ['SEDANG DIKAJI', 'Hasil terus ke Perbendaharaan, tanpa orang tengah.'],
];
const ZetrixCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const row = (y: number, at: number, tag: string, body: string) => {
    const k = prog(t, at, at + 0.35, ARRIVE);
    return (
      <div key={tag} style={{position: 'absolute', left: 64, right: 64, top: y, opacity: k, transform: `translateX(${(1 - k) * -24}px)`}}>
        <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 2, background: PAPER.ink, color: AMBER, display: 'inline-block', padding: '3px 12px'}}>{tag}</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 54, lineHeight: 1.12, marginTop: 12}}>{body}</div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="SETERUSNYA" tag="MOT" t={t} frame={frame} />
      <Rule />
      {CARD_ROWS.map(([tag, body], i) => row(215 + i * 270, 0.4 + i * 1.8, tag, body))}
      <Band k={ramp(t, BAND_AT, BAND_AT + 0.4)} big="URUSAN JPJ SEKARANG" small="MyJPJ, portal JPJ, kaunter JPJ atau pejabat pos." />
    </div>
  );
};

const ZETRIX: [number, number] = [3.1665, 101.6125]; // Zetrix Tower, Empire City Damansara
const OPEN_VIEW = {lat: 4.0, lon: 108, alt: 26000, tilt: 0, head: 0};
const KL_VIEW = {lat: 3.5, lon: 102.2, alt: 9000, tilt: 14, head: 0};
export const zetrix: Story = {
  motion: 'grammar',
  look: 'v2',
  label: {series: 'RADAR', topic: 'Pengguna'},
  coverCard: {
    layout: 'B',
    kicker: 'DEWAN RAKYAT, 27 OKT',
    big: [{w: 'RM314', s: 'a'}, {w: 'JUTA'}],
    sub: 'Kutipan JPJ belum diserah. Cek RM231 juta tidak diproses.',
    hero: {kind: 'image', src: 'radar/zetrix/cover_cheque.png', w: 1000, top: 760, rot: -3},
  },
  dur: DUR,
  date: '27//OKT//2026',
  tag: 'TERKINI',
  headSize: 74,
  head: [
    [{w: 'Zetrix, dulu MyEG,', s: 'a'}],
    [{w: 'belum serah RM314', s: 'b'}],
    [{w: 'juta kutipan JPJ', s: 'b'}],
  ],
  brief: 'Cek RM231 juta tidak diproses. Kerajaan kini ambil tindakan undang-undang, termasuk saman sivil.',
  pill: 'Malay Mail, Bernama',
  sources: [
    'malaymail.com/news/malaysia/2026/10/27/govt-initiates-legal-action-against-zetrix-ai-over-unpaid-jpj-revenue-rejected-rm231m-cheque/240803',
    'bernama.com/bm/news.php?id=2615876',
  ],
  barcode: ['PAKSI\\RADAR', '27.10.2026', 'JPJ RM314 JUTA'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'}],
  // The map keeps moving under every beat (feedback-moving-background).
  cam: [
    {t: 0, ...OPEN_VIEW},
    {t: 1.2, ...OPEN_VIEW},
    {t: 3.6, ...KL_VIEW},
    {t: 12.0, lat: 3.9, lon: 103.8, alt: 11000, tilt: 18, head: -8},
    {t: 21.4, lat: 4.4, lon: 106.8, alt: 15000, tilt: 16, head: 6},
    {t: 29.6, lat: 4.0, lon: 108.5, alt: 18000, tilt: 10, head: 0},
    {t: DUR, lat: 4.0, lon: 108, alt: 21000, tilt: 8, head: -4},
  ],
  fillAlt: [600, 3000],
  hl: {'seasia_malaysia.png': (t) => 0.5 * span(t, 0.2, WHO[0] + 0.4, 0.5) + 0.35 * span(t, CARD_END, DUR, 0.5)},
  seals: [{place: 'Malaysia', from: 0.2, to: 1.4, style: 'fill'}],
  badges: [],
  pins: [{lat: ZETRIX[0], lon: ZETRIX[1], from: 1.8, to: WHO[0] + 0.2, label: 'Zetrix AI', sub: 'PETALING JAYA', tone: 'amber', side: 'right', icon: emblem('Malaysia').file}],
  overlay: ZetrixOverlay,
  hits: [],
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: MENTERI PENGANGKUTAN VIA MALAY MAIL (27 OKT), BERNAMA, RTM (5 OKT), THE EDGE (8 OKT). FOTO: THE STAR. CEK: ILUSTRASI', Body: ZetrixCard},
  cues: [
    {at: 0.4, sfx: 'whoosh', vol: 0.3},
    {at: 1.8, sfx: 'ping', vol: 0.32},
    {at: WHO[0] + 0.2, sfx: 'type', vol: 0.25},
    {at: WHO[0] + 1.4, sfx: 'blip', vol: 0.28},
    {at: OWED[0], sfx: 'whoosh', vol: 0.32},
    {at: OWED[0] + 0.4, sfx: 'counter_roll', vol: 0.35},
    {at: OWED[0] + 3.2, sfx: 'blip', vol: 0.25},
    {at: CHQ[0], sfx: 'whoosh', vol: 0.32},
    {at: STAMP_AT, sfx: 'stamp', vol: 0.6},
    {at: WHY_AT, sfx: 'type', vol: 0.25},
    ...cardCues(CARD, CARD_END).map((c) => (c.sfx === 'impact' ? {...c, at: CARD + BAND_AT} : c)),
    {at: ASK[0] + 0.2, sfx: 'type', vol: 0.3},
  ],
};

export const RadarZetrix = makeRadar(zetrix);

/** Cover hero source: the stamped cheque on a transparent frame (cropped to radar/zetrix/cover_cheque.png). */
export const ZetrixCoverStill: React.FC = () => (
  <div style={{position: 'absolute', inset: 0}}>
    <Cheque t={STAMP_AT + 1.2} />
  </div>
);
