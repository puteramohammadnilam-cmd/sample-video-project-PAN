// RADAR, Sat 12 Dis 2026: PRN Sarawak polling day. Facts: research/prn_sarawak_polling_12dis.md (hours: Federal Gazette 3 Dis
// via The Star 4 Dis 15:53; voters: Malay Mail 8 Dis + The Star 9/10 Dis; Baleh trip + photo: Bernama via Sinar Harian 11 Dis
// 21:28). Seat outlines reuse the 28 Nov FOKUS kit (prnswk/SeatMap, DOSM open data). Hero: polling-hours bars (clock family,
// none in the last 5). Cover C on the Bernama photo (last post was B).
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {statePatch, stateView} from './states';
import {MY_VIEW, MalaysiaLand} from './malaysiaLand';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {SEATS, SeatMap} from './prnswk/SeatMap';

const MY = MY_VIEW;
const SWK = stateView('Sarawak');
const MOVE: [number, number] = [3.7, 7.0];

// GPS walkovers at nomination, 28 Nov (FMT 11:26 list, same as the FOKUS)
const WALK = ['N03', 'N04', 'N05', 'N06', 'N07', 'N08', 'N15', 'N16', 'N24', 'N25', 'N26', 'N27', 'N28', 'N29', 'N33', 'N35', 'N36', 'N37', 'N41', 'N42', 'N43', 'N45', 'N56', 'N57', 'N62', 'N63', 'N71', 'N72', 'N82'];
const VOTE = SEATS.map((s) => s.code).filter((c) => !WALK.includes(c)); // the 53 contested seats
const EARLY = ['N64', 'N65', 'N66', 'N77', 'N78']; // Baleh, Belaga, Murum, Telang Usan, Mulu (The Star 4 Dis)
const BALEH = {lat: 1.712, lon: 113.651}; // N64 mean of outline

// Scene clock. At most 3 words a second over every line of a scene.
const FILL: [number, number] = [7.2, 9.4];
const CHIP53 = 7.8;
const CHIP29 = 7.0; // with the amber, so the colour is named when it shows
const BARS_AT = 10.6;
const BARS_S = 8.6; // kicker 6 + 5 rows (~22 words)
const DIVE_AT = BARS_AT + BARS_S; // camera to Baleh, no overlay on top while it moves
const PHOTO_AT = DIVE_AT + 2.6; // camera lands on Baleh (outlined amber), then the photo
const PHOTO_S = 6.0; // 15 words
const SUM_FROM = PHOTO_AT + PHOTO_S;

const ASK = 'Apakah yang patut diubah untuk pengundi pedalaman?'; // Fable pick (user: "ask fable")
const PANEL: SummaryBeat = {
  kind: 'panel',
  from: 0,
  to: 0,
  title: 'MENGUNDI HARI INI',
  rows: [
    {k: 'SEMAK', v: 'Pusat mengundi anda di MySPR Semak', src: 'SPR'},
    {k: 'KEPUTUSAN PERTAMA', v: 'Dijangka kira-kira 10 malam', src: 'SPR VIA THE STAR'},
  ],
};
const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const SUM_WORDS = wordsOf(...(PANEL.kind === 'panel' ? PANEL.rows.flatMap((r) => [r.k, r.v]) : []), ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(PANEL, ASK), SUM_WORDS / 3 + 0.6) * 10) / 10;
const DUR = SUM_TO + 0.4;

const INK = '#F2F0E8';
const LBL = '#A9A8A2';
const DIM = '#3A3936';
const X0 = 112;
const W0 = 818; // clear of TikTok's right rail
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});

/** Seat count chip over the map. */
const Chip: React.FC<{t: number; at: number; out: number; y: number; n: string; text: string; note?: string; tone: string}> = ({t, at, out, y, n, text, note, tone}) => {
  const k = life(t, at, out, 0.45, 0.35);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 64, top: y, ...rise(k, 16), background: 'rgba(5,5,5,0.82)', borderLeft: `8px solid ${tone}`, padding: '12px 20px 14px', maxWidth: 780}}>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, lineHeight: 1, color: tone, letterSpacing: -2}}>{n}</div>
      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, color: INK, marginTop: 6, letterSpacing: 1}}>{text}</div>
      {note ? <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 26, color: LBL, marginTop: 8}}>{note}</div> : null}
    </div>
  );
};

const Seats: React.FC<OverlayProps> = (p) => {
  const {t} = p;
  const thin = 1 - 0.6 * prog(t, BARS_AT - 0.3, BARS_AT + 0.4);
  return (
    <>
      <MalaysiaLand {...p} out={MOVE[0]} />
      <SeatMap
        t={t}
        proj={p.proj}
        cover={p.cover}
        win={[MOVE[1] - 0.4, DIVE_AT + 0.2]}
        reveal={FILL}
        order={VOTE}
        paint={(c) => (WALK.includes(c) ? {fill: AMBER, alpha: 0.22 * thin} : {fill: INK, alpha: 0.5 * thin})}
        focus={{codes: EARLY, at: BARS_AT + 0.6}}
      />
      {/* during the dive only Baleh stays outlined, named by the chip below */}
      <SeatMap t={t} proj={p.proj} cover={p.cover} win={[DIVE_AT - 0.2, PHOTO_AT + 0.4]} reveal={[DIVE_AT - 0.2, DIVE_AT]} order={['N64']} paint={(c) => ({fill: AMBER, alpha: c === 'N64' ? 0.18 : 0})} focus={{codes: ['N64'], at: DIVE_AT - 0.2}} />
      <Chip t={t} at={DIVE_AT + 0.6} out={PHOTO_AT + 0.2} y={300} n="DUN BALEH" text="TUTUP 11 PAGI ATAU 12 TENGAH HARI" tone={AMBER} />
      <Chip t={t} at={CHIP53} out={BARS_AT} y={300} n="53 KERUSI" text="1,426,632 PENGUNDI, HARI INI" tone={INK} />
      <Chip t={t} at={CHIP29} out={BARS_AT} y={860} n="29 KERUSI" text="GPS MENANG TANPA BERTANDING, 28 NOV" tone={AMBER} />
    </>
  );
};

// ---------- hero: polling hours as bars on one day, 7.30 am to 5.30 pm ----------
const H0 = 7.5;
const H1 = 17.5;
const ROWS: {place: string; end: [number, number]; note: string; hot?: boolean}[] = [
  {place: 'Baleh', end: [11, 12], note: 'tutup 11 pagi atau 12 tengah hari', hot: true},
  {place: 'Belaga, Murum', end: [12, 12], note: 'tutup 12 tengah hari', hot: true},
  {place: 'Telang Usan, Mulu', end: [11, 14], note: 'tutup 11 pagi hingga 2 petang', hot: true},
  {place: 'Kebanyakan bandar', end: [17.5, 17.5], note: 'tutup 5.30 petang'},
];
const Bars: React.FC<{t: number}> = ({t}) => {
  const k = life(t, BARS_AT, DIVE_AT);
  if (k <= 0) return null;
  const BW = 560; // last bar ends x 902, clear of the TikTok rail
  const x = (h: number) => ((h - H0) / (H1 - H0)) * BW;
  return (
    <div style={{position: 'absolute', left: 0, top: 400, width: 1080, height: 720, opacity: k}}>
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(rgba(5,5,5,0.86), rgba(5,5,5,0.78) 85%, rgba(5,5,5,0))'}} />
      <div style={{position: 'absolute', left: X0, top: 56, fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL}}>WAKTU MENGUNDI, WARTA KERAJAAN 3 DIS</div>
      <div style={{position: 'absolute', left: X0, top: 100, width: W0, fontFamily: SANS, fontWeight: 800, fontSize: 52, lineHeight: 1.05, color: INK, letterSpacing: -1}}>
        Semua dibuka <span style={{color: AMBER}}>7.30 pagi</span>. Waktu tutup tidak sama.
      </div>
      {/* hour ticks */}
      {[8, 11, 12, 14, 17.5].map((h) => (
        <div key={h} style={{position: 'absolute', left: X0 + 230 + x(h) - 1, top: 250, width: 2, height: 400, background: 'rgba(242,240,232,0.12)'}} />
      ))}
      {[[11, '11'], [14, '2'], [17.5, '5.30']].map(([h, s]) => (
        <div key={String(h)} style={{position: 'absolute', left: X0 + 230 + x(h as number) - 40, width: 80, top: 652, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 22, color: LBL}}>{s}</div>
      ))}
      {ROWS.map((r, i) => {
        const a = BARS_AT + 1.0 + i * 1.5;
        const rk = prog(t, a, a + 0.4, ARRIVE);
        const grow = prog(t, a + 0.2, a + 1.1, ARRIVE);
        const y = 262 + i * 98;
        const tone = r.hot ? AMBER : INK;
        return (
          <div key={r.place} style={{position: 'absolute', left: 0, top: y, width: 1080, ...rise(rk, 12)}}>
            <div style={{position: 'absolute', left: X0, top: 4, width: 220, fontFamily: SANS, fontWeight: 800, fontSize: 30, lineHeight: 1.05, color: tone}}>{r.place}</div>
            <div style={{position: 'absolute', left: X0 + 230, top: 0, width: x(r.end[0]) * grow, height: 40, background: tone, opacity: r.hot ? 0.9 : 0.75}} />
            {r.end[1] > r.end[0] ? (
              <div style={{position: 'absolute', left: X0 + 230 + x(r.end[0]), top: 0, width: (x(r.end[1]) - x(r.end[0])) * prog(t, a + 1.0, a + 1.4, ARRIVE), height: 40, background: 'repeating-linear-gradient(135deg, rgba(255,176,0,0.6) 0 8px, transparent 8px 16px)'}} />
            ) : null}
            <div style={{position: 'absolute', left: X0 + 230, top: 46, fontFamily: SANS, fontWeight: 600, fontSize: 26, color: LBL, opacity: grow}}>{r.note}</div>
          </div>
        );
      })}
    </div>
  );
};

// ---------- real artifact: the Bernama photo on the Baleh logging road ----------
const Photo: React.FC<{t: number}> = ({t}) => {
  const k = life(t, PHOTO_AT, SUM_FROM - 0.05, 0.45, 0.35);
  if (k <= 0) return null;
  const z = 1 + 0.05 * prog(t, PHOTO_AT, SUM_FROM);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.8)'}} />
      <div style={{position: 'absolute', left: X0, top: 318, fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1, color: LBL}}>DUN BALEH, KAPIT, 11 DIS</div>
      <div style={{position: 'absolute', left: 64, top: 356, width: 760, height: 509, overflow: 'hidden', boxShadow: '0 18px 40px rgba(0,0,0,0.7)'}}>
        <Img src={staticFile('prnundi/baleh.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '62% 60%', transform: `scale(${z})`, transformOrigin: '62% 70%'}} />
        <div style={{position: 'absolute', left: 0, bottom: 0, padding: '6px 12px', background: 'rgba(5,5,5,0.7)', fontFamily: MONO, fontWeight: 700, fontSize: 22, color: INK}}>FOTO: BERNAMA</div>
      </div>
      <div style={{position: 'absolute', left: X0, top: 892, width: W0, fontFamily: SANS, fontWeight: 700, fontSize: 36, lineHeight: 1.12, color: INK}}>
        Petugas membawa peti undi ke Baleh: <span style={{color: AMBER}}>hampir 4 jam</span>, jalan balak dan perahu panjang.
      </div>
    </div>
  );
};

const Top: React.FC<OverlayProps> = ({t}) => (
  <>
    <Bars t={t} />
    <Photo t={t} />
  </>
);

const SWK_PATCH = {...statePatch('Sarawak'), show: 'swk_show'};
const swkLit = (t: number) => 0.4 * prog(t, MOVE[0] - 0.4, MOVE[0] + 0.4, ARRIVE) * (1 - prog(t, FILL[0], FILL[0] + 0.6, LEAVE));
const BALEH_POSE = {...SWK, lat: BALEH.lat + 0.1, lon: BALEH.lon + 0.15, alt: SWK.alt * 0.45};

export const prnundi: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  kit: {style: 'stealth', seed: 290},
  label: {series: 'RADAR', topic: 'PRN'},
  coverCard: {
    layout: 'C',
    kicker: 'PRN SARAWAK, SABTU 12 DIS',
    big: [{w: 'PEDALAMAN TUTUP', s: 'a'}, {w: '\nSEAWAL 11 PAGI'}],
    sub: 'Semua pusat dibuka 7.30 pagi. 53 kerusi mengundi hari ini.',
    hero: {kind: 'image', src: 'prnundi/baleh.jpg', w: 1080, top: 300, tag: {text: 'FOTO: BERNAMA', x: 40, y: 360}},
    bigSize: 84,
  },
  dur: DUR,
  date: '12//DIS//2026',
  tag: 'PRN SARAWAK',
  headSize: 52,
  head: [
    [{w: 'Sarawak mengundi hari ini.', s: 'a'}],
    [{w: '53 kerusi, 1.43 juta pengundi.', s: 'b'}],
    [{w: 'Pedalaman tutup seawal 11 pagi.', s: 'b'}],
  ],
  brief: 'PRN Sarawak ke-13, Sabtu 12 Disember. Semua pusat mengundi dibuka 7.30 pagi.',
  pill: 'WARTA',
  sources: ['thestar.com.my (4 Dis, Warta 3 Dis)', 'malaymail.com (8 Dis)', 'sinarharian.com.my (11 Dis, Bernama)'],
  barcode: ['PAKSI\\RADAR', '12.12.2026', 'SARAWAK'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_sarawak.png', maskB: 'seasia_malaysia.png'}, SWK_PATCH],
  hl: {
    'seasia_malaysia.png': (t) => 0.35 * prog(t, 0.1, 0.8, ARRIVE) * (1 - prog(t, MOVE[0], MOVE[1], LEAVE)),
    'seasia_sarawak.png': swkLit,
    'states/sarawak_mask.png': swkLit,
    swk_show: (t) => prog(t, MOVE[1] - 0.5, MOVE[1], ARRIVE),
  },
  cam: [
    {t: 0, ...MY},
    {t: MOVE[0], ...MY},
    {t: MOVE[1], ...SWK},
    {t: BARS_AT, ...SWK, alt: SWK.alt * 0.95},
    {t: DIVE_AT, ...SWK, lat: SWK.lat - 0.15, lon: SWK.lon + 0.3, alt: SWK.alt * 0.9},
    {t: PHOTO_AT, ...BALEH_POSE},
    {t: SUM_FROM, ...BALEH_POSE, alt: BALEH_POSE.alt * 0.93},
    {t: DUR, ...SWK, alt: SWK.alt * 0.92},
  ],
  seals: [{place: 'Sarawak', from: 1.0, to: MOVE[0], style: 'orbit', tag: 'PRN SARAWAK, HARI MENGUNDI'}],
  badges: [],
  pins: [],
  overlay: Seats,
  top: Top,
  summary: {
    beats: [{...PANEL, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: WARTA 3 DIS VIA THE STAR (4 DIS); MALAY MAIL (8 DIS); BERNAMA VIA SINAR HARIAN (11 DIS). SEMPADAN DUN: DOSM OPEN DATA (DIUBAH SUAI OLEH PAKSI). IMEJ SATELIT: ESRI',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.36},
    {at: 1.2, sfx: 'ping', vol: 0.32},
    {at: MOVE[0] + 0.1, sfx: 'whoosh', vol: 0.36},
    {at: FILL[0], sfx: 'tally', vol: 0.42},
    {at: BARS_AT + 0.3, sfx: 'whoosh', vol: 0.3},
    ...ROWS.map((_, i) => ({at: BARS_AT + 1.2 + i * 1.5, sfx: 'tick', vol: 0.3})),
    {at: BARS_AT + 1.2 + 3 * 1.5 + 0.9, sfx: 'impact', vol: 0.34},
    {at: DIVE_AT + 0.1, sfx: 'whoosh', vol: 0.34},
    {at: PHOTO_AT + 0.2, sfx: 'ping', vol: 0.3},
  ],
};

export const RadarPrnUndi = makeRadar(prnundi);
