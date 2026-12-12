// RADAR, Sat 12 Dis 2026 (user pick #3 of the 06:44 morning list): KKM probes a viral Threads claim that a private clinic in Desa
// Petaling, KL refused a patient with severe breathing difficulty ("tidak mahu mengambil risiko"). KKM statement 11 Dis (BH 21:41,
// FMT 22:12/22:59, Bernama via Utusan Sarawak): every private clinic "wajib memberikan rawatan kecemasan awal mengikut kemampuan
// fasiliti" + safe referral; Act 586. Real artifact: Akta 586 s.38(1), BM reprint as at 1 Dis 2015 (lom.agc.gov.my), PDF pp. 40-41.
// Facts research/radar_klinikkecemasan_facts_A.md, _law_B.md. Clinic unnamed; allegation stays "didakwa"; no penalty on screen
// (reg 75(10) text only from an unofficial copy). Hero: document zoom (none in the last 5). Cover B. Kit stealth 291.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {orbit} from './mission/orbit';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import FULL from './klinik/dive.json';

const DIVE = FULL as DiveSpec;
const DP: [number, number] = [3.0825, 101.7075]; // Desa Petaling (area centre; the clinic is not named)
const OPEN = stateView('Kuala Lumpur');
const LANDED = {lat: DP[0] + 0.0245, lon: DP[1] - 0.0015, alt: 24, tilt: 52, head: 12};
const PIN_FROM = 0.8;
const DIVE_FROM = 2.85;
const LAND = DIVE_FROM + 3.2;

// Scene clock: at most 3 words a second over every line of a scene.
const CLAIM_AT = LAND + 0.5;
const CLAIM_S = 8.4; // kicker 5 + 14 + quote 4 + 3 = 25 words
const KKM_AT = CLAIM_AT + CLAIM_S;
const KKM_S = 8.0; // kicker 3 + 8 + 2 steps 12 = 23 words
const LAW_AT = KKM_AT + KKM_S;
const LAW_S = 7.0; // kicker 6 + 13 words, plus the read of the marked page
const SUM_FROM = LAW_AT + LAW_S;

const ASK = 'Ke manakah anda akan pergi dahulu ketika kecemasan, klinik atau hospital?'; // Fable pick, 12 Dis
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: 'KKM sedang menyiasat dakwaan ini.', src: 'KENYATAAN KKM, 11 DIS'},
    {text: 'Klinik swasta wajib beri rawatan kecemasan awal.', src: 'KENYATAAN KKM, 11 DIS'},
  ],
  unknown: ['Sama ada dakwaan ini benar.', 'Nama dan penjelasan klinik.', 'Keadaan pesakit.'],
};
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK) + 1.5, 9.5) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.4) * 20) / 20;
const PATCHES = divePatches(DIVE);

const INK = '#F2F0E8';
const LBL = '#A9A8A2';
const X0 = 112;
const W0 = 818; // clear of TikTok's right rail
const KICK_Y = 456; // below the RADAR series tag
const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};

// ---------- the claim, as reported ----------
const Claim: React.FC<{t: number}> = ({t}) => {
  const k = life(t, CLAIM_AT, KKM_AT);
  if (k <= 0) return null;
  const q = prog(t, CLAIM_AT + 3.4, CLAIM_AT + 3.9, ARRIVE);
  const n = prog(t, CLAIM_AT + 5.4, CLAIM_AT + 5.9, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: KICK_Y, ...kick}}>DAKWAAN TULAR DI THREADS, 11 DIS</div>
      <div style={{position: 'absolute', left: X0, top: KICK_Y + 46, width: W0, fontFamily: SANS, fontWeight: 700, fontSize: 50, lineHeight: 1.1, letterSpacing: -0.8, color: INK}}>
        Hantaran itu mendakwa sebuah klinik swasta enggan merawat pesakit yang <span style={{color: AMBER}}>sesak nafas teruk</span>.
      </div>
      <div style={{position: 'absolute', left: X0, top: 700, width: W0, borderLeft: `8px solid ${AMBER}`, padding: '12px 24px', background: 'rgba(242,240,232,0.06)', ...rise(q, 16)}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, color: INK}}>“Saya tidak boleh mengambil risiko.”</div>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, color: AMBER, marginTop: 10}}>DAKWAAN DALAM HANTARAN THREADS, DIPETIK FMT</div>
      </div>
      <div style={{position: 'absolute', left: X0, top: 880, fontFamily: MONO, fontWeight: 700, fontSize: 26, color: INK, opacity: n}}>KLINIK TIDAK DINAMAKAN</div>
    </div>
  );
};

// ---------- KKM: probe + the two duties it named ----------
const STEPS = ['Beri rawatan kecemasan awal, ikut kemampuan klinik.', 'Rujuk dengan selamat jika perlu rawatan lanjut.'];
const Kkm: React.FC<{t: number}> = ({t}) => {
  const k = life(t, KKM_AT, LAW_AT);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: KICK_Y, ...kick}}>KENYATAAN KKM, 11 DIS</div>
      <div style={{position: 'absolute', left: X0, top: KICK_Y + 46, width: W0, fontFamily: SANS, fontWeight: 700, fontSize: 48, lineHeight: 1.1, letterSpacing: -0.8, color: INK}}>
        KKM siasat dan akan dapatkan penjelasan pihak berkaitan.
      </div>
      <div style={{position: 'absolute', left: X0, top: 660, fontFamily: MONO, fontWeight: 700, fontSize: 28, color: AMBER, opacity: prog(t, KKM_AT + 2.6, KKM_AT + 3.0, ARRIVE)}}>MENURUT KKM, SETIAP KLINIK SWASTA WAJIB:</div>
      {STEPS.map((s, i) => {
        const a = KKM_AT + 3.0 + i * 1.6;
        const sk = prog(t, a, a + 0.45, ARRIVE);
        return (
          <div key={s} style={{position: 'absolute', left: X0, top: 704 + i * 112, width: W0, display: 'flex', gap: 22, alignItems: 'flex-start', ...rise(sk, 18)}}>
            <div style={{width: 64, height: 64, flex: 'none', background: AMBER, color: '#050505', fontFamily: SANS, fontWeight: 800, fontSize: 40, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
            <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, lineHeight: 1.12, color: INK, paddingTop: 6}}>{s}</div>
          </div>
        );
      })}
    </div>
  );
};

// ---------- hero: the real page, Akta 586 s.38(1), pushed in inside a fixed paper frame ----------
const PAGE_W = 1088;
const PAGE_H = 513;
const Law: React.FC<{t: number}> = ({t}) => {
  const k = life(t, LAW_AT, SUM_FROM - 0.05);
  if (k <= 0) return null;
  const mark = prog(t, LAW_AT + 1.2, LAW_AT + 1.8, ARRIVE);
  const push = prog(t, LAW_AT + 2.2, LAW_AT + 4.6);
  const FW = 856;
  const s = (FW / PAGE_W) * (1 + 0.1 * push);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: KICK_Y, ...kick}}>AKTA 586, SEKSYEN 38(1), CETAKAN SEMULA 2015</div>
      <div style={{position: 'absolute', left: 64, top: 500, width: FW, height: 404, overflow: 'hidden', background: '#FFFFFF', boxShadow: '0 18px 40px rgba(0,0,0,0.7)'}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: PAGE_W, height: PAGE_H, transform: `translate(${-push * 40}px, ${-push * 30}px) scale(${s})`, transformOrigin: '0 0'}}>
          <Img src={staticFile('klinik/s38.png')} style={{position: 'absolute', inset: 0, width: PAGE_W, height: PAGE_H}} />
          <Img src={staticFile('klinik/s38_hl.png')} style={{position: 'absolute', inset: 0, width: PAGE_W, height: PAGE_H, opacity: mark}} />
        </div>
        <div style={{position: 'absolute', right: 0, top: 0, padding: '5px 10px', background: 'rgba(5,5,5,0.75)', fontFamily: MONO, fontWeight: 700, fontSize: 22, color: INK}}>LOM.AGC.GOV.MY</div>
      </div>
      <div style={{position: 'absolute', left: X0, top: 924, width: W0, fontFamily: SANS, fontWeight: 700, fontSize: 36, lineHeight: 1.15, color: INK, opacity: prog(t, LAW_AT + 2.0, LAW_AT + 2.5, ARRIVE)}}>
        Klinik mesti <span style={{color: AMBER}}>pada setiap masa</span> mampu memulakan langkah menyelamatkan nyawa.
      </div>
      <div style={{position: 'absolute', left: X0, top: 1024, fontFamily: MONO, fontWeight: 700, fontSize: 26, color: INK, opacity: prog(t, LAW_AT + 3.0, LAW_AT + 3.5, ARRIVE)}}>SIASATAN KKM BELUM SELESAI</div>
    </div>
  );
};

const TopShade: React.FC<OverlayProps> = ({t}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 1110, background: 'linear-gradient(180deg, rgba(5,5,5,0.9) 0%, rgba(5,5,5,0.84) 88%, rgba(5,5,5,0))', opacity: prog(t, CLAIM_AT - 0.3, CLAIM_AT + 0.2, ARRIVE) * (1 - prog(t, SUM_FROM, SUM_FROM + 0.4, LEAVE))}} />
);
const Top: React.FC<OverlayProps> = (p) => (
  <>
    <TopShade {...p} />
    <Claim t={p.t} />
    <Kkm t={p.t} />
    <Law t={p.t} />
  </>
);

export const klinik: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  floor: true,
  kit: {style: 'stealth', seed: 291},
  label: {series: 'RADAR', topic: 'Kesihatan'},
  coverCard: {
    layout: 'B',
    kicker: 'DESA PETALING, KUALA LUMPUR. 11 DIS',
    big: [{w: 'KKM SIASAT DAKWAAN'}, {w: '\nKLINIK TOLAK'}, {w: '\nPESAKIT SESAK NAFAS', s: 'a'}],
    bigSize: 80,
    sub: 'Akta 586: klinik mesti mampu memulakan langkah menyelamatkan nyawa.',
    hero: {kind: 'image', src: 'klinik/s38.png', w: 820, top: 1000, rot: -2, tag: {text: 'AKTA 586, SEKSYEN 38', x: 150, y: 970}},
  },
  dur: DUR,
  date: '12//DIS//2026',
  tag: 'DAKWAAN, KKM SIASAT',
  headSize: 52,
  head: [
    [{w: 'KKM siasat dakwaan klinik swasta', s: 'a'}],
    [{w: 'tolak pesakit sesak nafas teruk.', s: 'b'}],
    [{w: 'Desa Petaling, Kuala Lumpur.', s: 'b'}],
  ],
  brief: 'Dakwaan tular di Threads, 11 Disember. Klinik tidak dinamakan.',
  pill: 'KKM',
  sources: [
    'bharian.com.my (11 Dis, 9.41 malam): kenyataan KKM',
    'freemalaysiatoday.com (11 Dis, 10.12 dan 10.59 malam)',
    'Akta 586, seksyen 38 (lom.agc.gov.my)',
  ],
  barcode: ['PAKSI\\RADAR', '12.12.2026', 'KUALA LUMPUR'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE),
  hl: maskHl(PATCHES, (t) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.2, LEAVE))),
  mission: {tone: 'calm', target: DP, land: LAND, place: 'DESA PETALING', region: 'KUALA LUMPUR', time: 'TULAR 11 DIS', area: 'KAWASAN, BUKAN LOKASI KLINIK'},
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: CLAIM_AT, ...LANDED},
    ...orbit(LANDED, CLAIM_AT, DUR, 30),
  ],
  seals: [{place: 'Kuala Lumpur', from: 0.15, to: 2.75, style: 'fill'}],
  badges: [],
  pins: [{lat: DP[0], lon: DP[1], from: PIN_FROM, to: DIVE_FROM, label: 'Desa Petaling', sub: 'KUALA LUMPUR', side: 'right'}],
  locator: {
    ladder: [
      {name: 'KUALA LUMPUR', at: DIVE_FROM + 0.4},
      {name: 'DESA PETALING', at: DIVE_FROM + 1.8},
    ],
    anchors: [],
    until: CLAIM_AT,
  },
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: KENYATAAN KKM VIA BERITA HARIAN DAN FMT (11 DIS). AKTA 586, CETAKAN SEMULA 2015 (LOM.AGC.GOV.MY). IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS. LAMBANG: WIKIMEDIA COMMONS, DOMAIN AWAM',
  },
  cues: [
    {at: PIN_FROM, sfx: 'ping', vol: 0.22},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.24},
    {at: LAND, sfx: 'ping', vol: 0.18},
    {at: CLAIM_AT + 3.4, sfx: 'hit', vol: 0.18},
    {at: KKM_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: KKM_AT + 3.0, sfx: 'tick', vol: 0.16},
    {at: KKM_AT + 4.6, sfx: 'tick', vol: 0.16},
    {at: LAW_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: LAW_AT + 1.2, sfx: 'hit', vol: 0.2},
  ],
};

export const RadarKlinik = makeRadar(klinik);
