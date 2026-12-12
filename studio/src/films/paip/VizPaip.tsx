import React from 'react';
import {OffthreadVideo, Sequence, staticFile} from 'remotion';
import {C, W} from '../../lib/theme';
import {useBeat} from '../../lib/timeline';
import {ARRIVE, CAMERA, prog} from '../../lib/motion';
import {Karaoke, Sub} from '../../components/clip/Karaoke';
import {Broadcast} from '../cukai/ClipViz';
import {DocZoom} from '../cukai/DocViz';
import {AMBER, GREY, Src, big, card, kick, rise, useT} from '../waze/VizA';
import MAP from '../jerebu/map.json';
import SABAH from '../ranau/sabah_outline.json';

// 2D graphics for FOKUS Paip, chapters 1 and 2 (claims: research/fokus_paip_facts.md). Literal pictures only. Route lines are
// illustrations between real end points, labelled as such: no source publishes the alignment, and painting part of a route would
// wrongly say pipe was laid there, so progress is shown on a separate pipe meter.

const PAPER = '#D8D6CF';

// ---------- maps: the jerebu Peninsula paths (equirectangular, k px per degree) and the Ranau Sabah outline ----------
type LL = [number, number]; // lat, lon
const PK = MAP.proj.k;
const penProj = (ox: number, oy: number, s: number) => ([lat, lon]: LL) => ({x: ox + (lon - MAP.proj.lon0) * PK * s, y: oy + (MAP.proj.lat1 - lat) * PK * s});
const sabProj = (ox: number, oy: number, k: number) => ([lat, lon]: LL) => ({x: ox + (lon - 115.1) * k, y: oy + (7.45 - lat) * k});
const toPts = (pts: {x: number; y: number}[]) => pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
const sabahPath = (P: ReturnType<typeof sabProj>) =>
  (SABAH as number[][][]).map((r) => r.map(([lon, lat], i) => `${i ? 'L' : 'M'}${P([lat, lon]).x.toFixed(1)} ${P([lat, lon]).y.toFixed(1)}`).join(' ') + 'Z').join(' ');

export const JITRA: LL = [6.268, 100.421];
const SPLIT: LL = [3.05, 101.75]; // the line forks here, ILUSTRASI
const MELAKA: LL = [2.2, 102.25];
const PD: LL = [2.52, 101.8];
const KIMANIS: LL = [5.58, 115.85];
const FORK: LL = [5.45, 116.9]; // ILUSTRASI
const SANDAKAN: LL = [5.84, 118.12];
const TAWAU: LL = [4.25, 117.89];

/** A dashed line that draws itself; pathLength 1 lets the dash reveal stay independent of the real length. */
const Dashed: React.FC<{pts: {x: number; y: number}[]; k: number; color?: string; width?: number}> = ({pts, k, color = AMBER, width = 6}) => (
  <>
    <mask id={`m${pts[0].x.toFixed(0)}${pts[pts.length - 1].y.toFixed(0)}`}>
      <polyline points={toPts(pts)} fill="none" stroke="#fff" strokeWidth={width + 4} pathLength={1} strokeDasharray={`${k} 1`} />
    </mask>
    <polyline points={toPts(pts)} fill="none" stroke={color} strokeWidth={width} strokeDasharray="16 11" strokeLinejoin="round" mask={`url(#m${pts[0].x.toFixed(0)}${pts[pts.length - 1].y.toFixed(0)})`} />
  </>
);

const Dot: React.FC<{x: number; y: number; k: number; label: string; side?: 'left' | 'right'; dy?: number}> = ({x, y, k, label, side = 'right', dy = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: k}}>
    <div style={{position: 'absolute', left: -8, top: -8, width: 16, height: 16, borderRadius: 8, background: C.ink, boxShadow: '0 0 0 3px rgba(5,5,5,0.9)'}} />
    <div style={{position: 'absolute', top: -20 + dy, [side === 'right' ? 'left' : 'right']: 16, whiteSpace: 'nowrap', background: 'rgba(5,5,5,0.8)', padding: '0 6px', ...big(28)}}>{label}</div>
  </div>
);

const Spec: React.FC<{x: number; y: number; w: number; k: number; name: string; what: string; km: string; rm: string}> = ({x, y, w, k, name, what, km, rm}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, ...card, padding: '12px 16px', ...rise(k)}}>
    <div style={{...kick, fontSize: 22, color: AMBER}}>{name}</div>
    <div style={{...big(30), marginTop: 2}}>{what}</div>
    <div style={{...big(40, AMBER), marginTop: 6}}>{km}</div>
    <div style={{...big(30), marginTop: 2}}>{rm}</div>
  </div>
);

// ---------- P01: cold open, his own words (Parlimen feed via Astro AWANI, HtwJwnBETEU at 16:45; words checked with three Whisper passes) ----------
export const CLIP_A_S = 10.7;
const CHUNKS_A: Sub[][] = [
  [['Maknanya', 0], ['kalau', 1.1], ['harus', 1.54], ['dibayar', 2.1], ['pada', 2.66], ['bulan', 2.96], ['Disember,', 3.3]],
  [['walaupun', 4.16], ['projek', 4.7], ['belum', 5.18, true], ['berjalan,', 5.46, true], ['itu', 6.38], ['dibayar.', 6.8, true]],
  [['Saya', 7.86], ['kurang', 8.92], ['mengerti', 9.56], ['kaedahnya.', 10.1]],
];
export const ClipA: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 340, ...kick, fontSize: 24, opacity: prog(t, 0.1, 0.4)}}>JAWAPAN PERDANA MENTERI</div>
      <div style={{position: 'absolute', left: 72, top: 384, width: W - 150, ...big(62), lineHeight: 1.08, ...rise(prog(t, 0, 0.3, ARRIVE))}}>
        Anwar kata dua paip bernilai <span style={{color: AMBER}}>RM9.4 bilion</span> dibayar ikut tarikh.
      </div>
      <Broadcast id={id} file="paip/clips/a.mp4" segments={[{src: 0, dur: CLIP_A_S}]} chunks={CHUNKS_A} label="Anwar Ibrahim, Dewan Rakyat, 3 Nov 2026" credit="Parlimen Malaysia via Astro AWANI" />
    </>
  );
};

// ---------- P02: the two pipelines ----------
export const Routes: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const S = 0.76;
  const ox = 8;
  const oy = 650;
  const P = penProj(ox, oy, S);
  const Q = sabProj(508, 690, 118);
  const draw1 = prog(t, 0.5, 2.5, CAMERA);
  const draw2 = prog(t, 3.4, 5.2, CAMERA);
  const main = [JITRA, [5.2, 100.75] as LL, [3.9, 101.3] as LL, SPLIT].map(P);
  const a = [SPLIT, MELAKA].map(P);
  const b = [SPLIT, PD].map(P);
  const s1 = [KIMANIS, [5.5, 116.4] as LL, FORK].map(Q);
  const s2 = [FORK, [5.8, 117.5] as LL, SANDAKAN].map(Q);
  const s3 = [FORK, [4.8, 117.4] as LL, TAWAU].map(Q);
  const j = P(JITRA);
  const m = P(MELAKA);
  const d = P(PD);
  const ki = Q(KIMANIS);
  const sa = Q(SANDAKAN);
  const ta = Q(TAWAU);
  return (
    <>
      <svg width={W} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform={`translate(${ox} ${oy}) scale(${S})`} opacity={prog(t, 0.05, 0.5)}>
          {Object.values(MAP.states).map((p, i) => (
            <path key={i} d={p as string} fill="#262624" stroke="#3C3C38" strokeWidth={1.2} />
          ))}
        </g>
        <path d={sabahPath(Q)} fill="#262624" stroke="#5A5A55" strokeWidth={1.6} opacity={prog(t, 3, 3.5)} />
        <Dashed pts={main} k={prog(draw1, 0, 0.8)} />
        <Dashed pts={a} k={prog(draw1, 0.8, 1)} />
        <Dashed pts={b} k={prog(draw1, 0.8, 1)} />
        <Dashed pts={s1} k={prog(draw2, 0, 0.45)} />
        <Dashed pts={s2} k={prog(draw2, 0.45, 1)} />
        <Dashed pts={s3} k={prog(draw2, 0.45, 1)} />
      </svg>
      <Dot x={j.x} y={j.y} k={prog(t, 0.3, 0.6, ARRIVE)} label="Jitra" />
      <Dot x={d.x} y={d.y} k={prog(t, 2.2, 2.5, ARRIVE)} label="Port Dickson" side="left" />
      <Dot x={m.x} y={m.y} k={prog(t, 2.3, 2.6, ARRIVE)} label="Melaka" dy={26} />
      <Dot x={ki.x} y={ki.y} k={prog(t, 3.2, 3.5, ARRIVE)} label="Kimanis" side="left" />
      <Dot x={sa.x} y={sa.y} k={prog(t, 4.9, 5.2, ARRIVE)} label="Sandakan" side="left" dy={-30} />
      <Dot x={ta.x} y={ta.y} k={prog(t, 5, 5.3, ARRIVE)} label="Tawau" side="left" />
      <Spec x={420} y={980} w={240} k={prog(t, 1.2, 1.6, ARRIVE)} name="MPP" what="Paip minyak" km="600 km" rm="RM5.35 bilion" />
      <Spec x={680} y={980} w={240} k={prog(t, 4.2, 4.6, ARRIVE)} name="TSGP" what="Paip gas" km="662 km" rm="RM4.06 bilion" />
      <div style={{position: 'absolute', left: 420, top: 1184, width: 500, ...big(30, AMBER), lineHeight: 1.12, ...rise(prog(t, 5.4, 5.8, ARRIVE))}}>Kontrak 1 Nov 2016, tanpa tender, kata Anwar.</div>
      <Src text="GARIS ILUSTRASI. SIARAN MEDIA MOF, 5 JUN 2018" y={1270} k={prog(t, 1, 1.4)} />
    </>
  );
};

// ---------- P03: two pipes side by side, money and work, to scale (hero) ----------
const Pipe: React.FC<{y: number; label: string; pct: number; k: number; color: string; value: string; sub: string; on: number}> = ({y, label, pct, k, color, value, sub, on}) => {
  const x = 72;
  const w = 830;
  const h = 78;
  const fill = (w - 12) * (pct / 100) * k;
  return (
    <div style={{opacity: on}}>
      <div style={{position: 'absolute', left: x, top: y - 42, ...kick, fontSize: 24, color: C.ink}}>{label}</div>
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, border: `5px solid ${GREY}`, borderRadius: 14, boxSizing: 'border-box', background: '#0F0F0E', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 1, top: 1, bottom: 1, width: fill, background: color, borderRadius: '8px 0 0 8px'}} />
      </div>
      {[0, 1].map((i) => (
        <div key={i} style={{position: 'absolute', left: i ? x + w - 8 : x - 14, top: y - 10, width: 22, height: h + 20, background: GREY, borderRadius: 4}} />
      ))}
      <div style={{position: 'absolute', left: x, top: y + h + 14, display: 'flex', alignItems: 'baseline', gap: 18, opacity: prog(k, 0.15, 0.4)}}>
        <div style={{...big(84, color)}}>{value}</div>
        <div style={{...big(36)}}>{sub}</div>
      </div>
    </div>
  );
};
export const CLIP_B_S = 20.65;
const CHUNKS_B: Sub[][] = [
  [['Pada', 0], ['tahun', 0.46], ['2018,', 0.76], ['8.3', 3.22, true], ['bilion', 4.32, true], ['ringgit', 4.84, true]],
  [['atau', 5.78], ['88%', 6.16, true], ['daripada', 7.78], ['nilai', 8.04], ['kontrak', 8.3]],
  [['telah', 8.94], ['dibayar', 9.4], ['kepada', 9.96], ['kontraktor,', 10.2]],
  [['sedangkan', 11.32], ['kemajuan', 12], ['kerja', 12.5], ['yang', 12.84], ['dilaporkan', 12.96]],
  [['bagi', 13.66], ['kedua-dua', 13.96], ['projek', 14.48], ['itu', 14.8], ['hanya', 15.36], ['13%.', 15.72, true]],
  [['Dan', 17.36], ['ini', 17.72], ['bagi', 17.84], ['saya', 18.16], ['salah', 18.36, true], ['laku', 18.7, true], ['ketatakelolaan', 19.16, true], ['yang', 19.78], ['serius.', 20.08]],
];
export const Pipes: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const {at, fps} = useBeat();
  return (
    <>
      <div style={{position: 'absolute', left: 72, top: 340, width: 500, height: 281, overflow: 'hidden', border: `4px solid ${AMBER}`, boxSizing: 'border-box', background: '#000', ...rise(prog(t, 0, 0.3, ARRIVE))}}>
        <Sequence from={Math.round(at(id))} durationInFrames={Math.round(CLIP_B_S * fps)} layout="none">
          <OffthreadVideo src={staticFile('paip/clips/b.mp4')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
        </Sequence>
      </div>
      <div style={{position: 'absolute', left: 596, top: 340, width: 320, ...big(44), lineHeight: 1.08, opacity: prog(t, 0.2, 0.5)}}>Sampai 2018, ini yang berlaku, kata Anwar.</div>
      <Pipe y={700} label="DUIT DAH DIBAYAR" pct={88} k={prog(t, 3.2, 7, CAMERA)} color={AMBER} value="88%" sub="RM8.3 bilion" on={prog(t, 0.3, 0.6)} />
      <Pipe y={950} label="KERJA YANG DILAPORKAN SIAP" pct={13} k={prog(t, 14.4, 15.9, CAMERA)} color={PAPER} value="13%" sub="Belum diaudit" on={prog(t, 11.3, 11.6)} />
      <Karaoke t={t} chunks={CHUNKS_B} x={72} y={1210} w={830} size={50} />
    </>
  );
};

// ---------- P04: nothing in the ground in Sabah (Yeo Bee Yin, 28 Jul 2018) ----------
export const NoPipe: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const Q = sabProj(100, 650, 190);
  const s1 = [KIMANIS, [5.5, 116.4] as LL, FORK].map(Q);
  const s2 = [FORK, [5.8, 117.5] as LL, SANDAKAN].map(Q);
  const s3 = [FORK, [4.8, 117.4] as LL, TAWAU].map(Q);
  return (
    <>
      <svg width={W} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <path d={sabahPath(Q)} fill="#262624" stroke="#5A5A55" strokeWidth={1.8} opacity={prog(t, 0.05, 0.4)} />
        {[s1, s2, s3].map((p, i) => (
          <polyline key={i} points={toPts(p)} fill="none" stroke={GREY} strokeWidth={5} strokeDasharray="14 12" strokeLinejoin="round" opacity={prog(t, 0.3, 0.8)} />
        ))}
      </svg>
      <div style={{position: 'absolute', left: 72, top: 1090, width: 830, ...card, borderColor: AMBER, padding: '14px 22px', ...rise(prog(t, 1.2, 1.6, ARRIVE))}}>
        <div style={{...kick, fontSize: 22, color: AMBER}}>YEO BEE YIN, KOTA KINABALU, 28 JULAI 2018</div>
        <div style={{...big(58), marginTop: 6}}>"no pipelines have been laid"</div>
        <div style={{...big(32), marginTop: 6}}>Tanah yang siap dibersihkan baru 11.4%.</div>
      </div>
      <Src text="THE STAR, 28 JUL 2018. GARIS ILUSTRASI" y={1300} k={prog(t, 1.6, 2)} />
    </>
  );
};

// ---------- P05: the real table (boxes from pypdfium2 text search, 3x render), and the same four dates on a month strip ----------
const TRANCHES: {m: number; label: string; pct: string; on: number}[] = [
  {m: 0, label: '9 MEI 2017', pct: '15%', on: 15},
  {m: 5.7, label: '30 OKT 2017', pct: '39%', on: 38.75},
  {m: 8.7, label: '29 JAN 2018', pct: '63%', on: 62.5},
  {m: 10.8, label: '2 APR 2018', pct: '95%', on: 95},
];
export const PAY_AT = [1.6, 2.5, 3.4, 4.3];
export const Months: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  const x0 = 140;
  const span = 680;
  const xOf = (m: number) => x0 + (m / 10.8) * span;
  const y = 1060;
  const reached = TRANCHES.filter((_, i) => t >= PAY_AT[i]).length;
  const paid = reached ? TRANCHES[reached - 1].on : 0;
  const bar = prog(t, reached ? PAY_AT[reached - 1] : 0, (reached ? PAY_AT[reached - 1] : 0) + 0.5, ARRIVE);
  const prev = reached > 1 ? TRANCHES[reached - 2].on : 0;
  const shown = prev + (paid - prev) * bar;
  return (
    <>
      <DocZoom
        id={id}
        src="paip/mof_p5.jpg"
        view={{x: 72, y: 660, w: 830, h: 300}}
        credit="Jadual 1, kontrak bekalan MPP. Jadual 2, TSGP, ikut peratus yang sama"
        keys={[{t: 0, cx: 790, cy: 510, s: 0.72}]}
        marks={[0, 1, 2, 3].map((i) => ({t: PAY_AT[i], x: 453, y: [430, 466, 508, 554][i], w: 140, h: 26}))}
      />
      <div style={{position: 'absolute', left: x0, top: y - 2, width: span, height: 4, background: '#3C3C38', opacity: prog(t, 0.3, 0.7)}} />
      {TRANCHES.map((tr, i) => {
        const k = prog(t, PAY_AT[i], PAY_AT[i] + 0.3, ARRIVE);
        return (
          <div key={tr.label} style={{position: 'absolute', left: xOf(tr.m) - 85, top: y - 50, width: 170, textAlign: 'center', opacity: k}}>
            <div style={{...big(36, AMBER)}}>{tr.pct}</div>
            <div style={{width: 14, height: 14, borderRadius: 7, background: AMBER, margin: '8px auto 0'}} />
            <div style={{...kick, fontSize: 19, marginTop: i === 3 ? 34 : 8, letterSpacing: 0.5}}>{tr.label}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 72, top: 1158, width: 830, height: 34, background: '#191917', opacity: prog(t, 0.6, 1)}}>
        <div style={{height: '100%', width: `${shown}%`, background: AMBER}} />
      </div>
      <div style={{position: 'absolute', left: 72, top: 1200, ...big(34), opacity: prog(t, 4.5, 4.9, ARRIVE)}}>
        Kontrak bekalan kedua-dua paip: <span style={{color: AMBER}}>95% dalam 11 bulan</span>
      </div>
    </>
  );
};

// ---------- P06: both sides, the same day ----------
const Side: React.FC<{y: number; k: number; who: string; date: string; line: string; amber?: boolean}> = ({y, k, who, date, line, amber}) => (
  <div style={{position: 'absolute', left: 72, top: y, width: 830, ...card, borderColor: amber ? AMBER : '#3A3A37', padding: '16px 24px 20px', ...rise(k)}}>
    <div style={{...big(40, amber ? AMBER : C.ink)}}>{who}</div>
    <div style={{...kick, fontSize: 20, marginTop: 2}}>{date}</div>
    <div style={{...big(38), fontWeight: 700, marginTop: 10, lineHeight: 1.14}}>{line}</div>
  </div>
);
export const TwoSides: React.FC<{id: string}> = ({id}) => {
  const t = useT(id);
  return (
    <>
      <Side y={690} k={prog(t, 0.2, 0.6, ARRIVE)} who="Lim Guan Eng" date="MENTERI KEWANGAN, 5 JUN 2018" line="RM8.25 bilion dah dibayar, kerja purata 13%. Pegawainya buat laporan kepada SPRM." amber />
      <Side y={980} k={prog(t, 2.8, 3.2, ARRIVE)} who="Najib Razak" date="BEKAS PERDANA MENTERI, HARI SAMA" line="Semua proses, prosedur dan undang-undang diikut. Dia alu-alukan siasatan yang telus." />
      <Src text="MOF, 5 JUN 2018. FREE MALAYSIA TODAY, 5 JUN 2018" y={1270} k={prog(t, 3.4, 3.8)} />
    </>
  );
};
