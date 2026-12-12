// RADAR, Jumaat 11 Dis 2026 (user pick #5 of the 11 Dis list): Imigresen serbu 6 lokasi di Selangor, Khamis 10 Dis 11.50 pagi
// hingga 11 malam (Bahagian Penguatkuasaan JIM Putrajaya + MPS). 616 diperiksa, 68 warga asing ditahan. Kampung Bukit Damar,
// Dengkil: the "kota Bangladesh, Rohingya" of a viral Threads post (8 Dis). JIM: 538 warga Bangladesh, PLKS masih sah, asrama
// pekerja binaan; surau + kedai runcit tanpa kelulusan PBT, pendawaian tidak teratur, pembakaran terbuka. Tonto: provokasi dan
// ancaman (method not reported, no arrest reported). Facts: research/bukitdamar_facts.md; plan + Fable: research/bukitdamar_plan.md.
// Exact settlement spot not reported: area box only, no pin. Driver is a private person: no handle, no screenshot.
// Hero: dot field (616 → 68) + claim vs finding board. Kit tactical 289.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {WORLD} from './card';
import {DiveSpec, divePatches, diveRelief, maskHl, stateView} from './states';
import {orbit} from './mission/orbit';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import DIVE from './bukitdamar/dive.json';

type LL = [number, number];
const BD: LL = DIVE.target as LL; // 'Bukit Damar' neighbourhood, Dengkil (OSM Nominatim); the settlement's exact spot is not reported
const OPEN = stateView('Selangor');
const LANDED = {lat: BD[0], lon: BD[1], alt: 9, tilt: 0, head: 0}; // area view, z16 patch sharp (mapRule)

const wordsOf = (...s: string[]) => s.join(' ').split(/\s+/).filter(Boolean).length;
const readS = (...s: string[]) => Math.round((wordsOf(...s) / 3 + 0.5) * 10) / 10;
const life = (t: number, a: number, b: number, inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const inK = (t: number, a: number, d = 0.4) => (t >= a ? prog(t, a, a + d, ARRIVE) : 0);
const r1 = (n: number) => Math.round(n * 10) / 10;

// ---------- the words ----------
const KP = 'KENYATAAN KP IMIGRESEN VIA SINAR HARIAN, KOSMO, 11 DIS';
type Row = {kick: string; text: string; src: string};
const ROWS: Row[] = [
  {kick: 'SELASA 8 DIS, HANTARAN THREADS', text: 'Pemandu e-panggilan mendakwa ada "kota" warga Bangladesh dan Rohingya.', src: 'SINAR HARIAN, 8 DIS'},
  {kick: 'KHAMIS 10 DIS, JIM SELANGOR', text: 'Operasi pernah dijalankan di sini, tetapi penempatan aktif semula.', src: 'SINAR HARIAN, 10 DIS'},
  {kick: 'SEMASA SERBUAN, KHAMIS 10 DIS', text: "Individu disyaki 'tonto' mengancam pegawai. Operasi diteruskan.", src: KP},
];
const DOTS_N = 616;
const HELD_N = 68;
const NATIONS = 'Warga Indonesia, India, Bangladesh, Pakistan, Afghanistan dan Myanmar.';
const VALID = '538 warga Bangladesh diperiksa di Bukit Damar. Pas kerja mereka masih sah.';
type Claim = {claim: string; find: string};
const CLAIMS: Claim[] = [
  {claim: 'Rumah, restoran dan kedai', find: 'Surau dan kedai runcit tanpa kelulusan pihak berkuasa tempatan'},
  {claim: 'Warga Bangladesh dan Rohingya', find: '538 warga Bangladesh. Rohingya tidak disebut.'},
];
const BOSS = 'Imigresen: majikan tidak boleh memandang ringan keselamatan penginapan pekerja.';

// ---------- timeline ----------
const SEAL: [number, number] = [0.15, 2.75];
const DIVE_FROM = 2.8;
const LAND = DIVE_FROM + Math.max(3.0, Math.ceil(0.75 * Math.log(OPEN.alt / LANDED.alt) * 10) / 10 + 0.1); // diveRule
const ROW_AT: number[] = [];
let cur = LAND + 1.0; // hold on the hilly area before the scrim
ROWS.forEach((r) => {
  ROW_AT.push(r1(cur));
  cur += readS(r.text);
});
const ROWSB: [number, number] = [ROW_AT[0], r1(cur)];
const D_HELD = r1(ROWSB[1] + 1.0); // 68 turn amber
const D_NAT = r1(ROWSB[1] + 1.8); // nationality line
const DOTS: [number, number] = [ROWSB[1], r1(D_NAT + readS(NATIONS))];
const PHOTO: [number, number] = [DOTS[1], r1(DOTS[1] + 0.6 + readS(VALID))];
const BOARD0 = PHOTO[1];
const CL_AT = CLAIMS.map((_, i) => r1(BOARD0 + 0.8 + CLAIMS.slice(0, i).reduce((s, c) => s + readS(c.claim, c.find), 0)));
const BOARD: [number, number] = [BOARD0, r1(CL_AT[CL_AT.length - 1] + readS(CLAIMS[CLAIMS.length - 1].claim, CLAIMS[CLAIMS.length - 1].find) + 0.4)];
const BOSSB: [number, number] = [BOARD[1], r1(BOARD[1] + readS(BOSS) + 0.4)];
const SUM_FROM = BOSSB[1] + 0.2;

// ---------- closing summary ----------
export const ASK = 'Bagaimanakah penempatan yang pernah diserbu boleh aktif semula?'; // Fable pick: premise on screen (row 2)
const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [{text: '68 warga asing ditahan di enam lokasi.', src: 'KENYATAAN KP IMIGRESEN, 11 DIS'}],
  unknown: ['Majikan dan pemilik tanah belum dinamakan.'],
  head: 'DILAPORKAN',
};
const SUM_WORDS = wordsOf(...STATUS.known.map((k) => k.text), ...STATUS.unknown, ASK);
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK), SUM_WORDS / 3) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.4) * 20) / 20;
export const TIMES = {LAND, ROW_AT, ROWSB, DOTS, PHOTO, CL_AT, BOARD, BOSSB, SUM_FROM, DUR};

// ---------- shared bits ----------
const LBL = '#A9A8A2';
const X0 = 64;
const W = 1080 - 2 * X0;
const TOP = 548; // below the RADAR tag; everything ends above the text block (~y 1150)
const Scrim: React.FC<{k: number; a?: number}> = ({k, a = 0.84}) => (k > 0 ? <div style={{position: 'absolute', inset: 0, background: `rgba(5,5,5,${a * k})`}} /> : null);
const Src: React.FC<{text: string; k?: number}> = ({text, k = 1}) => (
  <div style={{fontFamily: MONO, fontSize: 26, letterSpacing: 1.2, color: LBL, marginTop: 14, opacity: k}}>{`SUMBER: ${text}`}</div>
);
const Kick: React.FC<{children: React.ReactNode; color?: string}> = ({children, color = LBL}) => (
  <div style={{fontFamily: MONO, fontSize: 26, letterSpacing: 2, color, marginBottom: 14}}>{children}</div>
);
const big = (size = 56): React.CSSProperties => ({fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.12, color: C.ink});

// ---------- rows: one fact at a time ----------
const rowOf = (t: number) => ROW_AT.reduce((n, a, i) => (t >= a ? i : n), 0);
const RowsBeat: React.FC<{t: number}> = ({t}) => {
  const k = life(t, ROWSB[0], ROWSB[1], 0.45, 0.3);
  if (k <= 0) return null;
  const i = rowOf(t);
  const r = ROWS[i];
  const rk = inK(t, ROW_AT[i], 0.45);
  const out = i < ROWS.length - 1 ? 1 - prog(t, ROW_AT[i + 1] - 0.25, ROW_AT[i + 1], LEAVE) : 1;
  return (
    <div style={{position: 'absolute', left: X0, right: X0, top: TOP, opacity: k}}>
      <div style={{opacity: rk * out, transform: `translateY(${(1 - rk) * 22}px)`}}>
        <Kick>{r.kick}</Kick>
        <div style={big(r.text.length > 70 ? 54 : 60)}>{r.text}</div>
        <Src text={r.src} />
      </div>
    </div>
  );
};

// ---------- HERO A: dot field, 616 checked → 68 held ----------
const COLS = 56;
const PITCH = W / COLS; // 21.6 px
// 68 held dots, spread deterministically over the 616 (illustrative positions, not who was where)
const HELD = (() => {
  // seeded Fisher-Yates over the grid, first 68 picks (scattered, no streaks)
  const idx = Array.from({length: DOTS_N}, (_, i) => i);
  let seed = 289;
  const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
  for (let i = DOTS_N - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return new Set<number>(idx.slice(0, HELD_N));
})();
if (HELD.size !== HELD_N) throw new Error(`bukitdamar: ${HELD.size} held dots, want ${HELD_N}`);
const DotBeat: React.FC<{t: number}> = ({t}) => {
  const k = life(t, DOTS[0], DOTS[1], 0.4, 0.35);
  if (k <= 0) return null;
  const draw = prog(t, DOTS[0] + 0.2, DOTS[0] + 1.0, ARRIVE); // grid fades in whole, top row first
  const held = inK(t, D_HELD, 0.5);
  const nat = inK(t, D_NAT, 0.5);
  const rows = Math.ceil(DOTS_N / COLS);
  return (
    <div style={{position: 'absolute', left: X0, right: X0, top: TOP, opacity: k}}>
      <Kick>KHAMIS 10 DIS, IMIGRESEN DAN MAJLIS PERBANDARAN SEPANG</Kick>
      <div style={{display: 'flex', gap: 34, alignItems: 'baseline'}}>
        <div style={{...big(64)}}>616 <span style={{fontFamily: MONO, fontSize: 27, fontWeight: 700, color: LBL, letterSpacing: 1.2}}>ORANG DIPERIKSA DI ENAM LOKASI</span></div>
      </div>
      <div style={{...big(64), color: AMBER, opacity: held, marginTop: 2}}>68 <span style={{fontFamily: MONO, fontSize: 27, fontWeight: 700, letterSpacing: 1.2}}>WARGA ASING DITAHAN, SEMUA LOKASI</span></div>
      <svg width={W} height={rows * PITCH} style={{marginTop: 18, display: 'block'}}>
        {Array.from({length: DOTS_N}, (_, i) => {
          const r = Math.floor(i / COLS);
          const c = i % COLS;
          const a = Math.min(1, Math.max(0, draw * (rows + 2) - r));
          const on = HELD.has(i);
          return <circle key={i} cx={c * PITCH + PITCH / 2} cy={r * PITCH + PITCH / 2} r={on ? 5.5 + 1.5 * held : 4.6} fill={on && held > 0 ? AMBER : '#6E6D68'} opacity={a * (on ? 1 : 1 - 0.2 * held)} />;
        })}
      </svg>
      <div style={{marginTop: 22, opacity: nat, transform: `translateY(${(1 - nat) * 12}px)`}}>
        <div style={big(36)}>{NATIONS}</div>
        <Src text={KP} />
      </div>
    </div>
  );
};

// ---------- real artifact: JIM's photo ----------
const PhotoBeat: React.FC<{t: number}> = ({t}) => {
  const k = life(t, PHOTO[0], PHOTO[1], 0.45, 0.35);
  if (k <= 0) return null;
  const z = 1 + 0.04 * prog(t, PHOTO[0], PHOTO[1]);
  return (
    <div style={{position: 'absolute', left: X0, right: X0, top: TOP, opacity: k}}>
      <div style={big(46)}>{VALID}</div>
      <Src text={KP} />
      <div style={{marginTop: 20, width: W, height: W * 0.34, overflow: 'hidden', borderRadius: 6, boxShadow: '0 24px 40px rgba(0,0,0,0.55)'}}>
        <Img src={staticFile('bukitdamar/jim_bunks.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 100%', transform: `scale(${z})`, transformOrigin: '50% 100%'}} />
      </div>
      <div style={{fontFamily: MONO, fontSize: 26, letterSpacing: 1.2, color: LBL, marginTop: 12}}>FOTO SERBUAN: JIM VIA SINAR HARIAN</div>
    </div>
  );
};

// ---------- HERO B: claim vs finding ----------
const COL = (W - 28) / 2;
const BoardBeat: React.FC<{t: number}> = ({t}) => {
  const k = life(t, BOARD[0], BOARD[1], 0.45, 0.35);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: X0, right: X0, top: TOP, opacity: k}}>
      <div style={{display: 'flex', gap: 28}}>
        <div style={{width: COL}}><Kick>DAKWAAN, 8 DIS</Kick></div>
        <div style={{width: COL}}><Kick color={AMBER}>DAPATAN JIM, 11 DIS</Kick></div>
      </div>
      {CLAIMS.map((c, i) => {
        const ck = inK(t, CL_AT[i], 0.45);
        const fk = inK(t, CL_AT[i] + 1.0, 0.45);
        return (
          <div key={i} style={{display: 'flex', gap: 28, marginTop: i ? 26 : 6, opacity: ck, transform: `translateY(${(1 - ck) * 16}px)`}}>
            <div style={{width: COL, borderLeft: `4px solid ${LBL}`, paddingLeft: 16, fontFamily: SANS, fontWeight: 700, fontSize: 34, lineHeight: 1.18, color: '#CFCDC6'}}>{c.claim}</div>
            <div style={{width: COL, borderLeft: `4px solid ${AMBER}`, paddingLeft: 16, fontFamily: SANS, fontWeight: 800, fontSize: 34, lineHeight: 1.18, color: C.ink, opacity: fk, transform: `translateX(${(1 - fk) * -18}px)`}}>{c.find}</div>
          </div>
        );
      })}
      <Src text="SINAR HARIAN (8 DIS), KENYATAAN KP IMIGRESEN (11 DIS)" k={inK(t, CL_AT[0] + 1.4)} />
    </div>
  );
};

// ---------- employer line ----------
const BossBeat: React.FC<{t: number}> = ({t}) => {
  const k = life(t, BOSSB[0], BOSSB[1], 0.45, 0.3);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: X0, right: X0, top: TOP, opacity: k, transform: `translateY(${(1 - inK(t, BOSSB[0], 0.45)) * 18}px)`}}>
      <Kick>TANGGUNGJAWAB MAJIKAN</Kick>
      <div style={big(52)}>{BOSS}</div>
      <Src text={KP} />
    </div>
  );
};

// ---------- area label on landing (no pin: spot not reported) ----------
const AreaMark: React.FC<OverlayProps> = ({t, proj}) => {
  const k = life(t, LAND - 0.5, ROWSB[0] + 0.5, 0.6, 0.5);
  if (k <= 0) return null;
  const p = proj(BD[0], BD[1]);
  return (
    <div style={{position: 'absolute', left: Math.min(p.x - 180, 1080 - 64 - 470), top: p.y - 150, opacity: k}}>
      <div style={{background: 'rgba(5,5,5,0.88)', border: `2px solid ${AMBER}`, padding: '8px 14px 6px', fontFamily: MONO, fontWeight: 800, fontSize: 28, letterSpacing: 2, color: C.ink, whiteSpace: 'nowrap'}}>KAWASAN BUKIT DAMAR, DENGKIL</div>
      <div style={{marginTop: 8, background: 'rgba(5,5,5,0.8)', display: 'inline-block', padding: '4px 10px 2px', fontFamily: MONO, fontSize: 26, color: LBL, whiteSpace: 'nowrap'}}>LOKASI TEPAT TIDAK DILAPORKAN</div>
    </div>
  );
};
const TopBand: React.FC<{t: number}> = ({t}) => {
  const k = life(t, DIVE_FROM + 1.0, ROWSB[0] + 0.4, 0.8, 0.4);
  return k > 0 ? <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 620, background: 'linear-gradient(180deg, rgba(5,5,5,0.78) 0px, rgba(5,5,5,0.55) 360px, rgba(5,5,5,0) 620px)', opacity: k}} /> : null;
};

const Overlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <TopBand t={p.t} />
    <AreaMark {...p} />
    <Scrim k={life(p.t, ROWSB[0], BOSSB[1], 0.4, 0.35)} a={0.8} />
    <RowsBeat t={p.t} />
    <DotBeat t={p.t} />
    <PhotoBeat t={p.t} />
    <BoardBeat t={p.t} />
    <BossBeat t={p.t} />
  </div>
);

// ---------- map ----------
const PATCHES = divePatches(DIVE as DiveSpec);
const lit = (t: number) => 0.3 * (1 - prog(t, DIVE_FROM + 0.6, DIVE_FROM + 2.0, LEAVE));
const ORBIT = orbit(LANDED, ROWSB[0], SUM_FROM, 30, 26);
const ORBIT_END = ORBIT[ORBIT.length - 1];

export const bukitdamar: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'tactical', seed: 289},
  label: {series: 'RADAR', topic: 'Selangor'},
  coverCard: {
    layout: 'B',
    kicker: 'SERBUAN IMIGRESEN, 10 DIS',
    big: [{w: "DIKATA 'KOTA BANGLADESH'"}, {w: '\nJIM MENEMUI ASRAMA', s: 'a'}, {w: '\n538 PEKERJA', s: 'a'}],
    bigSize: 84,
    sub: 'Surau dan kedai dibina tanpa kelulusan. 68 warga asing ditahan di enam lokasi.',
    hero: {kind: 'map', pose: {...LANDED, alt: LANDED.alt * 1.6}, marks: []},
  },
  dur: DUR,
  date: '11//DIS//2026',
  tag: 'JUMAAT 11 DIS',
  headSize: 46,
  head: [
    [{w: 'Imigresen serbu enam lokasi, ', s: 'b'}],
    [{w: '68 warga asing ditahan.', s: 'a'}],
  ],
  brief: 'Termasuk penempatan pekerja di Bukit Damar, Dengkil, yang tular di Threads.',
  pill: 'KENYATAAN KP IMIGRESEN, 11 DIS',
  sources: ['sinarharian.com.my (8, 10, 11 Dis)', 'kosmo.com.my (11 Dis, 4.35 ptg)', 'buletintv3.my (11 Dis)'],
  barcode: ['PAKSI\\RADAR', '11.12.2026', 'DENGKIL, SEPANG, SELANGOR'],
  patches: [WORLD, ...PATCHES],
  relief: diveRelief(DIVE as DiveSpec),
  hl: maskHl(PATCHES, lit),
  cam: [
    {t: 0, ...OPEN},
    {t: DIVE_FROM, ...OPEN},
    {t: LAND, ...LANDED, pan: 0.35},
    {t: ROWSB[0], ...LANDED},
    ...ORBIT,
    {...ORBIT_END, t: DUR, alt: ORBIT_END.alt * 1.1},
  ],
  seals: [{place: 'Selangor', from: SEAL[0], to: SEAL[1], style: 'orbit', tag: 'DENGKIL, SEPANG'}],
  badges: [],
  pins: [],
  locator: {
    ladder: [
      {name: 'SELANGOR', at: 0.3},
      {name: 'SEPANG', at: DIVE_FROM + 0.9},
      {name: 'DENGKIL, BUKIT DAMAR', at: LAND - 0.6},
    ],
    anchors: [],
    box: {at: BD, km: 3, from: 0.4, to: LAND - 0.3},
    until: ROW_AT[1],
    top: 290,
  },
  overlay: Overlay,
  hits: [],
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: KENYATAAN KP IMIGRESEN (11 DIS) VIA SINAR HARIAN, KOSMO, BULETIN TV3; SINAR HARIAN (8, 10 DIS). FOTO: JIM. LOKASI: KAWASAN, BUKAN TITIK PENEMPATAN. IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS. LAMBANG: WIKIMEDIA COMMONS',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.22},
    {at: DIVE_FROM + 0.1, sfx: 'whoosh', vol: 0.28},
    {at: ROWSB[0], sfx: 'cut', vol: 0.2},
    ...ROW_AT.slice(1).map((a) => ({at: a - 0.1, sfx: 'tick' as const, vol: 0.16})),
    {at: DOTS[0], sfx: 'cut', vol: 0.18},
    {at: D_HELD, sfx: 'hit', vol: 0.3},
    {at: PHOTO[0], sfx: 'cut', vol: 0.2},
    ...CL_AT.map((a) => ({at: a + 1.0, sfx: 'pin' as const, vol: 0.2})),
    {at: BOSSB[0], sfx: 'tick', vol: 0.18},
  ],
};

export const RadarBukitDamar = makeRadar(bukitdamar);
