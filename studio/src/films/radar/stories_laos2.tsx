import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {AMBER, EmblemChip, MONO, PAPER, PLANE_D, clamp01, decode, ramp, span} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {Head, Rule, WORLD, light} from './card';
import {Arc3D, LL, Stamp} from './fxBold';
import {CarTop} from './fxStreet';

// v2 of the Laos jet RADAR (user: "double check, bold? don't limit yourself"). Facts: research/radar_laos_jet_facts.md.
// Bukit Aman (NCID, Datuk Hussein Omar Khan) only. v1 errors fixed: the US$49,500 booking was for Laos to Manila (FMT 9 Okt),
// the booker and the 54-year-old charterer are not merged, clock times are Laos time, illustrations are labelled.
// Added: the Malaysia-linked jet firm (office in Malaysia, 2 jets at Subang, 2 Malaysian and 2 Singaporean owners, police probing
// "involved or used", Malaysiakini and FMT 9 Okt), the 13 detained by role (Bukit Aman 13 Okt), and a recon view of Luang Prabang
// airport on real Sentinel-2 imagery (2016, CC BY 4.0) where the jet lands, two vehicles arrive and the bags go aboard.

const SZB: LL = [3.1306, 101.549];
const LPQ: LL = [19.8973, 102.1609];
const MNL: LL = [14.5086, 121.0198];
const D = 0.8; // extra hold on Subang so the cargo chip reads before the camera leaves
const DUR = 45;
const FLY: [number, number] = [3.6 + D, 6.2 + D];
const R = {in: 8.0 + D, out: [14.6 + D, 15.0 + D] as [number, number], clock1: 8.4 + D, clock2: 10.8 + D, land: [8.4 + D, 9.8 + D] as [number, number], taxi: [9.8 + D, 10.6 + D] as [number, number], cars: [10.8 + D, 11.8 + D] as [number, number], bags: [11.9 + D, 13.3 + D] as [number, number], lit: 13.3 + D, stamp: 13.8 + D};
const ARC = {draw: 15.6 + D, cut: 17.0 + D};
const ROSTER: [number, number] = [17.6 + D, 22.8 + D];
const CARD: [number, number] = [23.0 + D, 34.0 + D];
const FIRM: [number, number] = [34.2 + D, 41.2 + D];
const BAGS = 23;
const DRUG_BAGS = 21;

type P = {x: number; y: number};
const lerpP = (a: P, b: P, k: number): P => ({x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k});
/** Point and heading (screen degrees, 0 = up) at fraction s of a pixel polyline. */
const alongPx = (pts: P[], s: number): {at: P; head: number} => {
  const segs = pts.slice(1).map((p, i) => Math.hypot(p.x - pts[i].x, p.y - pts[i].y));
  const total = segs.reduce((a, b) => a + b, 0);
  let d = clamp01(s) * total;
  for (let i = 0; i < segs.length; i++) {
    if (d <= segs[i] || i === segs.length - 1) {
      const a = pts[i];
      const b = pts[i + 1];
      return {at: lerpP(a, b, segs[i] ? Math.min(1, d / segs[i]) : 0), head: (Math.atan2(b.x - a.x, -(b.y - a.y)) * 180) / Math.PI};
    }
    d -= segs[i];
  }
  return {at: pts[pts.length - 1], head: 0};
};
const easeOut = (x: number) => 1 - (1 - x) ** 3;
const easeInOut = (x: number) => 0.5 - 0.5 * Math.cos(Math.PI * clamp01(x));

const Suitcase: React.FC<{lit: boolean; size?: number}> = ({lit, size = 54}) => (
  <svg width={size} height={size * 0.85} viewBox="0 0 54 46">
    <path d="M19 8 V4 H35 V8" fill="none" stroke={lit ? AMBER : '#BDBCB6'} strokeWidth={3.5} />
    <rect x={2} y={8} width={50} height={36} rx={6} fill={lit ? AMBER : '#2A2A28'} stroke={lit ? '#050505' : '#BDBCB6'} strokeWidth={2.5} />
    <line x1={15} y1={8} x2={15} y2={44} stroke={lit ? '#050505' : '#5E5D58'} strokeWidth={2.5} />
    <line x1={39} y1={8} x2={39} y2={44} stroke={lit ? '#050505' : '#5E5D58'} strokeWidth={2.5} />
  </svg>
);

// ---------- Subang: cargo chip at take-off ----------
const SubangChip: React.FC<OverlayProps> = ({t, proj, cover}) => {
  const sz = proj(...SZB);
  const k = (1 - cover) * span(t, 2.6, 5.4, 0.3);
  if (k <= 0 || !sz.visible) return null;
  return (
    <div style={{position: 'absolute', right: 1080 - (sz.x - 46), top: sz.y - 40, opacity: k, fontFamily: MONO, whiteSpace: 'nowrap', display: 'flex', flexDirection: 'column', alignItems: 'flex-end'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 10, background: 'rgba(5,5,5,0.86)', border: `2px solid ${AMBER}`, padding: '6px 14px'}}>
        <div style={{fontSize: 18, letterSpacing: 2, color: '#BDBCB6'}}>KARGO</div>
        <div style={{fontSize: 40, fontWeight: 800, color: AMBER, lineHeight: 1}}>0</div>
        <div style={{fontSize: 22, fontWeight: 800, color: C.ink}}>BEG</div>
      </div>
      <div style={{fontSize: 18, color: C.ink, background: 'rgba(5,5,5,0.7)', padding: '3px 10px', marginTop: 6}}>TANPA KARGO, KATA BUKIT AMAN</div>
    </div>
  );
};

// ---------- the recon view: Luang Prabang airport on Sentinel-2 (image px of lpq_recon.jpg, 1000 x 700) ----------
const PLATE = {x: 110, y: 330, w: 860, s: 0.86};
const LAND: P[] = [{x: -90, y: 712}, {x: 150, y: 589}, {x: 420, y: 378}];
const TAXI: P[] = [{x: 420, y: 378}, {x: 470, y: 428}, {x: 530, y: 446}];
const CAR1: P[] = [{x: 395, y: 712}, {x: 420, y: 590}, {x: 470, y: 505}];
const CAR2: P[] = [{x: 455, y: 712}, {x: 500, y: 600}, {x: 585, y: 505}];

const Clock2: React.FC<{k: number; time: string; text: string; y: number; frame: number; seed: number}> = ({k, time, text, y, frame, seed}) =>
  k > 0 ? (
    <div style={{position: 'absolute', left: 24, top: y, display: 'flex', alignItems: 'center', gap: 10, opacity: k, transform: `translateX(${(1 - k) * -30}px)`, fontFamily: MONO, whiteSpace: 'nowrap'}}>
      <div style={{background: AMBER, color: C.bg, fontWeight: 800, fontSize: 28, padding: '3px 12px'}}>{time}</div>
      <div style={{fontSize: 24, fontWeight: 700, color: C.ink, background: 'rgba(5,5,5,0.85)', padding: '4px 12px'}}>{decode(text, k, frame, seed)}</div>
    </div>
  ) : null;

const Recon: React.FC<OverlayProps> = ({t, frame, cover}) => {
  const k = (1 - cover) * ramp(t, R.in, R.in + 0.5) * (1 - ramp(t, R.out[0], R.out[1]));
  if (k <= 0.01) return null;
  const inK = easeOut(ramp(t, R.in, R.in + 0.6));
  // plane: lands and rolls out, then taxis to the stand
  const landS = ramp(t, R.land[0], R.land[1]);
  const plane = t < R.taxi[0] ? alongPx(LAND, 1 - (1 - landS) ** 2.2) : alongPx(TAXI, easeInOut(ramp(t, R.taxi[0], R.taxi[1])));
  const planeK = ramp(t, R.land[0], R.land[0] + 0.3);
  const c1 = alongPx(CAR1, easeInOut(ramp(t, R.cars[0], R.cars[1])));
  const c2 = alongPx(CAR2, easeInOut(ramp(t, R.cars[0] + 0.15, R.cars[1] + 0.15)));
  const carK = ramp(t, R.cars[0], R.cars[0] + 0.25);
  const loaded = Math.floor(clamp01((t - R.bags[0]) / (R.bags[1] - R.bags[0])) * BAGS + 0.0001);
  const lit = ramp(t, R.lit, R.lit + 0.5);
  const scan = ((t - R.in) * 0.55) % 1;
  return (
    <div style={{position: 'absolute', left: PLATE.x, top: PLATE.y, width: 1000 * PLATE.s, height: 700 * PLATE.s, perspective: 1800, opacity: k}}>
      <div style={{position: 'absolute', inset: 0, transform: `rotateX(${14 + 10 * (1 - inK)}deg) scale(${0.82 + 0.18 * inK})`, transformOrigin: '50% 60%'}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: 1000, height: 700, transform: `scale(${PLATE.s})`, transformOrigin: '0 0', overflow: 'hidden', border: `3px solid ${AMBER}`, boxShadow: '0 0 80px rgba(255,176,0,0.25), 0 30px 80px rgba(0,0,0,0.7)', background: '#050505'}}>
          <Img src={staticFile('radar/lpq_recon.jpg')} style={{position: 'absolute', inset: 0, width: 1000, height: 700, filter: 'grayscale(1) contrast(1.2) brightness(0.8)'}} />
          <div style={{position: 'absolute', inset: 0, background: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.18) 0 2px, transparent 2px 5px)'}} />
          <div style={{position: 'absolute', left: 0, right: 0, top: `${scan * 100}%`, height: 3, background: AMBER, opacity: 0.35, boxShadow: `0 0 24px ${AMBER}`}} />
          {/* runway callout */}
          <div style={{position: 'absolute', left: 640, top: 150, transform: 'rotate(-38deg)', fontFamily: MONO, fontSize: 20, letterSpacing: 4, color: '#FFF6DA', opacity: 0.7}}>LANDASAN</div>
          {/* vehicles and their headlights */}
          <CarTop at={c1.at} head={c1.head} k={carK} size={56} lights={1 - ramp(t, R.cars[1], R.cars[1] + 0.4)} />
          <CarTop at={c2.at} head={c2.head} k={carK} size={56} lights={1 - ramp(t, R.cars[1] + 0.15, R.cars[1] + 0.55)} />
          {/* bags hop from the vehicles into the jet */}
          {Array.from({length: BAGS}, (_, i) => {
            const a0 = R.bags[0] + (i / BAGS) * (R.bags[1] - R.bags[0]);
            const h = ramp(t, a0, a0 + 0.35);
            if (h <= 0 || h >= 1) return null;
            const from = i % 2 ? CAR2[2] : CAR1[2];
            const p = lerpP(from, TAXI[2], h);
            return (
              <div key={i} style={{position: 'absolute', left: p.x - 15, top: p.y - 13 - Math.sin(Math.PI * h) * 40}}>
                <Suitcase lit={i < DRUG_BAGS && lit > 0} size={30} />
              </div>
            );
          })}
          {/* the jet (not to scale) */}
          {planeK > 0 ? (
            <div style={{position: 'absolute', left: plane.at.x - 30, top: plane.at.y - 30, width: 60, height: 60, transform: `rotate(${plane.head}deg)`, opacity: planeK, filter: 'drop-shadow(0 8px 10px rgba(0,0,0,0.9))'}}>
              <svg width={60} height={60} viewBox="0 0 64 64">
                <path d={PLANE_D} fill="#FFF6DA" stroke="#050505" strokeWidth={2} />
              </svg>
            </div>
          ) : null}
          {planeK > 0 && t > R.taxi[1] ? (
            <div style={{position: 'absolute', left: TAXI[2].x - 46, top: TAXI[2].y - 46, width: 92, height: 92, borderRadius: '50%', border: `3px solid ${AMBER}`, opacity: 0.5 + 0.5 * Math.sin(t * 6)}} />
          ) : null}
          <div style={{position: 'absolute', left: 560, top: 360}}>
            <Stamp text="DIMUAT DI SINI" k={ramp(t, R.stamp, R.stamp + 0.25)} size={34} rot={-8} />
          </div>
          <Clock2 k={ramp(t, R.clock1, R.clock1 + 0.4)} time="11:30 PG" text="JET TIBA DARI SUBANG" y={24} frame={frame} seed={11} />
          <Clock2 k={ramp(t, R.clock2, R.clock2 + 0.4)} time="1:30 PTG" text="2 KENDERAAN TIBA" y={82} frame={frame} seed={13} />
          <div style={{position: 'absolute', left: 24, top: 140, fontFamily: MONO, fontSize: 18, letterSpacing: 2, color: '#BDBCB6', background: 'rgba(5,5,5,0.7)', padding: '2px 8px', opacity: ramp(t, R.clock1, R.clock1 + 0.4)}}>WAKTU LAOS</div>
          {/* bag counter */}
          <div style={{position: 'absolute', right: 22, bottom: 64, textAlign: 'right', fontFamily: MONO, opacity: ramp(t, R.bags[0] - 0.3, R.bags[0])}}>
            <div style={{display: 'inline-block', background: 'rgba(5,5,5,0.88)', border: `2px solid ${lit > 0 ? AMBER : '#5E5D58'}`, padding: '6px 14px'}}>
              <span style={{fontSize: 20, letterSpacing: 2, color: '#BDBCB6'}}>BEG DIMUAT </span>
              <span style={{fontSize: 40, fontWeight: 800, color: C.ink}}>{loaded}</span>
            </div>
            <div style={{marginTop: 8, opacity: lit}}>
              <span style={{background: AMBER, color: C.bg, fontWeight: 800, fontSize: 30, padding: '2px 12px'}}>21 BEG: 521 KG SYABU</span>
            </div>
          </div>
          {/* honesty strip */}
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, padding: '8px 22px', background: 'rgba(5,5,5,0.86)', display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 16, letterSpacing: 1}}>
            <span style={{color: C.ink}}>LAPANGAN TERBANG LUANG PRABANG, LAOS</span>
            <span style={{color: '#9C9B95'}}>SENTINEL-2 2016. PESAWAT, KENDERAAN, BEG: ILUSTRASI</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// ---------- Laos to Manila, cut ----------
const Route: React.FC<OverlayProps> = ({t, frame, proj, cover}) => {
  const k = (1 - cover) * span(t, ARC.draw - 0.1, ROSTER[0] + 0.3, 0.3);
  if (k <= 0.01) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Arc3D proj={proj} a={LPQ} b={MNL} hKm={700} draw={ramp(t, ARC.draw, ARC.draw + 1.0)} ride={t < ARC.cut + 0.3 ? 0.03 + 0.5 * ramp(t, ARC.draw + 0.2, ARC.cut) : undefined} rideK={1 - ramp(t, ARC.cut, ARC.cut + 0.25)} cut={ramp(t, ARC.cut, ARC.cut + 0.3)} t={t} frame={frame} stamp="DIRAMPAS" stampAt={0.32} />
    </div>
  );
};

// ---------- the 13 detained, by role (Bukit Aman, 13 Okt) ----------
const Person: React.FC<{lit: boolean}> = ({lit}) => (
  <svg width={34} height={44} viewBox="0 0 34 44">
    <circle cx={17} cy={10} r={8} fill={lit ? AMBER : C.ink} />
    <path d="M3 44 C3 28 9 22 17 22 C25 22 31 28 31 44 Z" fill={lit ? AMBER : C.ink} />
  </svg>
);
const GROUPS: [number, string][] = [
  [2, 'Juruterbang dan pembantu juruterbang'],
  [1, 'Pelancong asing'],
  [3, 'Pekerja swasta'],
  [7, 'Kakitangan lapangan terbang'],
];

const Roster: React.FC<OverlayProps> = ({t, frame, cover}) => {
  const k = (1 - cover) * span(t, ROSTER[0], ROSTER[1], 0.35);
  if (k <= 0.01) return null;
  let n = 0;
  return (
    <div style={{position: 'absolute', left: 90, width: 900, top: 360, opacity: k, transform: `translateY(${(1 - ramp(t, ROSTER[0], ROSTER[0] + 0.4)) * 30}px)`, background: 'linear-gradient(160deg, rgba(34,28,16,0.92), rgba(8,8,8,0.95))', border: '1px solid rgba(255,176,0,0.4)', padding: '24px 30px', fontFamily: MONO, boxShadow: '0 30px 80px rgba(0,0,0,0.7)'}}>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 20}}>
        <div style={{fontSize: 110, fontWeight: 800, color: AMBER, lineHeight: 0.9, letterSpacing: -4}}>13</div>
        <div style={{fontSize: 40, fontWeight: 800, color: C.ink}}>{decode('DITAHAN DI LAOS', ramp(t, ROSTER[0] + 0.1, ROSTER[0] + 0.6), frame, 31)}</div>
      </div>
      {GROUPS.map(([count, label], gi) => {
        const gk = ramp(t, ROSTER[0] + 0.5 + gi * 0.4, ROSTER[0] + 0.8 + gi * 0.4);
        const start = n;
        n += count;
        return (
          <div key={label} style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 14, opacity: gk}}>
            <div style={{width: 46, fontSize: 40, fontWeight: 800, color: C.ink, textAlign: 'right'}}>{count}</div>
            <div style={{display: 'flex', gap: 6, width: 300}}>
              {Array.from({length: count}, (_, i) => (
                <Person key={i} lit={false} />
              )).map((p, i) => <div key={start + i}>{p}</div>)}
            </div>
            <div style={{fontSize: 24, fontWeight: 700, color: '#D9D8D2'}}>{label}</div>
          </div>
        );
      })}
      <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 20, opacity: ramp(t, ROSTER[0] + 2.2, ROSTER[0] + 2.6)}}>
        <EmblemChip src="flag_malaysia_pd.svg" size={56} k={1} />
        <div style={{background: AMBER, color: C.bg, fontWeight: 800, fontSize: 26, padding: '4px 12px'}}>TERMASUK SEORANG RAKYAT MALAYSIA</div>
      </div>
      <div style={{fontSize: 16, letterSpacing: 1.5, color: '#9C9B95', marginTop: 12}}>PECAHAN: BUKIT AMAN, 13 OKT</div>
    </div>
  );
};

// ---------- the Malaysia-linked jet firm, back at Subang (Bukit Aman via FMT and Malaysiakini, 9 Okt) ----------
const JetIcon: React.FC = () => (
  <svg width={64} height={64} viewBox="0 0 64 64" style={{transform: 'rotate(90deg)'}}>
    <path d={PLANE_D} fill={C.ink} />
  </svg>
);
const Owner: React.FC<{flag: string; k: number}> = ({flag, k}) => (
  <div style={{position: 'relative', opacity: k, transform: `translateY(${(1 - k) * 16}px)`}}>
    <Person lit={false} />
    <div style={{position: 'absolute', left: 18, top: 26}}>
      <EmblemChip src={flag} size={30} k={1} />
    </div>
  </div>
);

const Firm: React.FC<OverlayProps> = ({t, frame, cover}) => {
  const k = (1 - cover) * span(t, FIRM[0], FIRM[1], 0.35);
  if (k <= 0.01) return null;
  const r = (i: number) => ramp(t, FIRM[0] + 0.4 + i * 0.6, FIRM[0] + 0.7 + i * 0.6);
  const q = ramp(t, FIRM[0] + 2.4, FIRM[0] + 2.8);
  return (
    <div style={{position: 'absolute', left: 90, width: 900, top: 360, opacity: k, transform: `translateY(${(1 - ramp(t, FIRM[0], FIRM[0] + 0.4)) * 30}px)`, background: 'linear-gradient(160deg, rgba(34,28,16,0.92), rgba(8,8,8,0.95))', border: '1px solid rgba(255,176,0,0.4)', padding: '24px 30px', fontFamily: MONO, boxShadow: '0 30px 80px rgba(0,0,0,0.7)'}}>
      <div style={{fontSize: 20, letterSpacing: 2, color: '#BDBCB6'}}>SYARIKAT PEMILIK JET, KATA BUKIT AMAN</div>
      <div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 16, opacity: r(0)}}>
        <div style={{display: 'flex', gap: 4}}>
          <JetIcon />
          <JetIcon />
        </div>
        <div>
          <div style={{fontSize: 36, fontWeight: 800, color: C.ink}}>2 jet di Subang</div>
          <div style={{fontSize: 22, color: '#BDBCB6'}}>pejabat di Malaysia, 2 entiti berdaftar di Kemboja</div>
        </div>
      </div>
      <div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 18, opacity: r(1)}}>
        <div style={{display: 'flex', gap: 10, width: 200}}>
          {['flag_malaysia_pd.svg', 'flag_malaysia_pd.svg', 'flag_singapore_pd.svg', 'flag_singapore_pd.svg'].map((f, i) => (
            <Owner key={i} flag={f} k={ramp(t, FIRM[0] + 1.0 + i * 0.12, FIRM[0] + 1.3 + i * 0.12)} />
          ))}
        </div>
        <div>
          <div style={{fontSize: 36, fontWeight: 800, color: C.ink}}>4 pemilik</div>
          <div style={{fontSize: 22, color: '#BDBCB6'}}>2 juruterbang Malaysia, 2 warga Singapura</div>
        </div>
      </div>
      <div style={{marginTop: 24, background: AMBER, color: C.bg, padding: '12px 18px', opacity: q, transform: `scale(${0.94 + 0.06 * q})`, transformOrigin: '0 50%'}}>
        <div style={{fontSize: 20, letterSpacing: 2, fontWeight: 700}}>POLIS MASIH SIASAT</div>
        <div style={{fontSize: 44, fontWeight: 800, lineHeight: 1.1}}>{decode('Terlibat, atau diperalat?', q, frame, 51)}</div>
      </div>
      <div style={{fontSize: 16, letterSpacing: 1.5, color: '#9C9B95', marginTop: 12}}>BUKIT AMAN VIA FMT DAN MALAYSIAKINI, 9 OKT</div>
    </div>
  );
};

const Layers: React.FC<OverlayProps> = (o) => (
  <>
    <SubangChip {...o} />
    <Route {...o} />
    <Roster {...o} />
    <Firm {...o} />
  </>
);

// ---------- the card: case-file timeline ----------
const ROWS: [string, string][] = [
  ['23 SEP', 'Jet ditempah warga Filipina, US$49,500, untuk terbang Laos ke Manila'],
  ['1 OKT', 'Jet dari Subang tanpa kargo. Syabu dimuat di Laos, dirampas'],
  ['7 OKT', '4 ditahan di Subang, kemudian dibebaskan'],
  ['13 OKT', 'Penyewa (lelaki Filipina, 54) dan penyelaras (wanita Filipina, 51) dikenal pasti'],
];
const CC = {rows: [0.5, 1.9, 3.3, 4.6], band: 7.0};

const CaseCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const band = ramp(t, CC.band, CC.band + 0.35);
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="FAIL KES" tag="BUKIT AMAN" t={t} frame={frame} />
      <Rule />
      <div style={{position: 'absolute', left: 88, top: 200, bottom: 230, width: 4, background: PAPER.line}} />
      {ROWS.map(([d, text], i) => {
        const k = ramp(t, CC.rows[i], CC.rows[i] + 0.4);
        return (
          <div key={d} style={{position: 'absolute', left: 64, right: 64, top: 196 + i * 150, display: 'flex', gap: 22, opacity: k, transform: `translateX(${(1 - k) * 30}px)`}}>
            <div style={{width: 52, flexShrink: 0, display: 'flex', justifyContent: 'center', paddingTop: 10}}>
              <div style={{width: 22, height: 22, borderRadius: 11, background: i === 1 ? AMBER : PAPER.ink, border: `4px solid ${PAPER.ink}`}} />
            </div>
            <div>
              <div style={{display: 'inline-block', background: PAPER.ink, color: AMBER, fontWeight: 800, fontSize: 24, padding: '2px 10px', letterSpacing: 1}}>{d}</div>
              <div style={{fontSize: 27, fontWeight: 700, lineHeight: 1.25, marginTop: 8, width: 760}}>{text}</div>
            </div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 0, right: 0, top: 840, height: 200, background: PAPER.ink, padding: '34px 64px', boxSizing: 'border-box', clipPath: `inset(0 ${(1 - band) * 100}% 0 0)`}}>
        <div style={{fontSize: 60, fontWeight: 800, color: AMBER, letterSpacing: -1, lineHeight: 1}}>BUKAN DARI MALAYSIA</div>
        <div style={{fontSize: 24, color: C.ink, marginTop: 14}}>Kata Bukit Aman. Syabu itu untuk pasaran Manila.</div>
      </div>
    </div>
  );
};

const laos2: Story = {
  dur: DUR,
  date: '15//OKT//2026',
  tag: 'SEMAK FAKTA',
  headSize: 60,
  head: [
    [{w: '521 KG SYABU', s: 'a'}, {w: 'DI LAOS'}],
    [{w: 'BUKIT AMAN:', s: 'b'}],
    [{w: 'BUKAN DARI MALAYSIA', s: 'a'}],
  ],
  brief: 'Jet sewa dari Subang tiba di Luang Prabang, Laos, tanpa kargo pada 1 Okt. Menurut Bukit Aman, 521 kg syabu dimuat di Laos untuk Manila. Polis masih siasat syarikat jet itu, yang ada pejabat di Malaysia.',
  pill: 'Bukit Aman via Bernama, The Star, FMT',
  sources: [
    'bernama.com/en/crime_courts/news.php?id=2616369',
    'freemalaysiatoday.com/category/nation/2026/10/09/private-jet-booking-made-by-filipino-national-cops-say-on-laos-drug-seizure',
    'malaymail.com/news/malaysia/2026/10/14/malaysian-police-trace-syndicate-behind-521kg-syabu-seizure-in-laos-on-jet-from-subang/239004',
  ],
  barcode: ['PAKSI\\RADAR', '15.10.2026', 'SZB LPQ MNL'],
  patches: [
    WORLD,
    {tex: 'indo.jpg', box: [95, 0, 125, 23], maskA: 'indo_my.png', maskB: 'indo_la.png'},
    {tex: 'lpq.jpg', box: [101.5, 19.4, 102.9, 20.4], height: 'lpq_h.png', reliefKm: 6, maskB: 'lpq_la.png'},
  ],
  cam: [
    {t: 0, lat: 8, lon: 110, alt: 26000},
    {t: 2.4, lat: 3.4, lon: 101.6, alt: 1600, tilt: 22},
    {t: FLY[0], lat: 3.7, lon: 101.6, alt: 1700, tilt: 20},
    {t: 5.0 + D, lat: 11.8, lon: 101.9, alt: 4300, tilt: 8},
    {t: 6.0 + D, lat: 12.6, lon: 101.95, alt: 4300, tilt: 8},
    {t: 8.4 + D, lat: 19.93, lon: 102.16, alt: 170, tilt: 42, head: -10},
    {t: 14.8 + D, lat: 19.93, lon: 102.16, alt: 160, tilt: 44, head: 6},
    {t: 17.2 + D, lat: 15.8, lon: 111.6, alt: 9000, tilt: 6},
    {t: ROSTER[1], lat: 15.8, lon: 111.6, alt: 9000, tilt: 6},
    {t: CARD[1], lat: 3.0, lon: 101.55, alt: 900, tilt: 30},
    {t: FIRM[1], lat: 3.05, lon: 101.55, alt: 950, tilt: 30, head: 6},
    {t: DUR, lat: 8, lon: 110, alt: 26000},
  ],
  fillAlt: [1500, 9000],
  hl: {
    'indo_my.png': (t) => Math.max(light(1.0, 7.0 + D)(t), light(CARD[1] - 0.6, DUR - 1.4)(t)),
    'indo_la.png': light(5.8 + D, CARD[0]),
    'lpq_la.png': (t) => light(5.8 + D, CARD[0])(t) * ramp(t, 14.4 + D, 15.4 + D),
  },
  badges: [],
  pins: [
    {lat: SZB[0], lon: SZB[1], from: 2.4, to: FLY[0] + 0.4, label: 'SUBANG', sub: 'SELANGOR', side: 'right', icon: 'flag_malaysia_pd.svg'},
    {lat: LPQ[0], lon: LPQ[1], from: 6.2 + D, to: R.in + 0.3, label: 'LUANG PRABANG', sub: 'LAOS', side: 'left', icon: 'emblem_laos_pd.svg'},
    {lat: MNL[0], lon: MNL[1], from: 17.3 + D, to: ROSTER[0] + 0.2, label: 'MANILA', sub: 'SASARAN, FILIPINA', side: 'left', icon: 'emblem_philippines_pd.svg'},
  ],
  flights: [{path: [SZB, [8.5, 101.6], [14, 101.9], LPQ], from: FLY[0], to: FLY[1], tag: 'N73GP, 1 OKT', tagAt: 4.3 + D, note: 'LALUAN ILUSTRASI', hero: true, hold: 0.4}],
  hits: [R.stamp, ARC.cut, FIRM[0] + 2.4],
  overlay: Layers,
  top: Recon,
  card: {from: CARD[0], to: CARD[1], credit: 'SUMBER: BUKIT AMAN VIA FMT, MALAYSIAKINI, MALAY MAIL', Body: CaseCard},
  cues: [
    {at: 2.4, sfx: 'whoosh', vol: 0.4},
    {at: 2.7, sfx: 'blip', vol: 0.35},
    {at: FLY[0], sfx: 'flyby', vol: 0.5},
    {at: 6.0 + D, sfx: 'whoosh', vol: 0.4},
    {at: R.in, sfx: 'decode', vol: 0.35},
    {at: R.clock1, sfx: 'ping', vol: 0.4},
    {at: R.land[0] + 0.3, sfx: 'flyby', vol: 0.45},
    {at: R.clock2, sfx: 'ping', vol: 0.35},
    {at: R.bags[0], sfx: 'type', vol: 0.35},
    ...[0, 6, 12, 18].map((i) => ({at: R.bags[0] + (i / BAGS) * (R.bags[1] - R.bags[0]) + 0.3, sfx: 'blip', vol: 0.22})),
    {at: R.lit, sfx: 'blip', vol: 0.4},
    {at: R.stamp, sfx: 'impact', vol: 0.7},
    {at: ARC.draw, sfx: 'flyby', vol: 0.35},
    {at: ARC.cut, sfx: 'impact', vol: 0.65},
    {at: ROSTER[0], sfx: 'decode', vol: 0.3},
    ...GROUPS.map((_, i) => ({at: ROSTER[0] + 0.5 + i * 0.4, sfx: 'blip', vol: 0.25})),
    {at: CARD[0] - 0.05, sfx: 'tear', vol: 0.55},
    ...CC.rows.map((r) => ({at: CARD[0] + r, sfx: 'type', vol: 0.3})),
    {at: CARD[0] + CC.band, sfx: 'impact', vol: 0.5},
    {at: CARD[1] - 0.15, sfx: 'tear', vol: 0.4},
    {at: FIRM[0], sfx: 'ping', vol: 0.4},
    {at: FIRM[0] + 2.4, sfx: 'impact', vol: 0.6},
    {at: FIRM[1] + 0.2, sfx: 'whoosh', vol: 0.35},
  ],
};

// No-music version (user adds a sound in-app).
export const RadarLaosJetV2 = makeRadar(laos2);
