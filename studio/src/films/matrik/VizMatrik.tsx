import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, STAMP, prog} from '../../lib/motion';
import {Cover} from '../../components/silent/Cover';
import {AMBER, GREY, Src, big, card, kick, rise, useT} from '../waze/VizA';

// 2D graphics for FOKUS "Matrikulasi atau STPM" (claims: research/fokus_matrik_facts.md). One device runs through the film:
// 100 people, one icon each, lit to the exact share (the last icon fills to the decimal). Real artifacts: the RTM page
// (KPT's 2025/2026 UPU rates, Dewan Rakyat 10 Nov 2025), the Commons photos of real colleges in the backdrop.

const X = 72;
const RAIL_X = 920; // keep graphics left of the TikTok rail below y 900

// ---------- the person grid ----------
const Person: React.FC<{w: number; h: number; fill: number; color: string}> = ({w, h, fill, color}) => {
  const icon = (c: string, outline: boolean) => (
    <svg width={w} height={h} viewBox="0 0 30 40" style={{position: 'absolute', left: 0, top: 0}}>
      <circle cx={15} cy={9} r={7} fill={outline ? 'none' : c} stroke={c} strokeWidth={outline ? 2 : 0} />
      <path d="M3 40 V28 a12 12 0 0 1 24 0 V40 Z" fill={outline ? 'none' : c} stroke={c} strokeWidth={outline ? 2 : 0} />
    </svg>
  );
  return (
    <div style={{position: 'relative', width: w, height: h}}>
      {icon(C.dim, true)}
      {fill > 0 ? <div style={{position: 'absolute', left: 0, top: 0, width: w * Math.min(1, fill), height: h, overflow: 'hidden'}}>{icon(color, false)}</div> : null}
    </div>
  );
};

/** 100 icons in reading order. `lit` may be fractional (27.5 lights 27 icons and half of the 28th). Icons appear first, then light in order. */
const PeopleGrid: React.FC<{t: number; x: number; y: number; cols: number; cell: number; rowH: number; lit: number; color: string; t0: number; litFrom: number; litTo: number}> = ({t, x, y, cols, cell, rowH, lit, color, t0, litFrom, litTo}) => {
  const n = 100;
  const shown = lit * prog(t, litFrom, litTo, CAMERA);
  const iw = cell * 0.72;
  const ih = Math.min(rowH * 0.86, iw * 1.33);
  return (
    <>
      {Array.from({length: n}, (_, i) => {
        const r = Math.floor(i / cols);
        const c = i % cols;
        const k = prog(t, t0 + r * 0.06, t0 + 0.35 + r * 0.06, ARRIVE);
        return (
          <div key={i} style={{position: 'absolute', left: x + c * cell + (cell - iw) / 2, top: y + r * rowH, opacity: k}}>
            <Person w={iw} h={ih} fill={Math.max(0, Math.min(1, shown - i))} color={color} />
          </div>
        );
      })}
    </>
  );
};

// ---------- M01 (hook): over 99 in every 100 who finish matrikulasi ----------
export const Grid99: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return (
    <>
      <div style={{position: 'absolute', left: X, top: 1090, ...kick, color: C.ink, opacity: prog(t, 0.8, 1.2)}}>SETIAP 100 YANG TAMAT MATRIKULASI</div>
      <PeopleGrid t={t} x={X} y={1140} cols={20} cell={42.5} rowH={64} lit={99} color={AMBER} t0={0.9} litFrom={1.5} litTo={3.6} />
      <Src text="SETIAP TAHUN, SESI 2020/2021 HINGGA 2025/2026" y={1470} k={prog(t, 3.4, 3.8)} />
    </>
  );
};

// ---------- M02: the written reply, rebuilt as a clipping (exact headline), with the ministry's own caveat translated ----------
export const Reply: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const k = prog(t, 0.3, 0.8, ARRIVE);
  const mark = prog(t, 2.0, 3.0, CAMERA);
  return (
    <>
      <div style={{position: 'absolute', left: X, top: 720, width: RAIL_X - X + 40, padding: '34px 38px 38px', background: '#F2F0EA', boxSizing: 'border-box', boxShadow: '0 30px 80px rgba(0,0,0,0.6)', transform: `rotate(-1deg) translateY(${(1 - k) * 30}px)`, opacity: k}}>
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 2, color: '#7A1E1E'}}>THE STAR, 12 NOV 2026</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 50, lineHeight: 1.08, letterSpacing: -1.2, color: '#151515', marginTop: 14}}>Over 99% of matriculation graduates secure public university places annually</div>
        <div style={{height: 2, background: '#BDB9AE', margin: '24px 0 20px'}} />
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 34, lineHeight: 1.3, color: '#151515', letterSpacing: -0.3, position: 'relative'}}>
          <span style={{position: 'relative', zIndex: 1}}>Kata kementerian, angka ini </span>
          <span style={{position: 'relative', zIndex: 1, backgroundImage: 'linear-gradient(rgba(255,176,0,0.55), rgba(255,176,0,0.55))', backgroundSize: `${mark * 100}% 100%`, backgroundRepeat: 'no-repeat'}}>tertakluk kepada syarat kemasukan dan tempat dalam program.</span>
        </div>
      </div>
      <Src text="TERJEMAHAN PAKSI DARIPADA THE STAR" y={1330} k={prog(t, 1.0, 1.4)} />
    </>
  );
};

// ---------- M07: about 27.5 in every 100 applications got an offer (2022/2023 to 2025/2026) ----------
export const Grid27: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return (
    <>
      <div style={{position: 'absolute', left: X, top: 640, ...kick, color: C.ink, opacity: prog(t, 0.4, 0.8)}}>SETIAP 100 PERMOHONAN MATRIKULASI</div>
      <PeopleGrid t={t} x={X} y={690} cols={20} cell={42.5} rowH={64} lit={27.5} color={AMBER} t0={0.5} litFrom={1.4} litTo={3.0} />
      <div style={{position: 'absolute', left: X, top: 1030, display: 'flex', alignItems: 'baseline', gap: 18, ...rise(prog(t, 3.0, 3.4, ARRIVE))}}>
        <div style={{...big(96, AMBER), letterSpacing: -3}}>27.5%</div>
        <div style={{...big(36), letterSpacing: -0.4}}>permohonan dapat tawaran</div>
      </div>
      <Src text="DATA KPM (THE STAR, 12 NOV), SESI 2022/2023 HINGGA 2025/2026; PERATUS KIRAAN PAKSI" y={1160} k={prog(t, 3.4, 3.8)} />
    </>
  );
};

// ---------- M08: KPT's UPU success rates for 2025/2026, the two routes side by side, under the real RTM page ----------
const RTM_W = 1640; // public/matrik/rtm_title.png, 2x screenshot crop
const Side: React.FC<{t: number; x: number; name: string; value: string; lit: number; color: string; d: number}> = ({t, x, name, value, lit, color, d}) => (
  <>
    <div style={{position: 'absolute', left: x, top: 790, fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 2, color, opacity: prog(t, 1.0 + d, 1.4 + d)}}>{name}</div>
    <div style={{position: 'absolute', left: x, top: 826, ...big(92, color), letterSpacing: -3, ...rise(prog(t, 3.6 + d, 4.0 + d, ARRIVE))}}>{value}</div>
    <PeopleGrid t={t} x={x} y={940} cols={10} cell={40} rowH={36} lit={lit} color={color} t0={1.2 + d} litFrom={1.8 + d} litTo={3.6 + d} />
  </>
);
export const Upu: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const k = prog(t, 0.2, 0.7, ARRIVE);
  const sw = RAIL_X - X;
  return (
    <>
      <div style={{position: 'absolute', left: X, top: 600, width: sw, height: (280 * sw) / RTM_W, overflow: 'hidden', background: '#fff', ...rise(k)}}>
        <Img src={staticFile('matrik/rtm_title.png')} style={{width: sw}} />
      </div>
      <Side t={t} x={X} name="MATRIKULASI" value="99.43%" lit={99.43} color={AMBER} d={0} />
      <Side t={t} x={X + 430} name="STPM" value="85.42%" lit={85.42} color={C.ink} d={0.2} />
      <div style={{position: 'absolute', left: X, top: 1320, fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1.5, color: GREY, opacity: prog(t, 4.6, 5.0)}}>LAIN-LAIN: STAM 99.76%, ASASI 84.45%</div>
      <div style={{position: 'absolute', left: X, top: 1410, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1.5, color: GREY, opacity: prog(t, 5.0, 5.4)}}>KADAR KEJAYAAN SEPERTI DISEBUT KPT, ASAS KIRAAN TAK DINYATAKAN</div>
      <Src text="KEMENTERIAN PENDIDIKAN TINGGI, DEWAN RAKYAT, 10 NOV 2025 (BERITA RTM)" y={1366} k={prog(t, 0.8, 1.2)} />
    </>
  );
};

// ---------- M09: what UPU looks at, per KPT in Dewan Rakyat ----------
const CRITERIA = ['Markah merit', 'Syarat program, termasuk temu duga jika ada', 'Program pilihan dan bilangan tempat'];
export const Merit: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return (
    <>
      <div style={{position: 'absolute', left: X, top: 680, ...kick, color: C.ink, opacity: prog(t, 0.4, 0.8)}}>APA YANG UPU NILAI</div>
      {CRITERIA.map((c, i) => {
        const k = prog(t, 1.0 + i * 0.6, 1.4 + i * 0.6, ARRIVE);
        return (
          <div key={c} style={{position: 'absolute', left: X, top: 730 + i * 150, width: RAIL_X - X, height: 130, ...card, borderLeft: `6px solid ${AMBER}`, display: 'flex', alignItems: 'center', gap: 24, padding: '0 28px', ...rise(k)}}>
            <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 30, color: AMBER}}>{i + 1}</div>
            <div style={{...big(36), letterSpacing: -0.5, lineHeight: 1.15}}>{c}</div>
          </div>
        );
      })}
      <Src text="TIMBALAN MENTERI PENDIDIKAN TINGGI, DEWAN RAKYAT, 25 NOV 2025 (UTUSAN)" y={1200} k={prog(t, 0.8, 1.2)} />
    </>
  );
};

// ---------- M10: 30,000 places per intake, 90% Bumiputera: 300 squares, one per 100 places ----------
export const Seats: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const cols = 20;
  const cell = 42;
  const y0 = 700;
  const split = 270;
  const fillK = prog(t, 1.4, 3.0, CAMERA);
  return (
    <>
      <div style={{position: 'absolute', left: X, top: 650, ...kick, color: C.ink, opacity: prog(t, 0.3, 0.7)}}>SETIAP PETAK, 100 TEMPAT</div>
      {Array.from({length: 300}, (_, i) => {
        const r = Math.floor(i / cols);
        const c = i % cols;
        const k = prog(t, 0.6 + r * 0.04, 0.9 + r * 0.04, ARRIVE);
        const filled = i < split && i < split * fillK;
        return <div key={i} style={{position: 'absolute', left: X + c * cell + 4, top: y0 + r * cell + 4, width: cell - 8, height: cell - 8, boxSizing: 'border-box', border: `2px solid ${C.ink}`, background: filled ? C.ink : 'transparent', opacity: k * (i < split ? 0.92 : 1)}} />;
      })}
      <div style={{position: 'absolute', left: X + 4 * cell, top: y0 + 5 * cell, padding: '14px 22px', background: 'rgba(5,5,5,0.92)', ...rise(prog(t, 3.0, 3.4, ARRIVE))}}>
        <div style={{...big(56), letterSpacing: -1.5}}>27,000 tempat</div>
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 1.5, color: C.ink, marginTop: 6}}>UNTUK BUMIPUTERA</div>
      </div>
      <div style={{position: 'absolute', left: X, top: y0 + 15 * cell + 14, ...rise(prog(t, 3.6, 4.0, ARRIVE))}}>
        <span style={{...big(44), letterSpacing: -1}}>3,000 tempat</span>
        <span style={{fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 1.5, color: C.ink, marginLeft: 18}}>UNTUK BUKAN BUMIPUTERA</span>
      </div>
      <Src text="JAWAPAN BERTULIS KPM (THE STAR, 12 NOV); 27,000 DAN 3,000 KIRAAN PAKSI" y={y0 + 15 * cell + 80} k={prog(t, 0.8, 1.2)} />
    </>
  );
};

// ---------- M11: the ministry's own line on the quota, 8 Apr 2026 ----------
export const Quota: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const k = prog(t, 0.6, 1.1, ARRIVE);
  const mark = prog(t, 2.4, 3.4, CAMERA);
  return (
    <>
      <div style={{position: 'absolute', left: X, top: 760, width: RAIL_X - X, padding: '40px 38px', ...card, borderColor: C.ink, ...rise(k)}}>
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 2, color: GREY}}>KENYATAAN KEMENTERIAN PENDIDIKAN, 8 APRIL 2026</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 54, lineHeight: 1.16, letterSpacing: -1, color: C.ink, marginTop: 22}}>
          “... kuota 90% kemasukan Bumiputera untuk Program Matrikulasi{' '}
          <span style={{backgroundImage: 'linear-gradient(rgba(255,176,0,0.5), rgba(255,176,0,0.5))', backgroundSize: `${mark * 100}% 100%`, backgroundRepeat: 'no-repeat'}}>kekal dan tidak terjejas.”</span>
        </div>
      </div>
      <Src text="TERJEMAHAN PAKSI DARIPADA THE STAR, 8 APR" y={1300} k={prog(t, 1.0, 1.4)} />
    </>
  );
};

// ---------- M12: the closing choice, two identical halves, each over its own college photo ----------
type Half = {name: string; img: string; fx: number; rows: string[]; rate: string};
const HALVES: Half[] = [
  {name: 'MATRIKULASI', img: 'matrik/plate_matrik.jpg', fx: 1500, rows: ['Setahun', 'Tawaran terhad'], rate: '99.43%'},
  {name: 'STPM', img: 'matrik/plate_f6.jpg', fx: 1800, rows: ['Setahun setengah', 'Automatik jika layak'], rate: '85.42%'},
];
export const Choice: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const ks = prog(t, 3.2, 3.6, ARRIVE);
  const top = 1150; // the question runs 4 lines at 100 px and ends near y 1070
  const h = 390;
  return (
    <>
      {HALVES.map((hf, i) => {
        const k = prog(t, 2.4 + i * 0.25, 3.0 + i * 0.25, ARRIVE);
        const sc = 0.42;
        return (
          <div key={hf.name} style={{position: 'absolute', left: i * (W / 2), top, width: W / 2, height: h, overflow: 'hidden', borderTop: `6px solid ${C.ink}`, borderLeft: i === 1 ? `3px solid ${C.mid}` : undefined, boxSizing: 'border-box', transform: `translateX(${(1 - k) * (i === 0 ? -W / 2 : W / 2)}px)`}}>
            <Img src={staticFile(hf.img)} style={{position: 'absolute', left: W / 4 - hf.fx * sc, top: -80, width: 2934 * sc, filter: 'grayscale(1) brightness(0.55)'}} />
            <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.6)'}} />
            <div style={{position: 'absolute', left: 44, top: 40, right: 24, fontFamily: MONO, fontWeight: 800, fontSize: 34, letterSpacing: 2, color: C.ink}}>{hf.name}</div>
            {hf.rows.map((r, j) => (
              <div key={r} style={{position: 'absolute', left: 44, right: 30, top: 112 + j * 76, ...big(36), letterSpacing: -0.6, opacity: prog(t, 3.2 + j * 0.3, 3.5 + j * 0.3)}}>{r}</div>
            ))}
            <div style={{position: 'absolute', left: 44, top: 268, ...big(64), letterSpacing: -2, opacity: prog(t, 3.8, 4.1)}}>{hf.rate}</div>
            <div style={{position: 'absolute', left: 46, top: 344, fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 1.5, color: C.ink, opacity: prog(t, 3.8, 4.1)}}>BERJAYA DI UPU, 2025/2026</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: W / 2 - 52, top: top - 52, width: 104, height: 104, borderRadius: 52, background: C.bg, border: `5px solid ${C.ink}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 1, color: C.ink, opacity: ks, transform: `scale(${0.6 + 0.4 * ks})`}}>ATAU</div>
    </>
  );
};

// ---------- cover: the two colleges split down the middle, the question as the headline ----------
export const MatrikCover: React.FC = () => (
  <Cover
    floor
    photo={{src: 'matrik/plate_matrik.jpg', credit: 'Foto: CyberTroopers, AyyanD, Wikimedia Commons, CC BY-SA 4.0', focusX: 1500, scale: 0.6, top: -40}}
    kicker="Data Dewan Rakyat"
    pre="LEPAS SPM:"
    lines={['MATRIK', 'ATAU STPM?']}
    overlay={
      <>
        {/* right half: the Tingkatan 6 college, same scale, filter and fades as the Cover's own photo on the left */}
        <div style={{position: 'absolute', left: W / 2, top: 0, width: W / 2, height: 1920, overflow: 'hidden', background: C.bg}}>
          <Img src={staticFile('matrik/plate_f6.jpg')} style={{position: 'absolute', left: W / 4 - 1700 * 0.6, top: -40, width: 2928 * 0.6, filter: 'grayscale(1) contrast(1.18) brightness(0.82)'}} />
          <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 140% 45% at 0% 30%, transparent 35%, rgba(5,5,5,0.75) 100%)'}} />
          <div style={{position: 'absolute', inset: 0, background: `linear-gradient(to bottom, ${C.bg} 0%, ${C.bg} 9%, rgba(5,5,5,0) 20%, rgba(5,5,5,0) 44%, rgba(5,5,5,0.85) 56%, ${C.bg} 64%)`}} />
        </div>
        <div style={{position: 'absolute', left: W / 2 - 3, top: 330, width: 6, height: 620, background: BRAND.accent}} />
        <div style={{position: 'absolute', left: 72, top: 860, fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 2, color: C.bg, background: BRAND.accent, padding: '4px 12px'}}>MATRIKULASI</div>
        <div style={{position: 'absolute', right: 72, top: 860, fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 2, color: C.bg, background: C.ink, padding: '4px 12px'}}>TINGKATAN 6</div>
      </>
    }
  />
);
