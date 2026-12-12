// Beats for FOKUS 'Ekuiti korporat Bumiputera 18.4%, sasaran 30% belum tercapai' (Sabtu 12 Dis 2026, user pick #5 of the 24 h list).
// Facts research/fokus_ekuiti_facts.md, research/fokus_ekuiti_verify.md. Assets public/radar/ekuiti/ (CREDITS.md).
// Hero (scrim beat 1): NEW FAMILY in the last 5 "data chart: 30% target line over official points 1970 to 2020, deadline flag
// sliding 1990 → 2025 → 2035, gap bracket 2020 → kini". Then views + government last word, then the real ministry slide (push-in).
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, STAMP, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {life, readS, wordsOf} from '../sbpkk/Beats';

const INK = '#F2F0E8';
const LBL = '#A9A8A2';
const EDGE = '#3A3A37';
const DIM = '#5E5D58';
const X = 112;
const W = 818; // clear of the TikTok rail
const r20 = (s: number) => Math.round(s * 20) / 20;
const sine = (u: number) => 0.5 - Math.cos(Math.PI * u) / 2;
const rise = (k: number, px = 12): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const big = (k: number, color = INK, size = 42): React.CSSProperties => ({fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.12, letterSpacing: -0.5, color, textWrap: 'balance', ...rise(k)});
const kickS: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2};
const srcS: React.CSSProperties = {fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, lineHeight: 1.3, color: LBL};
const inK = (T: number, a: number) => prog(T, a, a + 0.4, ARRIVE);
const at2 = (a: number, ...s: string[]) => r20(a + readS(wordsOf(...s)) + 0.1);
const KICK_Y = 412;
const LINE_Y = 452;
const Kick: React.FC<{s: string; T: number; top?: number; color?: string}> = ({s, T, top = KICK_Y, color = AMBER}) => (
  <div style={{position: 'absolute', left: X, top, ...kickS, color, opacity: prog(T, 0.1, 0.45)}}>{s}</div>
);
const Face: React.FC<{src: string; size: number; pos?: string}> = ({src, size, pos = '50% 22%'}) => (
  <div style={{width: size, height: size, flex: 'none', borderRadius: 8, overflow: 'hidden', border: `2px solid ${EDGE}`}}>
    <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos}} />
  </div>
);
/** One line at a time in the band under the kicker: each fades out as the next one lands. */
const Lines: React.FC<{T: number; at: number[]; lines: string[]; hot?: number[]}> = ({T, at, lines, hot = []}) => (
  <>
    {lines.map((s, i) => {
      const out = i < lines.length - 1 ? 1 - prog(T, at[i + 1] - 0.35, at[i + 1]) : 1;
      return <div key={s} style={{position: 'absolute', left: X, top: LINE_Y, width: W, ...big(inK(T, at[i]), hot.includes(i) ? AMBER : INK, 42), opacity: inK(T, at[i]) * out}}>{s}</div>;
    })}
  </>
);

export const S = {
  head1: 'Ekuiti korporat Bumiputera 18.4%.',
  head2: 'Sasaran 30% belum tercapai.',
  brief: 'Jawapan bertulis Menteri Ekonomi di Parlimen, dilaporkan FMT pada 12 Dis.',
};

// ---------- 1. HERO chart: the 30% line, the official points, the deadline flag that moves ----------
export const CHART = {
  kick: 'SASARAN 30% EKUITI KORPORAT BUMIPUTERA',
  lines: [
    'Dasar Ekonomi Baru 1971 menetapkan sasaran ekuiti korporat untuk Bumiputera.',
    'Menjelang 1990, sasaran itu tidak tercapai.',
    'Data kementerian dari 2011 hingga 2020 juga kekal di bawah garis sasaran.',
    'Tarikh sasaran kemudian berubah dua kali.',
    'Jawapan menteri bulan ini memetik angka bagi tahun 2020.',
  ],
  src: 'SUMBER: RRJP2 (1970, 1990); KEMENTERIAN EKONOMI, KEB 2024, DATA SSM DAN BURSA MALAYSIA (2011 HINGGA 2020); TERAJU (2035).',
};
type Pt = {y: number; v: number; lbl?: 'up' | 'down' | 'hero'; at: number};
const C1 = 0.5;
const C2 = at2(C1, CHART.lines[0]) + 0.8; // 1990 point lands with line 2
const C3 = at2(C2, CHART.lines[1]) + 0.3;
const PT_DT = 0.45;
const C4 = r20(Math.max(at2(C3, CHART.lines[2]), C3 + 5 * PT_DT + 1.2) + 0.3);
export const FLAG = [C4 + 0.5, C4 + 3.0]; // slide starts: 1990 → 2025, then 2025 → 2035 (each 2 s, sine)
const C5 = r20(Math.max(at2(C4, CHART.lines[3]), FLAG[1] + 2.2) + 0.2);
export const CHART_S = r20(C5 + readS(wordsOf(CHART.lines[4])) + 1.6);
const PTS: Pt[] = [
  {y: 1970, v: 2.4, lbl: 'up', at: C1 + 0.9},
  {y: 1990, v: 20.3, lbl: 'up', at: C2},
  {y: 2011, v: 23.4, lbl: 'up', at: C3},
  {y: 2015, v: 16.2, lbl: 'down', at: C3 + PT_DT},
  {y: 2018, v: 16.9, at: C3 + 2 * PT_DT},
  {y: 2019, v: 17.2, at: C3 + 3 * PT_DT},
  {y: 2020, v: 18.4, lbl: 'hero', at: C3 + 4 * PT_DT},
];
const FLAGS = [
  {year: 1990, said: 'SASARAN DEB: 1990'},
  {year: 2025, said: 'SASARAN RMKe-12: 2025'},
  {year: 2035, said: 'SASARAN PuTERA35: 2035'},
];
export const CHART_CUES = {pts: PTS.map((p) => p.at), flag: FLAG, gap: C5};
const CH_TOP = 600;
const CH_H = 300;
const Y0 = 1967;
const Y1 = 2038;
const xOf = (y: number) => X + ((y - Y0) / (Y1 - Y0)) * W;
const yOf = (v: number) => CH_TOP + CH_H * (1 - v / 35);
export const ChartBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, CHART_S);
  if (k <= 0) return null;
  const ax = prog(T, 0.2, 1.4, sine);
  const tgt = prog(T, C1 + 0.2, C1 + 1.4, sine);
  const fyear = FLAGS[0].year + (FLAGS[1].year - FLAGS[0].year) * prog(T, FLAG[0], FLAG[0] + 2, sine) + (FLAGS[2].year - FLAGS[1].year) * prog(T, FLAG[1], FLAG[1] + 2, sine);
  const fi = T >= FLAG[1] + 1 ? 2 : T >= FLAG[0] + 1 ? 1 : 0;
  const fk = prog(T, C1 + 0.6, C1 + 1.0, ARRIVE);
  const fx = xOf(fyear);
  const series = PTS.filter((p) => p.y >= 2011);
  const drawn = series.filter((p) => T >= p.at);
  const gap = prog(T, C5, C5 + 0.8, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Kick s={CHART.kick} T={T} />
      <Lines T={T} at={[C1, C2, C3, C4, C5]} lines={CHART.lines} hot={[4]} />
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <line x1={X} x2={X + W * ax} y1={CH_TOP + CH_H} y2={CH_TOP + CH_H} stroke={DIM} strokeWidth={3} />
        <line x1={X} x2={X + W * tgt} y1={yOf(30)} y2={yOf(30)} stroke={AMBER} strokeWidth={4} strokeDasharray="16 10" />
        {drawn.length > 1 ? <polyline points={drawn.map((p) => `${xOf(p.y)},${yOf(p.v)}`).join(' ')} fill="none" stroke={INK} strokeWidth={4} /> : null}
        {PTS.map((p) => (
          <circle key={p.y} cx={xOf(p.y)} cy={yOf(p.v)} r={p.lbl === 'hero' ? 11 : 8} fill={p.lbl === 'hero' ? AMBER : INK} opacity={prog(T, p.at, p.at + 0.25)} />
        ))}
        <line x1={fx} x2={fx} y1={CH_TOP - 4} y2={CH_TOP + CH_H} stroke={AMBER} strokeWidth={3} opacity={fk} />
        <g opacity={gap}>
          <line x1={xOf(2020)} x2={xOf(2026.95)} y1={CH_TOP + CH_H + 56} y2={CH_TOP + CH_H + 56} stroke={AMBER} strokeWidth={3} />
          <line x1={xOf(2020)} x2={xOf(2020)} y1={CH_TOP + CH_H + 44} y2={CH_TOP + CH_H + 68} stroke={AMBER} strokeWidth={3} />
          <line x1={xOf(2026.95)} x2={xOf(2026.95)} y1={CH_TOP + CH_H + 44} y2={CH_TOP + CH_H + 68} stroke={AMBER} strokeWidth={3} />
        </g>
      </svg>
      <div style={{position: 'absolute', left: X, top: CH_TOP + CH_H + 46, border: `2px solid ${LBL}`, padding: '4px 10px', ...kickS, fontSize: 22, lineHeight: 1.2, whiteSpace: 'nowrap', color: INK, background: 'rgba(5,5,5,0.9)', opacity: prog(T, C2 + 0.4, C2 + 0.8)}}>KAEDAH KIRAAN BERBEZA MENGIKUT SUMBER</div>
      <div style={{position: 'absolute', left: X, top: yOf(30) - 40, ...kickS, fontSize: 24, color: AMBER, opacity: tgt}}>SASARAN 30%</div>
      {PTS.filter((p) => p.lbl).map((p) => {
        const c = prog(T, p.at, p.at + 0.3, STAMP);
        const hero = p.lbl === 'hero';
        const top = p.lbl === 'down' ? yOf(p.v) + 14 : yOf(p.v) - (hero ? 66 : 50);
        return (
          <div key={p.y} style={{position: 'absolute', left: xOf(p.y) - (hero ? 20 : 60), width: hero ? 160 : 120, display: 'flex', justifyContent: hero ? 'flex-start' : 'center', top, textAlign: hero ? 'left' : 'center', zIndex: 2, fontFamily: SANS, fontWeight: 900, fontSize: hero ? 48 : 34, lineHeight: 1, color: hero ? AMBER : INK, opacity: prog(T, p.at, p.at + 0.2), transform: `scale(${0.8 + 0.2 * c})`}}><span style={{background: 'rgba(5,5,5,0.92)', padding: '0 6px'}}>{p.v.toFixed(1)}%</span></div>
        );
      })}
      {[1970, 1990, 2011, 2020, 2035].map((y) => (
        <div key={y} style={{position: 'absolute', left: xOf(y) - 50, width: 100, top: CH_TOP + CH_H + 12, textAlign: 'center', ...kickS, fontSize: 22, color: LBL, opacity: ax}}>{y}</div>
      ))}
      <div style={{position: 'absolute', left: xOf(2026.95) - 50, width: 100, top: CH_TOP + CH_H + 12, textAlign: 'center', ...kickS, fontSize: 26, fontWeight: 800, color: INK, opacity: gap}}>KINI</div>
      <div style={{position: 'absolute', left: (xOf(2020) + xOf(2026.95)) / 2 - 90, width: 180, top: CH_TOP + CH_H + 74, textAlign: 'center', ...kickS, fontSize: 26, fontWeight: 800, color: AMBER, opacity: gap}}>6 TAHUN</div>
      <div style={{position: 'absolute', left: Math.min(Math.max(fx - 210, X), X + W - 420), width: 420, top: CH_TOP - 50, textAlign: fx > X + W - 220 ? 'right' : fx < X + 220 ? 'left' : 'center', opacity: fk, whiteSpace: 'nowrap'}}>
        <span style={{display: 'inline-block', background: AMBER, color: '#050505', ...kickS, fontSize: 24, fontWeight: 800, padding: '4px 12px'}}>{FLAGS[fi].said}</span>
      </div>
      <div style={{position: 'absolute', left: X, top: CH_TOP + CH_H + 112, width: W, ...srcS, opacity: ax}}>{CHART.src}</div>
    </div>
  );
};

// ---------- 2. the question, a former minister's view, then the government's last word ----------
export const VIEWS = {
  kick: 'DI PARLIMEN DAN DI LUARNYA',
  rows: [
    {who: 'LIM LIP ENG, AHLI PARLIMEN KEPONG (PH), YANG BERTANYA', said: 'Bertanya sama ada sasaran 30% tercapai dan apakah manfaatnya kepada masyarakat.'},
    {face: 'radar/ekuiti/rafizi.jpg', who: 'RAFIZI RAMLI, MENTERI EKONOMI KETIKA ITU, FMT 2 MAC 2024', said: 'Sasaran 30% itu perlu dinilai semula.'},
  ] as {face?: string; who: string; said: string}[],
  last: {face: 'radar/ekuiti/akmal.jpg', who: 'AKMAL NASRULLAH MOHD NASIR, MENTERI EKONOMI, JAWAPAN BERTULIS, FMT 12 DIS', said: 'Ekuiti korporat bukan satu-satunya ukuran. Kerajaan juga melihat penciptaan kekayaan, pendapatan dan mobiliti sosioekonomi.'},
  src: 'SUMBER: FMT, 12 DIS 2026 DAN 2 MAC 2024',
};
const V0 = 0.15;
const V1 = at2(V0, VIEWS.rows[0].who, VIEWS.rows[0].said) - 0.6;
const VL = at2(V1, VIEWS.rows[1].who, VIEWS.rows[1].said) - 0.3;
export const VIEWS_S = r20(VL + readS(wordsOf(VIEWS.last.who, VIEWS.last.said)) + 1.0);
export const VIEWS_CUES = {rows: [V0, V1], last: VL};
export const ViewsBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, VIEWS_S);
  if (k <= 0) return null;
  const lk = inK(T, VL);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Kick s={VIEWS.kick} T={T} color={LBL} />
      <div style={{position: 'absolute', left: X, top: 450, width: W, display: 'flex', flexDirection: 'column', gap: 18}}>
      {VIEWS.rows.map((r, i) => {
        const at = i === 0 ? V0 : V1;
        return (
          <div key={r.who} style={{width: W, display: 'flex', gap: 22, alignItems: 'center', borderBottom: `2px solid ${EDGE}`, paddingBottom: 18, ...rise(inK(T, at), 12)}}>
            {r.face ? <Face src={r.face} size={116} /> : <div style={{width: 6, alignSelf: 'stretch', flex: 'none', background: LBL, marginLeft: 55, marginRight: 55}} />}
            <div style={{flex: 1}}>
              <div style={{...kickS, fontSize: 22, color: LBL}}>{r.who}</div>
              <div style={{marginTop: 8, fontFamily: SANS, fontWeight: 800, fontSize: 36, lineHeight: 1.1, color: INK, textWrap: 'balance'}}>{r.said}</div>
            </div>
          </div>
        );
      })}
      </div>
      <div style={{position: 'absolute', left: X, top: 800, width: W, boxSizing: 'border-box', borderLeft: `8px solid ${AMBER}`, background: 'rgba(14,14,13,0.95)', padding: '20px 24px', display: 'flex', gap: 22, ...rise(lk, 14)}}>
        <Face src={VIEWS.last.face} size={104} pos="45% 18%" />
        <div style={{flex: 1}}>
          <div style={{...kickS, fontSize: 22, color: AMBER}}>{VIEWS.last.who}</div>
          <div style={{marginTop: 8, fontFamily: SANS, fontWeight: 800, fontSize: 32, lineHeight: 1.12, color: INK, textWrap: 'balance'}}>{VIEWS.last.said}</div>
        </div>
      </div>
    </div>
  );
};

// ---------- 3. REAL ARTIFACT: the Economy Ministry's own slide (KEB 2024, p11), pushed in column by column ----------
export const SLIDE = {
  kick: 'SLAID KEMENTERIAN EKONOMI, 2024',
  lines: [
    'Kementerian membentangkan petunjuk ini di Kongres Ekonomi Bumiputera 2024.',
    'Dalam slaid ini, ekuiti korporat paling jauh daripada sasarannya.',
    'Pekerjaan mahir, satu lagi petunjuk dalam slaid itu, lebih hampir kepada sasarannya.',
  ],
  src: 'SUMBER: KEMENTERIAN EKONOMI, PEMBENTANGAN KEB 2024, MUKA 11 (KAJIAN SEPARUH PENGGAL RMKe-12). PERBANDINGAN DIKIRA PAKSI.',
};
const IMG_W = 2667; // public/radar/ekuiti/keb_p11.png (200 dpi)
const FR_TOP = 560;
const FR_H = 420;
type Win = {x: number; y: number; w: number};
const WHOLE: Win = {x: 40, y: 20, w: 1640}; // title + columns 1 to 3 only (ratio columns stay out of frame, 3R)
const COL1: Win = {x: 0, y: 330, w: 1200};
const COL2: Win = {x: 330, y: 330, w: 1200};
const BOX1 = {x: 120, y: 336, w: 480, h: 600};
const BOX2 = {x: 620, y: 336, w: 470, h: 600};
const S1 = 0.5;
const S2 = r20(Math.max(at2(S1, SLIDE.lines[0]), S1 + 3.2) + 0.2);
const S3 = r20(Math.max(at2(S2, SLIDE.lines[1]), S2 + 2.6) + 0.4);
export const SLIDE_S = r20(Math.max(S3 + readS(wordsOf(SLIDE.lines[2])), S3 + 2.6) + 1.4);
export const SLIDE_CUES = {push: S2 - 0.6, pan: S3 - 0.6};
const mix = (a: Win, b: Win, u: number): Win => ({x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u, w: a.w + (b.w - a.w) * u});
export const SlideBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0, SLIDE_S);
  if (k <= 0) return null;
  const u1 = prog(T, S2 - 0.6, S2 + 1.8, sine); // push-in 2.4 s
  const u2 = prog(T, S3 - 0.6, S3 + 1.6, sine); // pan 2.2 s
  const win = u2 > 0 ? mix(COL1, COL2, u2) : mix(WHOLE, COL1, u1);
  const sc = W / win.w;
  const box = (b: typeof BOX1, a: number) => (
    <div style={{position: 'absolute', left: (b.x - win.x) * sc, top: (b.y - win.y) * sc, width: b.w * sc, height: b.h * sc, border: `5px solid ${AMBER}`, borderRadius: 10, opacity: a, boxSizing: 'border-box'}} />
  );
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Kick s={SLIDE.kick} T={T} />
      <Lines T={T} at={[S1, S2, S3]} lines={SLIDE.lines} />
      <div style={{position: 'absolute', left: X, top: FR_TOP, width: W, height: FR_H, overflow: 'hidden', background: '#fff', borderRadius: 6, boxShadow: '0 24px 44px rgba(0,0,0,0.6)', ...rise(inK(T, 0.1), 16)}}>
        <Img src={staticFile('radar/ekuiti/keb_p11.png')} style={{position: 'absolute', left: -win.x * sc, top: -win.y * sc, width: IMG_W * sc}} />
        {box(BOX1, prog(T, S2 + 1.6, S2 + 2.0) * (1 - prog(T, S3 - 0.7, S3 - 0.4)))}
        {box(BOX2, prog(T, S3 + 1.4, S3 + 1.8))}
      </div>
      <div style={{position: 'absolute', left: X, top: FR_TOP + FR_H + 16, width: W, ...srcS, opacity: inK(T, 0.3)}}>{SLIDE.src}</div>
    </div>
  );
};

export const ASK = 'Siapakah patut menerbitkan angka ekuiti selepas 2020?'; // Fable pick (user: "ask fable")
