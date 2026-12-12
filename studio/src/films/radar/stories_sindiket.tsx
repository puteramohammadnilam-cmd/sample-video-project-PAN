import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO, PAPER} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {Head, Rule, WORLD} from './card';
import {LL} from './fxBold';
import {emblem} from './emblems';

// Facts: research/radar_sindiket_kerinchi_facts.md (29 Okt 2026). Immigration DG Datuk Zakaria Shaaban, Putrajaya presser 29 Okt
// (Bernama BM 2627459, The Star/Bernama EN, Utusan): a JIM + MCMC operation from Wed 28 Okt raided 4 luxury condo units on Jalan
// Kerinchi, KL, and 2 bungalows in The Mines, Seri Kembangan; 64 foreigners held (44 China, 19 Vietnam, 1 Myanmar; 34 on 28 Okt,
// 30 on 29 Okt), all "memasuki Malaysia menggunakan pasport tulen dan secara sah sebagai pelancong"; up to RM6 juta "dalam tempoh
// dua bulan", RM100,000 to RM150,000 a day; victims "warga asing terutamanya dari negara asal mereka"; hours "10 pagi hingga 11
// malam", pay RM3,000 to RM6,000; owners identified, "dipercayai warga tempatan", bungalow rent up to RM25,000, condo RM5,000 to
// RM10,000 a month. Bernama says "sindiket", Utusan quotes the DG on two separate syndicates, so the screen never counts them.
// Viewer action (Bernama 2627472, same DG): "Jangan buat hebahan atau tularkan dahulu ... mereka mungkin sudah tiada ... bukti sudah
// dihapuskan"; pass information "secara senyap kepada Jabatan Imigresen". No action against owners was stated: none implied.
// Look v2, cover C (the post before was B). Hero device: clock, the 13-hour shift dial with the daily take. Hero SFX: counter_roll.

// Calm intro (intro 'calm'): KL and Selangor seals 0.15 to 2.75 s over a still map, one gentle zoom, pins held, first beat at T0.
const SEAL: [number, number] = [0.15, 2.75];
const ZOOM: [number, number] = [2.75, 4.8];
const PINS_AT = 4.3;
const T0 = 6.6;
const COUNT: [number, number] = [T0, T0 + 5.4];
const CLOCK: [number, number] = [COUNT[1] + 0.2, COUNT[1] + 8.4];
const RENT: [number, number] = [CLOCK[1] + 0.2, CLOCK[1] + 5.6];
const PHOTO = RENT[1] + 0.2; // Bernama photo of the seized laptops, phones and passports at the presser (real artifact)
const CARD = PHOTO + 2.8;
const CARD_END = CARD + 6.0;
const ASK: [number, number] = [CARD_END + 0.2, CARD_END + 4.8];
const DUR = ASK[1] + 0.2;

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const DIM = '#3A3A37';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: `2px solid ${DIM}`, padding: '12px 20px', boxSizing: 'border-box'};
const Scrim: React.FC<{a?: number}> = ({a = 0.8}) => <div style={{position: 'absolute', inset: 0, background: `rgba(5,5,5,${a})`}} />;
const Kicker: React.FC<{k: number; text: string}> = ({k, text}) => <div style={{position: 'absolute', left: 64, top: 392, maxWidth: 560, fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL, opacity: k}}>{text}</div>;
const Big: React.FC<{k: number; text: string; top?: number}> = ({k, text, top = 432}) => <div style={{position: 'absolute', left: 64, top, maxWidth: 580, fontFamily: SANS, fontWeight: 800, fontSize: 54, lineHeight: 1.08, color: C.ink, opacity: k, transform: `translateY(${(1 - k) * 10}px)`}}>{text}</div>;

// ---------- 6.6 to 11.4 s: 64 people, one figure each ----------
export const GROUPS: {n: number; who: string; place: string; tone: string}[] = [
  {n: 44, who: 'China', place: 'China', tone: C.ink},
  {n: 19, who: 'Vietnam', place: 'Vietnam', tone: '#9C9B95'},
  {n: 1, who: 'Myanmar', place: 'Myanmar', tone: '#64635E'},
];
const Person: React.FC<{x: number; y: number; col: string; k: number}> = ({x, y, col, k}) => (
  <g transform={`translate(${x},${y}) scale(${0.6 + 0.4 * k})`} opacity={k}>
    <circle cx={0} cy={-15} r={8} fill={col} />
    <path d="M-13 14 Q-13 -4 0 -4 Q13 -4 13 14 Z" fill={col} />
  </g>
);
const Count: React.FC<{t: number}> = ({t}) => {
  const k = life(t, COUNT, 0.4, 0.35);
  if (k <= 0) return null;
  const c = (a: number) => prog(t, COUNT[0] + a, COUNT[0] + a + 0.4, ARRIVE);
  const tones = GROUPS.flatMap((g) => Array.from({length: g.n}, () => g.tone));
  const COLS = 16;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim />
      <Big k={c(0)} text="64 warga asing ditahan" />
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {tones.map((col, i) => (
          <Person key={i} x={92 + (i % COLS) * 60} y={646 + Math.floor(i / COLS) * 54} col={col} k={c(0.5 + i * 0.022)} />
        ))}
      </svg>
      <div style={{position: 'absolute', left: 64, right: 64, top: 860 - 8, display: 'flex', gap: 30, opacity: c(2.2)}}>
        {GROUPS.map((g) => (
          <div key={g.who} style={{display: 'flex', alignItems: 'center', gap: 10}}>
            <svg width={30} height={40} viewBox="-15 -24 30 40">
              <circle cx={0} cy={-15} r={8} fill={g.tone} />
              <path d="M-13 14 Q-13 -4 0 -4 Q13 -4 13 14 Z" fill={g.tone} />
            </svg>
            <Img src={staticFile(`shared/assets/${emblem(g.place).file}`)} style={{width: 40, height: 40, objectFit: 'contain'}} />
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, color: g.tone === C.ink ? C.ink : '#C9C8C2'}}>
              {g.n} {g.who}
            </div>
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', left: 64, right: 64, top: 572, fontFamily: MONO, fontSize: 24, letterSpacing: 1.5, color: AMBER, opacity: c(3.0)}}>SEMUA MASUK SEBAGAI PELANCONG, GUNA PASPORT TULEN</div>
    </div>
  );
};

// ---------- 11.6 to 19.2 s: the hero, a 13-hour shift on a 24-hour dial, and the day's take ----------
const DIAL = {x: 236, y: 740, r: 140};
const SHIFT: [number, number] = [10, 23]; // 10 pagi to 11 malam
const angleOf = (h: number) => (h / 24) * 2 * Math.PI - Math.PI / 2; // 00:00 at the top, clockwise
const pt = (h: number, r: number) => ({x: DIAL.x + r * Math.cos(angleOf(h)), y: DIAL.y + r * Math.sin(angleOf(h))});
const arcPath = (h0: number, h1: number, r: number) => {
  const a = pt(h0, r);
  const b = pt(h1, r);
  const large = h1 - h0 > 12 ? 1 : 0;
  return `M${a.x.toFixed(1)} ${a.y.toFixed(1)} A${r} ${r} 0 ${large} 1 ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
};
const clockLabel = (h: number) => {
  const hh = Math.floor(h);
  const mm = Math.floor((h - hh) * 60);
  const h12 = hh % 12 || 12;
  return `${h12}:${String(mm).padStart(2, '0')} ${hh >= 19 ? 'MALAM' : hh >= 12 ? 'PETANG' : 'PAGI'}`;
};
const Clock: React.FC<{t: number}> = ({t}) => {
  const k = life(t, CLOCK, 0.4, 0.35);
  if (k <= 0) return null;
  const c = (a: number) => prog(t, CLOCK[0] + a, CLOCK[0] + a + 0.4, ARRIVE);
  const sweep = prog(t, CLOCK[0] + 0.8, CLOCK[0] + 4.0, ARRIVE);
  const now = SHIFT[0] + (SHIFT[1] - SHIFT[0]) * sweep;
  const hand = pt(now, DIAL.r - 26);
  const ticks = Array.from({length: 24}, (_, h) => ({a: pt(h, DIAL.r + 10), b: pt(h, DIAL.r + (h % 6 ? 20 : 30))}));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim />
      <Kicker k={c(0)} text="KATA KP IMIGRESEN" />
      <Big k={c(0)} text="Kerja 10 pagi hingga 11 malam" />
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: c(0.3)}}>
        <circle cx={DIAL.x} cy={DIAL.y} r={DIAL.r} fill="rgba(5,5,5,0.9)" stroke={DIM} strokeWidth={18} />
        {ticks.map((tk, h) => (
          <line key={h} x1={tk.a.x} y1={tk.a.y} x2={tk.b.x} y2={tk.b.y} stroke={h % 6 ? '#55544F' : LBL} strokeWidth={h % 6 ? 2 : 4} />
        ))}
        {sweep > 0 ? <path d={arcPath(SHIFT[0], Math.max(SHIFT[0] + 0.01, now), DIAL.r)} stroke={AMBER} strokeWidth={18} fill="none" strokeLinecap="butt" /> : null}
        <line x1={DIAL.x} y1={DIAL.y} x2={hand.x} y2={hand.y} stroke={C.ink} strokeWidth={6} strokeLinecap="round" />
        <circle cx={DIAL.x} cy={DIAL.y} r={9} fill={C.ink} />
        {[0, 6, 12, 18].map((h) => {
          const p = pt(h, DIAL.r - 40);
          return (
            <text key={h} x={p.x} y={p.y + 8} textAnchor="middle" fontFamily={MONO} fontSize={22} fill={LBL}>
              {h === 0 ? '' : h === 12 ? '12 TGH' : h === 6 ? '6 PG' : '6 PTG'}
            </text>
          );
        })}
      </svg>
      <div style={{position: 'absolute', left: DIAL.x - 110, width: 220, top: DIAL.y + 34, textAlign: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 26, color: AMBER, opacity: c(0.8)}}>{clockLabel(now)}</div>
      <div style={{position: 'absolute', left: 430, right: 64, top: 600, opacity: c(4.1), transform: `translateX(${(1 - c(4.1)) * 20}px)`}}>
        <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL}}>SEHARI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 38, lineHeight: 1.08, color: C.ink, marginTop: 4}}>RM100,000 hingga RM150,000</div>
      </div>
      <div style={{position: 'absolute', left: 430, right: 64, top: 718, ...chipBox, borderColor: AMBER, padding: '10px 18px', opacity: c(5.1), transform: `translateX(${(1 - c(5.1)) * 20}px)`}}>
        <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL}}>DALAM 2 BULAN</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 52, lineHeight: 1.05, color: AMBER, marginTop: 2}}>Sehingga RM6 juta</div>
      </div>
      <div style={{position: 'absolute', left: 430, right: 64, top: 842, fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, lineHeight: 1.35, color: LBL, opacity: c(5.9)}}>MANGSA: WARGA ASING, TERUTAMANYA DARI NEGARA ASAL SUSPEK</div>
    </div>
  );
};

// ---------- 19.4 to 24.0 s: who rented the homes (chips in fixed slots, leader lines down to the places) ----------
const RentChip: React.FC<{k: number; top: number; to: {x: number; y: number}; small: string; big: string; amber?: boolean; fromRight?: boolean}> = ({k, top, to, small, big, amber, fromRight}) => {
  if (k <= 0) return null;
  const col = amber ? AMBER : LBL;
  const from = fromRight ? {x: 624, y: top + 50} : {x: 124, y: top + 96};
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: k}}>
        <line x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke={col} strokeWidth={2.5} strokeDasharray={`${Math.hypot(to.x - from.x, to.y - from.y) * k} 2000`} />
        <circle cx={to.x} cy={to.y} r={10} fill={col} />
      </svg>
      <div style={{position: 'absolute', left: 64, top, width: 560, ...chipBox, padding: '8px 16px', borderColor: amber ? AMBER : DIM, opacity: k, transform: `translateY(${(1 - k) * 10}px)`}}>
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL}}>{small}</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.1, color: amber ? AMBER : C.ink, marginTop: 2}}>{big}</div>
      </div>
    </>
  );
};
const Rent: React.FC<OverlayProps> = ({t, proj}) => {
  const k = life(t, RENT, 0.4, 0.35);
  if (k <= 0) return null;
  const c = (a: number) => prog(t, RENT[0] + a, RENT[0] + a + 0.4, ARRIVE) * k;
  const kp = proj(KERINCHI[0], KERINCHI[1], 0);
  const mp = proj(MINES[0], MINES[1], 0);
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <RentChip k={c(0.2)} top={392} to={kp} small="KONDO, JALAN KERINCHI: SEWA SEBULAN" big="RM5,000 hingga RM10,000" />
      <RentChip k={c(1.1)} top={660} to={mp} small="BANGLO, THE MINES: SEWA SEBULAN" big="Sehingga RM25,000" amber fromRight />
    </div>
  );
};

// ---------- the ask (pending the user's OK) ----------
export const ASK_TEXT = {premise: 'JIM: PEMILIK RUMAH DIKENAL PASTI, DIPERCAYAI WARGA TEMPATAN', lines: ['Apa patut pemilik semak', 'sebelum menyewakan rumah?']};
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

const SindiketOverlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <Count t={p.t} />
    <Clock t={p.t} />
    <Rent {...p} />
    <Ask t={p.t} />
  </div>
);

// ---------- card: what JIM asks the public to do ----------
export const CARD_ROWS: [string, string][] = [
  ['SALURKAN SENYAP', 'Terus kepada Jabatan Imigresen.'],
  ['JANGAN TULARKAN DULU', 'Suspek mungkin lari, bukti dihapus.'],
];
const SindiketCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const row = (y: number, at: number, tag: string, body: string) => {
    const k = prog(t, at, at + 0.35, ARRIVE);
    return (
      <div key={tag} style={{position: 'absolute', left: 64, right: 64, top: y, opacity: k, transform: `translateX(${(1 - k) * -24}px)`}}>
        <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 2, background: PAPER.ink, color: AMBER, display: 'inline-block', padding: '3px 12px'}}>{tag}</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 52, lineHeight: 1.14, marginTop: 10}}>{body}</div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="ADA MAKLUMAT?" tag="NASIHAT JIM" t={t} frame={frame} />
      <Rule />
      {CARD_ROWS.map(([tag, body], i) => row(235 + i * 330, 0.4 + i * 2.4, tag, body))}
    </div>
  );
};

const KERINCHI: LL = [3.113, 101.6624];
const MINES: LL = [3.0279, 101.7184];
const OPEN_VIEW = {lat: 3.085, lon: 101.69, alt: 95, tilt: 0, head: 0}; // KL's south edge and Seri Kembangan, held still under the seals
const VIEW = {lat: 3.07, lon: 101.69, alt: 62, tilt: 14, head: -45}; // turned so the two places sit side by side, clear of the date and the tag // both pins inside the map band, clear of the date and the tag
export const sindiket: Story = {
  motion: 'grammar',
  look: 'v2',
  intro: 'calm',
  label: {series: 'RADAR', topic: 'Jenayah'},
  coverCard: {
    layout: 'C',
    kicker: 'KL DAN SERI KEMBANGAN, 28-29 OKT',
    big: [{w: 'RM6 JUTA', s: 'a'}],
    sub: '64 warga asing ditahan di 6 rumah mewah',
    hero: {
      kind: 'map',
      pose: {lat: 3.1, lon: 101.69, alt: 48, tilt: 0, head: 0},
      hl: {'klsel_kl.png': 0.5, 'klsel_sel.png': 0.3},
    },
  },
  dur: DUR,
  date: '29//OKT//2026',
  tag: 'TERKINI',
  headSize: 74,
  head: [
    [{w: 'Sindiket scam', s: 'b'}, {w: 'RM6 juta', s: 'a'}],
    [{w: 'dari 6 rumah mewah,', s: 'b'}],
    [{w: '64 warga asing ditahan', s: 'b'}],
  ],
  brief: 'Serbuan Imigresen 28 dan 29 Okt di Jalan Kerinchi, KL, dan The Mines.',
  pill: 'Bernama, Utusan',
  sources: [
    'bernama.com/bm/news.php?id=2627459',
    'bernama.com/bm/news.php?id=2627472',
    'utusan.com.my/nasional/2026/10/sindiket-scam-sewa-kediaman-mewah-kaut-untung-rm6-juta',
  ],
  barcode: ['PAKSI\\RADAR', '29.10.2026', 'KL'],
  patches: [
    WORLD,
    {tex: 'sel15.jpg', box: [100.6, 2.45, 102.1, 4.0], height: 'sel15_h.png', reliefKm: 7, maskA: 'sel15_kl.png'},
    {tex: 'klsel_sat.jpg', box: [101.55, 2.93, 101.83, 3.22], maskA: 'klsel_kl.png', maskB: 'klsel_sel.png'}, // sharp at the intro zooms (Sentinel-2 cloudless, EOX, CC BY 4.0)
  ],
  // The map keeps moving under every beat (feedback-moving-background), gentle moves only (feedback-slower-camera).
  cam: [
    {t: 0, ...OPEN_VIEW},
    {t: ZOOM[0], ...OPEN_VIEW}, // still under the seals
    {t: ZOOM[1], ...VIEW}, // one gentle zoom, 1.5x
    {t: T0, ...VIEW}, // still while the pins read
    {t: COUNT[1], ...VIEW, lat: 3.075, lon: 101.7, alt: 58, head: -50},
    {t: RENT[0] + 0.1, ...VIEW}, // settles for the rent chips
    {t: RENT[1], ...VIEW, lat: 3.072, lon: 101.692, head: -42},
    {t: CARD_END, lat: 3.07, lon: 101.7, alt: 75, tilt: 10, head: -25},
    {t: DUR, lat: 3.08, lon: 101.69, alt: 90, tilt: 4, head: 0},
  ],
  fillAlt: [10, 3000],
  hl: {
    'klsel_kl.png': (t) => 0.5 * life(t, [0.1, ZOOM[1] + 0.6], 0.5, 0.8),
    'klsel_sel.png': (t) => 0.32 * life(t, [0.1, ZOOM[1] + 0.6], 0.5, 0.8),
    'sel15_kl.png': () => 0,
  },
  seals: [
    {place: 'Kuala Lumpur', from: SEAL[0], to: SEAL[1], lat: 3.14, lon: 101.655},
    {place: 'Selangor', from: SEAL[0], to: SEAL[1], lat: 3.015, lon: 101.735},
  ],
  badges: [],
  pins: [
    {lat: KERINCHI[0], lon: KERINCHI[1], from: PINS_AT, to: T0 + 0.1, label: 'Jalan Kerinchi', sub: '4 KONDO MEWAH, KL', tone: 'amber', side: 'right', icon: emblem('Kuala Lumpur').file},
    {lat: MINES[0], lon: MINES[1], from: PINS_AT, to: T0 + 0.1, label: 'The Mines', sub: '2 BANGLO, SERI KEMBANGAN', tone: 'amber', side: 'left', icon: emblem('Selangor').file},
  ],
  overlay: SindiketOverlay,
  hits: [],
  photo: {from: PHOTO, to: CARD, src: 'jim_kerinchi_29okt.jpg', tag: 'RAMPASAN: TERMASUK PASPORT TANPA BUTIRAN PEMILIK', credit: 'FOTO: BERNAMA', h: 600},
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: KP IMIGRESEN DI SIDANG MEDIA 29 OKT VIA BERNAMA DAN UTUSAN. FOTO: BERNAMA', Body: SindiketCard},
  cues: [
    {at: 0.4, sfx: 'whoosh', vol: 0.3},
    {at: PINS_AT, sfx: 'ping', vol: 0.32},
    {at: PINS_AT + 0.3, sfx: 'ping', vol: 0.22},
    {at: COUNT[0], sfx: 'whoosh', vol: 0.3},
    {at: COUNT[0] + 0.5, sfx: 'type', vol: 0.24},
    {at: COUNT[0] + 3.0, sfx: 'blip', vol: 0.26},
    {at: CLOCK[0], sfx: 'whoosh', vol: 0.3},
    {at: CLOCK[0] + 0.8, sfx: 'counter_roll', vol: 0.4},
    {at: CLOCK[0] + 5.1, sfx: 'stamp', vol: 0.36},
    {at: RENT[0] + 0.2, sfx: 'ping', vol: 0.28},
    {at: RENT[0] + 1.1, sfx: 'ping', vol: 0.28},
    {at: PHOTO - 0.05, sfx: 'tear', vol: 0.5},
    ...cardCues(CARD, CARD_END).filter((c) => c.sfx !== 'impact'),
    {at: CARD + 2.8, sfx: 'stamp', vol: 0.35},
    {at: ASK[0] + 0.2, sfx: 'type', vol: 0.3},
  ],
};

export const RadarSindiketKerinchi = makeRadar(sindiket);
