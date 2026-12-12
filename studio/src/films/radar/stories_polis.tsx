import React from 'react';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {RollingNumber} from '../../components/motion/RollingNumber';
import {AMBER, MONO, PAPER, ramp, span} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {Band, Head, Rule, SEASIA, WORLD} from './card';
import {emblem} from './emblems';
import {Globe} from './globe';
import {COL, KM_PER, Towers3D, YEARS, totalOf, towerLL} from './polis/Towers3D';

// Facts: research/radar_polis_2097_facts.md (28 Okt 2026). Home Minister Saifuddin Nasution Ismail, written reply to Lim Lip Eng
// (PH-Kepong) dated Tuesday 27 Okt: 2,097 police officers and personnel arrested from 2021 to August 2026, 1,551 for drugs
// (Dangerous Drugs Act 1952), 482 by MACC, 64 for robbery, with yearly counts (sums checked). Country Heights, Kajang: 12 police
// personnel suspected of robbing Chinese nationals of about RM200,000 in crypto; investigation paper opened 5 Feb 2026 under s.395,
// "investigations ongoing" (no charge found). 264 days from 5 Feb to 27 Okt is our arithmetic, labelled. IPCC (Act 839) takes
// misconduct complaints only; crimes go to the police and corruption to MACC (Saifuddin, 27 Jul 2026). Look v2, cover A (the post
// before was C). Hero device: data columns, real three.js towers stacked by offence beside Parliament. Hero SFX: chart.
// v2 (double check 28 Okt): 5 Feb is the incident date (Bernama), not when the probe opened; Saifuddin 27 Jul (Kosmo): IPCC passes
// complaints with a crime element to the police CID and corruption to MACC; real artifact = SPEAKS portal screenshot.

const TOTAL: [number, number] = [3.0, 7.6];
const TOWERS: [number, number] = [7.8, 14.6];
const RISE0 = 8.4; // first tower starts rising
const RISE_GAP = 0.45;
const RISE_S = 1.1;
const NOTE_AT = 11.8;
const KAJANG: [number, number] = [14.8, 20.0];
const DAYS_AT = KAJANG[0] + 2.4;
const PHOTO = 20.2; // SPEAKS portal screenshot (real artifact) before the card
const CARD = 22.8;
const CARD_END = 29.6;
const BAND_AT = 4.0; // card-local
const ASK: [number, number] = [29.8, 33.6];
const DUR = 33.8;

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const DIM = '#3A3A37';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: `2px solid ${DIM}`, padding: '12px 20px', boxSizing: 'border-box'};
const Scrim: React.FC<{a?: number}> = ({a = 0.8}) => <div style={{position: 'absolute', inset: 0, background: `rgba(5,5,5,${a})`}} />;
const Swatch: React.FC<{c: string}> = ({c}) => <div style={{width: 26, height: 26, background: c, flexShrink: 0}} />;

const growAt = (t: number) => YEARS.map((_, i) => prog(t, RISE0 + i * RISE_GAP, RISE0 + i * RISE_GAP + RISE_S, ARRIVE));
const towersK = (t: number) => prog(t, TOWERS[0], TOWERS[0] + 0.3, ARRIVE) * (1 - prog(t, KAJANG[0] - 0.2, KAJANG[0] + 0.5, LEAVE));
const Scene: React.FC<{t: number; frame: number}> = ({t}) => <Towers3D grow={growAt(t)} k={towersK(t)} />;

// ---------- 3 to 8 s: the total and what it is made of ----------
export const KINDS: [string, number, string][] = [
  ['Dadah', 1551, COL.dadah],
  ['Ditangkap SPRM', 482, COL.sprm],
  ['Samun', 64, COL.samun],
];
const TotalBeat: React.FC<{t: number}> = ({t}) => {
  const k = life(t, TOTAL, 0.4, 0.35);
  if (k <= 0) return null;
  const n = prog(t, TOTAL[0] + 0.3, TOTAL[0] + 1.5, ARRIVE);
  const nk = prog(t, TOTAL[0] + 0.3, TOTAL[0] + 0.5, ARRIVE);
  const sk = prog(t, TOTAL[0] + 1.6, TOTAL[0] + 2.0, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim />
      <div style={{position: 'absolute', left: 64, top: 392, maxWidth: 560, fontFamily: MONO, fontSize: 24, letterSpacing: 2, lineHeight: 1.3, color: LBL, opacity: prog(t, TOTAL[0] + 0.1, TOTAL[0] + 0.5, ARRIVE)}}>2021 HINGGA OGOS 2026</div>
      <div style={{position: 'absolute', left: 64, top: 470, opacity: nk}}>
        {n >= 1 ? (
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 150, lineHeight: 1, letterSpacing: -5, color: AMBER}}>2,097</div>
        ) : (
          <RollingNumber value={2097 * n} digits={4} size={150} color={AMBER} />
        )}
      </div>
      <div style={{position: 'absolute', left: 64, right: 64, top: 630, fontFamily: SANS, fontWeight: 700, fontSize: 40, lineHeight: 1.2, color: C.ink, opacity: sk}}>pegawai dan anggota polis ditangkap</div>
      {KINDS.map(([name, v, c], i) => {
        const rk = prog(t, TOTAL[0] + 2.2 + i * 0.5, TOTAL[0] + 2.6 + i * 0.5, ARRIVE);
        return (
          <div key={name} style={{position: 'absolute', left: 64, top: 712 + i * 56, display: 'flex', alignItems: 'center', gap: 16, opacity: rk, transform: `translateX(${(1 - rk) * -20}px)`}}>
            <Swatch c={c} />
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, color: C.ink, width: 140}}>{v.toLocaleString('en-US')}</div>
            <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 36, color: C.ink}}>{name}</div>
          </div>
        );
      })}
    </div>
  );
};

// ---------- 8.2 to 15.6 s: one tower per year (the 3D layer draws them; this layer labels them) ----------
const TowerBeat: React.FC<OverlayProps> = ({t, proj}) => {
  const k = life(t, TOWERS, 0.4, 0.3);
  if (k <= 0) return null;
  const grow = growAt(t);
  const lk = prog(t, TOWERS[0] + 0.2, TOWERS[0] + 0.6, ARRIVE);
  const nk = prog(t, NOTE_AT, NOTE_AT + 0.4, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: 64, top: 392, maxWidth: 600, ...chipBox, padding: '10px 18px', opacity: lk, transform: `translateY(${(1 - lk) * 12}px)`}}>
        <div style={{display: 'flex', gap: 22}}>
          {KINDS.map(([name, , c]) => (
            <div key={name} style={{display: 'flex', alignItems: 'center', gap: 10}}>
              <Swatch c={c} />
              <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 28, color: C.ink, whiteSpace: 'nowrap'}}>{name}</div>
            </div>
          ))}
        </div>
      </div>
      {YEARS.map((y, i) => {
        const g = grow[i];
        if (g <= 0) return null;
        const [lat, lon] = towerLL(i);
        const top = proj(lat, lon, totalOf(y) * KM_PER * g + 2);
        const base = proj(lat, lon, 0);
        if (!top.visible) return null;
        const vk = prog(g, 0.7, 1);
        return (
          <React.Fragment key={y.year}>
            <div style={{position: 'absolute', left: top.x - 60, top: top.y - 46, width: 120, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 34, color: C.ink, opacity: vk, textShadow: '0 2px 8px rgba(0,0,0,0.9)'}}>{totalOf(y)}</div>
            <div style={{position: 'absolute', left: base.x - 80, top: base.y + 10, width: 160, textAlign: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 30, color: i === 5 ? AMBER : C.ink, opacity: prog(g, 0, 0.3), textShadow: '0 2px 8px rgba(0,0,0,0.95)'}}>
              {y.year}
              {i === 5 ? <div style={{fontSize: 22, color: AMBER, opacity: nk}}>HINGGA OGOS</div> : null}
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
};

// ---------- 15.8 to 21.4 s: the Country Heights case, still under investigation ----------
const KajangBeat: React.FC<{t: number}> = ({t}) => {
  const k = life(t, KAJANG, 0.4, 0.3);
  if (k <= 0) return null;
  const ck = prog(t, KAJANG[0] + 0.8, KAJANG[0] + 1.2, ARRIVE);
  // the day count shows only once it is already rolling, so it never reads "0 hari"
  const n = prog(t, DAYS_AT, DAYS_AT + 1.2, ARRIVE);
  const dk = prog(t, DAYS_AT + 0.12, DAYS_AT + 0.45, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: 64, right: 64, bottom: 1920 - 952, ...chipBox, padding: '14px 22px', opacity: ck, transform: `translateY(${(1 - ck) * 14}px)`}}>
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL}}>KES COUNTRY HEIGHTS, KAJANG</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.15, color: C.ink, marginTop: 6}}>12 anggota polis disyaki merompak warga China, kira-kira RM200,000 kripto</div>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 14, marginTop: 12, borderTop: `2px solid ${DIM}`, paddingTop: 10, opacity: dk}}>
          <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 30, color: C.ink}}>Sejak kejadian 5 Feb:</div>
          {n >= 1 ? (
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1, color: AMBER}}>264</div>
          ) : (
            <RollingNumber value={264 * n} digits={3} size={48} color={AMBER} />
          )}
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, color: AMBER}}>hari</div>
        </div>
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 6, opacity: dk}}>KIRAAN PAKSI HINGGA 27 OKT. MASIH DISIASAT, KATA KDN</div>
      </div>
    </div>
  );
};

// ---------- the ask (user pick, 28 Okt) ----------
export const ASK_TEXT = {premise: 'IPCC SERAH ADUAN BERUNSUR JENAYAH KEPADA POLIS', lines: ['Siapa patut siasat', 'jenayah anggota polis?']};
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

const PolisOverlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <TotalBeat t={p.t} />
    <TowerBeat {...p} />
    <KajangBeat t={p.t} />
    <Ask t={p.t} />
  </div>
);

// ---------- card: where to report ----------
export const CARD_ROWS: [string, string, string?][] = [
  ['SALAH LAKU POLIS', 'Lapor kepada IPCC melalui portal SPEAKS atau WhatsApp', '019-678 3211'],
  ['ADUAN BERUNSUR JENAYAH', 'IPCC serah kepada Jabatan Siasatan Jenayah polis. Rasuah kepada SPRM.'],
];
export const BAND = {big: 'TALIAN IPCC', small: '03-8880 8811, Isnin hingga Jumaat.'};
const PolisCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const row = (y: number, at: number, tag: string, body: string, num?: string) => {
    const k = prog(t, at, at + 0.35, ARRIVE);
    return (
      <div key={tag} style={{position: 'absolute', left: 64, right: 64, top: y, opacity: k, transform: `translateX(${(1 - k) * -24}px)`}}>
        <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 2, background: PAPER.ink, color: AMBER, display: 'inline-block', padding: '3px 12px'}}>{tag}</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 50, lineHeight: 1.12, marginTop: 12}}>{body}</div>
        {num ? <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 46, marginTop: 8, whiteSpace: 'nowrap'}}>{num}</div> : null}
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="NAK LAPOR?" tag="IPCC" t={t} frame={frame} />
      <Rule />
      {CARD_ROWS.map(([tag, body, num], i) => row(215 + i * 300, 0.4 + i * 1.8, tag, body, num))}
      <Band k={ramp(t, BAND_AT, BAND_AT + 0.4)} big={BAND.big} small={BAND.small} />
    </div>
  );
};

const PARLIMEN: [number, number] = [3.1527, 101.6907];
const CH_KAJANG: [number, number] = [2.9995, 101.7625]; // Country Heights, Kajang
const OPEN_VIEW = {lat: 3.6, lon: 102.6, alt: 1400, tilt: 6, head: 0};
const KL_VIEW = {lat: 3.10, lon: 101.70, alt: 140, tilt: 30, head: 0};
const TOWER_VIEW = {lat: 3.245, lon: 101.705, alt: 112, tilt: 58, head: -10};
const KAJANG_VIEW = {lat: 2.988, lon: 101.72, alt: 70, tilt: 30, head: 4};
export const polis: Story = {
  motion: 'grammar',
  look: 'v2',
  label: {series: 'RADAR', topic: 'Jenayah'},
  coverCard: {
    layout: 'A',
    kicker: 'DEWAN RAKYAT, 27 OKT',
    big: [{w: '2,097', s: 'a'}, {w: 'POLIS'}],
    sub: 'ditangkap sejak 2021 berkaitan dadah, rasuah dan samun',
    hero: {kind: 'image', src: 'radar/polis/cover_towers.png', w: 1080, top: 0},
  },
  dur: DUR,
  date: '28//OKT//2026',
  tag: 'TERKINI',
  headSize: 74,
  head: [
    [{w: 'Sejak 2021,', s: 'b'}],
    [{w: '2,097', s: 'a'}, {w: 'polis ditangkap', s: 'b'}],
    [{w: 'berkaitan dadah, rasuah, samun', s: 'b'}],
  ],
  brief: 'Jawapan bertulis Kementerian Dalam Negeri di Dewan Rakyat, Selasa 27 Okt.',
  pill: 'Bernama, The Star',
  sources: [
    'bernama.com/bm/jenayah_mahkamah/news.php?id=2626647',
    'thestar.com.my/news/nation/2026/10/28/over-2000-cops-nabbed-for-drugs-robbery-and-graft-since-2021-dewan-rakyat-told',
    'thevibes.com/articles/news/119702/twelve-policemen-held-over-alleged-cryptocurrency-gang-robbery-in-kajang-raid',
    'kosmo.com.my/2026/07/27/ipcc-terima-1635-aduan-sejak-2023-sehingga-24-julai-lalu',
    'speaksipcc.moha.gov.my',
  ],
  barcode: ['PAKSI\\RADAR', '28.10.2026', 'PDRM 2097'],
  patches: [
    WORLD,
    {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'},
    {tex: 'sel15.jpg', box: [100.6, 2.45, 102.1, 4.0], height: 'sel15_h.png', reliefKm: 7, maskA: 'sel15_kl.png', maskB: 'sel15_sel.png'},
  ],
  // The camera keeps moving under every beat (feedback-moving-background); the orbit round the towers shows their depth.
  cam: [
    {t: 0, ...OPEN_VIEW},
    {t: 0.6, ...OPEN_VIEW},
    {t: TOTAL[0] + 0.4, ...KL_VIEW},
    {t: TOWERS[0], ...KL_VIEW, lat: 3.15, alt: 130, tilt: 44, head: -8},
    {t: TOWERS[0] + 2.4, ...TOWER_VIEW},
    {t: TOWERS[1] - 0.4, ...TOWER_VIEW, head: 8, alt: 122},
    {t: KAJANG[0] + 2.4, ...KAJANG_VIEW},
    {t: KAJANG[1], ...KAJANG_VIEW, alt: 62, head: -4},
    {t: DUR, lat: 3.05, lon: 101.72, alt: 160, tilt: 20, head: 0},
  ],
  fillAlt: [10, 3000],
  hl: {
    'sel15_kl.png': (t) => 0.5 * span(t, 0.2, TOTAL[0] + 0.6, 0.4), // national figures: no KL outline under the towers
    'sel15_sel.png': (t) => 0.4 * span(t, KAJANG[0], KAJANG[1], 0.4),
  },
  seals: [{place: 'Kuala Lumpur', from: 0.2, to: 1.6, style: 'fill'}],
  badges: [],
  pins: [
    {lat: PARLIMEN[0], lon: PARLIMEN[1], from: 1.9, to: TOTAL[0] + 0.2, label: 'Parlimen', sub: 'JAWAPAN BERTULIS 27 OKT', tone: 'amber', side: 'left', icon: emblem('Kuala Lumpur').file},
    {lat: CH_KAJANG[0], lon: CH_KAJANG[1], from: KAJANG[0] + 1.6, to: KAJANG[1], label: 'Country Heights', sub: 'KAJANG', tone: 'amber', side: 'left', icon: emblem('Selangor').file},
  ],
  scene3d: Scene,
  overlay: PolisOverlay,
  hits: [],
  photo: {from: PHOTO, to: CARD, src: 'ipcc_speaks_screenshot_28okt_pad.jpg', tag: 'PORTAL ADUAN SALAH LAKU POLIS', credit: 'TANGKAPAN SKRIN SPEAKSIPCC.MOHA.GOV.MY, 28 OKT', h: 810},
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: JAWAPAN BERTULIS KDN (27 OKT) VIA BERNAMA DAN THE STAR (28 OKT); THE VIBES (FEB 2026); MENTERI DALAM NEGERI VIA KOSMO (27 JUL); LAMAN IPCC', Body: PolisCard},
  cues: [
    {at: 0.4, sfx: 'whoosh', vol: 0.3},
    {at: 1.9, sfx: 'ping', vol: 0.32},
    {at: TOTAL[0], sfx: 'whoosh', vol: 0.32},
    {at: TOTAL[0] + 0.3, sfx: 'counter_roll', vol: 0.32},
    {at: TOTAL[0] + 2.2, sfx: 'blip', vol: 0.25},
    {at: TOTAL[0] + 2.7, sfx: 'blip', vol: 0.25},
    {at: TOTAL[0] + 3.2, sfx: 'blip', vol: 0.25},
    {at: TOWERS[0], sfx: 'whoosh', vol: 0.32},
    {at: RISE0, sfx: 'chart', vol: 0.55},
    {at: NOTE_AT, sfx: 'type', vol: 0.25},
    {at: KAJANG[0], sfx: 'whoosh', vol: 0.32},
    {at: KAJANG[0] + 1.6, sfx: 'ping', vol: 0.3},
    {at: KAJANG[0] + 0.8, sfx: 'type', vol: 0.25},
    {at: DAYS_AT + 0.1, sfx: 'counter_roll', vol: 0.28},
    {at: PHOTO - 0.05, sfx: 'tear', vol: 0.5},
    {at: PHOTO + 0.5, sfx: 'scan', vol: 0.3},
    ...cardCues(CARD, CARD_END).map((c) => (c.sfx === 'impact' ? {...c, at: CARD + BAND_AT} : c)),
    {at: ASK[0] + 0.2, sfx: 'type', vol: 0.3},
  ],
};

export const RadarPolis2097 = makeRadar(polis);

/** Cover hero source (render to public/radar/polis/cover_towers.png): the six towers fully risen. */
const COVER_POSE = {lat: 3.31, lon: 101.69, alt: 100, tilt: 58, head: -8};
export const PolisCoverStill: React.FC = () => (
  <Globe patches={polis.patches} pose={COVER_POSE} hl={{'sel15_kl.png': 0.5}} fillAlt={polis.fillAlt}>
    <Towers3D grow={YEARS.map(() => 1)} k={1} />
  </Globe>
);
