import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {useBeat} from '../../lib/timeline';
import {CamKey, Globe, camAt, projector} from '../radar/globe';
import {ASIA, WORLD} from '../radar/card';
import {Arc3D, LL} from '../radar/fxBold';

// Globe beats of FOKUS Perancis (F01 to F03, F20 to F21). One camera path per run of lines, keyed on time since the
// run's first line, so the move carries across line changes. Facts: research/fokus_perancis_facts.md (D6, D14, D2, F4).

const AMBER = BRAND.accent;
const PATCHES = [
  WORLD,
  {tex: 'europe.jpg', box: [-12, 34, 32, 60] as [number, number, number, number], maskA: 'europe_france.png'},
  {tex: 'france.jpg', box: [-6, 41, 10.5, 51.6] as [number, number, number, number], maskA: 'france_france.png'},
  {tex: 'asia.jpg', box: ASIA, maskA: 'asia_malaysia.png'},
];

/** Cities named in the 17 Okt reports (D14); labels on the larger ones only, the rest are dots. */
const CITIES: {name: string; lat: number; lon: number; label?: 'left' | 'right'}[] = [
  {name: 'PARIS', lat: 48.857, lon: 2.352, label: 'right'},
  {name: 'MARSEILLE', lat: 43.297, lon: 5.37, label: 'right'},
  {name: 'LYON', lat: 45.764, lon: 4.836, label: 'right'},
  {name: 'BORDEAUX', lat: 44.838, lon: -0.579, label: 'left'},
  {name: 'STRASBOURG', lat: 48.573, lon: 7.752, label: 'right'},
  {name: 'NICE', lat: 43.71, lon: 7.262},
  {name: 'RENNES', lat: 48.117, lon: -1.678, label: 'left'},
  {name: 'GRENOBLE', lat: 45.189, lon: 5.725},
  {name: 'LIMOGES', lat: 45.834, lon: 1.261, label: 'left'},
  {name: 'MULHOUSE', lat: 47.751, lon: 7.336},
  {name: 'SAINT-ÉTIENNE', lat: 45.44, lon: 4.387},
];
const PARIS: LL = [48.857, 2.352];
const KL: LL = [3.139, 101.687];
const HORMUZ: LL = [26.6, 56.3];

// F01 to F03: France under the hook text, then out to West Asia, France and Malaysia together. f3 = when F03 starts.
const openKeys = (f3: number): CamKey[] => [
  {t: 0, lat: 57.6, lon: 2.6, alt: 5900},
  {t: f3 - 0.6, lat: 57.0, lon: 2.6, alt: 5400},
  {t: f3, lat: 57.0, lon: 2.6, alt: 5400},
  {t: f3 + 2.8, lat: 33, lon: 54, alt: 38000, head: -20},
  {t: f3 + 6.4, lat: 33, lon: 54, alt: 37000, head: -20},
];
// F20 and F21: Paris to Kuala Lumpur, then hold on Malaysia behind the clip.
const SWING: CamKey[] = [
  {t: 0, lat: 46.5, lon: 2.4, alt: 7000},
  {t: 0.3, lat: 46.5, lon: 2.4, alt: 7000},
  {t: 3.2, lat: 5.0, lon: 104.0, alt: 4200},
  {t: 10.0, lat: 5.0, lon: 104.0, alt: 3900},
];

const Chip: React.FC<{x: number; y: number; k: number; title: string; sub?: string; flag?: string; left?: boolean; hot?: boolean}> = ({x, y, k, title, sub, flag, left, hot}) =>
  k > 0 ? (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(${left ? '-100%' : '0'}, -50%) translateY(${(1 - k) * 14}px)`, opacity: k, display: 'flex', alignItems: 'center', gap: 14, background: 'rgba(5,5,5,0.9)', border: `2px solid ${hot ? AMBER : '#3A3A37'}`, padding: '10px 18px', whiteSpace: 'nowrap'}}>
      {flag ? <Img src={staticFile(`shared/assets/${flag}`)} style={{height: 40, width: 60, objectFit: 'cover', filter: 'saturate(0.9)'}} /> : null}
      <div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 32, color: hot ? AMBER : C.ink, lineHeight: 1.05}}>{title}</div>
        {sub ? <div style={{fontFamily: MONO, fontSize: 22, color: '#A9A8A2', marginTop: 4}}>{sub}</div> : null}
      </div>
    </div>
  ) : null;

const Dot: React.FC<{x: number; y: number; k: number; r?: number}> = ({x, y, k, r = 9}) =>
  k > 0 ? <div style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: r, background: AMBER, boxShadow: `0 0 ${18 * k}px ${AMBER}`, transform: `scale(${k})`}} /> : null;

/** F01 to F03 (t = seconds since F01 starts; f2, f3 = when F02 and F03 start). */
export const OpenGlobe: React.FC<{t: number; id: string; f2: number; f3: number}> = ({t, id, f2, f3}) => {
  const {frame} = useBeat();
  const pose = camAt(openKeys(f3), t, (x) => CAMERA(x));
  const proj = projector(pose);
  const lit = prog(t, 0, 0.5, ARRIVE);
  const wide = prog(t, f3 + 0.6, f3 + 2.4, ARRIVE);
  const cityK = (i: number) => prog(t, 0.35 + i * 0.12, 0.75 + i * 0.12, ARRIVE) * (1 - prog(t, f2, f2 + 0.4, LEAVE));
  const scrim = id === 'F02' ? 0.55 * prog(t, f2, f2 + 0.5) * (1 - prog(t, f3 - 0.5, f3)) : 0;
  const counted = prog(t, 1.4, 1.9, ARRIVE) * (1 - prog(t, f2 - 0.4, f2, LEAVE));
  // the wide view moves down the frame so France, West Asia and Malaysia sit under the line's text, not behind it
  const shift = 330 * prog(t, f3, f3 + 2.8, CAMERA);
  return (
    <>
    <div style={{position: 'absolute', inset: 0, transform: `translateY(${shift}px)`}}>
      <Globe patches={PATCHES} pose={pose} hl={{'europe_france.png': lit, 'france_france.png': lit, 'asia_malaysia.png': wide}} fillAlt={[900, 4000]} />
      <div style={{position: 'absolute', inset: 0, background: '#050505', opacity: scrim}} />
      {CITIES.map((c, i) => {
        const p = proj(c.lat, c.lon);
        const k = cityK(i);
        if (!p.visible || k <= 0) return null;
        return (
          <React.Fragment key={c.name}>
            <Dot x={p.x} y={p.y} k={k} r={c.name === 'PARIS' ? 12 : 8} />
            {c.label ? (
              <div style={{position: 'absolute', left: c.label === 'left' ? p.x - 18 : p.x + 18, top: p.y - 15, transform: c.label === 'left' ? 'translateX(-100%)' : 'none', fontFamily: MONO, fontSize: 24, fontWeight: 500, letterSpacing: 1.5, color: C.ink, opacity: k, textShadow: '0 2px 6px #000', whiteSpace: 'nowrap'}}>{c.name === 'PARIS' ? 'PARIS 110,000' : c.name}</div>
            ) : null}
          </React.Fragment>
        );
      })}
      {/* D6: whose count it is, next to the capital */}
      <div style={{position: 'absolute', left: 72, top: 990, fontFamily: MONO, fontSize: 24, letterSpacing: 1.5, color: C.ink, opacity: counted, textShadow: '0 2px 8px #000'}}>KIRAAN KERAJAAN. PENGANJUR KATA 800,000.</div>
      {wide > 0 ? <WideLayer t={t - f3} frame={frame} proj={proj} wide={wide} /> : null}
    </div>
    {/* hides the canvas edge while the view moves down, and keeps the text block dark */}
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 640, background: 'linear-gradient(to bottom, #050505 0%, #050505 45%, rgba(5,5,5,0) 100%)', opacity: prog(t, f3, f3 + 0.8)}} />
    </>
  );
};

const WideLayer: React.FC<{t: number; frame: number; proj: ReturnType<typeof projector>; wide: number}> = ({t, frame, proj, wide}) => {
  const fr = proj(PARIS[0], PARIS[1]);
  const my = proj(KL[0], KL[1]);
  const gulf = proj(HORMUZ[0], HORMUZ[1]);
  const draw1 = prog(t, 2.4, 3.6, CAMERA);
  const draw2 = prog(t, 2.7, 3.9, CAMERA);
  return (
    <>
      <Arc3D proj={proj} a={HORMUZ} b={PARIS} hKm={900} draw={draw1} t={t} frame={frame} thin />
      <Arc3D proj={proj} a={HORMUZ} b={KL} hKm={900} draw={draw2} t={t} frame={frame} thin />
      <Dot x={gulf.x} y={gulf.y} k={wide} r={11} />
      <Chip x={gulf.x - 150} y={gulf.y + 90} k={prog(t, 2.0, 2.5, ARRIVE)} title="ASIA BARAT" sub="PERANG, HARGA MINYAK NAIK" />
      <Chip x={Math.max(40, fr.x - 60)} y={fr.y + 80} k={prog(t, 3.4, 3.8, ARRIVE)} title="PERANCIS" flag="flag_france_pd.svg" />
      <Chip x={Math.min(920, my.x - 30)} y={my.y - 90} k={prog(t, 3.7, 4.1, ARRIVE)} title="MALAYSIA" flag="flag_malaysia_pd.svg" left hot />
    </>
  );
};

/** F20 and F21 (t = seconds since F20 starts). */
export const SwingGlobe: React.FC<{t: number}> = ({t}) => {
  const pose = camAt(SWING, t, (x) => CAMERA(x));
  const proj = projector(pose);
  const my = proj(KL[0], KL[1]);
  const lit = prog(t, 2.6, 3.2, ARRIVE);
  const back = prog(t, 3.6, 4.2); // the clip card takes the frame; the map steps back behind it
  return (
    <>
      <Globe patches={PATCHES} pose={pose} hl={{'europe_france.png': 1 - prog(t, 0.4, 1.4), 'asia_malaysia.png': lit}} fillAlt={[900, 4000]} />
      <div style={{position: 'absolute', inset: 0, background: '#050505', opacity: 0.86 * back}} />
      {my.visible ? <Chip x={my.x + 30} y={my.y + 10} k={prog(t, 2.9, 3.3, ARRIVE) * (1 - back)} title="MALAYSIA" sub="SUBSIDI MINYAK" flag="flag_malaysia_pd.svg" hot /> : null}
    </>
  );
};
