import React from 'react';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, STAMP, prog} from '../../lib/motion';
import {AMBER, MONO, PAPER, ramp, span} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {Band, Head, Rule, SEASIA, WORLD} from './card';
import {LL, Stamp} from './fxBold';
import {emblem} from './emblems';
import {V3} from '../../components/three/Stage';
import {GigCanvas, HOSP, KJ, gigPose, gigProj} from './gig/Gig3D';

// Facts: research/radar_gig_melaka_facts.md (25 Okt 2026). Melaka Tengah police chief ACP Halim Abas (statement 25 Okt, via
// Sinar Harian, Harian Metro, Berita Harian, FMT, The Vibes): a 21-year-old delivery rider was badly hurt at the back of the
// head at a gig in a café in Kampung Jawa on Saturday 17 Okt, taken to Hospital Melaka and the ICU, and died on Wednesday
// 21 Okt at 3.53 pm; the case, first under s.326 Penal Code, is now s.302; 10 people aged 18 to 25 held to help the probe;
// the gig had no police permit and no local council approval; police are probing how it was organised. Café management
// (Threads, via Sinar): he died in hospital, not at the café; closed Sunday 18 Okt for the police, reopened with their OK.
// v2 after the independent re-check (25 Okt): the venue operator's own account (Instagram, via Malaysiakini 08:59: an
// accident while moshing, he collided with someone and fell head-first, CCTV handed to police) is on the card as its side;
// the band says the organisation is probed (not "the organiser", which read as the café); "belum ada pertuduhan" under the
// ten held. Not on screen: names of the victim and the venue, the café's closure (caption only).
// Look v2, cover layout A (3D still). New: real OSM 3D Melaka with the trip to Hospital Melaka, an ICU day strip, a case
// slip where 326 is struck and 302 stamped, ten plain figures on an 18 to 25 age ruler.

const OPEN: [number, number] = [0, 3.4];
const CITY: [number, number] = [3.4, 11.8];
const CASE: [number, number] = [12.0, 19.2];
const CARD = 19.4;
const CARD_END = 27.0;
const ASK: [number, number] = [27.2, 31.4];
const DUR = 31.6;
// city beats
const PULL: [number, number] = [6.2, 8.8]; // camera pulls back from Kampung Jawa so the hospital comes in (2.6 s)
const TRIP: [number, number] = [6.6, 8.6];
const DAYS_AT = 8.6;
const DAY_STEP = 0.25; // last cell at 9.6, so the death line reads for 2.2 s
// case beats
const STRIKE = 12.9;
const SLAM = 13.5;
const HELD_AT = 15.2;
const BAND_AT = 3.8; // seconds into the card: the bottom line reads for 3 s

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const DIM = '#3A3A37';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: `2px solid ${DIM}`, padding: '12px 20px', boxSizing: 'border-box'};
const SLOT: React.CSSProperties = {position: 'absolute', left: 64, top: 392, maxWidth: 560}; // top-left slot beside the series tag
const Scrim: React.FC<{a?: number}> = ({a = 0.94}) => <div style={{position: 'absolute', inset: 0, background: `rgba(5,5,5,${a})`}} />;

const KAMPUNG_JAWA: LL = [2.1981, 102.2502];
const VIEW = {lat: 2.215, lon: 102.25, alt: 46, tilt: 26, head: 0};

// ---------- 3.4 to 11 s: Kampung Jawa, the trip to Hospital Melaka, four days in the ICU ----------
const DAYS: {w: string; d: string}[] = [
  {w: 'SAB', d: '17'},
  {w: 'AHD', d: '18'},
  {w: 'ISN', d: '19'},
  {w: 'SEL', d: '20'},
  {w: 'RAB', d: '21'},
];
const DayCell: React.FC<{w: string; d: string; k: number; last: boolean}> = ({w, d, k, last}) => (
  <div style={{width: 168, height: 132, boxSizing: 'border-box', border: `3px solid ${k > 0 ? (last ? AMBER : C.ink) : DIM}`, background: last && k > 0 ? '#2A2208' : '#0B0B0A', opacity: 0.4 + 0.6 * k, transform: `translateY(${(1 - k) * 10}px)`, fontFamily: MONO, textAlign: 'center', color: C.ink}}>
    <div style={{fontSize: 22, fontWeight: 800, letterSpacing: 3, color: last && k > 0 ? AMBER : LBL, paddingTop: 10}}>{w}</div>
    <div style={{fontFamily: SANS, fontSize: 56, fontWeight: 800, lineHeight: '64px', color: last && k > 0 ? AMBER : C.ink}}>{d}</div>
    <div style={{fontSize: 18, letterSpacing: 2, color: LBL}}>OKT</div>
  </div>
);

const CityBeat: React.FC<{t: number}> = ({t}) => {
  const k = life(t, CITY, 0.5, 0.35);
  if (k <= 0) return null;
  const pull = prog(t, PULL[0], PULL[1], CAMERA);
  const pose = gigPose(pull, prog(t, CITY[0], CITY[1], CAMERA));
  const P = gigProj(pose);
  const ringK = prog(t, CITY[0] + 0.3, CITY[0] + 0.9, ARRIVE);
  const trip = prog(t, TRIP[0], TRIP[1], CAMERA);
  const hosp = prog(t, TRIP[1] - 0.4, TRIP[1] + 0.2, ARRIVE);
  const c = (a: number, b: number) => prog(t, a, a + 0.4, ARRIVE) * (1 - prog(t, b - 0.3, b, LEAVE));
  const kj = P(KJ as V3);
  const hp = P([HOSP[0], 3, HOSP[2]]);
  const kjK = c(CITY[0] + 0.6, PULL[0] + 0.6);
  const hpK = c(TRIP[1] - 0.2, CITY[1]);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim a={0.96} />
      <GigCanvas t={t} pose={pose} ring={ringK} trip={trip} hosp={hosp} />
      <div style={{position: 'absolute', left: 64, top: 318, fontFamily: MONO, fontSize: 22, color: LBL}}>PETA 3D BANDARAYA MELAKA, © OPENSTREETMAP</div>
      {/* what happened, top-left slot */}
      <div style={{...SLOT, ...chipBox, opacity: c(CITY[0] + 0.5, PULL[0] + 1.0), transform: `translateY(${(1 - c(CITY[0] + 0.5, PULL[0] + 1.0)) * 14}px)`}}>
        <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: AMBER}}>SABTU, 17 OKT</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, lineHeight: 1.15, color: C.ink, marginTop: 6}}>Cedera parah di belakang kepala ketika di sebuah gig</div>
      </div>
      {/* Kampung Jawa ring label */}
      {kjK > 0 ? (
        <div style={{position: 'absolute', left: Math.max(64, kj.x - 200), top: kj.y + 70, width: 400, opacity: kjK, ...chipBox, padding: '8px 14px', borderColor: AMBER}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 30, color: C.ink}}>Kafe di Kampung Jawa</div>
          <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 2}}>LOKASI UMUM</div>
        </div>
      ) : null}
      {/* hospital label */}
      {hpK > 0 ? (
        <div style={{position: 'absolute', left: Math.min(hp.x - 40, 1080 - 64 - 470), top: hp.y + 40, width: 470, opacity: hpK, ...chipBox, padding: '8px 14px', borderColor: AMBER}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 32, color: C.ink}}>Hospital Melaka</div>
          <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 2}}>DIRAWAT DI ICU</div>
        </div>
      ) : null}
      {/* four days in the ICU */}
      {t > DAYS_AT - 0.4 ? (
        <div style={{position: 'absolute', left: 40, right: 40, top: 712, padding: '18px 24px', boxSizing: 'border-box', background: 'rgba(5,5,5,0.94)', border: `2px solid ${DIM}`, opacity: c(DAYS_AT - 0.3, CITY[1])}}>
          <div style={{display: 'flex', gap: 10}}>
            {DAYS.map((d, i) => (
              <DayCell key={d.d} w={d.w} d={d.d} k={prog(t, DAYS_AT + i * DAY_STEP, DAYS_AT + i * DAY_STEP + 0.25, ARRIVE)} last={i === DAYS.length - 1} />
            ))}
          </div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, color: C.ink, marginTop: 12, opacity: prog(t, DAYS_AT + 4 * DAY_STEP, DAYS_AT + 4 * DAY_STEP + 0.3, ARRIVE)}}>
            Meninggal dunia 21 Okt, <span style={{color: AMBER}}>3.53 petang</span>
          </div>
        </div>
      ) : null}
    </div>
  );
};

// ---------- 11.2 to 17 s: the case slip, then the ten held ----------
const Person: React.FC<{k: number}> = ({k}) => (
  <svg width={30} height={54} viewBox="0 0 44 78" style={{opacity: k, transform: `translateY(${(1 - k) * 10}px)`}}>
    <circle cx={22} cy={13} r={11} fill={C.ink} />
    <path d="M4 76 L4 42 Q4 28 22 28 Q40 28 40 42 L40 76 Z" fill={C.ink} />
  </svg>
);
const CaseBeat: React.FC<{t: number}> = ({t}) => {
  const k = life(t, CASE, 0.4, 0.35);
  if (k <= 0) return null;
  const strike = prog(t, STRIKE, STRIKE + 0.35, CAMERA);
  const slam = prog(t, SLAM, SLAM + 0.4, STAMP);
  const note = prog(t, SLAM + 0.4, SLAM + 0.8, ARRIVE);
  const held = (i: number) => prog(t, HELD_AT + i * 0.12, HELD_AT + i * 0.12 + 0.25, ARRIVE);
  const heldK = prog(t, HELD_AT - 0.2, HELD_AT + 0.2, ARRIVE);
  const ruler = prog(t, HELD_AT + 1.3, HELD_AT + 1.8, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim />
      {/* the slip, top-left beside the series tag: 326 struck, 302 stamped on its own line (nothing printed over text) */}
      <div style={{position: 'absolute', left: 64, top: 392, width: 576, background: '#F2F0EA', boxShadow: '0 18px 40px rgba(0,0,0,0.6)', transform: `rotate(-1.2deg) translateY(${(1 - k) * 30}px)`, padding: '18px 26px 20px', boxSizing: 'border-box', color: PAPER.ink}}>
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: PAPER.mid}}>KANUN KESEKSAAN</div>
        <div style={{position: 'relative', display: 'inline-flex', alignItems: 'baseline', gap: 16, marginTop: 8, opacity: 1 - 0.5 * strike}}>
          <span style={{fontFamily: MONO, fontWeight: 800, fontSize: 36}}>SEKSYEN 326</span>
          <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 36}}>cedera parah</span>
          <div style={{position: 'absolute', left: -4, top: '52%', height: 5, width: `calc((100% + 8px) * ${strike})`, background: '#C0392B'}} />
        </div>
        <div style={{position: 'relative', height: 76, marginTop: 10}}>
          <div style={{position: 'absolute', left: 218, top: 36}}>
            <Stamp text="SEKSYEN 302: BUNUH" k={slam} size={34} rot={-4} color="#C0392B" bg="rgba(242,240,234,0.95)" />
          </div>
        </div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 28, lineHeight: 1.2, marginTop: 6, opacity: note}}>Dikelaskan semula selepas mangsa meninggal. Siasatan masih berjalan.</div>
      </div>
      {/* the ten held: full width under the slip, above the text block */}
      <div style={{position: 'absolute', left: 64, right: 64, top: 726, ...chipBox, padding: '14px 22px', opacity: heldK, transform: `translateY(${(1 - heldK) * 14}px)`}}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 38, color: C.ink}}>10 ditahan bantu siasatan</div>
          <div style={{display: 'flex', gap: 6}}>
            {Array.from({length: 10}, (_, i) => (
              <Person key={i} k={held(i)} />
            ))}
          </div>
        </div>
        <div style={{position: 'relative', height: 56, marginTop: 10, opacity: ruler}}>
          <div style={{position: 'absolute', left: 40, right: 40, top: 12, height: 4, background: LBL}} />
          {[18, 19, 20, 21, 22, 23, 24, 25].map((a, i) => (
            <div key={a} style={{position: 'absolute', left: `calc(40px + ${(i / 7) * 100}% - ${(i / 7) * 80}px)`, top: 4, width: 3, height: 20, background: LBL}} />
          ))}
          <div style={{position: 'absolute', left: 0, top: 2, fontFamily: MONO, fontSize: 24, fontWeight: 800, color: C.ink}}>18</div>
          <div style={{position: 'absolute', right: 0, top: 2, fontFamily: MONO, fontSize: 24, fontWeight: 800, color: C.ink}}>25</div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 30, textAlign: 'center', fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: LBL}}>UMUR 18 HINGGA 25 TAHUN</div>
        </div>
        <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 800, letterSpacing: 2, color: C.ink, marginTop: 8, opacity: prog(t, HELD_AT + 2.0, HELD_AT + 2.4, ARRIVE)}}>BELUM ADA PERTUDUHAN, SETAKAT 25 OKT</div>
      </div>
    </div>
  );
};

// ---------- the ask (user OK 25 Okt) ----------
export const ASK_TEXT = {premise: 'POLIS: GIG ITU TIADA PERMIT POLIS DAN TIADA KEBENARAN PBT (25 OKT)', q: 'Siapa patut pastikan gig ada permit?'};
const Ask: React.FC<{t: number}> = ({t}) => {
  const k = life(t, ASK);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 64, right: 64, top: 620, opacity: k, transform: `translateY(${(1 - k) * 24}px)`, ...chipBox, padding: '16px 22px'}}>
      <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL, lineHeight: 1.3}}>{ASK_TEXT.premise}</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: 1.1, color: AMBER, marginTop: 10}}>
        Siapa patut pastikan
        <br />
        gig ada permit?
      </div>
    </div>
  );
};

const GigOverlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <CityBeat t={p.t} />
    <CaseBeat t={p.t} />
    <Ask t={p.t} />
  </div>
);

// ---------- card: the permit, the probe, the café's side ----------
export const CARD_ROWS: [string, string][] = [
  ['POLIS', 'Tiada permit polis, tiada kebenaran PBT.'],
  ['KATA PENGENDALI PREMIS', 'Kemalangan tidak disengajakan ketika moshing. CCTV sudah diserahkan kepada polis.'],
];
const GigCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const row = (y: number, at: number, who: string, body: string) => {
    const k = prog(t, at, at + 0.35, ARRIVE);
    return (
      <div key={who} style={{position: 'absolute', left: 64, right: 64, top: y, opacity: k, transform: `translateX(${(1 - k) * -24}px)`}}>
        <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 2, background: PAPER.ink, color: AMBER, display: 'inline-block', padding: '3px 12px'}}>{who}</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 44, lineHeight: 1.14, marginTop: 10}}>{body}</div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="GIG TANPA PERMIT" tag="25 OKT" t={t} frame={frame} />
      <Rule />
      {CARD_ROWS.map(([who, body], i) => row(215 + i * 210, 0.4 + i * 1.5, who, body))}
      <Band k={ramp(t, BAND_AT, BAND_AT + 0.4)} big="PENGANJURAN DISIASAT" small="Polis siasat penganjuran acara itu." />
    </div>
  );
};

const OPEN_VIEW = {lat: 2.44, lon: 102.42, alt: 420, tilt: 8, head: 0}; // Melaka sits lower-left, its emblem clear of the series tag
export const gig: Story = {
  motion: 'grammar',
  look: 'v2',
  label: {series: 'RADAR', topic: 'Jenayah'},
  coverCard: {
    layout: 'A',
    kicker: 'POLIS MELAKA TENGAH, 25 OKT',
    big: [{w: 'MAUT SELEPAS GIG,'}, {w: 'KINI KES BUNUH', s: 'a'}],
    sub: 'Gig di Kampung Jawa tiada permit, 10 ditahan',
    hero: {kind: 'image', src: 'radar/gig_cover.png', w: 1080, top: 120},
  },
  dur: DUR,
  date: '25//OKT//2026',
  tag: 'TERKINI',
  headSize: 76,
  head: [
    [{w: 'Gig tanpa permit', s: 'b'}],
    [{w: 'di Melaka, kini', s: 'b'}],
    [{w: 'kes bunuh', s: 'a'}],
  ],
  brief: 'Penghantar barang 21 tahun meninggal empat hari selepas cedera. 10 ditahan.',
  pill: 'Polis Melaka Tengah',
  sources: [
    'sinarharian.com.my/article/801836',
    'bharian.com.my/berita/kes/2026/10/1684394',
    'hmetro.com.my/mutakhir/2026/10/1427547',
    'malaysiakini.com/news/887808',
    'freemalaysiatoday.com/category/bahasa/tempatan/2026/10/25/kematian-penghantar-barang-ketika-acara-gig-diklasifikasi-kes-bunuh',
  ],
  barcode: ['PAKSI\\RADAR', '25.10.2026', 'KAMPUNG JAWA'],
  patches: [
    WORLD,
    {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'},
    {tex: 'melaka.jpg', box: [101.95, 1.95, 102.65, 2.6], height: 'melaka_h.png', reliefKm: 2, maskA: 'melaka_state.png', maskB: 'melaka_tengah.png'},
  ],
  cam: [
    {t: 0, ...OPEN_VIEW},
    {t: 1.5, ...OPEN_VIEW}, // hold while the Melaka emblem shows, then dive (9x lower in 2.5 s)
    {t: 4.0, ...VIEW},
    {t: DUR, ...VIEW, alt: 52},
  ],
  fillAlt: [30, 3000],
  hl: {
    'melaka_state.png': (t) => 0.35 * span(t, 0.2, CITY[0] + 0.4, 0.4) + 0.3 * span(t, CARD_END, DUR, 0.4),
    'melaka_tengah.png': (t) => 0.5 * span(t, 1.6, CITY[0] + 0.4, 0.4),
  },
  seals: [{place: 'Melaka', from: 0.2, to: 1.5, style: 'fill'}],
  badges: [],
  pins: [{lat: KAMPUNG_JAWA[0], lon: KAMPUNG_JAWA[1], from: 1.8, to: CITY[0] + 0.2, label: 'Kampung Jawa', sub: 'MELAKA TENGAH', tone: 'amber', side: 'right', icon: emblem('Melaka').file}],
  overlay: GigOverlay,
  hits: [SLAM],
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: POLIS MELAKA TENGAH (25 OKT) VIA SINAR HARIAN, BERITA HARIAN, HARIAN METRO, FMT, MALAYSIAKINI. PENGENDALI PREMIS: MALAYSIAKINI', Body: GigCard},
  cues: [
    {at: 0.4, sfx: 'whoosh', vol: 0.3},
    {at: 1.8, sfx: 'ping', vol: 0.35},
    {at: CITY[0], sfx: 'whoosh', vol: 0.4},
    {at: CITY[0] + 0.5, sfx: 'type', vol: 0.3},
    {at: TRIP[0], sfx: 'decode', vol: 0.28},
    {at: TRIP[1], sfx: 'ping', vol: 0.32},
    ...DAYS.map((_, i) => ({at: DAYS_AT + i * DAY_STEP, sfx: 'blip', vol: 0.26})),
    {at: CASE[0], sfx: 'tear', vol: 0.4},
    {at: STRIKE, sfx: 'whoosh', vol: 0.3},
    {at: SLAM, sfx: 'impact', vol: 0.55},
    {at: HELD_AT, sfx: 'type', vol: 0.3},
    ...cardCues(CARD, CARD_END).map((c) => (c.sfx === 'impact' ? {...c, at: CARD + BAND_AT} : c)),
    {at: ASK[0] + 0.2, sfx: 'type', vol: 0.3},
  ],
};

export const RadarGig = makeRadar(gig);

/** Cover hero: the 3D city pulled back with the Kampung Jawa ring, the line and the hospital lit, canvas only. */
export const GigCoverStill: React.FC = () => (
  <div style={{position: 'absolute', inset: 0, background: C.bg}}>
    <GigCanvas t={2} pose={gigPose(0.62, 0.3)} ring={1} trip={1} hosp={1} />
  </div>
);
