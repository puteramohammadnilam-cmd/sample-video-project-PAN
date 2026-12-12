import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ACCENT, ease, pop} from '../../components/lab/hud';
import {CamKey, Globe, camAt, projector} from '../radar/globe';
import {SEASIA, WORLD} from '../radar/card';
import {Pin, decode, ramp} from '../radar/ui';
import FIRMS from '../radar/jerebu2/firms.json';

// L02: real NASA FIRMS VIIRS (NOAA-20) detections, 7 to 13 Okt 2026 (37,105 in Sumatera + Kalimantan; 3,393 thinned points drawn).
// L06: 372 of those points lift off the map and become WALHI's 372 companies; about 26 flip to Malaysia-linked (7%).
// The 372 dots are illustrative units, not the companies' real locations (WALHI published no map).
type F = {count: number; by_date: Record<string, number>; pts: [number, number, number, string][]};
const DATA = FIRMS as unknown as F;
const PATCHES = [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_idn.png', maskB: 'seasia_malaysia.png'}];
const SHIFT = 330; // the globe's target sits at 33% of the frame; push the map down into the viz region (y 640 to 1500)
const DAYS = Object.keys(DATA.by_date).sort();

export const FIRES = {days: [0.7, 4.0] as [number, number], johor: 4.6} as const;
const dayAt = (d: number) => FIRES.days[0] + ((d - 7) / 6) * (FIRES.days[1] - FIRES.days[0]);

const FIRE_CAM: CamKey[] = [
  {t: 0, lat: 2.6, lon: 107.6, alt: 8200},
  {t: 7, lat: 1.6, lon: 107.4, alt: 6600, tilt: 10},
];
const WAFFLE_CAM: CamKey[] = [
  {t: 0, lat: 1.4, lon: 108.2, alt: 7400, tilt: 6},
  {t: 8, lat: 1.2, lon: 108.2, alt: 7000, tilt: 8},
];

const Dots: React.FC<{proj: ReturnType<typeof projector>; t: number; fade: number; dim?: number}> = ({proj, t, fade, dim = 1}) => (
  <svg width={W} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible', opacity: fade}}>
    <defs>
      <radialGradient id="hsj">
        <stop offset="0" stopColor="#FFF6DA" />
        <stop offset="0.35" stopColor={ACCENT} />
        <stop offset="1" stopColor={ACCENT} stopOpacity={0} />
      </radialGradient>
    </defs>
    {DATA.pts.map(([la, lo, day], i) => {
      const at = dayAt(day);
      if (t < at) return null;
      const p = proj(la, lo);
      return <circle key={i} cx={p.x} cy={p.y} r={5.5 * (1 + 1.6 * (1 - ramp(t, at, at + 0.35)))} fill="url(#hsj)" opacity={0.85 * dim} />;
    })}
  </svg>
);

const Counter: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const k = ease(t, 0.5, 0.9);
  const shown = DAYS.reduce((sum, d) => sum + (t >= dayAt(Number(d.slice(-2))) ? DATA.by_date[d] : 0), 0);
  const day = DAYS.filter((d) => t >= dayAt(Number(d.slice(-2)))).pop();
  return (
    <div style={{position: 'absolute', left: 72, top: 1280, opacity: k, background: 'rgba(5,5,5,0.86)', border: `2px solid ${ACCENT}`, padding: '14px 22px', fontFamily: MONO}}>
      <div style={{fontSize: 19, letterSpacing: 2, color: C.mid}}>TITIK PANAS SATELIT</div>
      <div style={{fontFamily: SANS, fontSize: 92, fontWeight: 800, color: ACCENT, lineHeight: 1, letterSpacing: -3, marginTop: 4}}>{shown.toLocaleString('en-US')}</div>
      <div style={{fontSize: 21, color: C.ink, marginTop: 6}}>{decode(day ? `${Number(day.slice(-2))} OKT 2026` : ' ', 1, frame)}</div>
    </div>
  );
};

const Scrim: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(180deg, #050505 0%, rgba(5,5,5,0.92) 30%, rgba(5,5,5,0.15) 42%, rgba(5,5,5,0) 70%, rgba(5,5,5,0.7) 92%)'}} />;

export const Fires: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const pose = camAt(FIRE_CAM, t);
  const proj = projector(pose);
  const j = proj(1.85, 103.45);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, top: SHIFT, width: W, height: 1920}}>
        <Globe patches={PATCHES} pose={pose} hl={{'seasia_idn.png': 0.55, 'seasia_malaysia.png': 0.35 + 0.65 * ramp(t, FIRES.johor - 0.4, FIRES.johor)}} fillAlt={[4000, 14000]} />
        <Dots proj={proj} t={t} fade={1} />
        <Pin x={j.x} y={j.y} k={ramp(t, FIRES.johor, FIRES.johor + 0.5)} t={t} frame={frame} label="JOHOR" sub="1,198 SEKOLAH DITUTUP" side="right" icon="flag_malaysia_pd.svg" />
      </div>
      <Scrim />
      <Counter t={t} frame={frame} />
    </AbsoluteFill>
  );
};

// ---------- L06: 372 companies ----------
const N = 372;
const COLS = 31;
const PITCH = 29;
const GRID = {x: 90, y: 690} as const;
const PICK = Array.from({length: N}, (_, i) => DATA.pts[Math.floor((i * DATA.pts.length) / N)]);
// about 26 Malaysia-linked tiles, spread deterministically through the grid
const hash = (i: number) => {
  const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};
const MY_LIST = Array.from({length: N}, (_, i) => i).sort((a, b) => hash(a) - hash(b)).slice(0, 26);
const MY = new Set(MY_LIST);
export const WAFFLE = {lift: 0.9, land: 2.9, flip: 3.3, pct: 4.8} as const;

export const Waffle: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const pose = camAt(WAFFLE_CAM, t);
  const proj = projector(pose);
  const mapFade = 1 - 0.75 * ramp(t, WAFFLE.lift, WAFFLE.land);
  const landed = PICK.filter((_, i) => t >= WAFFLE.lift + (i / N) * 1.4 + 0.6).length;
  const myK = ease(t, WAFFLE.flip + 1.0, WAFFLE.flip + 1.4);
  const pct = pop(t, WAFFLE.pct, WAFFLE.pct + 0.35);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, top: SHIFT, width: W, height: 1920, opacity: mapFade}}>
        <Globe patches={PATCHES} pose={pose} hl={{'seasia_idn.png': 0.5, 'seasia_malaysia.png': 0.3}} dim={0.8} fillAlt={[4000, 14000]} />
        <Dots proj={proj} t={99} fade={1 - ramp(t, WAFFLE.lift, WAFFLE.lift + 0.6)} dim={0.6} />
      </div>
      <Scrim />
      <svg width={W} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        {PICK.map(([la, lo], i) => {
          const p = proj(la, lo);
          const from = {x: p.x, y: p.y + SHIFT};
          const to = {x: GRID.x + (i % COLS) * PITCH, y: GRID.y + Math.floor(i / COLS) * PITCH};
          const s0 = WAFFLE.lift + (i / N) * 1.4;
          const k = ease(t, s0, s0 + 0.6);
          const x = from.x + (to.x - from.x) * k;
          const y = from.y + (to.y - from.y) * k - Math.sin(Math.PI * k) * 120;
          const my = MY.has(i);
          const flip = my ? ramp(t, WAFFLE.flip + (MY_LIST.indexOf(i) / 26) * 0.9, WAFFLE.flip + (MY_LIST.indexOf(i) / 26) * 0.9 + 0.2) : 0;
          const size = 6 + 19 * k;
          return <rect key={i} x={x - size / 2} y={y - size / 2} width={size} height={size} rx={k < 1 ? size / 2 : 2} fill={flip > 0.5 ? ACCENT : k < 1 ? ACCENT : '#3A3A37'} opacity={t < s0 ? 0 : 0.95} transform={flip > 0 && flip < 1 ? `translate(${x} ${y}) scale(${Math.abs(1 - 2 * flip)} 1) translate(${-x} ${-y})` : undefined} />;
        })}
      </svg>
      <div style={{position: 'absolute', left: 90, top: GRID.y - 52, fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: C.ink, opacity: ease(t, WAFFLE.lift + 0.6, WAFFLE.lift + 1.0)}}>
        <span style={{color: ACCENT}}>{landed}</span> SYARIKAT, KONSESI TERBAKAR (WALHI)
      </div>
      <div style={{position: 'absolute', left: 90, top: GRID.y + 12 * PITCH + 26, display: 'flex', alignItems: 'center', gap: 16, opacity: myK, transform: `translateY(${(1 - myK) * 20}px)`}}>
        <div style={{width: 64, height: 64, borderRadius: '50%', background: '#0B0B0A', border: `2px solid ${ACCENT}`, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>
          <Img src={staticFile('shared/assets/flag_malaysia_pd.svg')} style={{width: 46, height: 46, objectFit: 'contain'}} />
        </div>
        <div style={{fontFamily: SANS, fontSize: 40, fontWeight: 800, color: C.ink}}>
          <span style={{color: ACCENT}}>kira-kira 26</span> berkait Malaysia
        </div>
      </div>
      {pct > 0 ? (
        <div style={{position: 'absolute', left: 90, top: GRID.y + 12 * PITCH + 120, display: 'flex', alignItems: 'flex-end', gap: 28}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 250, lineHeight: 0.9, letterSpacing: -10, color: ACCENT, transform: `scale(${1.8 - 0.8 * pct})`, transformOrigin: '0 80%', opacity: Math.min(1, pct * 3)}}>7%</div>
          <div style={{fontFamily: MONO, fontSize: 24, lineHeight: 1.4, color: C.ink, paddingBottom: 18, opacity: ease(t, WAFFLE.pct + 0.4, WAFFLE.pct + 0.8)}}>
            selebihnya<br />
            <span style={{color: ACCENT, fontWeight: 500}}>kira-kira 93%</span><br />
            tak berkait Malaysia
          </div>
        </div>
      ) : null}
      <div style={{position: 'absolute', left: 90, top: 1480, fontFamily: MONO, fontSize: 15, letterSpacing: 1, color: C.mid, opacity: ease(t, WAFFLE.land, WAFFLE.land + 0.4)}}>ILUSTRASI: SATU PETAK SATU SYARIKAT, BUKAN LOKASI SEBENAR</div>
    </AbsoluteFill>
  );
};
