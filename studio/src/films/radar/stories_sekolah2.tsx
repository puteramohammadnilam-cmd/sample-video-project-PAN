import React, {useMemo} from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {CanvasTexture, DoubleSide, SphereGeometry} from 'three';
import {C} from '../../lib/theme';
import {AMBER, MONO, PAPER, ramp} from './ui';
import {OverlayProps, Proj, Story, cardCues, makeRadar} from './Radar';
import {Band, Head, Rule, SEASIA, WORLD, light} from './card';
import {FlapBoard, Stamp} from './fxBold';
import {KM, R, ll} from './globe';
import H24 from './sekolah/apims_24h.json';

// v2 (bold) of the 14 Okt school-reopening RADAR. Facts: research/radar_sekolah_buka_facts.md (claim table incl. v2 rows).
// New devices: a cold open (an illustrated school notice on a phone over the KL haze photo), a 24-hour time-lapse of the real
// DOE APIMS hourly readings (13 Okt 5 ptg to 14 Okt 5 ptg) with a clock, real three.js columns and glass ceilings at KPM's
// 150 and 180 lines inside the globe scene, and a haze layer whose density follows the interpolated readings (illustration).
// Music: user-supplied "DESIRE (Slowed)", 117 BPM; its drop (28.98 s in the file) lands when Klang breaks 180 at the 5 ptg hour.

type Row = [string, string, number, number, number[]];
const DATA = H24 as unknown as {hours: string[]; rows: Row[]};
const ROWS = DATA.rows;
const NH = DATA.hours.length - 1; // 24 steps
const KM_PER = 0.28;
const BEAT = 60 / 117.45;
const INTRO = 2.4;
const LAPSE: [number, number] = [4.8, 11.0];
const DROP = LAPSE[1];
const BUKA_AT = DROP + 4 * BEAT;
const JOHOR_AT = DROP + 6 * BEAT;
const CARD: [number, number] = [16.5, 28.5];
const BADGE_AT = DROP + 35 * BEAT; // 28.89
const DUR = 35;

const hourAt = (t: number) => NH * ramp(t, LAPSE[0], LAPSE[1]);
/** Hold each hour, then ease into the next in the last 35 % of the step, so a crossing lands on the hour it happened. */
const valueAt = (v: number[], h: number) => {
  const i = Math.min(NH, Math.floor(h));
  if (i >= NH) return v[NH];
  const f = h - i;
  const k = f < 0.65 ? 0 : (f - 0.65) / 0.35;
  return v[i] + (v[i + 1] - v[i]) * k * k * (3 - 2 * k);
};
const crossT = (v: number[], th: number) => {
  const i = v.findIndex((x) => x > th);
  return i <= 0 ? -1 : LAPSE[0] + (i / NH) * (LAPSE[1] - LAPSE[0]);
};

const KEY: Record<string, {label: string; slotX: number}> = {
  Klang: {label: 'KLANG', slotX: 185},
  Nilai: {label: 'NILAI', slotX: 415},
  'Bukit Rambai': {label: 'BUKIT RAMBAI', slotX: 650},
  'Pasir Gudang': {label: 'PASIR GUDANG', slotX: 890},
};
const SHEET = {lat0: 1.35, lat1: 3.35, lon0: 101.25, lon1: 104.3};
const DEG = Math.PI / 180;
const IN_SHEET = ROWS.filter(([, , la, lo]) => la >= SHEET.lat0 - 0.05 && la <= SHEET.lat1 && lo >= SHEET.lon0 && lo <= SHEET.lon1);
const growK = (t: number) => ramp(t, LAPSE[0] - 0.4, LAPSE[0] + 0.3);
// The data layers end when the card comes in; after it only the map and the closing badge return (they collided, 14 Okt).
const mapOn = (t: number, cover: number) => (1 - cover) * ramp(t, INTRO + 0.6, INTRO + 1.4) * (1 - ramp(t, CARD[0] - 0.4, CARD[0]));

// ---------- real 3D: columns and ceilings inside the globe scene ----------
const Ceiling3D: React.FC<{api: number; k: number; hot?: boolean}> = ({api, k, hot}) => {
  const geo = useMemo(
    () => new SphereGeometry(R + api * KM_PER * KM, 48, 24, (SHEET.lon0 + 180) * DEG, (SHEET.lon1 - SHEET.lon0) * DEG, (90 - SHEET.lat1) * DEG, (SHEET.lat1 - SHEET.lat0) * DEG),
    [api],
  );
  if (k <= 0) return null;
  return (
    <mesh geometry={geo} renderOrder={30}>
      <meshBasicMaterial color={hot ? AMBER : '#F2F1EC'} transparent opacity={(hot ? 0.1 : 0.05) * k} side={DoubleSide} depthWrite={false} />
    </mesh>
  );
};

/** Haze as soft sprites low over the map, inside the 3D scene so tall columns rise out of it (illustration, density from readings). */
const HazeSprites: React.FC<{t: number; vis: number}> = ({t, vis}) => {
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
  const h = hourAt(t);
  return (
    <>
      {PUFFS.map((p, i) => {
        const a = Math.min(1, Math.max(0, (idw(p.lat, p.lon, h) - 90) / 120)) * 0.42 * vis;
        if (a <= 0.01) return null;
        const pos = ll(p.lat + 0.05 * Math.sin(t * 0.35 + i), p.lon + 0.07 * Math.cos(t * 0.27 + i * 1.7), R + (4 + 9 * p.s) * KM);
        const size = 0.55 + 0.45 * p.s;
        return (
          <sprite key={i} position={pos} scale={[size, size, 1]} renderOrder={15}>
            <spriteMaterial map={tex} transparent opacity={a} depthWrite={false} />
          </sprite>
        );
      })}
    </>
  );
};

const AirScene3D: React.FC<{t: number; frame: number}> = ({t}) => {
  const vis = ramp(t, INTRO + 0.6, INTRO + 1.4) * (1 - ramp(t, CARD[0] - 0.5, CARD[0]));
  if (vis <= 0.01) return null;
  return (
    <>
      <HazeSprites t={t} vis={vis * ramp(t, 4.4, 5.2)} />
      <Ceiling3D api={150} k={ramp(t, LAPSE[0] - 0.6, LAPSE[0]) * vis} />
      <Ceiling3D api={180} k={ramp(t, LAPSE[0], LAPSE[0] + 0.6) * vis} hot />
    </>
  );
};

// ---------- haze: puffs whose density follows the readings (inverse-distance weighted) ----------
const PUFFS = (() => {
  const out: {lat: number; lon: number; s: number}[] = [];
  for (let la = 1.3; la <= 3.9; la += 0.2) for (let lo = 100.9; lo <= 104.4; lo += 0.24) out.push({lat: la, lon: lo, s: Math.abs(Math.sin(la * 91.7 + lo * 37.3))});
  return out;
})();
const idw = (lat: number, lon: number, h: number) => {
  let num = 0;
  let den = 0;
  for (const [, , la, lo, v] of ROWS) {
    const d2 = (la - lat) ** 2 + ((lo - lon) * Math.cos(lat * DEG)) ** 2 + 0.01;
    const w = 1 / (d2 * d2);
    num += w * valueAt(v, h);
    den += w;
  }
  return num / den;
};

// ---------- HTML layer: station rail, ceiling outlines, clock, legend, stamps ----------
const outline = (proj: Proj, api: number) =>
  [
    [SHEET.lat0, SHEET.lon0],
    [SHEET.lat0, SHEET.lon1],
    [SHEET.lat1, SHEET.lon1],
    [SHEET.lat1, SHEET.lon0],
  ]
    .map(([la, lo]) => proj(la, lo, api * KM_PER))
    .map((p) => `${p.x},${p.y}`)
    .join(' ');

const DAY = ['SELASA 13 OKT', 'RABU 14 OKT'];
const Clock: React.FC<{t: number}> = ({t}) => {
  const h = hourAt(t);
  const i = Math.min(NH, Math.floor(h));
  const [md, hh] = DATA.hours[i].split('T');
  const hour = Number(hh);
  const over150 = IN_SHEET.filter(([, , , , v]) => v[i] > 150).length;
  const k = ramp(t, LAPSE[0] - 0.6, LAPSE[0] - 0.2);
  const p = h / NH;
  return (
    <div style={{position: 'absolute', left: 72, top: 788, opacity: k, display: 'flex', gap: 18, alignItems: 'center', background: 'rgba(5,5,5,0.82)', border: `2px solid ${AMBER}`, padding: '10px 18px 10px 12px', fontFamily: MONO}}>
      <svg width={86} height={86} viewBox="0 0 86 86">
        <circle cx={43} cy={43} r={36} fill="none" stroke="#2A2A28" strokeWidth={8} />
        <circle cx={43} cy={43} r={36} fill="none" stroke={AMBER} strokeWidth={8} strokeDasharray={`${2 * Math.PI * 36 * p} 999`} transform="rotate(-90 43 43)" />
        <text x={43} y={50} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.ink}>24J</text>
      </svg>
      <div>
        <div style={{fontSize: 17, letterSpacing: 2, color: '#BDBCB6'}}>BACAAN JAS</div>
        <div style={{fontSize: 52, fontWeight: 800, color: AMBER, lineHeight: 1}}>{`${String(hour).padStart(2, '0')}:00`}</div>
        <div style={{fontSize: 18, color: C.ink, marginTop: 2}}>{md === '10-13' ? DAY[0] : DAY[1]}</div>
      </div>
      <div style={{borderLeft: '1px solid rgba(255,176,0,0.4)', paddingLeft: 16}}>
        <div style={{fontSize: 17, letterSpacing: 1.5, color: '#BDBCB6'}}>ATAS 150</div>
        <div style={{fontSize: 52, fontWeight: 800, color: C.ink, lineHeight: 1}}>{over150}</div>
        <div style={{fontSize: 18, color: C.ink, marginTop: 2}}>daripada {IN_SHEET.length} stesen di peta</div>
      </div>
    </div>
  );
};

const LEG: [number, string, boolean][] = [
  [180, 'AMBANG TUTUP KPM', true],
  [150, 'JIKA 3 HARI BERTURUT', false],
];
const Legend: React.FC<{k: number}> = ({k}) => (
  <div style={{position: 'absolute', left: 72, top: 708, display: 'flex', gap: 22, fontFamily: MONO, opacity: k}}>
    {LEG.map(([api, text, hot]) => (
      <div key={api} style={{display: 'flex', alignItems: 'center', gap: 8}}>
        <div style={{width: 34, height: 0, borderTop: `${hot ? 4 : 3}px ${hot ? 'solid' : 'dashed'} ${hot ? AMBER : C.ink}`}} />
        <div style={{fontSize: 22, fontWeight: 800, color: hot ? AMBER : C.ink}}>{api}</div>
        <div style={{fontSize: 16, letterSpacing: 1, color: C.ink, background: 'rgba(5,5,5,0.7)', padding: '2px 6px'}}>{text}</div>
      </div>
    ))}
  </div>
);

const AirHUD: React.FC<OverlayProps> = ({t, frame, proj, cover}) => {
  const vis = mapOn(t, cover);
  if (vis <= 0.01) return null;
  const h = hourAt(t);
  const k = growK(t);
  const keyed = ROWS.filter(([n]) => KEY[n]);
  const stampOff = 1 - ramp(t, CARD[0] - 0.4, CARD[0] - 0.1);
  const klang = KEY.Klang;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: vis}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <defs>
          <linearGradient id="colg" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor={AMBER} stopOpacity={1} />
            <stop offset="1" stopColor={AMBER} stopOpacity={0.55} />
          </linearGradient>
        </defs>
        {[...IN_SHEET]
          .sort((a, b) => proj(a[2], a[3]).y - proj(b[2], b[3]).y)
          .map(([name, , la, lo, v]) => {
            const api = valueAt(v, h);
            const b = proj(la, lo);
            const tip = proj(la, lo, api * KM_PER * k);
            const mid = proj(la, lo, Math.min(api, 180) * KM_PER * k);
            const hot = api > 150;
            return (
              <g key={name}>
                <ellipse cx={b.x} cy={b.y} rx={22} ry={8} fill={hot ? AMBER : C.ink} opacity={0.45} />
                <line x1={b.x} y1={b.y} x2={tip.x} y2={tip.y} stroke={hot ? AMBER : '#BDBCB6'} strokeWidth={18} strokeLinecap="round" opacity={0.18} />
                <line x1={b.x} y1={b.y} x2={mid.x} y2={mid.y} stroke={hot ? AMBER : '#BDBCB6'} strokeWidth={8} strokeLinecap="round" />
                {api > 180 ? <line x1={mid.x} y1={mid.y} x2={tip.x} y2={tip.y} stroke="#FFF6DA" strokeWidth={11} strokeLinecap="round" /> : null}
                <circle cx={tip.x} cy={tip.y} r={6} fill="#FFF6DA" />
              </g>
            );
          })}
        <polygon points={outline(proj, 150)} fill="none" stroke={C.ink} strokeWidth={2} strokeDasharray="10 8" opacity={0.7 * ramp(t, LAPSE[0] - 0.6, LAPSE[0])} />
        <polygon points={outline(proj, 180)} fill="none" stroke={AMBER} strokeWidth={3} opacity={0.9 * ramp(t, LAPSE[0], LAPSE[0] + 0.6)} />
        {keyed.map(([name, , la, lo, v]) => {
          const tip = proj(la, lo, valueAt(v, h) * KM_PER * k);
          return <line key={name} x1={KEY[name].slotX} y1={420} x2={tip.x} y2={tip.y - 8} stroke={AMBER} strokeWidth={2} strokeDasharray="6 6" opacity={k} />;
        })}
      </svg>
      {keyed.map(([name, , , , v]) => {
        const val = Math.round(valueAt(v, h));
        const over = val > 180;
        const ct = crossT(v, 180);
        const pop = ct > 0 ? ramp(t, ct, ct + 0.25) : 0;
        return (
          <React.Fragment key={name}>
            <div style={{position: 'absolute', left: KEY[name].slotX, top: 330, transform: 'translateX(-50%)', opacity: k, background: over ? AMBER : 'rgba(5,5,5,0.86)', border: `2px solid ${AMBER}`, padding: '6px 14px', fontFamily: MONO, whiteSpace: 'nowrap', textAlign: 'center'}}>
              <div style={{fontSize: 44, fontWeight: 800, color: over ? C.bg : AMBER, lineHeight: 1}}>{val}</div>
              <div style={{fontSize: 18, color: over ? C.bg : C.ink, marginTop: 4, letterSpacing: 1}}>{KEY[name].label}</div>
            </div>
            {pop > 0 ? (
              <div style={{position: 'absolute', left: KEY[name].slotX, top: 436, transform: `translateX(-50%) scale(${0.6 + 0.4 * pop})`, opacity: pop, background: C.ink, color: C.bg, fontFamily: MONO, fontWeight: 800, fontSize: 19, letterSpacing: 1.5, padding: '3px 10px', whiteSpace: 'nowrap'}}>TEMBUS 180</div>
            ) : null}
          </React.Fragment>
        );
      })}
      <Legend k={ramp(t, LAPSE[0] - 0.6, LAPSE[0])} />
      <Clock t={t} />
      <div style={{position: 'absolute', left: klang.slotX + 150, top: 560}}>
        <Stamp text="KLANG TEMBUS 180" k={ramp(t, DROP, DROP + 0.25) * (1 - ramp(t, BUKA_AT - 0.35, BUKA_AT - 0.1))} size={44} rot={-6} />
      </div>
      <div style={{position: 'absolute', left: 330, top: 585}}>
        <Stamp text="BUKA ESOK" k={ramp(t, BUKA_AT, BUKA_AT + 0.3) * stampOff} size={50} rot={-7} />
      </div>
      <div style={{position: 'absolute', left: 805, top: 662}}>
        <Stamp text="JOHOR TUTUP HINGGA 16 OKT" k={ramp(t, JOHOR_AT, JOHOR_AT + 0.3) * stampOff} size={22} rot={5} color={C.ink} />
      </div>
      <div style={{position: 'absolute', right: 72, top: 760, fontFamily: MONO, fontSize: 14, letterSpacing: 1, color: '#8C8C88', opacity: k}}>JEREBU: ILUSTRASI IKUT BACAAN</div>
    </div>
  );
};

// ---------- cold open: the school notice parents got today, then the reading ----------
const ColdOpen: React.FC<OverlayProps> = ({t}) => {
  const out = ramp(t, INTRO - 0.25, INTRO + 0.15);
  if (out >= 1) return null;
  const phone = ramp(t, 0.05, 0.45);
  const note = ramp(t, 0.45, 0.75);
  const slam = ramp(t, 1.55, 1.75);
  const buzz = t > 0.12 && t < 0.6 ? Math.sin(t * 140) * 5 : 0;
  return (
    <AbsoluteFill style={{opacity: 1 - out, transform: `scale(${1 + 0.25 * out})`}}>
      <AbsoluteFill style={{background: C.bg}} />
      <Img src={staticFile('shared/assets/haze_kl_2026-09_cc0.jpg')} style={{position: 'absolute', left: -1330, top: 0, height: 1920, filter: 'grayscale(1) sepia(0.35) contrast(1.1) brightness(0.5)', transform: `scale(${1.08 + 0.05 * t})`, transformOrigin: '60% 45%'}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(5,5,5,0.6), rgba(5,5,5,0.25) 40%, rgba(5,5,5,0.85))'}} />
      <div style={{position: 'absolute', left: 230, top: 330, width: 620, height: 1060, transform: `translateY(${(1 - phone) * 600}px) translateX(${buzz}px) rotate(${-2 + buzz * 0.1}deg)`, borderRadius: 64, background: '#0B0B0A', border: '10px solid #1F1F1D', boxShadow: '0 40px 90px rgba(0,0,0,0.7)', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 60, textAlign: 'center', fontFamily: MONO, color: C.ink}}>
          <div style={{fontSize: 24, letterSpacing: 3, color: '#BDBCB6'}}>RABU, 14 OKTOBER</div>
          <div style={{fontSize: 120, fontWeight: 800, letterSpacing: -4, lineHeight: 1.05}}>18:00</div>
        </div>
        <div style={{position: 'absolute', left: 28, right: 28, top: 300, opacity: note, transform: `translateY(${(1 - note) * -40}px)`, background: 'rgba(242,241,236,0.95)', borderRadius: 28, padding: '22px 24px', color: PAPER.ink, fontFamily: MONO}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <div style={{width: 46, height: 46, borderRadius: 12, background: AMBER, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 26}}>!</div>
            <div style={{fontSize: 22, fontWeight: 800}}>Makluman sekolah</div>
            <div style={{marginLeft: 'auto', fontSize: 18, color: PAPER.mid}}>baru</div>
          </div>
          <div style={{fontSize: 27, fontWeight: 700, lineHeight: 1.3, marginTop: 14}}>Sekolah dibuka semula esok, Khamis 15 Okt. Murid digalakkan memakai pelitup muka.</div>
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 40, textAlign: 'center', fontFamily: MONO, fontSize: 16, letterSpacing: 2, color: '#8C8C88'}}>ILUSTRASI</div>
      </div>
      {slam > 0 ? (
        <div style={{position: 'absolute', left: 540, top: 1000}}>
          <Stamp text="IPU KLANG 181" k={slam} size={70} rot={-7} />
        </div>
      ) : null}
      {slam > 0 ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1110, textAlign: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 800, color: C.ink, opacity: ramp(t, 1.75, 1.95)}}>{'pukul 5 petang tadi'}</div>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------- the card (plain words only, see feedback-plain-labels) ----------
const NOTES = [
  ['Selangor dan Sarawak:', 'ibu bapa boleh tak hantar anak ke sekolah, tapi wajib maklum pihak sekolah.'],
  ['Melaka:', 'buka tertakluk pengesahan bacaan IPU terkini.'],
];
const StatusCard: React.FC<{t: number; frame: number}> = ({t, frame}) => (
  <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
    <Head title="KHAMIS, 15 OKT" tag="STATUS SEKOLAH" t={t} frame={frame} />
    <Rule />
    <div style={{position: 'absolute', left: 64, top: 200}}>
      <FlapBoard
        t={t}
        frame={frame}
        cols={[10, 5, 6]}
        heads={['NEGERI', 'SEKOLAH', 'HINGGA']}
        rows={[
          {from: 'SELANGOR', to: 'BUKA', status: '', ok: true},
          {from: 'N.SEMBILAN', to: 'BUKA', status: '', ok: true},
          {from: 'MELAKA', to: 'BUKA', status: '', ok: true},
          {from: 'PAHANG', to: 'BUKA', status: '', ok: true},
          {from: 'SARAWAK', to: 'BUKA', status: '', ok: true},
          {from: 'JOHOR', to: 'TUTUP', status: '16 OKT', ok: false},
        ]}
      />
    </div>
    {NOTES.map(([who, text], i) => (
      <div key={who} style={{position: 'absolute', left: 64, right: 64, top: 600 + i * 120, fontSize: 30, fontWeight: 700, lineHeight: 1.3, opacity: ramp(t, 2.9 + i * 0.5, 3.3 + i * 0.5)}}>
        <span style={{background: AMBER, padding: '0 6px', fontWeight: 800}}>{who}</span> {text}
      </div>
    ))}
    <Band k={ramp(t, 5.2, 5.6)} big="SEMAK NOTIS PPD" small="Status sekolah ditentukan setiap hari ikut bacaan IPU (KPM)" />
  </div>
);

const sekolah2: Story = {
  dur: DUR,
  date: '14//OKT//2026',
  tag: 'TERKINI',
  headSize: 60,
  textDelay: INTRO,
  head: [
    [{w: 'SEKOLAH', s: 'b'}, {w: 'BUKA ESOK', s: 'a'}],
    [{w: 'IPU KLANG'}, {w: '181', s: 'a'}],
    [{w: 'SEMALAM', s: 'b'}, {w: '150'}],
  ],
  brief: 'Sekolah di Selangor, N. Sembilan, Melaka, Pahang dan Sarawak buka esok. Dalam 24 jam, IPU Klang naik dari 150 ke 181. Pukul 5 petang, 27 daripada 68 stesen masih tidak sihat. Ambang tutup KPM: IPU melebihi 180, atau 150 tiga hari berturut.',
  pill: 'JPN via Bernama, JAS',
  sources: [
    'prn.bernama.com/n9/news.php?id=2620241',
    'bernama.com/bm/news.php?id=2620225',
    'eqms.doe.gov.my/APIMS/main (13 hingga 14 Okt)',
    'malaysiakini.com/news/886611',
    'nst.com.my/news/nation/2026/10/1552533',
  ],
  barcode: ['PAKSI\\RADAR', '14.10.2026', 'SEMENANJUNG'],
  patches: [
    WORLD,
    {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'},
    {tex: 'selatan.jpg', box: [100.6, 1.2, 104.6, 4.3], height: 'selatan_h.png', reliefKm: 18, maskA: 'selatan_buka.png', maskB: 'selatan_johor.png'},
  ],
  cam: [
    {t: 0, lat: 4.0, lon: 108, alt: 26000},
    {t: 2.2, lat: 4.0, lon: 108, alt: 26000},
    {t: 4.6, lat: 2.7, lon: 102.55, alt: 1320, tilt: 30, head: -18},
    {t: DROP, lat: 2.7, lon: 102.55, alt: 1260, tilt: 34, head: -12},
    {t: 14.5, lat: 2.7, lon: 102.6, alt: 1270, tilt: 34, head: -6},
    {t: CARD[0], lat: 2.7, lon: 102.6, alt: 1300, tilt: 33, head: -4},
    {t: CARD[1], lat: 2.7, lon: 102.6, alt: 1450, tilt: 26, head: -10},
    {t: 31.5, lat: 3.0, lon: 103.0, alt: 2800, tilt: 10, head: 10},
    {t: DUR, lat: 4.0, lon: 108, alt: 26000},
  ],
  fillAlt: [600, 3000],
  hl: {
    'seasia_malaysia.png': light(INTRO + 2.0, 30.6),
    'selatan_buka.png': (t) => (0.25 * ramp(t, 4.6, 5.2) + 0.75 * light(BUKA_AT, 99)(t)) * (1 - ramp(t, 30.6, 31.4)),
    'selatan_johor.png': light(JOHOR_AT, 30.6),
  },
  badges: [{lat: 2.5, lon: 102.6, on: [[BADGE_AT, DUR - 2.6]], label: 'PUKUL 5 PETANG', big: '27', unit: 'STESEN', sub: 'TIDAK SIHAT DARIPADA 68', slam: true}],
  pins: [],
  hits: [1.55, DROP - BEAT, DROP, BUKA_AT, BADGE_AT],
  scene3d: AirScene3D,
  overlay: AirHUD,
  top: ColdOpen,
  card: {from: CARD[0], to: CARD[1], credit: 'SUMBER: JPN VIA BERNAMA, KPM, JAS', Body: StatusCard},
  cues: [
    {at: 0.1, sfx: 'vibrate', vol: 0.55},
    {at: 0.45, sfx: 'notif', vol: 0.45},
    {at: 0.85, sfx: 'bell', vol: 0.5},
    {at: 1.55, sfx: 'impact', vol: 0.75},
    {at: 2.15, sfx: 'whoosh', vol: 0.5},
    ...Array.from({length: NH + 1}, (_, i) => ({at: LAPSE[0] + (i / NH) * (LAPSE[1] - LAPSE[0]), sfx: 'blip', vol: 0.09})),
    {at: DROP - BEAT, sfx: 'impact', vol: 0.5},
    {at: DROP, sfx: 'impact', vol: 0.8},
    {at: BUKA_AT, sfx: 'impact', vol: 0.6},
    {at: JOHOR_AT, sfx: 'impact', vol: 0.45},
    ...cardCues(CARD[0], CARD[1]),
    {at: BADGE_AT, sfx: 'impact', vol: 0.65},
    {at: 31.5, sfx: 'whoosh', vol: 0.35},
  ],
  music: {src: 'user/desire_slowed.mp3', start: 28.98 - DROP, vol: 0.55},
};

export const RadarSekolahBukaBold = makeRadar(sekolah2);
