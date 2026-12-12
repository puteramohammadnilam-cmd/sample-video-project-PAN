import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO, PAPER} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {ASIA, Head, Rule, WORLD} from './card';
import {Arc3D, LL} from './fxBold';
import {emblem} from './emblems';
import {V3} from '../../components/three/Stage';
import {BegCanvas, LID, LIT0, LIT_STEP, SACHETS, T0, bagX, begPose, begProj} from './mauritius/Beg3D';

// Facts: research/radar_mauritius_ganja_facts.md (29 Okt 2026). MRA press release 27 Okt (primary): on Fri 23 Okt 2026 at Sir
// Seewoosagur Ramgoolam International Airport, MRA Customs Anti-Narcotics (CANS) stopped "a 55-year-old Malaysian male passenger"
// leaving through the Green Channel after profiling and questioning; he "had arrived from Dubai on Emirates flight EK709"; a scan
// of his checked luggage "revealed anomalies"; "17 black, vacuum-sealed rectangular plastic sachets concealed among items of
// clothing", suspected cannabis, "gross indicative weight of 17.92 kg", "approximately Rs. 26.88 million"; ADSU enquiry underway.
// MRA 18 Sep (primary): 15 Sep 2026, "A 70-year-old male passenger of Malaysian nationality", "flight MK647 from Malaysia", 6.18 kg,
// Rs 9.27 million. Mauritian media only (SECONDARY): a cook; provisional charge "Importation of Dangerous Drugs With An Averment of
// Trafficking"; controlled delivery with dummy packets, nobody came; Le Mauricien 29 Okt: before the Mahébourg court, held at Moka.
// Law (DPP consolidation, primary): DDA 2000 s.41(3) penal servitude up to 60 years where averred and proved a trafficker; the fine
// was raised in 2022 with commencement by proclamation, so the fine stays off screen. Route before Dubai unknown: only EK709 drawn.
// Look v2, cover B (the post before was A). Hero device: 3D diorama, the bag on the customs bench, 17 sachets counted. Hero SFX: scan.

const SEAL: [number, number] = [0.15, 2.75];
const PINS_AT = 0.9;
const ROUTE: [number, number] = [2.9, 5.3];
const TAKE: [number, number] = [T0, T0 + 10.0];
const SCAN: [number, number] = [T0 + 0.3, LIT0];
const COUNT: [number, number] = [LIT0, LIT0 + 17 * LIT_STEP + 0.3];
const WEIGHT_AT = COUNT[1] + 0.1;
const VALUE_AT = WEIGHT_AT + 0.9;
const BOTH: [number, number] = [TAKE[1] + 0.2, TAKE[1] + 7.2];
const PHOTO = BOTH[1] + 0.2; // MRA press release of 27 Okt (real artifact)
const CARD = PHOTO + 2.2;
const CARD_END = CARD + 7.6;
const ASK: [number, number] = [CARD_END + 0.2, CARD_END + 4.6];
const DUR = ASK[1] + 0.2;

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const DIM = '#3A3A37';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: `2px solid ${DIM}`, padding: '12px 20px', boxSizing: 'border-box'};
const Scrim: React.FC<{a?: number}> = ({a = 0.8}) => <div style={{position: 'absolute', inset: 0, background: `rgba(5,5,5,${a})`}} />;

/** A label in the free slot above the 3D (left of the series tag), with a thin leader line down to the thing it names. */
const SLOT_TOP = 400;
const Tag: React.FC<{to: {x: number; y: number}; w: number; k: number; big: string; small?: string; amber?: boolean}> = ({to, w, k, big, small, amber}) => {
  if (k <= 0) return null;
  const col = amber ? AMBER : LBL;
  const from = {x: 64 + 60, y: SLOT_TOP + (small ? 100 : 64)};
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: k}}>
        <line x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke={col} strokeWidth={2.5} strokeDasharray={`${Math.hypot(to.x - from.x, to.y - from.y) * k} 2000`} />
        <circle cx={to.x} cy={to.y} r={7} fill={col} opacity={k} />
      </svg>
      <div style={{position: 'absolute', left: 64, top: SLOT_TOP, width: w, opacity: k, transform: `translateY(${(1 - k) * 10}px)`, ...chipBox, padding: '8px 14px', borderColor: amber ? AMBER : DIM}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, lineHeight: 1.1, color: amber ? AMBER : C.ink}}>{big}</div>
        {small ? <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 4}}>{small}</div> : null}
      </div>
    </>
  );
};

const DXB: LL = [25.253, 55.365];
const SSR: LL = [-20.43, 57.683];

// ---------- 2.9 to 5.3 s: EK709 from Dubai to Mauritius ----------
const RouteIn: React.FC<OverlayProps> = ({t, frame, proj}) => {
  const k = life(t, [ROUTE[0], T0 + 0.3], 0.3, 0.6);
  if (k <= 0) return null;
  const draw = prog(t, ROUTE[0], ROUTE[1], ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Arc3D proj={proj} a={DXB} b={SSR} hKm={900} draw={draw} ride={0.02 + 0.97 * draw} t={t} frame={frame} tag="EK709, 23 OKT" tagK={prog(t, ROUTE[1] - 0.4, ROUTE[1], ARRIVE)} />
    </div>
  );
};

// ---------- 6.0 to 16.0 s: one 3D take on the customs bench ----------
const Take: React.FC<{t: number}> = ({t}) => {
  const k = life(t, TAKE, 0.5, 0.35);
  if (k <= 0) return null;
  const pose = begPose(t);
  const P = begProj(pose);
  const c = (a: number, b = TAKE[1]) => prog(t, a, a + 0.4, ARRIVE) * (1 - prog(t, b - 0.3, b, LEAVE));
  const x = bagX(t);
  const lit = Math.max(0, Math.min(17, Math.floor((t - LIT0) / LIT_STEP) + 1));
  const mid = SACHETS[8];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim a={0.86} />
      <BegCanvas pose={pose} t={t} />
      <div style={{position: 'absolute', left: 64, top: 330, fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: LBL}}>ILUSTRASI 3D</div>
      <Tag to={P([x, 0.85 + 0.2, 0.0] as V3)} w={560} k={c(SCAN[0], SCAN[1])} big="Imbasan beg: ada yang pelik" small="KASTAM MRA BUKA BEG ITU" />
      <Tag to={P([mid[0], 0.85 + 0.06, mid[2]] as V3)} w={560} k={c(COUNT[0])} big={`${lit} bungkusan hitam`} small="KEDAP UDARA, DISOROK CELAH PAKAIAN" amber />
      {t >= WEIGHT_AT ? (
        <div style={{position: 'absolute', left: 64, right: 64, top: 790, ...chipBox, borderColor: AMBER, padding: '12px 22px', opacity: c(WEIGHT_AT), transform: `translateY(${(1 - c(WEIGHT_AT)) * 12}px)`}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: 1.1, color: AMBER}}>Kira-kira 17.92 kg disyaki ganja</div>
          {t >= VALUE_AT ? <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 32, lineHeight: 1.2, color: C.ink, marginTop: 6, opacity: c(VALUE_AT)}}>Rs 26.88 juta, kira-kira RM2.3 juta</div> : null}
        </div>
      ) : null}
    </div>
  );
};

// ---------- 16.2 to 23.2 s: not the first this year (both MRA releases) ----------
export const CASES: {date: string; who: string; what: string; kg: number; now?: boolean}[] = [
  {date: '15 SEP', who: 'Lelaki Malaysia, 70 tahun', what: 'TIBA DARI MALAYSIA', kg: 6.18},
  {date: '23 OKT', who: 'Lelaki Malaysia, 55 tahun', what: 'TIBA DARI DUBAI', kg: 17.92, now: true},
];
const BAR_MAX = 430; // px for 17.92 kg
const Both: React.FC<OverlayProps> = ({t}) => {
  const k = life(t, BOTH, 0.5, 0.35);
  if (k <= 0) return null;
  const c = (a: number) => prog(t, BOTH[0] + a, BOTH[0] + a + 0.4, ARRIVE);
  const flag = emblem('Malaysia').file;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim />
      <div style={{position: 'absolute', left: 64, top: 400, maxWidth: 560, fontFamily: SANS, fontWeight: 800, fontSize: 54, lineHeight: 1.08, color: C.ink, opacity: c(0.2)}}>Bukan kes pertama tahun ini</div>
      {CASES.map((r, i) => {
        const kk = c(1.0 + i * 1.4);
        return (
          <div key={r.date} style={{position: 'absolute', left: 64, right: 64, top: 560 + i * 158, display: 'flex', alignItems: 'center', gap: 20, ...chipBox, borderColor: r.now ? AMBER : DIM, padding: '14px 20px', opacity: kk, transform: `translateX(${(1 - kk) * -24}px)`}}>
            <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 1, color: r.now ? C.bg : C.ink, background: r.now ? AMBER : DIM, padding: '6px 12px', whiteSpace: 'nowrap'}}>{r.date}</div>
            <Img src={staticFile(`shared/assets/${flag}`)} style={{width: 52, height: 52, objectFit: 'contain'}} />
            <div>
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 38, lineHeight: 1.1, color: r.now ? AMBER : C.ink}}>{r.who}</div>
              <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 8}}>
                <div style={{height: 22, width: BAR_MAX * (r.kg / 17.92) * prog(t, BOTH[0] + 1.4 + i * 1.4, BOTH[0] + 2.6 + i * 1.4, ARRIVE), background: r.now ? AMBER : '#8E8D87'}} />
                <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 28, color: r.now ? AMBER : C.ink, whiteSpace: 'nowrap'}}>{r.kg.toFixed(2)} KG</div>
              </div>
              <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 1.5, color: LBL, marginTop: 6}}>{r.what}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ---------- the ask (pending the user's OK) ----------
export const ASK_TEXT = {premise: 'PIHAK BERKUASA MAURITIUS CUBA PERANGKAP PENERIMA. TIADA SIAPA DATANG', lines: ['Siapa patut jejak', 'penerima dadah ini?']};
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

const MruOverlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <RouteIn {...p} />
    <Take t={p.t} />
    <Both {...p} />
    <Ask t={p.t} />
  </div>
);

// ---------- card: what he faces in Mauritius ----------
export const CARD_ROWS: [string, string][] = [
  ['PERTUDUHAN SEMENTARA, LAPOR MEDIA MAURITIUS', 'Mengimport dadah, dengan dakwaan dia pengedar.'],
  ['HUKUMAN MAKSIMUM', 'Penjara sehingga 60 tahun, jika disabit sebagai pengedar.'],
  ['HUKUMAN MATI', 'Tiada. Mauritius mansuhkannya pada 1995.'],
];
const MruCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const row = (y: number, at: number, tag: string, body: string) => {
    const k = prog(t, at, at + 0.35, ARRIVE);
    return (
      <div key={tag} style={{position: 'absolute', left: 64, right: 64, top: y, opacity: k, transform: `translateX(${(1 - k) * -24}px)`}}>
        <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 2, background: PAPER.ink, color: AMBER, display: 'inline-block', padding: '3px 12px'}}>{tag}</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 46, lineHeight: 1.14, marginTop: 10}}>{body}</div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="DI MAURITIUS" tag="UNDANG-UNDANG" t={t} frame={frame} />
      <Rule />
      {CARD_ROWS.map(([tag, body], i) => row(215 + i * 255, 0.4 + i * 2.2, tag, body))}
    </div>
  );
};

const OPEN_VIEW = {lat: 1.5, lon: 57.0, alt: 32000, tilt: 0, head: 0}; // Dubai at the top, Mauritius at the bottom, one still frame
const ROUTE_VIEW = {lat: -13.0, lon: 57.4, alt: 12000, tilt: 6, head: 0};
export const mauritius: Story = {
  motion: 'grammar',
  look: 'v2',
  intro: 'calm',
  label: {series: 'RADAR', topic: 'Dunia'},
  coverCard: {
    layout: 'B',
    kicker: 'LAPANGAN TERBANG MAURITIUS, 23 OKT',
    big: [{w: '17.92 KG', s: 'a'}],
    sub: 'disyaki ganja dalam beg lelaki Malaysia, 55 tahun',
    hero: {kind: 'image', src: 'radar/mauritius/cover3d.png', w: 1080, top: 640},
  },
  dur: DUR,
  date: '29//OKT//2026',
  tag: 'DUNIA',
  headSize: 74,
  head: [
    [{w: 'Lelaki Malaysia, 55,', s: 'b'}],
    [{w: 'ditahan di Mauritius,', s: 'b'}],
    [{w: '17.92 kg', s: 'a'}, {w: 'disyaki ganja', s: 'b'}],
  ],
  brief: 'Ditahan di lapangan terbang Jumaat, 23 Okt, selepas tiba dari Dubai.',
  pill: 'MRA, Le Mauricien',
  sources: ['mra.mu/download/PressRelease271026.pdf', 'mra.mu/download/PressRelease180926.pdf', 'lemauricien.com/le-mauricien/aeroport-ssr-un-ressortissant-malais-arrete-avec-178-kg-de-cannabis/721999'],
  barcode: ['PAKSI\\RADAR', '29.10.2026', 'MAURITIUS'],
  patches: [
    WORLD,
    {tex: 'asia.jpg', box: ASIA, maskA: 'asia_malaysia.png'},
    {tex: 'mascarene.jpg', box: [48, -27, 68, -10], maskA: 'mascarene_mru.png'},
  ],
  // The map keeps moving under every beat (feedback-moving-background); dives ≥2.4 s (feedback-slower-camera).
  cam: [
    {t: 0, ...OPEN_VIEW},
    {t: SEAL[1], ...OPEN_VIEW}, // still under the seal and the pin
    {t: ROUTE[1], ...ROUTE_VIEW}, // glide south with the plane, 2.7x
    {t: TAKE[1], lat: -17.5, lon: 57.5, alt: 7000, tilt: 8, head: 0}, // slow drift towards the island under the 3D take (no speed blur)
    {t: BOTH[1], lat: -19.4, lon: 57.6, alt: 5200, tilt: 10, head: 4},
    {t: CARD_END, lat: -19.8, lon: 57.4, alt: 4300, tilt: 8, head: -3},
    {t: DUR, lat: -19.6, lon: 57.7, alt: 3800, tilt: 6, head: 0},
  ],
  fillAlt: [20, 30000],
  hl: {
    'mascarene_mru.png': (t) => 0.8 * life(t, [0.1, T0 + 0.4], 0.5, 0.6) + 0.6 * life(t, [TAKE[1] - 1, DUR - 0.4], 0.8, 0.4),
  },
  seals: [{place: 'Mauritius', from: SEAL[0], to: SEAL[1]}],
  badges: [],
  pins: [
    {lat: DXB[0], lon: DXB[1], from: PINS_AT, to: ROUTE[0] + 0.8, label: 'Dubai', sub: 'EMIRIAH ARAB BERSATU', tone: 'ink', side: 'left', icon: emblem('UAE').file},
  ],
  overlay: MruOverlay,
  hits: [],
  photo: {from: PHOTO, to: CARD, src: 'mra_release_27okt.png', tag: 'KENYATAAN KASTAM MAURITIUS (MRA), 27 OKT', credit: 'SUMBER: MAURITIUS REVENUE AUTHORITY', h: 502},
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: MRA (27 OKT, 18 SEP); DEFIMEDIA (27 OKT); LE MAURICIEN (29 OKT); AKTA DADAH BERBAHAYA 2000 S.41(3). 3D: ILUSTRASI', Body: MruCard},
  cues: [
    {at: 0.4, sfx: 'whoosh', vol: 0.3},
    {at: PINS_AT, sfx: 'ping', vol: 0.32},
    {at: PINS_AT + 0.3, sfx: 'ping', vol: 0.22},
    {at: ROUTE[0], sfx: 'flyby', vol: 0.34},
    {at: TAKE[0], sfx: 'passby', vol: 0.26},
    {at: T0 + 0.4, sfx: 'scan', vol: 0.42},
    {at: T0 + 0.6, sfx: 'type', vol: 0.22},
    {at: LID[0], sfx: 'whoosh', vol: 0.24},
    ...Array.from({length: 17}, (_, i) => ({at: LIT0 + i * LIT_STEP, sfx: 'blip', vol: 0.16})),
    {at: WEIGHT_AT, sfx: 'counter_roll', vol: 0.3},
    {at: BOTH[0], sfx: 'whoosh', vol: 0.3},
    {at: BOTH[0] + 1.0, sfx: 'type', vol: 0.24},
    {at: BOTH[0] + 2.4, sfx: 'type', vol: 0.24},
    {at: PHOTO - 0.05, sfx: 'tear', vol: 0.5},
    ...cardCues(CARD, CARD_END).filter((c) => c.sfx !== 'impact'),
    {at: CARD + 2.6, sfx: 'stamp', vol: 0.35},
    {at: ASK[0] + 0.2, sfx: 'type', vol: 0.3},
  ],
};

export const RadarMauritius = makeRadar(mauritius);

/** Cover hero source: the case open on the bench with all 17 sachets lit, canvas only (cropped to radar/mauritius/cover3d.png). */
export const MruCoverStill: React.FC = () => (
  <div style={{position: 'absolute', inset: 0, background: C.bg}}>
    <BegCanvas pose={{pos: [0.55, 2.0, 1.25], target: [0.0, 0.9, -0.02], fov: 38}} t={TAKE[1] - 0.5} />
  </div>
);
