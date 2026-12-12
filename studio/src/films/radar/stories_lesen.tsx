import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {RollingNumber} from '../../components/motion/RollingNumber';
import {AMBER, MONO, PAPER, decode, ramp, span} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {Rule, SEASIA, WORLD} from './card';

// Facts: research/radar_lesen_facts.md (27 Okt 2026). Written reply dated 26 Okt from Housing and Local Government Minister
// Nga Kor Ming to Rosol Wahid (PN-Hulu Terengganu), reported by The Star 27 Okt: 28,401 business licences revoked nationwide
// "between 2023 and last year" for licensing violations, including locals renting licences or premises to foreigners;
// 100,366 enforcement actions, 65,023 compounds, 6,942 premises seized or demolished. The report gives no count for the
// foreigner cases the MP asked about. 28 Jul 2025 (Bernama): asked about foreigners running businesses, Nga said 23 licences
// revoked since 2023. Next: "immediate revocation" for Malaysians who breach conditions; PBTBiz links council licences with
// JPN myIdentity and SSM, due Q3 2027. Look v2, cover A (the post before was C). Hero device: data columns, 4 enforcement
// bars plus an empty dashed bar for the foreigner cases. Hero SFX: counter_roll.

const MAP: [number, number] = [3.6, 7.2];
const COLS: [number, number] = [7.4, 15.0];
const RISE = 7.8; // first bar starts growing
const RISE_STEP = 0.7;
const ALL_AT = 10.9; // "semua jenis kesalahan" line
const Q_AT = 12.3; // the empty bar draws in
const JULY: [number, number] = [15.2, 19.8];
const CARD = 20.0;
const CARD_END = 25.8;
const ASK: [number, number] = [26.0, 30.4];
const DUR = 30.6;

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const DIM = '#3A3A37';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: `2px solid ${DIM}`, padding: '12px 20px', boxSizing: 'border-box'};
const SLOT: React.CSSProperties = {position: 'absolute', left: 64, top: 392, maxWidth: 640};
const Scrim: React.FC<{a?: number}> = ({a = 0.8}) => <div style={{position: 'absolute', inset: 0, background: `rgba(5,5,5,${a})`}} />;

const VIEW = {lat: 4.0, lon: 108, alt: 26000, tilt: 0, head: 0}; // peninsula and Borneo both in frame
// The map keeps moving under every beat (user, 27 Okt: 'background static'): long sine moves, no hops under 2 s.
const CAM_PATH = [
  {t: 0, ...VIEW},
  {t: 3.4, lat: 3.9, lon: 107.5, alt: 19000, tilt: 8, head: -4},
  {t: 7.4, lat: 4.0, lon: 109.0, alt: 17000, tilt: 14, head: 6}, // whole country while 'Seluruh negara' shows
  {t: 15.0, lat: 3.4, lon: 103.0, alt: 9000, tilt: 26, head: -12}, // glide down over the peninsula under the bars
  {t: 19.8, lat: 4.6, lon: 112.5, alt: 9000, tilt: 26, head: 10}, // across to Sarawak and Sabah under the July rows
  {t: 25.8, lat: 4.0, lon: 108.5, alt: 15000, tilt: 16, head: 0},
];

// ---------- 3.6 to 7.2 s: who said it, and the scope ----------
const WhoBeat: React.FC<OverlayProps> = ({t}) => {
  const k = life(t, MAP, 0.3, 0.3);
  if (k <= 0) return null;
  const ck = prog(t, MAP[0] + 0.2, MAP[0] + 0.6, ARRIVE);
  const sk = prog(t, MAP[0] + 1.4, MAP[0] + 1.8, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{...SLOT, ...chipBox, opacity: ck, transform: `translateY(${(1 - ck) * 14}px)`, display: 'flex', gap: 18, alignItems: 'center', padding: 12}}>
        <div style={{width: 176, height: 132, overflow: 'hidden', border: `2px solid ${DIM}`, flexShrink: 0}}>
          <Img src={staticFile('radar/lesen/nga.jpg')} style={{width: 176, height: 132, objectFit: 'cover', display: 'block', transform: `scale(${1 + 0.08 * prog(t, MAP[0], MAP[1])})`, transformOrigin: '45% 35%'}} />
        </div>
        <div>
          <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL}}>MENTERI KPKT</div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: 1.05, color: C.ink, marginTop: 4}}>Nga Kor Ming</div>
          <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1, color: LBL, marginTop: 8}}>JAWAPAN BERTULIS, 26 OKT</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 64, top: 580, ...chipBox, opacity: sk, transform: `translateY(${(1 - sk) * 12}px)`}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, color: AMBER}}>Seluruh negara, 2023 hingga 2025</div>
      </div>
    </div>
  );
};

// ---------- 7.4 to 15 s: the bars ----------
// Free band: the series tag owns x > 640 above y 560, the v2 text block (and its shade, from y 820) below.
type Bar = {label: string[]; value?: number; hero?: boolean};
export const BARS: Bar[] = [
  {label: ['TINDAKAN'], value: 100366},
  {label: ['KOMPAUN'], value: 65023},
  {label: ['LESEN DIBATAL'], value: 28401, hero: true},
  {label: ['PREMIS DISITA', 'ATAU DIROBOH'], value: 6942},
  {label: ['SEWA LESEN KEPADA', 'WARGA ASING']},
];
const ROW_TOP = 572;
const ROW_H = 64; // last row ends near y 874: the text-block shade starts at 820, so keep the bars above it
const LABEL_W = 300;
const BAR_X = 64 + LABEL_W + 16;
const BAR_MAX = 1016 - BAR_X - 170; // room for the number after the longest bar
const MAX_V = 100366;
const comma = (n: number) => Math.round(n).toLocaleString('en-US');

const BarsBeat: React.FC<{t: number}> = ({t}) => {
  const k = life(t, COLS, 0.4, 0.35);
  if (k <= 0) return null;
  const tk = prog(t, COLS[0] + 0.2, COLS[0] + 0.6, ARRIVE);
  const allK = prog(t, ALL_AT, ALL_AT + 0.4, ARRIVE);
  const qK = prog(t, Q_AT, Q_AT + 0.5, ARRIVE);
  const noteK = prog(t, Q_AT + 0.7, Q_AT + 1.1, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim />
      <div style={{position: 'absolute', left: 64, top: 392, fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: LBL, opacity: tk}}>TINDAKAN PBT</div>
      <div style={{position: 'absolute', left: 64, top: 432, width: 560, ...chipBox, padding: '10px 16px', opacity: allK, transform: `translateY(${(1 - allK) * 12}px)`}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 32, lineHeight: 1.1, color: C.ink}}>Semua jenis kesalahan lesen</div>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 28, lineHeight: 1.2, color: LBL, marginTop: 4}}>termasuk sewa kepada warga asing</div>
      </div>
      {BARS.map((b, i) => {
        const y = ROW_TOP + i * ROW_H;
        const isQ = b.value === undefined;
        const a = RISE + i * RISE_STEP;
        const g = isQ ? qK : prog(t, a, a + 0.7, ARRIVE);
        const label = (
          <div style={{position: 'absolute', left: 64, top: y, width: LABEL_W, height: ROW_H - 14, display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'right', fontFamily: MONO, fontSize: 22, fontWeight: 700, letterSpacing: 1, lineHeight: 1.2, color: b.hero || isQ ? AMBER : LBL, opacity: g > 0 ? Math.min(1, g * 2) : 0}}>
            {b.label.map((l) => (
              <div key={l}>{l}</div>
            ))}
          </div>
        );
        if (b.value === undefined) {
          // the count the MP asked for is not in the report: the bar stays an empty outline
          return (
            <React.Fragment key={i}>
              {label}
              <div style={{position: 'absolute', left: BAR_X, top: y + 4, width: 120 * qK, height: ROW_H - 22, opacity: qK, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 40, color: AMBER}}>
                <svg width="100%" height="100%" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
                  <rect x={1.5} y={1.5} width={Math.max(0, 120 * qK - 3)} height={ROW_H - 25} fill="none" stroke={AMBER} strokeWidth={3} strokeDasharray="12 8" strokeDashoffset={-t * 30} />
                </svg>
                ?
              </div>
              <div style={{position: 'absolute', left: BAR_X + 140, top: y + 4, height: ROW_H - 22, display: 'flex', alignItems: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 34, color: AMBER, opacity: noteK, transform: `translateX(${(1 - noteK) * -12}px)`}}>Tiada dalam laporan</div>
            </React.Fragment>
          );
        }
        if (g <= 0) return null; // a 0-width bar would still draw its 2 px borders
        const w = Math.max(6, (b.value / MAX_V) * BAR_MAX) * g;
        return (
          <React.Fragment key={i}>
            {label}
            <div style={{position: 'absolute', left: BAR_X, top: y + 4, width: w, height: ROW_H - 22, background: b.hero ? AMBER : '#2A2A28', border: b.hero ? 'none' : `2px solid ${DIM}`, boxSizing: 'border-box', boxShadow: b.hero ? `0 0 ${30 * allK}px rgba(255,176,0,0.45)` : 'none'}} />
            <div style={{position: 'absolute', left: BAR_X + w + 14, top: y + 4, height: ROW_H - 22, display: 'flex', alignItems: 'center', opacity: g > 0 ? 1 : 0}}>
              {g >= 1 ? (
                <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1, letterSpacing: -1, color: b.hero ? AMBER : C.ink}}>{comma(b.value)}</div>
              ) : (
                <RollingNumber value={b.value * g} digits={String(b.value).length} size={40} color={b.hero ? AMBER : C.ink} />
              )}
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
};

// ---------- 15.2 to 19.8 s: the last foreigner-related figure, dates visible ----------
export const JULY_ROWS: {when: string; scope: string; value: string; hero?: boolean}[] = [
  {when: 'OKT 2026', scope: 'Semua kesalahan lesen', value: '28,401'},
  {when: 'JULAI 2025', scope: 'Soalan tentang peniaga asing', value: '23', hero: true},
];
const JulyBeat: React.FC<{t: number}> = ({t}) => {
  const k = life(t, JULY, 0.4, 0.3);
  if (k <= 0) return null;
  const tk = prog(t, JULY[0] + 0.2, JULY[0] + 0.6, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim />
      <div style={{position: 'absolute', left: 64, top: 392, width: 560, fontFamily: MONO, fontSize: 24, letterSpacing: 2, lineHeight: 1.3, color: LBL, opacity: tk}}>LESEN DIBATAL SEJAK 2023, KATA NGA</div>
      {JULY_ROWS.map((r, i) => {
        const at = JULY[0] + 0.5 + i * 1.5;
        const rk = prog(t, at, at + 0.4, ARRIVE);
        return (
          <div key={r.when} style={{position: 'absolute', left: 64, right: 64, top: 576 + i * 168, height: 150, ...chipBox, padding: '0 22px', borderColor: r.hero ? AMBER : DIM, opacity: rk, transform: `translateX(${(1 - rk) * -24}px)`, display: 'flex', alignItems: 'center', gap: 26}}>
            <div style={{width: 330, flexShrink: 0, textAlign: 'right', fontFamily: SANS, fontWeight: 800, fontSize: 92, lineHeight: 1, letterSpacing: -3, color: r.hero ? AMBER : C.ink}}>{r.value}</div>
            <div>
              <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 800, letterSpacing: 2, color: r.hero ? AMBER : LBL}}>{r.when}</div>
              <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 34, lineHeight: 1.15, color: C.ink, marginTop: 6}}>{r.scope}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ---------- the ask (draft; user OKs it in paksi-audit) ----------
export const ASK_TEXT = {premise: 'SEWA LESEN KEPADA WARGA ASING: BATAL SERTA-MERTA', lines: ['Apa hukuman patut', 'untuk yang sewa lesen?']};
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

const LesenOverlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <WhoBeat {...p} />
    <BarsBeat t={p.t} />
    <JulyBeat t={p.t} />
    <Ask t={p.t} />
  </div>
);

// ---------- card: what happens next ----------
export const NEXT_ROWS: [string, string][] = [
  ['RAKYAT YANG SEWA LESEN', 'Lesen dibatal serta-merta, kata menteri.'],
  ['SUKU KETIGA 2027', 'Sistem PBTBiz semak IC dan syarikat pemilik lesen secara automatik.'],
];
const NextCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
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
      <div style={{position: 'absolute', left: 64, top: 64, right: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
        <div style={{fontSize: 72, fontWeight: 800, letterSpacing: -2}}>{decode('SETERUSNYA', ramp(t, 0.1, 0.6), frame, 51)}</div>
        <div style={{background: PAPER.ink, color: AMBER, fontSize: 22, fontWeight: 800, letterSpacing: 2, padding: '6px 12px'}}>KPKT</div>
      </div>
      <Rule />
      {NEXT_ROWS.map(([tag, body], i) => row(215 + i * 300, 0.4 + i * 1.8, tag, body))}
    </div>
  );
};

export const lesen: Story = {
  motion: 'grammar',
  look: 'v2',
  label: {series: 'RADAR', topic: 'Pengguna'},
  coverCard: {
    layout: 'A',
    kicker: 'KPKT, JAWAPAN BERTULIS 26 OKT',
    big: [{w: '28,401', s: 'a'}, {w: 'LESEN'}],
    sub: 'dibatal. Berapa kes Ali Baba?',
    hero: {kind: 'image', src: 'radar/lesen/cover_bars.png', w: 960, top: 560},
  },
  dur: DUR,
  date: '27//OKT//2026',
  tag: 'TERKINI',
  headSize: 74,
  head: [
    [{w: '28,401 lesen niaga', s: 'a'}],
    [{w: 'dibatal sejak 2023,', s: 'b'}],
    [{w: 'kata KPKT', s: 'b'}],
  ],
  brief: 'Termasuk rakyat yang sewa lesen kepada warga asing. Tapi berapa kes itu?',
  pill: 'The Star, Bernama',
  sources: [
    'thestar.com.my/news/nation/2026/10/27/nga-over-28000-business-licences-revoked-in-crackdown-on-foreign-traders',
    'bernama.com/en/general/news.php?id=2450121 (28 Jul 2025)',
  ],
  barcode: ['PAKSI\\RADAR', '27.10.2026', 'LESEN'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'}],
  cam: [...CAM_PATH, {t: DUR, lat: 4.0, lon: 108, alt: 21000, tilt: 8, head: -4}],
  fillAlt: [600, 3000],
  hl: {'seasia_malaysia.png': (t) => 0.5 * span(t, 0.2, MAP[1], 0.5) + 0.35 * span(t, MAP[1] - 0.5, DUR, 0.5)},
  seals: [{place: 'Malaysia', from: 0.2, to: 3.4, style: 'fill'}],
  badges: [],
  pins: [],
  overlay: LesenOverlay,
  hits: [],
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: THE STAR (27 OKT), BERNAMA (28 JUL 2025). FOTO: THE STAR', Body: NextCard},
  cues: [
    {at: 0.4, sfx: 'whoosh', vol: 0.3},
    {at: MAP[0] + 0.2, sfx: 'ping', vol: 0.3},
    {at: MAP[0] + 1.4, sfx: 'type', vol: 0.25},
    {at: COLS[0], sfx: 'whoosh', vol: 0.32},
    ...BARS.slice(0, 4).map((_, i) => ({at: RISE + i * RISE_STEP, sfx: 'counter_roll', vol: i === 2 ? 0.5 : 0.28})),
    {at: ALL_AT, sfx: 'type', vol: 0.28},
    {at: Q_AT, sfx: 'impact', vol: 0.45},
    {at: Q_AT + 0.9, sfx: 'type', vol: 0.25},
    {at: JULY[0], sfx: 'whoosh', vol: 0.32},
    {at: JULY[0] + 0.5, sfx: 'blip', vol: 0.25},
    {at: JULY[0] + 2.0, sfx: 'blip', vol: 0.3},
    {at: CARD - 0.05, sfx: 'tear', vol: 0.5},
    {at: CARD + 0.5, sfx: 'type', vol: 0.3},
    {at: CARD + 2.2, sfx: 'scan', vol: 0.3},
    {at: CARD_END - 0.15, sfx: 'tear', vol: 0.4},
    {at: ASK[0] + 0.2, sfx: 'type', vol: 0.3},
  ],
};

export const RadarLesen = makeRadar(lesen);
