import React, {useMemo} from 'react';
import {Img, staticFile} from 'remotion';
import {CanvasTexture} from 'three';
import {C} from '../../lib/theme';
import {AMBER, EmblemChip, MONO, PAPER, PLANE_D, clamp01, decode, ramp} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {Band, Head, Rule, SEASIA, WORLD, light} from './card';
import {Arc3D, DayStrip, LL, LogoChip, Stamp} from './fxBold';
import {KM, R, ll} from './globe';

// Facts: research/radar_firefly_facts.md (claim table, checked 14 Okt 2026 ~22:50).
// Firefly extends its Subang to Seletar cancellations to 16 Okt (Bernama 22:28; Straits Times, Firefly notice): 6 out and 6 back
// a day, 24 more flights on 15 and 16 Okt; passengers moved to MAS KL to Singapore if seats allow, or a full refund in 30 working days.
// Singapore's 24-hour PSI from the NEA feed (data.gov.sg), 10 pm: west 204, the 2026 high.
// New devices: a fan of six shuttle routes cut in a cascade on the drop, a PSI dial with NEA bands, zone readings on the map,
// and a boarding pass that is stamped, torn off and swapped for the MAS one. Arcs, planes, haze and passes are illustrations.
// Music: user-supplied "ice - slowed", 107.67 BPM; the drop (106.98 s in the file) lands on the first cut at 5.0 s.

const SZB: LL = [3.1306, 101.549];
const XSP: LL = [1.4169, 103.8678];
const BEAT = 60 / 107.67;
const DROP = 5.0;
const beat = (k: number) => DROP + k * BEAT;
const CUTS = Array.from({length: 6}, (_, i) => DROP + (i * BEAT) / 2);
const DIVE: [number, number] = [6.9, 9.4];
const HIT = beat(9); // 10.02: the needle lands on 204
const CARD: [number, number] = [beat(14), beat(27)]; // 12.80 to 20.05
const BADGE_AT = beat(28); // 20.60
const DUR = 26;

// NEA 24-hour PSI, 14 Okt 2026 10 pm, at the feed's own label points (data.gov.sg real-time PSI).
const PSI = 204;
const ZONES = [
  {name: 'BARAT', v: 204, lat: 1.35735, lon: 103.7, at: HIT},
  {name: 'TENGAH', v: 184, lat: 1.35735, lon: 103.82, at: HIT + BEAT / 2},
  {name: 'TIMUR', v: 174, lat: 1.35735, lon: 103.94, at: HIT + BEAT},
  {name: 'SELATAN', v: 161, lat: 1.29587, lon: 103.82, at: HIT + (3 * BEAT) / 2},
  {name: 'UTARA', v: 127, lat: 1.41803, lon: 103.82, at: HIT + 2 * BEAT},
];

// ---------- six shuttles a day, cut one by one on the drop ----------
const Routes: React.FC<OverlayProps> = ({t, frame, proj, cover}) => {
  const vis = (1 - cover) * (1 - ramp(t, DIVE[0] + 0.5, DIVE[0] + 1.3));
  if (vis <= 0.01) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: vis}}>
      {CUTS.map((at, i) => {
        const back = i % 2 === 1;
        const top = i === 5;
        return (
          <Arc3D
            key={i}
            proj={proj}
            a={back ? XSP : SZB}
            b={back ? SZB : XSP}
            hKm={30 + i * 21}
            draw={ramp(t, 2.6 + i * 0.12, 3.7 + i * 0.12)}
            ride={t < at + 0.3 ? 0.04 + 0.9 * ramp(t, 2.9 + i * 0.15, at + 1.4) : undefined}
            rideK={1 - ramp(t, at, at + 0.25)}
            cut={ramp(t, at, at + 0.3)}
            t={t}
            frame={frame}
            thin={!top}
            stamp={top ? 'BATAL' : ''}
          />
        );
      })}
      <EndTag at={proj(...SZB)} k={ramp(t, 2.6, 3.0)} frame={frame} name="SUBANG" code="SZB, SELANGOR" flag="flag_malaysia_pd.svg" align="left" />
      <EndTag at={proj(...XSP)} k={ramp(t, 2.9, 3.3)} frame={frame} name="SELETAR" code="XSP, SINGAPURA" flag="flag_singapore_pd.svg" align="right" />
      <HeaderChip t={t} frame={frame} />
    </div>
  );
};

/** Airport marker with its label hung below the ground point, so it never sits on the arcs. */
const EndTag: React.FC<{at: {x: number; y: number}; k: number; frame: number; name: string; code: string; flag: string; align: 'left' | 'right'}> = ({at, k, frame, name, code, flag, align}) => {
  if (k <= 0) return null;
  const left = align === 'left';
  return (
    <>
      <div style={{position: 'absolute', left: at.x - 11, top: at.y - 11, width: 22, height: 22, borderRadius: '50%', background: AMBER, boxShadow: `0 0 24px ${AMBER}`, opacity: k}} />
      <div style={{position: 'absolute', left: at.x - 1.5, top: at.y + 14, width: 3, height: 44 * k, background: C.ink}} />
      <div style={{position: 'absolute', top: at.y + 58, [left ? 'left' : 'right']: left ? at.x - 40 : 1080 - at.x - 40, opacity: k, display: 'flex', flexDirection: left ? 'row' : 'row-reverse', alignItems: 'center', gap: 10, fontFamily: MONO, whiteSpace: 'nowrap', textAlign: left ? 'left' : 'right'}}>
        <EmblemChip src={flag} size={64} k={k} />
        <div>
          <div style={{fontSize: 32, fontWeight: 800, color: C.ink, background: 'rgba(5,5,5,0.72)', padding: '2px 10px'}}>{decode(name, k, frame, 23)}</div>
          <div style={{fontSize: 20, color: AMBER, fontWeight: 700, padding: '3px 10px', background: 'rgba(5,5,5,0.62)'}}>{decode(code, k, frame, 29)}</div>
        </div>
      </div>
    </>
  );
};

/** Top rail: the Firefly logo and the daily schedule, which flips to the cancellation on the drop. */
const HeaderChip: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const k = ramp(t, 2.7, 3.2);
  if (k <= 0) return null;
  const flip = ramp(t, DROP, DROP + 0.5);
  return (
    <div style={{position: 'absolute', left: 112, top: 326, transform: `translateY(${(1 - k) * -20}px)`, opacity: k, display: 'flex', alignItems: 'center', gap: 14, background: 'rgba(5,5,5,0.88)', border: `2px solid ${AMBER}`, padding: '6px 18px 6px 6px', fontFamily: MONO, whiteSpace: 'nowrap'}}>
      <LogoChip src="logo_firefly_pd.svg" size={84} k={k} pad={0.08} />
      <div>
        <div style={{fontSize: 30, fontWeight: 800, color: flip > 0 ? C.bg : AMBER, background: flip > 0 ? AMBER : 'transparent', padding: flip > 0 ? '0 8px' : 0, lineHeight: 1.15}}>
          {flip > 0 ? decode('SEMUA BATAL HINGGA 16 OKT', flip, frame, 91) : decode('6 PERGI, 6 BALIK SEHARI', ramp(t, 2.9, 3.5), frame, 89)}
        </div>
        <div style={{fontSize: 18, color: C.ink, marginTop: 6, letterSpacing: 1}}>SUBANG KE SELETAR, SINGAPURA</div>
      </div>
    </div>
  );
};

// ---------- Singapore: haze puffs in the 3D scene (illustration, denser where the zone reading is higher) ----------
const rnd = (i: number, s: number) => {
  const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const PUFFS = Array.from({length: 70}, (_, i) => ({lat: 1.2 + 0.32 * rnd(i, 1), lon: 103.58 + 0.5 * rnd(i, 2), s: rnd(i, 3)}));
const zoneAt = (lat: number, lon: number) => {
  const w = ZONES.map((z) => 1 / (0.0004 + (z.lat - lat) ** 2 + (z.lon - lon) ** 2));
  return ZONES.reduce((a, z, i) => a + z.v * w[i], 0) / w.reduce((a, b) => a + b, 0);
};

const Haze3D: React.FC<{t: number; frame: number}> = ({t}) => {
  const tex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const g = c.getContext('2d');
    if (g) {
      const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
      r.addColorStop(0, 'rgba(216,205,178,1)');
      r.addColorStop(1, 'rgba(216,205,178,0)');
      g.fillStyle = r;
      g.fillRect(0, 0, 128, 128);
    }
    return new CanvasTexture(c);
  }, []);
  const vis = ramp(t, DIVE[0] + 1.0, DIVE[1]) * (1 - ramp(t, CARD[0] - 0.5, CARD[0]));
  if (vis <= 0.01) return null;
  return (
    <>
      {PUFFS.map((p, i) => {
        const a = (0.12 + 0.36 * clamp01((zoneAt(p.lat, p.lon) - 120) / 85)) * vis;
        const pos = ll(p.lat + 0.01 * Math.sin(t * 0.4 + i), p.lon + 0.014 * Math.cos(t * 0.3 + i * 1.7), R + (1.2 + 3 * p.s) * KM);
        const size = 0.16 + 0.14 * p.s;
        return (
          <sprite key={i} position={pos} scale={[size, size, 1]} renderOrder={15}>
            <spriteMaterial map={tex} transparent opacity={a} depthWrite={false} />
          </sprite>
        );
      })}
    </>
  );
};

// ---------- PSI dial with the NEA bands ----------
const BANDS: [number, number, string][] = [
  [0, 50, '#3A3A37'],
  [50, 100, '#5A5954'],
  [100, 200, '#8F6A12'],
  [200, 300, AMBER],
  [300, 400, '#D9481F'],
];
const MAXV = 400;
const easeOut = (x: number) => 1 - (1 - x) ** 3;

const PsiDial: React.FC<{t: number; frame: number; k: number}> = ({t, frame, k}) => {
  const cx = 540;
  const cy = 540;
  const r = 160;
  const at = (v: number, rr: number) => {
    const th = Math.PI * (1 - v / MAXV);
    return {x: cx + rr * Math.cos(th), y: cy - rr * Math.sin(th)};
  };
  const arc = (v0: number, v1: number, rr: number) => {
    const a = at(v0, rr);
    const b = at(v1, rr);
    return `M${a.x} ${a.y} A${rr} ${rr} 0 0 1 ${b.x} ${b.y}`;
  };
  const v = PSI * easeOut(ramp(t, DIVE[1] - 0.2, HIT));
  const n = at(v, r + 24);
  const n0 = at(v, r - 36);
  const over = ramp(t, HIT - 0.05, HIT + 0.1);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: cx - r - 60, top: cy - r - 64, width: 2 * r + 120, height: r + 170, background: 'radial-gradient(ellipse 60% 70% at 50% 62%, rgba(5,5,5,0.86) 40%, rgba(5,5,5,0) 100%)'}} />
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <defs>
          <filter id="dialglow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="9" />
          </filter>
        </defs>
        {BANDS.map(([a, b, col]) => (
          <path key={a} d={arc(a + 1.2, b - 1.2, r)} stroke={col} strokeWidth={34} fill="none" opacity={a === 200 ? 0.55 + 0.45 * over : 0.9} />
        ))}
        <path d={arc(201, 299, r)} stroke={AMBER} strokeWidth={50} fill="none" opacity={0.5 * over} filter="url(#dialglow)" />
        {[0, 100, 200, 300, 400].map((m) => {
          const p = at(m, r + 42);
          return (
            <text key={m} x={p.x} y={p.y + 8} textAnchor="middle" fontFamily={MONO} fontSize={m === 200 ? 30 : 22} fontWeight={800} fill={m === 200 ? AMBER : '#9C9B95'}>
              {m}
            </text>
          );
        })}
        <line x1={n0.x} y1={n0.y} x2={n.x} y2={n.y} stroke={AMBER} strokeWidth={18} strokeLinecap="round" opacity={0.6} filter="url(#dialglow)" />
        <line x1={n0.x} y1={n0.y} x2={n.x} y2={n.y} stroke="#FFF6DA" strokeWidth={8} strokeLinecap="round" />
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: cy - 100, textAlign: 'center', fontFamily: MONO}}>
        <div style={{fontSize: 20, letterSpacing: 3, color: '#BDBCB6'}}>PSI 24 JAM</div>
        <div style={{fontSize: 80, fontWeight: 800, lineHeight: 1, color: over > 0 ? AMBER : C.ink, letterSpacing: -2}}>{Math.round(v)}</div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: cy + 26, textAlign: 'center', fontFamily: MONO, opacity: ramp(t, DIVE[1], DIVE[1] + 0.3)}}>
        <div style={{display: 'inline-block', fontSize: 24, fontWeight: 800, color: C.bg, background: AMBER, padding: '2px 12px', opacity: over}}>{decode('SANGAT TIDAK SIHAT', over, frame, 61)}</div>
        <div style={{fontSize: 18, color: C.ink, marginTop: 8, letterSpacing: 1}}>BARAT SINGAPURA, 10 MLM (NEA)</div>
      </div>
    </div>
  );
};

/** Zone readings on the map at the NEA feed's label points (west first, the record). */
const ZoneChips: React.FC<OverlayProps & {k: number}> = ({t, frame, proj, k}) => (
  <div style={{position: 'absolute', inset: 0, opacity: k}}>
    {ZONES.map((z) => {
      const p = proj(z.lat, z.lon);
      const c = ramp(t, z.at, z.at + 0.3);
      if (c <= 0 || !p.visible) return null;
      const hot = z.v > 200;
      return (
        <div key={z.name} style={{position: 'absolute', left: p.x, top: p.y, transform: `translate(-50%, -50%) scale(${0.7 + 0.3 * easeOut(c)})`, opacity: c, textAlign: 'center', fontFamily: MONO, background: hot ? AMBER : 'rgba(5,5,5,0.85)', border: `2px solid ${AMBER}`, padding: '2px 10px 4px', whiteSpace: 'nowrap', boxShadow: '0 8px 18px rgba(0,0,0,0.6)'}}>
          <div style={{fontSize: 15, letterSpacing: 2, color: hot ? C.bg : '#BDBCB6', fontWeight: 700}}>{z.name}</div>
          <div style={{fontSize: 34, fontWeight: 800, lineHeight: 1, color: hot ? C.bg : C.ink}}>{decode(String(z.v), c, frame, 7)}</div>
          {hot ? (
            <div style={{position: 'absolute', left: '50%', top: -58}}>
              <Stamp text="TERTINGGI 2026" k={ramp(t, HIT + 0.35, HIT + 0.6)} size={28} rot={-7} />
            </div>
          ) : null}
        </div>
      );
    })}
  </div>
);

const Singapore: React.FC<OverlayProps> = (o) => {
  const k = (1 - o.cover) * ramp(o.t, DIVE[1] - 0.6, DIVE[1]) * (1 - ramp(o.t, CARD[0] - 0.4, CARD[0]));
  if (k <= 0.01) return null;
  return (
    <>
      <ZoneChips {...o} k={k} />
      <PsiDial t={o.t} frame={o.frame} k={k} />
      <div style={{position: 'absolute', right: 72, top: 342, fontFamily: MONO, fontSize: 15, letterSpacing: 1, color: '#8C8C88', opacity: k}}>JEREBU DI PETA: ILUSTRASI</div>
    </>
  );
};

const Layers: React.FC<OverlayProps> = (o) => (
  <>
    <Routes {...o} />
    <Singapore {...o} />
  </>
);

// ---------- the card: a boarding pass stamped, torn off and swapped (illustration) ----------
const S1 = 3 * BEAT; // BATAL stamp, 1.67 s into the card
const S2 = 5 * BEAT; // torn off, 2.79
const S3 = 7 * BEAT; // PINDAH KE MAS, 3.90
const S4 = 9 * BEAT; // refund band, 5.02

type PassProps = {logo: string; from: [string, string]; to: [string, string]; row: [string, string][]; stub: [string, string]};
const Pass: React.FC<PassProps & {children?: React.ReactNode}> = ({logo, from, to, row, stub, children}) => (
  <div style={{position: 'relative', width: 812, height: 292, background: '#FBFAF6', border: `3px solid ${PAPER.ink}`, borderRadius: 14, boxSizing: 'border-box', fontFamily: MONO, color: PAPER.ink, boxShadow: '0 16px 30px rgba(0,0,0,0.22)'}}>
    <div style={{position: 'absolute', left: 28, top: 20, height: 52, display: 'flex', alignItems: 'center', gap: 14}}>
      <Img src={staticFile(`shared/assets/${logo}`)} style={{height: 48, width: 130, objectFit: 'contain', objectPosition: 'left center'}} />
      <div style={{fontSize: 16, letterSpacing: 2, color: PAPER.mid}}>PAS MASUK, ILUSTRASI</div>
    </div>
    <div style={{position: 'absolute', left: 28, top: 86, display: 'flex', alignItems: 'flex-end', gap: 26}}>
      <div>
        <div style={{fontSize: 92, fontWeight: 800, lineHeight: 0.9, letterSpacing: -3}}>{from[0]}</div>
        <div style={{fontSize: 18, fontWeight: 700, marginTop: 6}}>{from[1]}</div>
      </div>
      <svg width={64} height={64} viewBox="0 0 64 64" style={{transform: 'rotate(90deg)', marginBottom: 30}}>
        <path d={PLANE_D} fill={PAPER.ink} />
      </svg>
      <div>
        <div style={{fontSize: 92, fontWeight: 800, lineHeight: 0.9, letterSpacing: -3}}>{to[0]}</div>
        <div style={{fontSize: 18, fontWeight: 700, marginTop: 6}}>{to[1]}</div>
      </div>
    </div>
    <div style={{position: 'absolute', left: 28, bottom: 18, display: 'flex', gap: 34}}>
      {row.map(([a, b]) => (
        <div key={a}>
          <div style={{fontSize: 14, letterSpacing: 2, color: PAPER.mid}}>{a}</div>
          <div style={{fontSize: 24, fontWeight: 800}}>{b}</div>
        </div>
      ))}
    </div>
    <div style={{position: 'absolute', left: 600, top: 12, bottom: 12, borderLeft: `3px dashed ${PAPER.line}`}} />
    <div style={{position: 'absolute', left: 588, top: -14, width: 26, height: 26, borderRadius: '50%', background: '#ECEAE3', border: `3px solid ${PAPER.ink}`, clipPath: 'inset(50% 0 0 0)'}} />
    <div style={{position: 'absolute', left: 588, bottom: -14, width: 26, height: 26, borderRadius: '50%', background: '#ECEAE3', border: `3px solid ${PAPER.ink}`, clipPath: 'inset(0 0 50% 0)'}} />
    <div style={{position: 'absolute', left: 626, top: 26, right: 20}}>
      <div style={{fontSize: 30, fontWeight: 800}}>{stub[0]}</div>
      <div style={{fontSize: 20, fontWeight: 700, color: PAPER.mid}}>{stub[1]}</div>
      <div style={{display: 'flex', gap: 3, marginTop: 30, height: 110}}>
        {Array.from({length: 22}, (_, i) => (
          <div key={i} style={{width: 1 + ((i * 7) % 5), background: PAPER.ink}} />
        ))}
      </div>
    </div>
    {children}
  </div>
);

const days = (ds: [string, string][]) => ds.map(([d, w]) => ({d, w}));
const PassCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const in1 = ramp(t, 0.3, 0.8);
  const off = ramp(t, S2, S2 + 0.55);
  const in2 = ramp(t, S2 + 0.15, S2 + 0.6);
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="PENUMPANG" tag="FIREFLY, 15 & 16 OKT" t={t} frame={frame} />
      <Rule />
      <div style={{position: 'absolute', left: 64, top: 200, height: 300, width: 812}}>
        {off < 1 ? (
          <div style={{position: 'absolute', inset: 0, opacity: in1 * (1 - off), transform: `translate(${off * 520}px, ${(1 - easeOut(in1)) * -60 + off * 120}px) rotate(${off * 14}deg)`}}>
            <Pass logo="logo_firefly_pd.svg" from={['SZB', 'SUBANG']} to={['XSP', 'SELETAR']} row={[['PENERBANGAN', 'FY3122'], ['TARIKH', '15 OKT']]} stub={['FY3122', '15 OKT']}>
              <div style={{position: 'absolute', left: 330, top: 150}}>
                <Stamp text="BATAL" k={ramp(t, S1, S1 + 0.25)} size={64} rot={-10} color="#B8320F" bg="rgba(251,250,246,0.92)" />
              </div>
            </Pass>
          </div>
        ) : null}
        {in2 > 0 ? (
          <div style={{position: 'absolute', inset: 0, opacity: in2, transform: `translateX(${(1 - easeOut(in2)) * -500}px)`}}>
            <Pass logo="logo_mas_kite.svg" from={['KUL', 'KUALA LUMPUR']} to={['SIN', 'SINGAPURA']} row={[['PENERBANGAN', 'MAS SEDIA ADA'], ['SYARAT', 'JIKA ADA TEMPAT']]} stub={['MAS', 'KL KE SINGAPURA']}>
              <div style={{position: 'absolute', left: 690, top: 160}}>
                <Stamp text="PINDAH KE MAS" k={ramp(t, S3, S3 + 0.25)} size={36} rot={-8} color={PAPER.ink} bg="rgba(255,176,0,0.94)" />
              </div>
            </Pass>
          </div>
        ) : null}
      </div>
      <div style={{position: 'absolute', left: 64, top: 528, fontSize: 22, fontWeight: 800, letterSpacing: 2, opacity: ramp(t, 0.9, 1.2)}}>
        DIBATALKAN <span style={{background: AMBER, padding: '0 8px'}}>10 HINGGA 16 OKT</span> <span style={{color: PAPER.mid, fontWeight: 400}}>lanjut kali kedua</span>
      </div>
      <div style={{position: 'absolute', left: 64, top: 572, display: 'flex', gap: 10, transform: 'scale(0.9)', transformOrigin: 'left top', opacity: ramp(t, 1.0, 1.3)}}>
        <DayStrip t={t} at={1.1} step={0.1} days={days([['10', 'SAB'], ['11', 'AHD'], ['12', 'ISN'], ['13', 'SEL'], ['14', 'RAB']])} />
        <DayStrip t={t} at={S1} step={0.14} days={days([['15', 'KHA'], ['16', 'JUM']])} />
      </div>
      <div style={{position: 'absolute', left: 64, right: 64, top: 700, fontSize: 23, lineHeight: 1.35, opacity: ramp(t, S1 + 0.4, S1 + 0.7)}}>
        6 pergi, 6 balik setiap hari. <b style={{background: AMBER, padding: '0 6px'}}>24 penerbangan</b> lagi dibatalkan pada 15 dan 16 Okt.
      </div>
      <Band k={ramp(t, S4, S4 + 0.35)} big="FULL REFUND" small="Jika tak mahu pindah ke MAS. Wang masuk semula ke kaedah bayaran asal dalam 30 hari bekerja." />
    </div>
  );
};

const firefly: Story = {
  dur: DUR,
  date: '14//OKT//2026',
  tag: 'TERKINI',
  headSize: 60,
  head: [
    [{w: 'FIREFLY', s: 'b'}, {w: 'BATAL LAGI', s: 'a'}],
    [{w: 'SUBANG KE SINGAPURA', s: 'b'}],
    [{w: 'HINGGA 16 OKT', s: 'a'}],
  ],
  brief: 'Firefly lanjut batal semua penerbangan Subang ke Seletar hingga 16 Okt kerana jerebu. PSI Singapura capai 204 malam ini, tertinggi tahun ini. Penumpang dipindah ke MAS KL ke Singapura jika ada tempat, atau full refund.',
  pill: 'Firefly via Bernama, ST, NEA',
  sources: [
    'bernama.com/bm/dunia/news.php?id=2620496',
    'straitstimes.com/singapore/malaysias-firefly-extends-seletar-subang-flight-cancellations-to-oct-16-due-to-weather-haze',
    'data.gov.sg PSI (NEA), 14 Okt 10 mlm',
  ],
  barcode: ['PAKSI\\RADAR', '14.10.2026', 'SZB/XSP'],
  patches: [
    WORLD,
    {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'},
    {tex: 'selatan.jpg', box: [100.6, 1.2, 104.6, 4.3], height: 'selatan_h.png', reliefKm: 14, maskA: 'selatan_sg.png', maskB: 'selatan_my.png'},
    {tex: 'sing.jpg', box: [103.5, 1.1, 104.15, 1.6], maskA: 'sing_sg.png'},
  ],
  cam: [
    {t: 0, lat: 8, lon: 106, alt: 26000},
    {t: 2.4, lat: 2.52, lon: 102.96, alt: 1350, tilt: 34, head: -45},
    {t: DIVE[0], lat: 2.5, lon: 102.98, alt: 1300, tilt: 36, head: -42},
    {t: DIVE[1], lat: 1.45, lon: 103.82, alt: 200, tilt: 30, head: 0},
    {t: CARD[0], lat: 1.45, lon: 103.83, alt: 190, tilt: 33, head: 3},
    {t: CARD[1], lat: 2.52, lon: 102.96, alt: 1350, tilt: 34, head: -45},
    {t: 24.2, lat: 2.5, lon: 102.96, alt: 1450, tilt: 30, head: -40},
    {t: DUR, lat: 8, lon: 106, alt: 26000},
  ],
  fillAlt: [600, 3000],
  hl: {
    'seasia_malaysia.png': light(1.0, 24.6),
    'selatan_my.png': light(2.5, 24.6),
    'selatan_sg.png': light(2.9, 24.6),
    'sing_sg.png': light(DIVE[1] - 0.6, 24.6),
  },
  badges: [{lat: SZB[0], lon: SZB[1], on: [[BADGE_AT, DUR - 2.6]], label: 'LAGI DIBATALKAN', big: '24', dx: 210, dy: -80, unit: 'PENERBANGAN', sub: '15 DAN 16 OKT', slam: true}],
  pins: [],
  hits: [DROP, HIT, BADGE_AT],
  scene3d: Haze3D,
  overlay: Layers,
  card: {from: CARD[0], to: CARD[1], credit: 'SUMBER: FIREFLY VIA BERNAMA, STRAITS TIMES', Body: PassCard},
  cues: [
    {at: 2.4, sfx: 'whoosh', vol: 0.45},
    {at: 2.6, sfx: 'ping', vol: 0.45},
    {at: 2.9, sfx: 'blip', vol: 0.35},
    {at: 3.0, sfx: 'flyby', vol: 0.45},
    {at: DROP, sfx: 'impact', vol: 0.8},
    ...CUTS.slice(1).map((at) => ({at, sfx: 'blip', vol: 0.3})),
    {at: DIVE[0], sfx: 'whoosh', vol: 0.45},
    {at: DIVE[1] - 0.2, sfx: 'decode', vol: 0.3},
    {at: HIT, sfx: 'impact', vol: 0.7},
    ...ZONES.slice(1).map((z) => ({at: z.at, sfx: 'ping', vol: 0.25})),
    ...cardCues(CARD[0], CARD[1]),
    {at: CARD[0] + S1, sfx: 'impact', vol: 0.55},
    {at: CARD[0] + S2, sfx: 'tear', vol: 0.5},
    {at: BADGE_AT, sfx: 'impact', vol: 0.65},
    {at: 24.2, sfx: 'whoosh', vol: 0.35},
  ],
  music: {src: 'user/ice_slowed.mp3', start: 106.98 - DROP, vol: 0.55},
};

// Only the music version (user, 14 Okt 2026): "ice - slowed".
export const RadarFireflyIce = makeRadar(firefly);
