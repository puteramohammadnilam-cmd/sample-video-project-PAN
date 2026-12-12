import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, Stamp, useT} from './kit';
import {BoardSlide, CloseSlide} from './parts';

/** seconds per slide: words / 3 per second */
export const DUR = [9, 12, 14, 11, 12, 9];

// IG carousel, RADAR "46,384 PATI dihantar pulang" (2 Dis 2026). Same facts and wording as the film
// (radar/patipulang/Beats.tsx, post.txt). Map: plain relief plate (public/ig/patipulang/map.jpg). Routes go from Malaysia to each
// country's centre; they are not real travel routes.
const TOTAL = 6;
const P = IG.pad;
const KICK = 'PATI dihantar pulang';
const MAP_NOTE = 'GARISAN KE NEGARA ASAL, BUKAN LALUAN SEBENAR. LEBAR IKUT JUMLAH';
const INK = '#F2F0E8';

type Country = {name: string; label: string; n: number; lat: number; lon: number; flag: string};
const COUNTRIES: Country[] = [
  {name: 'Indonesia', label: 'INDONESIA', n: 17438, lat: -0.971, lon: 114.147, flag: 'flag_indonesia_pd.png'},
  {name: 'Myanmar', label: 'MYANMAR', n: 11569, lat: 21.679, lon: 95.949, flag: 'flag_myanmar_pd.png'},
  {name: 'Bangladesh', label: 'BANGLADESH', n: 5717, lat: 24.302, lon: 89.775, flag: 'flag_bangladesh_pd.png'},
  {name: 'Filipina', label: 'FILIPINA', n: 3825, lat: 16.967, lon: 121.379, flag: 'flag_filipina_pd.png'},
  {name: 'Thailand', label: 'THAILAND', n: 1926, lat: 15.508, lon: 101.32, flag: 'flag_thailand_pd.png'},
];
const MY = {lat: 3.9, lon: 102.3};
const OTHERS = 5909;
const fmt = (n: number) => n.toLocaleString('en-US');
const flagSrc = (f: string) => staticFile(`shared/assets/${f}`);

type View = {s: number; lon0: number; lat0: number; w: number; h: number};
const pt = (v: View, lat: number, lon: number) => ({x: (lon - v.lon0) * v.s, y: (v.lat0 - lat) * v.s});

const ribbon = (a: {x: number; y: number}, b: {x: number; y: number}) => {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const bow = 0.1;
  return `M${a.x.toFixed(1)} ${a.y.toFixed(1)} Q${(mx - dy * bow).toFixed(1)} ${(my + dx * bow).toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
};

/** relief plate (2160x1160 = lon 20..128, lat 48..-10) positioned for the view, plus route ribbons */
const RouteMap: React.FC<{v: View; wMul: number; w0: number; chips: boolean; start: number; step: number}> = ({v, wMul, w0, chips, start, step}) => {
  const t = useT();
  const o = pt(v, MY.lat, MY.lon);
  return (
    <div style={{position: 'relative', width: v.w, height: v.h, overflow: 'hidden'}}>
      <Img src={staticFile('ig/patipulang/map.jpg')} style={{position: 'absolute', width: 2160 * (v.s / 20), height: 1160 * (v.s / 20), left: -(v.lon0 - 20) * v.s, top: -(48 - v.lat0) * v.s, filter: 'brightness(.55) contrast(1.1)'}} />
      <svg width={v.w} height={v.h} style={{position: 'absolute', inset: 0}}>
        {COUNTRIES.map((c, i) => {
          const p = pt(v, c.lat, c.lon);
          const d = prog(t, start + i * step, start + i * step + 0.6, CAMERA);
          if (d <= 0) return null;
          return <path key={c.name} d={ribbon(o, p)} fill="none" stroke={AMBER} strokeOpacity={0.9} strokeWidth={w0 + wMul * (c.n / COUNTRIES[0].n)} strokeLinecap="round" pathLength={1} strokeDasharray={`${d} 1`} />;
        })}
        <circle cx={o.x} cy={o.y} r={11} fill={INK} stroke="#050505" strokeWidth={4} />
      </svg>
      {chips
        ? COUNTRIES.map((c, i) => {
            const p = pt(v, c.lat, c.lon);
            const k = prog(t, start + i * step + 0.5, start + i * step + 0.85, ARRIVE);
            const left = c.name === 'Filipina';
            const below = c.name === 'Indonesia' && chips;
            const pos: React.CSSProperties = left ? {right: v.w - p.x + 26} : below ? {left: p.x - 10} : {left: p.x + 26};
            return (
              <div key={c.name} style={{position: 'absolute', top: p.y - (below ? 78 : 24), ...pos, opacity: k, display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(5,5,5,.9)', padding: '6px 14px 6px 8px', whiteSpace: 'nowrap'}}>
                <Img src={flagSrc(c.flag)} style={{width: 48, height: 32, objectFit: 'cover'}} />
                <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, color: INK}}>{c.label}</span>
                <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: AMBER}}>{fmt(c.n)}</span>
              </div>
            );
          })
        : null}
    </div>
  );
};

/** 1, cover: relief map, five routes draw out of Malaysia, headline static from frame 0 */
export const IgPatipulang1: React.FC = () => {
  const v: View = {s: 16, lon0: 60, lat0: 27, w: 1080, h: 480};
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, right: 0, top: 150}}>
        <RouteMap v={v} wMul={20} w0={3} chips={false} start={0.3} step={0.38} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,#050505 0%,rgba(5,5,5,0) 12%,rgba(5,5,5,0) 88%,#050505 100%)'}} />
      </div>
      <Src style={{position: 'absolute', left: P, top: 636}}>{MAP_NOTE}</Src>
      <div style={{position: 'absolute', left: P, right: P, top: 720}}>
        <Kick>{KICK}</Kick>
        <div style={{margin: '22px 0', fontFamily: SANS, fontWeight: 800, fontSize: 108, lineHeight: 0.98, letterSpacing: -2, wordSpacing: '0.08em'}}>
          <div style={{color: AMBER}}>46,384 PATI</div>
          <div>dihantar pulang.</div>
        </div>
        <Rise at={0.7} dy={16}><p style={{margin: 0, fontSize: 34, lineHeight: 1.35, color: C.mid}}>Dari Malaysia, 1 Jan hingga 5 Okt 2026. Jawapan bertulis KDN di Parlimen kepada Teresa Kok, lapor FMT 1 Dis.</p></Rise>
      </div>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

/** 2, routes map, width by count, flags and figures */
export const IgPatipulang2: React.FC = () => {
  const v: View = {s: 24, lon0: 84, lat0: 26, w: 1080, h: 690};
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 160}}>
        <Kick>{`${KICK}, ke mana`}</Kick>
        <H2 lines={['Ke Indonesia: 17,438.', 'Lima negara teratas.']} size={64} />
      </div>
      <div style={{position: 'absolute', left: 0, top: 440}}>
        <RouteMap v={v} wMul={30} w0={5} chips start={0.3} step={0.4} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,#050505 0%,rgba(5,5,5,0) 8%,rgba(5,5,5,0) 92%,#050505 100%)'}} />
      </div>
      <Src style={{position: 'absolute', left: P, right: P, top: 1146, lineHeight: 1.3}}>{MAP_NOTE}</Src>
      <Src style={{position: 'absolute', left: P, right: P, bottom: 56, lineHeight: 1.3}}>SUMBER: JAWAPAN BERTULIS KDN, LAPOR FMT 1 DIS</Src>
      <Chrome n={2} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 3, count board, bars to scale */
export const IgPatipulang3: React.FC = () => {
  const t = useT();
  const BAR = 920;
  const rows = [...COUNTRIES.map((c) => ({label: c.label, n: c.n, flag: c.flag, note: ''})), {label: 'NEGARA LAIN', n: OTHERS, flag: '', note: 'KIRAAN PAKSI'}];
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 160}}>
        <Kick>{`${KICK}, ikut negara`}</Kick>
        <H2 lines={['Dari 46,384,', 'ini kiraan mengikut negara.']} size={62} />
      </div>
      <div style={{position: 'absolute', left: P, width: BAR, top: 440}}>
        {rows.map((r, i) => {
          const at = 0.3 + i * 0.35;
          const k = prog(t, at, at + 0.7, CAMERA);
          const o = prog(t, at, at + 0.3, ARRIVE);
          return (
            <div key={r.label} style={{height: 112}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 16, opacity: o}}>
                {r.flag ? <Img src={flagSrc(r.flag)} style={{width: 48, height: 32, objectFit: 'cover'}} /> : <div style={{width: 48, height: 32}} />}
                <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, color: INK, letterSpacing: 1}}>{r.label}</span>
                {r.note ? <span style={{fontFamily: MONO, fontSize: 26, color: IG.mid}}>{r.note}</span> : null}
                <span style={{marginLeft: 'auto', fontFamily: SANS, fontWeight: 800, fontSize: 44, color: i === 5 ? INK : AMBER}}>{fmt(r.n)}</span>
              </div>
              <div style={{marginTop: 10, height: 20, width: BAR, background: '#1B1B19'}}>
                <div style={{height: 20, width: (r.n / COUNTRIES[0].n) * BAR, background: i === 5 ? '#6A6A65' : AMBER, transform: `scaleX(${k})`, transformOrigin: 'left'}} />
              </div>
            </div>
          );
        })}
      </div>
      <Src style={{position: 'absolute', left: P, right: P, bottom: 56, lineHeight: 1.3, opacity: prog(t, 2.2, 2.6)}}>SUMBER: JAWAPAN BERTULIS KDN, LAPOR FMT 1 DIS</Src>
      <Chrome n={3} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 4, cost of holding detainees, not of sending them home */
export const IgPatipulang4: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 200}}>
      <Kick>{`${KICK}, kos tahanan`}</Kick>
      <H2 lines={[<span key="a" style={{color: AMBER}}>RM1.87 juta</span>, 'sehari.']} size={132} />
      <Rise at={0.4} dy={20} style={{marginTop: 50}}>
        <p style={{margin: 0, fontSize: 46, lineHeight: 1.28, fontWeight: 600}}>Kos jaga 20,775 tahanan di depoh imigresen pada 31 Mac.</p>
        <Src style={{marginTop: 14}}>SUMBER: JABATAN IMIGRESEN VIA UTUSAN, 15 MEI</Src>
      </Rise>
      <Stamp at={1.5} style={{marginTop: 60, display: 'block'}}>
        <div style={{background: '#121211', borderLeft: `8px solid ${AMBER}`, padding: '36px 40px', fontSize: 58, lineHeight: 1.2, fontWeight: 800}}>
          Ini <span style={{color: AMBER}}>bukan</span> kos hantar pulang.
        </div>
      </Stamp>
    </div>
    <Chrome n={4} total={TOTAL} swipe={false} />
  </Page>
);

/** 5, Myanmar ships, no official return-cost figure */
export const IgPatipulang5: React.FC = () => (
  <BoardSlide
    n={5} total={TOTAL} kick={`${KICK}, kos hantar pulang`} title={['Kos hantar pulang:', 'tiada angka rasmi ditemui.']} size={64}
    note="SEMAKAN PAKSI SETAKAT 2 DIS 2026."
    rows={[
      {chip: 'ok', label: 'DISAHKAN', text: '1,476 warga Myanmar pulang dengan kapal tentera laut Myanmar pada 29 Sep.', src: 'SUMBER: KDN, JAWAPAN PARLIMEN, VIA THE STAR 17 NOV'},
      {chip: 'no', label: 'TIADA ANGKA RASMI', text: 'Kos hantar pulang tahun ini: PAKSI tidak jumpa angka rasmi.', src: 'SEMAKAN PAKSI, 2 DIS'},
    ]}
  />
);

export const IgPatipulang6: React.FC = () => (
  <CloseSlide
    n={6} total={TOTAL} kick={KICK} size={80}
    lines={['Siapa patut tanggung', <span key="k" style={{color: AMBER}}>kos hantar pulang PATI?</span>]}
    note="Komen pendapat anda."
    sources="SUMBER: FMT, UTUSAN, THE STAR. KDN DAN JABATAN IMIGRESEN, 2026."
    more="SUMBER PENUH DALAM KOMEN PERTAMA"
  />
);

export const IG_PATIPULANG = [IgPatipulang1, IgPatipulang2, IgPatipulang3, IgPatipulang4, IgPatipulang5, IgPatipulang6];
