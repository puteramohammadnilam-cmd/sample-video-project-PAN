import React from 'react';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {RollingNumber} from '../../components/motion/RollingNumber';
import {AMBER, MONO, PAPER, span} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {Head, Rule, SEASIA, WORLD} from './card';
import {LL} from './fxBold';
import {emblem} from './emblems';
import {V3} from '../../components/three/Stage';
import {CipCanvas, COLS, SERVERS, WAYBILL, cipPose, cipProj} from './cip/Cip3D';

// Facts: research/radar_cip_ai_klia_facts.md (28 Okt 2026). JKDM KLIA director Aspalila Ag Tuah and MITI's Masyita Ismail at a
// press conference on 28 Okt (Bernama): 30 servers with advanced AI chips, nearly RM49.5 juta, found by a thorough inspection
// of a warehouse in the KLIA Free Trade Zone on 15 Okt; brought in from an Asian country on one air waybill as "komponen
// elektronik", to be exported to another Asian country; the syndicate is suspected of using Malaysia as a transit point;
// dual-use items that could be used for military technology; Strategic Trade Controller's Directive No. 1/2025 needs a permit
// applied for 30 days before such chips enter Malaysia; 5th case this year from the same syndicate, over RM100 juta in all;
// shipping firms called in, no arrests so far; s.12 STA 2010: up to RM20 juta for a company, up to RM10 juta or 10 years or
// both for an individual. Brands, origin and destination not disclosed. Look v2, cover B (the post before was A).
// Hero device: X-ray, a cutaway along the crate showing the 30 servers. Hero SFX: tear.
// v2 (double check 28 Okt): military-use line is Kastam's, not MITI's (MITI: dwikegunaan, WMD); origin and destination are
// 'dipercayai'; 'tiada tangkapan' attributed to Kastam (The Star, 26 Jun: a person was held to assist in the June KLIA case of
// 72 servers, RM52.92 juta, caption only); cases are Customs-wide, not KLIA-only; cover dates the seizure (15 Okt); no scanner
// in the 3D; servers redrawn (amber blocks read as gold bars); rail from MITI's 14 Jul 2025 permit rule (The Vibes, RTM).

const OPEN: [number, number] = [0, 3.0];
const TAKE: [number, number] = [3.0, 14.6];
const WAYBILL_AT = 3.5;
const SWEEP: [number, number] = [5.6, 8.0];
const REVEAL_AT = 6.6;
const COUNT_AT = 9.0;
const ROUTE_AT = 10.6;
const CASES: [number, number] = [14.8, 22.2];
const PHOTO = 22.4; // Bernama photo of the press conference (real artifact) before the card
const CARD = 24.6;
const CARD_END = 31.6;
const ASK: [number, number] = [31.8, 35.6];
const DUR = 35.8;

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const DIM = '#3A3A37';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: `2px solid ${DIM}`, padding: '12px 20px', boxSizing: 'border-box'};
const Scrim: React.FC<{a?: number}> = ({a = 0.8}) => <div style={{position: 'absolute', inset: 0, background: `rgba(5,5,5,${a})`}} />;

/** A label in the free slot above the 3D (left of the series tag), with a thin leader line down to the thing it names. */
const SLOT_TOP = 400;
const Tag: React.FC<{to: {x: number; y: number}; w: number; k: number; big: string; small?: string; amber?: boolean}> = ({to, w, k, big, small, amber}) => {
  if (k <= 0) return null;
  const col = amber ? AMBER : '#A9A8A2';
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

// ---------- 3.0 to 14.6 s: one 3D take, the crate, its waybill, the sweep, the count ----------
const sweepAt = (t: number) => prog(t, SWEEP[0], SWEEP[1], CAMERA);
const Take: React.FC<{t: number}> = ({t}) => {
  const k = life(t, TAKE, 0.5, 0.35);
  if (k <= 0) return null;
  const pose = cipPose(t);
  const P = cipProj(pose);
  const c = (a: number, b = TAKE[1]) => prog(t, a, a + 0.4, ARRIVE) * (1 - prog(t, b - 0.3, b, LEAVE));
  const mid = SERVERS[3 * COLS + 1]; // a server near the waybill side, row 4
  const n = prog(t, COUNT_AT, COUNT_AT + 1.0, ARRIVE);
  const count = c(COUNT_AT + 0.12); // the chip lands once 30 is already rolling, so it never reads 0
  const route = c(ROUTE_AT);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim a={0.86} />
      <CipCanvas pose={pose} sweep={sweepAt(t)} />
      <div style={{position: 'absolute', left: 64, top: 330, fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: LBL}}>ILUSTRASI 3D</div>
      <Tag to={P([WAYBILL[0], WAYBILL[1] + 0.21, WAYBILL[2]] as V3)} w={540} k={c(WAYBILL_AT, REVEAL_AT)} big="Diisytihar: komponen elektronik" small="DOKUMEN KARGO UDARA" />
      <Tag to={P([mid[0], mid[1] + 0.32, 0.45] as V3)} w={540} k={c(REVEAL_AT, COUNT_AT + 0.4)} big="Isi sebenar: server cip AI" small="GUDANG ZON BEBAS KLIA, 15 OKT" amber />
      {count > 0 ? (
        <div style={{position: 'absolute', left: 64, right: 64, top: 698, ...chipBox, padding: '12px 22px', opacity: count, transform: `translateY(${(1 - count) * 12}px)`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
            <div style={{width: 120, flexShrink: 0, textAlign: 'right'}}>
              {n >= 1 ? (
                <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 92, lineHeight: 1, letterSpacing: -3, color: AMBER}}>30</div>
              ) : (
                <RollingNumber value={30 * n} digits={2} size={92} color={AMBER} />
              )}
            </div>
            <div>
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 38, lineHeight: 1.1, color: C.ink}}>server, nilai hampir RM49.5 juta</div>
            </div>
          </div>
        </div>
      ) : null}
      {route > 0 ? (
        <div style={{position: 'absolute', left: 64, right: 64, top: 830, ...chipBox, padding: '10px 22px', opacity: route, transform: `translateY(${(1 - route) * 12}px)`}}>
          <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 31, lineHeight: 1.15, color: C.ink}}>Dipercayai dari sebuah negara Asia, untuk dihantar ke negara Asia lain.</div>
          <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 4, opacity: c(ROUTE_AT + 0.6)}}>NEGARA DAN JENAMA TIDAK DIDEDAHKAN</div>
        </div>
      ) : null}
    </div>
  );
};

// ---------- 14.8 to 22.2 s: since the permit rule, five cases and nobody arrested (a dated rail, the dot slides down it) ----------
const RAIL_X = 92;
const STOPS: {y: number; at: number; date: string; body: string; sub?: string; amber?: boolean; w?: number}[] = [
  {y: 418, at: 0.5, date: '14 JUL 2025, KENYATAAN MITI', body: 'Permit wajib untuk transit cip AI berprestasi tinggi', sub: 'CIP ASAL AMERIKA SYARIKAT', w: 520},
  {y: 610, at: 2.4, date: '2026 SETAKAT INI, KASTAM', body: '5 kes, sindiket sama'},
  {y: 790, at: 4.6, date: '28 OKT', body: 'Kastam: tiada tangkapan setakat ini', sub: 'SYARIKAT PENGHANTARAN DIPANGGIL BANTU SIASATAN', amber: true},
];
const TimelineBeat: React.FC<{t: number}> = ({t}) => {
  const k = life(t, CASES, 0.4, 0.35);
  if (k <= 0) return null;
  const at = (a: number) => prog(t, CASES[0] + a, CASES[0] + a + 0.4, ARRIVE);
  // the dot rides the rail from stop to stop (timeline slide, eased)
  const legs = STOPS.slice(1).map((s, i) => prog(t, CASES[0] + s.at - 0.6, CASES[0] + s.at, CAMERA) * (s.y - STOPS[i].y));
  const dotY = STOPS[0].y + 14 + legs.reduce((a, b) => a + b, 0);
  const n = prog(t, CASES[0] + 3.0, CASES[0] + 4.0, ARRIVE);
  const sumK = prog(t, CASES[0] + 3.12, CASES[0] + 3.5, ARRIVE); // lands once the roll has started: never RM0
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim />
      <div style={{position: 'absolute', left: RAIL_X - 2, top: STOPS[0].y + 14, width: 4, height: (STOPS[2].y - STOPS[0].y) * prog(t, CASES[0] + 0.3, CASES[0] + 5.0, CAMERA), background: '#5A5953'}} />
      <div style={{position: 'absolute', left: RAIL_X - 12, top: dotY - 12, width: 24, height: 24, borderRadius: 12, background: AMBER, opacity: at(0.3)}} />
      {STOPS.map((s, i) => {
        const sk = at(s.at);
        return (
          <div key={s.date} style={{position: 'absolute', left: RAIL_X + 34, top: s.y, width: s.w ?? 1016 - RAIL_X - 34, opacity: sk, transform: `translateX(${(1 - sk) * -18}px)`}}>
            <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 2, color: s.amber ? AMBER : LBL}}>{s.date}</div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: s.amber ? 46 : 40, lineHeight: 1.1, color: s.amber ? AMBER : C.ink, marginTop: 4}}>{s.body}</div>
            {i === 1 ? (
              <div style={{display: 'flex', alignItems: 'baseline', gap: 12, marginTop: 6, opacity: sumK}}>
                <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, color: C.ink}}>Jumlah lebih</div>
                {n >= 1 ? (
                  <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: 1, color: AMBER}}>RM100</div>
                ) : (
                  <div style={{display: 'flex', alignItems: 'baseline'}}>
                    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: 1, color: AMBER}}>RM</div>
                    <RollingNumber value={100 * n} digits={3} size={56} color={AMBER} />
                  </div>
                )}
                <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, color: AMBER}}>juta</div>
              </div>
            ) : null}
            {s.sub ? <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 6}}>{s.sub}</div> : null}
          </div>
        );
      })}
    </div>
  );
};

// ---------- the ask (user pick, 28 Okt) ----------
export const ASK_TEXT = {premise: 'KASTAM: MALAYSIA DISYAKI DIGUNA SEBAGAI LOKASI TRANSIT', lines: ['Apa patut diubah supaya', 'Malaysia tak jadi laluan cip?']};
const Ask: React.FC<{t: number}> = ({t}) => {
  const k = life(t, ASK);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 64, right: 64, top: 620, opacity: k, transform: `translateY(${(1 - k) * 24}px)`, ...chipBox, padding: '16px 22px'}}>
      <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL, lineHeight: 1.3}}>{ASK_TEXT.premise}</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 54, lineHeight: 1.1, color: AMBER, marginTop: 10}}>
        {ASK_TEXT.lines[0]}
        <br />
        {ASK_TEXT.lines[1]}
      </div>
    </div>
  );
};

const CipOverlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <Take t={p.t} />
    <TimelineBeat t={p.t} />
    <Ask t={p.t} />
  </div>
);

// ---------- card: why the chips are controlled, and the penalty (the permit rule is on the rail) ----------
export const CARD_ROWS: [string, string][] = [
  ['MITI: BARANG DWIGUNA', 'Boleh dipakai untuk awam dan tentera. Kastam: berpotensi untuk teknologi ketenteraan.'],
  ['KALAU SABIT KESALAHAN', 'Syarikat: denda hingga RM20 juta. Individu: denda hingga RM10 juta, penjara hingga 10 tahun, atau kedua-duanya.'],
];
const CipCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const row = (y: number, at: number, tag: string, body: string) => {
    const k = prog(t, at, at + 0.35, ARRIVE);
    return (
      <div key={tag} style={{position: 'absolute', left: 64, right: 64, top: y, opacity: k, transform: `translateX(${(1 - k) * -24}px)`}}>
        <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 2, background: PAPER.ink, color: AMBER, display: 'inline-block', padding: '3px 12px'}}>{tag}</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 48, lineHeight: 1.14, marginTop: 10}}>{body}</div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="KENAPA DISITA?" tag="STA 2010" t={t} frame={frame} />
      <Rule />
      {CARD_ROWS.map(([tag, body], i) => row(215 + i * 260, 0.4 + i * 2.4, tag, body))}
    </div>
  );
};

const KLIA: LL = [2.7456, 101.7099];
const OPEN_VIEW = {lat: 2.86, lon: 101.6, alt: 120, tilt: 12, head: 0};
const VIEW = {lat: 2.74, lon: 101.70, alt: 40, tilt: 24, head: 0};
export const cip: Story = {
  motion: 'grammar',
  look: 'v2',
  label: {series: 'RADAR', topic: 'Jenayah'},
  coverCard: {
    layout: 'B',
    kicker: 'KASTAM KLIA, DISITA 15 OKT',
    big: [{w: 'HAMPIR RM49.5 JUTA', s: 'a'}],
    sub: 'Cip AI dalam 30 server, diisytihar komponen elektronik. Transit di KLIA digagalkan',
    hero: {kind: 'image', src: 'radar/cip/cover3d.png', w: 1080, top: 560},
  },
  dur: DUR,
  date: '28//OKT//2026',
  tag: 'TERKINI',
  headSize: 74,
  head: [
    [{w: 'Kastam gagalkan transit', s: 'b'}],
    [{w: 'server cip AI hampir', s: 'b'}],
    [{w: 'RM49.5 juta', s: 'a'}, {w: 'di KLIA', s: 'b'}],
  ],
  brief: 'Kes kelima tahun ini. Diisytihar sebagai komponen elektronik, disita 15 Okt.',
  pill: 'Bernama, Malay Mail',
  sources: [
    'bernama.com/bm/jenayah_mahkamah/news.php?id=2626801',
    'malaymail.com/news/malaysia/2026/10/28/klia-customs-seizes-rm495m-in-ai-chips-with-potential-military-uses-fifth-case-in-rm100m-syndicate-probe/240981',
    'thevibes.com/articles/news/110477/govt-enforces-export-controls-on-us-origin-ai-chips-under-strategic-trade-law',
  ],
  barcode: ['PAKSI\\RADAR', '28.10.2026', 'KLIA FTZ'],
  patches: [
    WORLD,
    {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'},
    {tex: 'selatan.jpg', box: [100.6, 1.2, 104.6, 4.3], height: 'selatan_h.png', reliefKm: 18},
    {tex: 'sel15.jpg', box: [100.6, 2.45, 102.1, 4.0], height: 'sel15_h.png', reliefKm: 7, maskA: 'sel15_sel.png'},
  ],
  // The map keeps moving under every beat (feedback-moving-background): hold for the seal, one 2.4 s dive, then long drifts.
  cam: [
    {t: 0, ...OPEN_VIEW},
    {t: 0.4, ...OPEN_VIEW},
    {t: 3.0, ...VIEW}, // a slow 2.6 s glide, so the KLIA pin stays sharp (no speed blur)
    {t: TAKE[1], lat: 2.72, lon: 101.68, alt: 34, tilt: 30, head: -8},
    {t: CASES[1], lat: 2.77, lon: 101.73, alt: 46, tilt: 26, head: 8},
    {t: CARD_END, lat: 2.75, lon: 101.70, alt: 70, tilt: 16, head: -4},
    {t: DUR, lat: 2.78, lon: 101.66, alt: 90, tilt: 12, head: 0},
  ],
  fillAlt: [30, 3000],
  hl: {'sel15_sel.png': (t) => 0.45 * span(t, 0.2, TAKE[0] + 0.4, 0.4) + 0.3 * span(t, CARD_END, DUR, 0.4)},
  seals: [{place: 'Selangor', from: 0.2, to: 1.2, style: 'fill'}],
  badges: [],
  pins: [{lat: KLIA[0], lon: KLIA[1], from: 1.4, to: TAKE[0] - 0.1, label: 'KLIA', sub: 'ZON PERDAGANGAN BEBAS', tone: 'amber', side: 'left', icon: emblem('Selangor').file}],
  overlay: CipOverlay,
  hits: [],
  photo: {from: PHOTO, to: CARD, src: 'kastam_klia_sidang_28okt.jpg', tag: 'PENGARAH KASTAM KLIA ASPALILA AG TUAH (TENGAH)', credit: 'SIDANG MEDIA, 28 OKT. FOTO: BERNAMA', h: 820},
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: KASTAM KLIA DAN MITI DI SIDANG MEDIA 28 OKT, VIA BERNAMA DAN MALAY MAIL; KENYATAAN MITI 14 JUL 2025 VIA THE VIBES. FOTO: BERNAMA. 3D: ILUSTRASI', Body: CipCard},
  cues: [
    {at: 0.4, sfx: 'whoosh', vol: 0.3},
    {at: 1.4, sfx: 'ping', vol: 0.32},
    {at: TAKE[0], sfx: 'whoosh', vol: 0.38},
    {at: WAYBILL_AT, sfx: 'type', vol: 0.25},
    {at: SWEEP[0], sfx: 'tear', vol: 0.5},
    {at: REVEAL_AT, sfx: 'decode', vol: 0.28},
    {at: COUNT_AT + 0.1, sfx: 'counter_roll', vol: 0.32},
    {at: ROUTE_AT, sfx: 'type', vol: 0.22},
    {at: CASES[0], sfx: 'whoosh', vol: 0.32},
    {at: CASES[0] + 0.5, sfx: 'type', vol: 0.24},
    {at: CASES[0] + 2.4, sfx: 'blip', vol: 0.26},
    {at: CASES[0] + 3.0, sfx: 'counter_roll', vol: 0.3},
    {at: CASES[0] + 4.6, sfx: 'stamp', vol: 0.4},
    {at: PHOTO - 0.05, sfx: 'tear', vol: 0.5},
    ...cardCues(CARD, CARD_END).filter((c) => c.sfx !== 'impact'),
    {at: ASK[0] + 0.2, sfx: 'type', vol: 0.3},
  ],
};

export const RadarCipKlia = makeRadar(cip);

/** Cover hero source: the crate half cut away, the servers showing, canvas only (cropped to radar/cip/cover3d.png). */
export const CipCoverStill: React.FC = () => (
  <div style={{position: 'absolute', inset: 0, background: C.bg}}>
    <CipCanvas pose={{pos: [-3.4, 3.3, 5.6], target: [0.1, 1.05, 0], fov: 40}} sweep={0.62} />
  </div>
);

