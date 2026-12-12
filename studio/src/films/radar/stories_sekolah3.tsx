import React, {useMemo} from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {CanvasTexture, DoubleSide, SphereGeometry} from 'three';
import {C} from '../../lib/theme';
import {AMBER, MONO, PAPER, ramp} from './ui';
import {OverlayProps, Proj, Story, cardCues, makeRadar} from './Radar';
import {Band, Head, Rule, SEASIA, WORLD, light} from './card';
import {FlapBoard, Stamp} from './fxBold';
import {KM, R, ll} from './globe';
import D from './sekolah3/apims_15.json';

// 15 Okt follow-up to the school RADAR: KPM goes back to the national haze plan (close at IPU 200), JPN Selangor first says
// all schools open Friday, then at 6:30 pm closes schools under 8 PPD; UASA next week postponed.
// Facts: research/radar_sekolah_tutup_facts.md. Readings: DOE APIMS hourly, 6 pm 15 Okt (decision hour), all 68 stations.
// New devices: a giant split-flap cold open that flips BUKA to TUTUP, a 3D glass ceiling that is lowered to 180 and lifted
// back to 200 with a dated threshold strip, and the closed districts lit on a Selangor relief map (8 PPD = 7 daerah).

type Row = [string, string, number, number, number, number]; // name, state, lat, lon, API 6 pm, API 10 pm
const ROWS = (D as unknown as {rows: Row[]}).rows.filter((r) => r[2] < 3.16 && r[2] > 2.75); // the Klang Valley cluster; northern and Seremban stations sit off frame

const INTRO = 3.2;
const L0 = 5.9; // ceiling appears at 200 (7 Okt)
const L1 = 7.2; // lowered to 180 (8 Okt)
const L2 = 8.5; // back to 200 (15 Okt)
const ZERO = 9.7;
const STATUS = 10.5;
const DIST = 12.2;
const UASA = 15.2;
const CARD: [number, number] = [18.1, 31.6];
const BADGE_AT = 32.1;
const DUR = 38;
const KM_PER = 0.17; // km per IPU point above 100: columns and the ceiling show how far into 'tidak sihat' (101+) a reading is
const hKm = (api: number) => Math.max(0, api - 100) * KM_PER;
const DEG = Math.PI / 180;
const SHEET = {lat0: 2.78, lat1: 3.16, lon0: 101.36, lon1: 101.86};

const ease = (x: number) => 0.5 - 0.5 * Math.cos(Math.PI * Math.min(1, Math.max(0, x)));
const ceilingAt = (t: number) => 200 - 20 * ease((t - L1) / 0.6) + 20 * ease((t - L2) / 0.6);
const colsOn = (t: number, cover: number) => (1 - cover) * ramp(t, 5.5, 6.2) * (1 - ramp(t, DIST - 0.45, DIST));
const strip = (t: number) => ramp(t, L0 - 0.3, L0) * (1 - ramp(t, DIST - 0.45, DIST - 0.1));
const stripPanel = (t: number) => ramp(t, L0 - 0.3, L0) * (1 - ramp(t, ZERO - 0.15, ZERO + 0.05));

// ---------- 3D: the glass ceiling and haze inside the globe scene ----------
const Ceiling3D: React.FC<{api: number; k: number}> = ({api, k}) => {
  const geo = useMemo(
    () => new SphereGeometry(R + hKm(api) * KM, 40, 20, (SHEET.lon0 + 180) * DEG, (SHEET.lon1 - SHEET.lon0) * DEG, (90 - SHEET.lat1) * DEG, (SHEET.lat1 - SHEET.lat0) * DEG),
    [api],
  );
  if (k <= 0) return null;
  return (
    <mesh geometry={geo} renderOrder={30}>
      <meshBasicMaterial color={AMBER} transparent opacity={0.13 * k} side={DoubleSide} depthWrite={false} />
    </mesh>
  );
};

const PUFFS = (() => {
  const out: {lat: number; lon: number; s: number}[] = [];
  for (let la = 2.5; la <= 3.95; la += 0.09) for (let lo = 100.9; lo <= 102.1; lo += 0.1) out.push({lat: la, lon: lo, s: Math.abs(Math.sin(la * 91.7 + lo * 37.3))});
  return out;
})();
const idw = (lat: number, lon: number) => {
  let num = 0;
  let den = 0;
  for (const [, , la, lo, v] of ROWS) {
    const d2 = (la - lat) ** 2 + ((lo - lon) * Math.cos(lat * DEG)) ** 2 + 0.002;
    const w = 1 / (d2 * d2);
    num += w * v;
    den += w;
  }
  return num / den;
};
const PUFF_A = PUFFS.map((p) => Math.min(1, Math.max(0, (idw(p.lat, p.lon) - 120) / 90)));

const Haze: React.FC<{t: number; vis: number}> = ({t, vis}) => {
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
  return (
    <>
      {PUFFS.map((p, i) => {
        const a = PUFF_A[i] * 0.34 * vis;
        if (a <= 0.01) return null;
        const pos = ll(p.lat + 0.02 * Math.sin(t * 0.35 + i), p.lon + 0.03 * Math.cos(t * 0.27 + i * 1.7), R + (2 + 6 * p.s) * KM);
        const size = 0.22 + 0.2 * p.s;
        return (
          <sprite key={i} position={pos} scale={[size, size, 1]} renderOrder={15}>
            <spriteMaterial map={tex} transparent opacity={a} depthWrite={false} />
          </sprite>
        );
      })}
    </>
  );
};

const Scene3D: React.FC<{t: number; frame: number}> = ({t}) => {
  const vis = ramp(t, 5.2, 6.0) * (1 - ramp(t, CARD[0] - 0.5, CARD[0]));
  if (vis <= 0.01) return null;
  return (
    <>
      <Haze t={t} vis={vis} />
      <Ceiling3D api={Math.round(ceilingAt(t) * 4) / 4} k={strip(t)} />
    </>
  );
};

// ---------- HTML layer ----------
const KEY: Record<string, {label: string; slotX: number; open: boolean}> = {
  Klang: {label: 'KLANG', slotX: 180, open: false},
  'Johan Setia': {label: 'JOHAN SETIA', slotX: 408, open: false},
  Putrajaya: {label: 'PUTRAJAYA', slotX: 648, open: true},
  Nilai: {label: 'NILAI', slotX: 880, open: true},
};
const outline = (proj: Proj, api: number) =>
  [
    [SHEET.lat0, SHEET.lon0],
    [SHEET.lat0, SHEET.lon1],
    [SHEET.lat1, SHEET.lon1],
    [SHEET.lat1, SHEET.lon0],
  ]
    .map(([la, lo]) => proj(la, lo, hKm(api)))
    .map((p) => `${p.x},${p.y}`)
    .join(' ');

const STEPS: [string, number, number][] = [
  ['7 OKT', 200, L0],
  ['8 OKT', 180, L1],
  ['15 OKT', 200, L2],
];
const ThresholdStrip: React.FC<{t: number}> = ({t}) => {
  const k = stripPanel(t);
  if (k <= 0) return null;
  const active = STEPS.reduce((a, s, i) => (t >= s[2] ? i : a), 0);
  return (
    <div style={{position: 'absolute', left: 72, right: 72, top: 742, opacity: k, fontFamily: MONO, background: 'rgba(5,5,5,0.86)', border: `2px solid ${AMBER}`, padding: '12px 18px'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 19, letterSpacing: 2, color: '#BDBCB6'}}>
        <span>AMBANG TUTUP SEKOLAH (KPM)</span>
        <span>TIANG: IPU 6 PTG, 15 OKT</span>
      </div>
      <div style={{display: 'flex', gap: 14, marginTop: 10}}>
        {STEPS.map(([d, v, at], i) => {
          const on = i === active;
          const seen = t >= at;
          const pop = ramp(t, at, at + 0.25);
          return (
            <div key={d} style={{flex: 1, display: 'flex', alignItems: 'baseline', gap: 14, padding: '6px 14px', background: on ? AMBER : 'transparent', border: `2px solid ${seen ? AMBER : '#3A3A37'}`, opacity: seen ? 1 : 0.35, transform: `scale(${on ? 1 + 0.08 * (1 - pop) : 1})`}}>
              <div style={{fontSize: 22, fontWeight: 800, color: on ? C.bg : C.ink}}>{d}</div>
              <div style={{fontSize: 46, fontWeight: 800, lineHeight: 1, color: on ? C.bg : AMBER}}>{v}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const LABELS: {name: string; sub?: string; lat: number; lon: number; open?: boolean}[] = [
  {name: 'SABAK BERNAM', sub: 'BUKA', lat: 3.68, lon: 101.09, open: true},
  {name: 'HULU SELANGOR', sub: 'BUKA', lat: 3.56, lon: 101.58, open: true},
  {name: 'KUALA SELANGOR', lat: 3.4, lon: 101.32},
  {name: 'GOMBAK', lat: 3.29, lon: 101.65},
  {name: 'PETALING', sub: '2 PPD', lat: 3.12, lon: 101.57},
  {name: 'KLANG', lat: 3.05, lon: 101.42},
  {name: 'HULU LANGAT', lat: 3.06, lon: 101.85},
  {name: 'KUALA LANGAT', lat: 2.83, lon: 101.5},
  {name: 'SEPANG', lat: 2.78, lon: 101.69},
];

const AirHUD: React.FC<OverlayProps> = ({t, proj, cover}) => {
  const vis = 1 - cover;
  if (vis <= 0.01) return null;
  const cols = colsOn(t, cover);
  const grow = ramp(t, 5.5, 6.3);
  const ceil = ceilingAt(t);
  const sk = strip(t);
  const railK = ramp(t, 5.9, 6.4) * (1 - ramp(t, DIST - 0.45, DIST - 0.1));
  const statusK = ramp(t, STATUS, STATUS + 0.3);
  const labelsK = ramp(t, DIST + 0.4, DIST + 0.9) * (1 - ramp(t, UASA - 0.4, UASA - 0.1));
  const klang = ROWS.find(([n]) => n === 'Klang') ?? ROWS[0];
  const corner = proj(klang[2], klang[3], hKm(ceil));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: vis}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        {cols > 0
          ? [...ROWS]
              .sort((a, b) => proj(a[2], a[3]).y - proj(b[2], b[3]).y)
              .map(([name, , la, lo, v]) => {
                const b = proj(la, lo);
                const tip = proj(la, lo, hKm(v) * grow);
                const hot = sk > 0.5 && v > ceil;
                const bar = proj(la, lo, hKm(ceil));
                return (
                  <g key={name} opacity={cols}>
                    <ellipse cx={b.x} cy={b.y} rx={20} ry={7} fill={hot ? AMBER : C.ink} opacity={0.45} />
                    <line x1={b.x} y1={b.y} x2={tip.x} y2={tip.y} stroke={hot ? AMBER : '#BDBCB6'} strokeWidth={hot ? 26 : 18} strokeLinecap="round" opacity={hot ? 0.3 : 0.18} />
                    <line x1={b.x} y1={b.y} x2={tip.x} y2={tip.y} stroke={hot ? AMBER : '#BDBCB6'} strokeWidth={9} strokeLinecap="round" />
                    <circle cx={tip.x} cy={tip.y} r={hot ? 8 : 6} fill="#FFF6DA" />
                    {sk > 0 ? <line x1={bar.x - 26} y1={bar.y} x2={bar.x + 26} y2={bar.y} stroke={AMBER} strokeWidth={5} opacity={sk} /> : null}
                  </g>
                );
              })
          : null}
        {sk > 0 ? <polygon points={outline(proj, ceil)} fill="none" stroke={AMBER} strokeWidth={2} strokeDasharray="8 8" opacity={0.6 * sk} /> : null}
        {ROWS.filter(([n]) => KEY[n]).map(([name, , la, lo, v]) => {
          const tip = proj(la, lo, hKm(v) * grow * (cols > 0 ? 1 : 0));
          return <line key={name} x1={KEY[name].slotX} y1={420} x2={tip.x} y2={tip.y - 8} stroke={AMBER} strokeWidth={2} strokeDasharray="6 6" opacity={railK} />;
        })}
      </svg>
      {sk > 0 ? (
        <div style={{position: 'absolute', left: corner.x - 34, top: corner.y, transform: 'translate(-100%, -50%)', opacity: sk * (1 - statusK), background: AMBER, color: C.bg, fontFamily: MONO, fontWeight: 800, fontSize: 28, padding: '2px 10px', whiteSpace: 'nowrap'}}>{`AMBANG ${Math.round(ceil)}`}</div>
      ) : null}
      {ROWS.filter(([n]) => KEY[n]).map(([name, , , , v]) => {
        const key = KEY[name];
        return (
          <React.Fragment key={name}>
            <div style={{position: 'absolute', left: key.slotX, top: 330, transform: 'translateX(-50%)', opacity: railK, background: 'rgba(5,5,5,0.88)', border: `2px solid ${AMBER}`, padding: '6px 14px', fontFamily: MONO, whiteSpace: 'nowrap', textAlign: 'center'}}>
              <div style={{fontSize: 44, fontWeight: 800, color: AMBER, lineHeight: 1}}>{v}</div>
              <div style={{fontSize: 18, color: C.ink, marginTop: 4, letterSpacing: 1}}>{key.label}</div>
            </div>
            {statusK > 0 ? (
              <div style={{position: 'absolute', left: key.slotX, top: 436, transform: `translateX(-50%) scale(${0.6 + 0.4 * statusK})`, opacity: statusK * railK, background: key.open ? C.ink : AMBER, color: C.bg, fontFamily: MONO, fontWeight: 800, fontSize: 19, letterSpacing: 1.5, padding: '3px 10px', whiteSpace: 'nowrap'}}>{key.open ? 'SEKOLAH BUKA' : 'SEKOLAH TUTUP'}</div>
            ) : null}
          </React.Fragment>
        );
      })}
      <ThresholdStrip t={t} />
      <div style={{position: 'absolute', left: 540, top: 800}}>
        <Stamp text="0 STESEN CECAH 200" k={ramp(t, ZERO, ZERO + 0.25) * (1 - ramp(t, DIST - 0.45, DIST - 0.15))} size={48} rot={-5} />
      </div>
      {labelsK > 0
        ? LABELS.map((l) => {
            const p = proj(l.lat, l.lon);
            return (
              <div key={l.name} style={{position: 'absolute', left: p.x, top: p.y, transform: 'translate(-50%, -50%)', opacity: labelsK, fontFamily: MONO, textAlign: 'center', whiteSpace: 'nowrap', textShadow: '0 2px 6px rgba(0,0,0,0.9)'}}>
                <div style={{fontSize: 19, fontWeight: 800, color: l.open ? C.ink : C.bg, background: l.open ? 'rgba(5,5,5,0.7)' : 'rgba(255,176,0,0.92)', padding: '1px 7px', textShadow: 'none'}}>{l.name}</div>
                {l.sub ? <div style={{fontSize: 16, fontWeight: 800, color: l.open ? C.ink : AMBER, marginTop: 2}}>{l.sub}</div> : null}
              </div>
            );
          })
        : null}
      <div style={{position: 'absolute', left: 250, top: 700}}>
        <Stamp text="8 PPD TUTUP" k={ramp(t, DIST + 0.4, DIST + 0.7) * (1 - ramp(t, UASA - 0.4, UASA - 0.1))} size={46} rot={-8} />
      </div>
      <div style={{position: 'absolute', left: 540, top: 640}}>
        <Stamp text="UASA MINGGU DEPAN DITANGGUH" k={ramp(t, UASA, UASA + 0.3) * (1 - ramp(t, CARD[0] - 0.4, CARD[0] - 0.1))} size={40} rot={-5} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 712, textAlign: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.ink, textShadow: '0 2px 8px rgba(0,0,0,0.9)', opacity: ramp(t, UASA + 0.4, UASA + 0.7) * (1 - ramp(t, CARD[0] - 0.4, CARD[0] - 0.1))}}>Sekolah akan maklum jadual baharu.</div>
      <div style={{position: 'absolute', right: 72, top: 690, textAlign: 'right', fontFamily: MONO, fontSize: 14, letterSpacing: 1, color: '#8C8C88', opacity: cols}}>
        <div>TINGGI TIANG: BACAAN ATAS IPU 100</div>
        <div>JEREBU: ILUSTRASI IKUT BACAAN</div>
      </div>
    </div>
  );
};

// ---------- cold open: a giant split-flap flips BUKA to TUTUP ----------
const FLIP_AT = 1.15;
const GLYPHS = 'ABCDEFGHIJKLMNOPRSTUVWXYZ0123456789';
const BigFlap: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const a = ' BUKA';
  const b = 'TUTUP';
  const tw = 168;
  const th = 236;
  return (
    <div style={{display: 'flex', gap: 10, justifyContent: 'center'}}>
      {b.split('').map((ch, i) => {
        const lock = FLIP_AT + 0.05 * i;
        const intro = ramp(t, 0.15 + 0.05 * i, 0.4 + 0.05 * i);
        const flipping = t > lock - 0.35 && t < lock;
        const shown = t >= lock ? ch : flipping ? GLYPHS[(frame * 7 + i * 13) % GLYPHS.length] : a[i];
        const after = t >= lock;
        const phase = (frame % 3) / 3;
        return (
          <div key={i} style={{position: 'relative', width: tw, height: th, background: '#141413', borderRadius: 10, overflow: 'hidden', opacity: intro, transform: `translateY(${(1 - intro) * 60}px)`, boxShadow: 'inset 0 -4px 0 rgba(0,0,0,0.6), 0 20px 40px rgba(0,0,0,0.5)'}}>
            <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 190, color: after ? AMBER : '#F2F1EC'}}>{shown}</div>
            {flipping ? <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: th / 2, background: '#262624', transformOrigin: 'bottom', transform: `scaleY(${1 - phase})`}} /> : null}
            <div style={{position: 'absolute', left: 0, right: 0, top: th / 2 - 2, height: 4, background: '#050505'}} />
          </div>
        );
      })}
    </div>
  );
};

const ColdOpen: React.FC<OverlayProps> = ({t, frame}) => {
  const out = ramp(t, INTRO - 0.3, INTRO + 0.1);
  if (out >= 1) return null;
  const chip1 = ramp(t, 0.35, 0.6);
  const chip2 = ramp(t, FLIP_AT + 0.25, FLIP_AT + 0.45);
  return (
    <AbsoluteFill style={{opacity: 1 - out, transform: `scale(${1 + 0.3 * out})`}}>
      <AbsoluteFill style={{background: C.bg}} />
      <Img src={staticFile('shared/assets/haze_kl_2026-09_cc0.jpg')} style={{position: 'absolute', left: -900, top: 0, height: 1920, filter: 'grayscale(1) sepia(0.35) contrast(1.1) brightness(0.42)', transform: `scale(${1.1 + 0.04 * t})`, transformOrigin: '40% 50%'}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(5,5,5,0.7), rgba(5,5,5,0.2) 45%, rgba(5,5,5,0.9))'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 470, textAlign: 'center', fontFamily: MONO, color: C.ink}}>
        <div style={{fontSize: 34, letterSpacing: 4, fontWeight: 700, opacity: ramp(t, 0.05, 0.3)}}>SEKOLAH SELANGOR</div>
        <div style={{fontSize: 30, letterSpacing: 3, color: AMBER, marginTop: 8, opacity: ramp(t, 0.1, 0.35)}}>JUMAAT, 16 OKT</div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 640}}>
        <BigFlap t={t} frame={frame} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 920, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, fontFamily: MONO}}>
        <div style={{opacity: chip1, fontSize: 28, color: C.ink, padding: '4px 14px', border: '2px solid #5A5A56', textDecoration: t > FLIP_AT ? 'line-through' : 'none', textDecorationColor: AMBER, textDecorationThickness: 4}}>PETANG: SEMUA SEKOLAH BUKA</div>
        <div style={{opacity: chip2, transform: `scale(${1 + 0.4 * (1 - chip2)})`, fontSize: 32, fontWeight: 800, color: C.bg, background: AMBER, padding: '4px 16px'}}>6:30 PTG: SEKOLAH DI 8 PPD TUTUP</div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1110, textAlign: 'center', fontFamily: MONO, fontSize: 24, color: '#BDBCB6', opacity: ramp(t, FLIP_AT + 0.5, FLIP_AT + 0.7)}}>Dua kenyataan JPN Selangor, satu petang</div>
    </AbsoluteFill>
  );
};

// ---------- the card ----------
const NOTES = [
  ['Hulu Selangor dan Sabak Bernam:', 'buka, tapi tiada aktiviti luar.'],
  ['UASA minggu depan:', 'ditangguh. Sekolah akan maklum jadual baharu.'],
];
const StatusCard: React.FC<{t: number; frame: number}> = ({t, frame}) => (
  <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
    <Head title="JUMAAT, 16 OKT" tag="STATUS SEKOLAH" t={t} frame={frame} />
    <Rule />
    <div style={{position: 'absolute', left: 64, top: 200}}>
      <FlapBoard
        t={t}
        frame={frame}
        cols={[14, 5, 0]}
        heads={['KAWASAN', 'SEKOLAH', '']}
        rows={[
          {from: 'SELANGOR 8 PPD', to: 'TUTUP', status: '', ok: false},
          {from: 'JOHOR', to: 'TUTUP', status: '', ok: false},
          {from: 'N.SEMBILAN', to: 'BUKA', status: '', ok: true},
          {from: 'PAHANG', to: 'BUKA', status: '', ok: true},
          {from: 'PERAK', to: 'BUKA', status: '', ok: true},
          {from: 'PUTRAJAYA', to: 'BUKA', status: '', ok: true},
        ]}
      />
    </div>
    {NOTES.map(([who, text], i) => (
      <div key={who} style={{position: 'absolute', left: 64, right: 64, top: 596 + i * 118, fontSize: 30, fontWeight: 700, lineHeight: 1.3, opacity: ramp(t, 3.0 + i * 0.6, 3.4 + i * 0.6)}}>
        <span style={{background: AMBER, padding: '0 6px', fontWeight: 800}}>{who}</span> {text}
      </div>
    ))}
    <Band k={ramp(t, 5.4, 5.8)} big="SEMAK NOTIS PPD" small="Risau? Boleh tak hantar anak, tapi wajib maklum sekolah." />
  </div>
);

const sekolah3: Story = {
  dur: DUR,
  date: '15//OKT//2026',
  tag: 'TERKINI',
  headSize: 60,
  textDelay: INTRO,
  head: [
    [{w: 'AMBANG TUTUP', s: 'b'}, {w: '200', s: 'a'}],
    [{w: 'IPU TERTINGGI'}, {w: '195', s: 'a'}],
    [{w: '8 PPD SELANGOR', s: 'b'}, {w: 'TUTUP', s: 'a'}],
  ],
  brief: 'KPM kembali guna Pelan Tindakan Jerebu Kebangsaan: sekolah tutup bila IPU cecah 200. Khamis petang, JPN Selangor umum semua sekolah buka Jumaat. Pukul 6:30, sekolah di 8 PPD diarah tutup. UASA minggu depan ditangguh.',
  pill: 'KPM, JPN Selangor, JAS',
  sources: [
    'bernama.com/bm/am/news.php?id=2620849',
    'bernama.com/bm/am/news.php?id=2620985',
    'scoop.my/berita/300862',
    'berita.rtm.gov.my (15 Okt, Selangor dibuka Jumaat)',
    'eqms.doe.gov.my/APIMS/main (14 hingga 15 Okt)',
  ],
  barcode: ['PAKSI\\RADAR', '15.10.2026', 'SELANGOR'],
  patches: [
    WORLD,
    {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'},
    {tex: 'selatan.jpg', box: [100.6, 1.2, 104.6, 4.3], height: 'selatan_h.png', reliefKm: 18},
    {tex: 'sel15.jpg', box: [100.6, 2.45, 102.1, 4.0], height: 'sel15_h.png', reliefKm: 7, maskA: 'sel15_tutup.png', maskB: 'sel15_buka.png'},
  ],
  cam: [
    {t: 0, lat: 4.0, lon: 108, alt: 26000},
    {t: 2.8, lat: 4.0, lon: 108, alt: 26000},
    {t: 5.5, lat: 2.95, lon: 101.6, alt: 330, tilt: 50, head: -8},
    {t: DIST - 0.4, lat: 2.95, lon: 101.6, alt: 320, tilt: 52, head: -2},
    {t: DIST + 1.0, lat: 3.22, lon: 101.36, alt: 620, tilt: 14, head: 0},
    {t: CARD[0], lat: 3.22, lon: 101.36, alt: 610, tilt: 15, head: 2},
    {t: CARD[1], lat: 3.22, lon: 101.36, alt: 700, tilt: 14, head: 0},
    {t: 35.2, lat: 3.4, lon: 102.6, alt: 3500, tilt: 8, head: 0},
    {t: DUR, lat: 4.0, lon: 108, alt: 26000},
  ],
  fillAlt: [100, 600],
  hl: {
    'seasia_malaysia.png': light(INTRO + 0.1, 3.0),
    'sel15_tutup.png': light(DIST, CARD[1] + 2.2),
    'sel15_buka.png': (t) => 0.7 * ramp(t, DIST + 0.6, DIST + 1.2) * (1 - ramp(t, CARD[1] + 2.2, CARD[1] + 3.0)),
  },
  badges: [{lat: 3.2, lon: 101.55, on: [[BADGE_AT, DUR - 2.6]], label: 'DALAM 24 JAM', big: '0', unit: 'STESEN', sub: 'CECAH IPU 200', slam: true}],
  pins: [],
  hits: [FLIP_AT, L1, L2, ZERO, DIST + 0.4, UASA, BADGE_AT],
  scene3d: Scene3D,
  overlay: AirHUD,
  top: ColdOpen,
  card: {from: CARD[0], to: CARD[1], credit: 'SUMBER: KPM, JPN SELANGOR, BERNAMA, RTM, JAS', Body: StatusCard},
  cues: [
    {at: 0.15, sfx: 'type', vol: 0.4},
    {at: 0.4, sfx: 'blip', vol: 0.3},
    {at: FLIP_AT - 0.35, sfx: 'type', vol: 0.5},
    {at: FLIP_AT, sfx: 'impact', vol: 0.8},
    {at: FLIP_AT + 0.3, sfx: 'bell', vol: 0.4},
    {at: 2.9, sfx: 'whoosh', vol: 0.5},
    {at: L0, sfx: 'blip', vol: 0.35},
    {at: L1, sfx: 'impact', vol: 0.5},
    {at: L2, sfx: 'impact', vol: 0.6},
    {at: ZERO, sfx: 'impact', vol: 0.8},
    {at: DIST + 0.4, sfx: 'impact', vol: 0.65},
    {at: STATUS, sfx: 'notif', vol: 0.4},
    {at: UASA, sfx: 'impact', vol: 0.6},
    ...cardCues(CARD[0], CARD[1]),
    {at: BADGE_AT, sfx: 'impact', vol: 0.65},
    {at: 35.2, sfx: 'whoosh', vol: 0.35},
  ],
};

export const RadarSekolahTutup = makeRadar(sekolah3);
