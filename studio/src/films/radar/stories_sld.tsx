import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO, PAPER, ramp, span} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {Band, Head, Rule, SEASIA, WORLD} from './card';
import {emblem} from './emblems';
import {V3} from '../../components/three/Stage';
import {QUEUE, SHOP as SHOP3, SldCanvas, VEHICLES, sldPose, sldProj, vehX} from './sld/Sld3D';

// Facts: research/radar_sld_facts.md (27 Okt 2026). Transport Minister Anthony Loke in the Dewan Rakyat, Tuesday 27 Okt
// (Bernama 1:50 pm, The Star): as of 26 Okt, 106,651 of 207,083 active commercial vehicles have a verified speed limiter
// (SLD) on record, 51.5%; of 202,861 made before 2015 that need a retrofit, 34,514 (17%); only 33 retrofit suppliers
// approved by JPJ for more than 200,000 vehicles, "tidak mencukupi"; full enforcement (due 1 Jul 2026) postponed on 30 Jun,
// no new date until the SLD rules are gazetted; vehicles made after 2015 go first ("cuma perlu aktifkan"); "tidak ada
// pembatalan". The two groups are shown as reported and never added together. Look v2, cover A (the post before was B).
// Hero device: 3D diorama, a highway convoy at 90 km/h lit by verified limiter, then a retrofit workshop queue.
// Hero SFX: passby.

const TAKE: [number, number] = [3.6, 22.4];
const WHO: [number, number] = [3.8, 11.8];
const RULE: [number, number] = [4.2, 7.0];
const A: [number, number] = [7.2, 11.8];
const B: [number, number] = [13.6, 16.8];
const SHOP: [number, number] = [18.6, 22.4];
const CARD = 22.6;
const CARD_END = 28.8;
const ASK: [number, number] = [29.0, 33.6];
const DUR = 33.8;
const BAND_AT = 3.6;

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const DIM = '#3A3A37';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: `2px solid ${DIM}`, padding: '12px 20px', boxSizing: 'border-box'};
const SLOT: React.CSSProperties = {position: 'absolute', left: 64, top: 392, maxWidth: 560};
const BOTTOM: React.CSSProperties = {position: 'absolute', left: 64, right: 64, top: 742};
const Scrim: React.FC<{a?: number}> = ({a = 0.8}) => <div style={{position: 'absolute', inset: 0, background: `rgba(5,5,5,${a})`}} />;

/** Callout at a projected point, kept clear of the series tag (x > 640 above y 572) and the text block (below 870). */
const Callout: React.FC<{p: {x: number; y: number}; w: number; dx: number; dy: number; k: number; text: string; amber?: boolean}> = ({p, w, dx, dy, k, text, amber}) => {
  if (k <= 0) return null;
  const left = Math.min(1016 - w, Math.max(64, p.x + dx));
  let top = Math.min(674, Math.max(560, p.y + dy)); // above the 742 chip
  if (left + w > 640 && top < 572) top = 572;
  return (
    <div style={{position: 'absolute', left, top, width: w, opacity: k, ...chipBox, padding: '8px 14px', borderColor: amber ? AMBER : DIM}}>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 30, lineHeight: 1.1, color: amber ? AMBER : C.ink}}>{text}</div>
    </div>
  );
};

const BigLine: React.FC<{k: number; big: string; body: React.ReactNode}> = ({k, big, body}) =>
  k > 0 ? (
    <div style={{...BOTTOM, ...chipBox, padding: '12px 22px', opacity: k, transform: `translateY(${(1 - k) * 12}px)`, display: 'flex', alignItems: 'center', gap: 22}}>
      <div style={{flexShrink: 0, fontFamily: SANS, fontWeight: 800, fontSize: 84, lineHeight: 1, letterSpacing: -3, color: AMBER}}>{big}</div>
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 32, lineHeight: 1.15, color: C.ink}}>{body}</div>
    </div>
  ) : null;

// ---------- 3.6 to 22.4 s: one 3D take ----------
const Take: React.FC<{t: number}> = ({t}) => {
  const k = life(t, TAKE, 0.5, 0.35);
  if (k <= 0) return null;
  const pose = sldPose(t);
  const P = sldProj(pose);
  const litA = prog(t, A[0] + 0.2, A[0] + 0.6, ARRIVE) * (1 - prog(t, A[1], A[1] + 0.4, LEAVE)); // only the lane being read is lit
  const litB = prog(t, B[0] + 0.2, B[0] + 0.6, ARRIVE);
  const c = (a: number, b: number) => prog(t, a, a + 0.4, ARRIVE) * (1 - prog(t, b - 0.3, b, LEAVE));
  const lit = VEHICLES[3];
  const at = (v: (typeof VEHICLES)[number]): V3 => [vehX(v, t) + 1, 4.2, v.lane];
  const last = QUEUE[7];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim a={0.88} />
      <SldCanvas t={t} pose={pose} litA={litA} litB={litB} queue={t >= SHOP[0] ? 1 : 0} />
      <div style={{position: 'absolute', left: 64, top: 330, fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: LBL}}>ILUSTRASI 3D</div>
      {/* who */}
      {life(t, WHO) > 0 ? (
        <div style={{...SLOT, ...chipBox, opacity: life(t, WHO), transform: `translateY(${(1 - life(t, WHO)) * 14}px)`, display: 'flex', gap: 18, alignItems: 'center', padding: 12}}>
          <div style={{width: 176, height: 132, overflow: 'hidden', border: `2px solid ${DIM}`, flexShrink: 0}}>
            <Img src={staticFile('radar/sld/loke_dr.jpg')} style={{width: 176, height: 132, objectFit: 'cover', display: 'block', transform: `scale(${1.05 + 0.08 * prog(t, WHO[0], WHO[1])})`, transformOrigin: '35% 30%'}} />
          </div>
          <div>
            <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL}}>MENTERI PENGANGKUTAN</div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: 1.05, color: C.ink, marginTop: 4}}>Anthony Loke</div>
            <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1, color: LBL, marginTop: 8}}>DEWAN RAKYAT, 27 OKT</div>
          </div>
        </div>
      ) : null}
      {/* the rule */}
      <BigLine k={life(t, RULE, 0.4, 0.25)} big="90" body={<>km sejam, had pengehad laju lori dan bas</>} />
      {/* the active fleet: half verified */}
      <BigLine k={life(t, A)} big="51.5%" body={<>kenderaan perdagangan aktif ada rekod pengehad laju disahkan <span style={{color: LBL}}>(106,651 daripada 207,083)</span></>} />
      <Callout p={P(at(lit))} w={190} dx={-230} dy={-50} k={c(A[0] + 0.8, A[1])} text="Disahkan" amber />
      {/* made before 2015 */}
      <BigLine k={life(t, B)} big="17%" body={<>kenderaan dibuat sebelum 2015 yang perlu dipasang semula <span style={{color: LBL}}>(34,514 daripada 202,861)</span></>} />
      {/* the workshop queue */}
      {life(t, SHOP) > 0 ? (
        <div style={{...SLOT, ...chipBox, opacity: life(t, SHOP), transform: `translateY(${(1 - life(t, SHOP)) * 14}px)`, display: 'flex', alignItems: 'center', gap: 18}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 84, lineHeight: 1, letterSpacing: -3, color: AMBER}}>33</div>
          <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 32, lineHeight: 1.15, color: C.ink}}>pembekal pasang semula diluluskan JPJ</div>
        </div>
      ) : null}
      <BigLine k={life(t, [SHOP[0] + 0.8, SHOP[1]])} big="200,000+" body={<>kenderaan. Loke: <span style={{color: AMBER}}>tidak mencukupi</span></>} />
      <Callout p={P([SHOP3[0], 8, SHOP3[2]])} w={250} dx={-125} dy={-70} k={c(SHOP[0] + 0.4, SHOP[1])} text="Bengkel SLD" amber />
      <Callout p={P([last[0], 4.2, last[2]])} w={220} dx={-110} dy={-80} k={c(SHOP[0] + 1.4, SHOP[1])} text="Menunggu" />
    </div>
  );
};

// ---------- the ask (user pick, 27 Okt) ----------
export const ASK_TEXT = {premise: 'PENGUATKUASAAN PENUH DITANGGUH SEJAK 30 JUN. TIADA TARIKH BAHARU', lines: ['Bila patut had laju lori', 'dikuatkuasa penuh?']};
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

const SldOverlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <Take t={p.t} />
    <Ask t={p.t} />
  </div>
);

// ---------- card: what happens next ----------
export const CARD_ROWS: [string, string][] = [
  ['DITANGGUH SEJAK 30 JUN', 'Tarikh baharu selepas undang-undang SLD diwartakan.'],
  ['DIBUAT SELEPAS 2015', 'Peranti sudah ada, cuma perlu diaktifkan. Kumpulan ini diutamakan.'],
];
const SldCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const row = (y: number, at: number, who: string, body: string) => {
    const k = prog(t, at, at + 0.35, ARRIVE);
    return (
      <div key={who} style={{position: 'absolute', left: 64, right: 64, top: y, opacity: k, transform: `translateX(${(1 - k) * -24}px)`}}>
        <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 2, background: PAPER.ink, color: AMBER, display: 'inline-block', padding: '3px 12px'}}>{who}</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 48, lineHeight: 1.14, marginTop: 10}}>{body}</div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="SETERUSNYA" tag="MOT" t={t} frame={frame} />
      <Rule />
      {CARD_ROWS.map(([who, body], i) => row(215 + i * 250, 0.4 + i * 1.6, who, body))}
      <Band k={ramp(t, BAND_AT, BAND_AT + 0.4)} big="TIADA PEMBATALAN" small="Kata Loke di Dewan Rakyat, 27 Okt." />
    </div>
  );
};

const PARLIMEN: [number, number] = [3.1525, 101.6912];
const OPEN_VIEW = {lat: 4.0, lon: 108, alt: 26000, tilt: 0, head: 0};
const KL_VIEW = {lat: 3.5, lon: 102.2, alt: 9000, tilt: 14, head: 0};
export const sld: Story = {
  motion: 'grammar',
  look: 'v2',
  label: {series: 'RADAR', topic: 'JalanRaya'},
  coverCard: {
    layout: 'A',
    kicker: 'MENTERI PENGANGKUTAN, 27 OKT',
    big: [{w: '51.5%', s: 'a'}, {w: 'DISAHKAN'}],
    sub: 'Pengehad laju lori dan bas. Penguatkuasaan penuh belum bertarikh.',
    hero: {kind: 'image', src: 'radar/sld/cover3d.png', w: 1080, top: 560},
  },
  dur: DUR,
  date: '27//OKT//2026',
  tag: 'TERKINI',
  headSize: 74,
  head: [
    [{w: 'Pengehad laju lori,', s: 'a'}],
    [{w: 'bas: hampir separuh', s: 'b'}],
    [{w: 'belum disahkan', s: 'b'}],
  ],
  brief: 'Penguatkuasaan penuh ditangguh, belum ada tarikh baharu. Loke: tiada pembatalan.',
  pill: 'Bernama, The Star',
  sources: ['bernama.com/bm/news.php?id=2626212', 'thestar.com.my/news/nation/2026/10/27/too-few-workshops-for-fitting-speed-limiters-among-reasons-enforcement-was-put-off-says-loke'],
  barcode: ['PAKSI\\RADAR', '27.10.2026', 'SLD 90 KM SEJAM'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'}],
  // The map keeps moving under every beat (feedback-moving-background).
  cam: [
    {t: 0, ...OPEN_VIEW},
    {t: 1.2, ...OPEN_VIEW},
    {t: 3.6, ...KL_VIEW},
    {t: 12.0, lat: 3.9, lon: 103.5, alt: 11000, tilt: 18, head: -8},
    {t: 22.4, lat: 4.4, lon: 106.5, alt: 15000, tilt: 16, head: 6},
    {t: 28.8, lat: 4.0, lon: 108.5, alt: 18000, tilt: 10, head: 0},
    {t: DUR, lat: 4.0, lon: 108, alt: 21000, tilt: 8, head: -4},
  ],
  fillAlt: [600, 3000],
  hl: {'seasia_malaysia.png': (t) => 0.5 * span(t, 0.2, TAKE[0] + 0.4, 0.5) + 0.35 * span(t, CARD_END, DUR, 0.5)},
  seals: [{place: 'Malaysia', from: 0.2, to: 1.4, style: 'fill'}],
  badges: [],
  pins: [{lat: PARLIMEN[0], lon: PARLIMEN[1], from: 1.8, to: TAKE[0] + 0.2, label: 'Dewan Rakyat', sub: 'HARI INI', tone: 'amber', side: 'right', icon: emblem('Malaysia').file}],
  overlay: SldOverlay,
  hits: [],
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: MENTERI PENGANGKUTAN DI DEWAN RAKYAT VIA BERNAMA, THE STAR (27 OKT). FOTO: BERNAMA. 3D: ILUSTRASI', Body: SldCard},
  cues: [
    {at: 0.4, sfx: 'whoosh', vol: 0.3},
    {at: 1.8, sfx: 'ping', vol: 0.32},
    {at: TAKE[0], sfx: 'passby', vol: 0.5},
    {at: WHO[0], sfx: 'type', vol: 0.25},
    {at: RULE[0], sfx: 'blip', vol: 0.28},
    {at: A[0] + 0.2, sfx: 'decode', vol: 0.28},
    {at: A[0] + 0.8, sfx: 'ping', vol: 0.28},
    {at: 11.8, sfx: 'whoosh', vol: 0.32},
    {at: B[0] + 0.2, sfx: 'decode', vol: 0.28},
    {at: 16.8, sfx: 'passby', vol: 0.4},
    {at: SHOP[0], sfx: 'type', vol: 0.25},
    {at: SHOP[0] + 0.8, sfx: 'impact', vol: 0.4},
    ...cardCues(CARD, CARD_END).map((c) => (c.sfx === 'impact' ? {...c, at: CARD + BAND_AT} : c)),
    {at: ASK[0] + 0.2, sfx: 'type', vol: 0.3},
  ],
};

export const RadarSld = makeRadar(sld);

/** Cover hero source: the convoy from above, the verified vehicles lit (cropped to radar/sld/cover3d.png). */
export const SldCoverStill: React.FC = () => (
  <div style={{position: 'absolute', inset: 0, background: C.bg}}>
    <SldCanvas t={9} pose={sldPose(9)} litA={1} litB={0} queue={0} />
  </div>
);
