// RADAR Tarif berperingkat (1 Dis 2026) hero beats. Plan: research/plan_tarifpusatdata.md (+ _advisor.md).
// 1 LOAD: TNB's real data-centre load, 5 points (Jun'25 603 to Jun'26 1,256 MW), one line drawing through them.
// 2 QUOTE: The Star's own photo of the event + The Star headline and quote crops (English; line is a paraphrase).
// 3 STAIRS (hero, family TANGGA TARIF): the real ST rows, then two steps (Voltan Tinggi ToU, Voltan Tinggi Ultra) and a dashed
//   ghost third step with no number. 4 HOME: three official status cards for households.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, LEAVE, STAMP, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';

export const X0 = 112;
export const W0 = 818; // clear of TikTok's right rail
const LBL = '#A9A8A2';
const INK = '#F2F0E8';
const PAPER = '#EDE7D3';
const DARK = '#26241C';
const DIR = 'radar/tarifpusatdata/';

export const life = (t: number, a: number, b: number, i = 0.35, o = 0.3): number => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
export const amber = (s: string): React.ReactNode => <span style={{color: AMBER}}>{s}</span>;
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1.1, letterSpacing: -0.6, color: INK, textWrap: 'balance'};
const chip = (bg: string, fg: string): React.CSSProperties => ({display: 'inline-block', padding: '6px 14px', background: bg, color: fg, fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 1, whiteSpace: 'nowrap'});
const tag: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: LBL};
const src: React.CSSProperties = {...tag, display: 'inline-block', maxWidth: 818, boxSizing: 'border-box', padding: '3px 10px', border: '2px solid #4A4A47', background: 'rgba(22,22,21,0.92)', color: '#d6d3ca', lineHeight: '28px'};

// Scene lengths: at most 3 words a second over everything on screen (kicker + line + labels).
export const LOAD_S = 9.8; // 3 kicker + 12 line + 10 labels/values + 6 source
export const QUOTE_S = 10.8; // 6 kicker + 11 line + 6 name + ~8 crop + 4 chip
export const STAIRS_S = 15.4; // 6 kicker + 9 line + ~14 step labels + 8 ghost + 10 footnote/sources
export const HOME_S = 12.6; // 2 kicker + 9 line + 3 cards x ~6 words + 8 sources
export const HERO_S = LOAD_S + QUOTE_S + STAIRS_S + HOME_S;
export const AT = {load: 0, quote: LOAD_S, stairs: LOAD_S + QUOTE_S, home: LOAD_S + QUOTE_S + STAIRS_S};

// ---------- beat 1: TNB data-centre load (real figures, line through 5 points) ----------
const LOAD = [
  {m: "JUN '25", v: 603},
  {m: "SEP '25", v: 710},
  {m: "DIS '25", v: 850},
  {m: "MAC '26", v: 1054},
  {m: "JUN '26", v: 1256},
];
const CH = {x: X0 + 40, y: 650, w: 720, h: 300, max: 1300};
export const LoadBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0.05, LOAD_S, 0.4, 0.35);
  if (k <= 0) return null;
  const draw = prog(T, 0.4, 2.6, ARRIVE);
  const pts = LOAD.map((p, i) => ({...p, x: CH.x + (i / (LOAD.length - 1)) * CH.w, y: CH.y + CH.h - (p.v / CH.max) * CH.h}));
  const seg = draw * (pts.length - 1);
  const shown = pts.filter((_, i) => i <= seg + 0.001);
  const tip = (() => {
    const i = Math.min(pts.length - 2, Math.floor(seg));
    const f = seg - i;
    return {x: pts[i].x + (pts[i + 1].x - pts[i].x) * f, y: pts[i].y + (pts[i + 1].y - pts[i].y) * f};
  })();
  const poly = [...shown.map((p) => `${p.x},${p.y}`), `${tip.x},${tip.y}`].join(' ');
  const end = prog(T, 2.7, 3.2, STAMP);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={CH.x} y1={CH.y + CH.h} x2={CH.x + CH.w} y2={CH.y + CH.h} stroke="#4A4A47" strokeWidth={3} />
        <polyline points={poly} fill="none" stroke={AMBER} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" />
        {shown.map((p) => (
          <circle key={p.m} cx={p.x} cy={p.y} r={11} fill={AMBER} stroke="#050505" strokeWidth={4} />
        ))}
      </svg>
      {shown.map((p, i) => (
        <React.Fragment key={p.m}>
          <div style={{position: 'absolute', left: p.x - 80, top: p.y - (i === 4 ? 82 : 58), width: 160, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: i === 4 || i === 0 ? 46 : 32, color: i === 4 ? AMBER : INK, transform: i === 4 ? `scale(${0.8 + 0.2 * end})` : undefined}}>{p.v.toLocaleString('en-US')}</div>
          <div style={{position: 'absolute', left: p.x - 80, top: CH.y + CH.h + 14, width: 160, textAlign: 'center', ...tag, color: INK}}>{p.m}</div>
        </React.Fragment>
      ))}
      <div style={{position: 'absolute', left: X0, top: CH.y + CH.h + 66, ...src, ...rise(prog(T, 1.2, 1.7, ARRIVE), 8)}}>BEBAN SEBENAR (MW), SEMENANJUNG. SUMBER: TNB, TAKLIMAT 2QFY2026</div>
    </div>
  );
};

// ---------- beat 2: the event photo + The Star crops ----------
export const QuoteBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0.05, QUOTE_S, 0.4, 0.3);
  if (k <= 0) return null;
  const photo = prog(T, 0.1, 0.7, ARRIVE);
  const head = prog(T, 0.8, 1.4, ARRIVE);
  const quote = prog(T, 1.6, 2.2, ARRIVE);
  const hl = prog(T, 2.4, 4.4);
  const stamp = prog(T, 4.8, 5.2, STAMP);
  const CW = 818;
  const qh = (CW / 1040) * 114;
  const th = (CW / 1040) * 360;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 622, width: 280, height: 170, overflow: 'hidden', borderRadius: 6, boxShadow: '0 12px 28px rgba(0,0,0,0.6)', ...rise(photo, 12)}}>
        <Img src={staticFile(`${DIR}star_anwar_tnb.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '45% 28%', transform: `scale(${1.08 + 0.04 * prog(T, 0, QUOTE_S)})`}} />
      </div>
      <div style={{position: 'absolute', left: X0 + 304, top: 626, ...rise(photo, 10)}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, color: INK, lineHeight: 1.05}}>Anwar Ibrahim</div>
        <div style={{marginTop: 10, ...tag, lineHeight: 1.35}}>PERDANA MENTERI<br />TEMU ANWAR, TNB, 1 DIS</div>
        <div style={{marginTop: 10, ...tag}}>FOTO: THE STAR</div>
      </div>
      <div style={{position: 'absolute', left: X0, top: 806, width: CW, height: th * 0.62, overflow: 'hidden', borderRadius: 6, background: '#fff', boxShadow: '0 14px 34px rgba(0,0,0,0.6)', ...rise(head, 16)}}>
        <Img src={staticFile(`${DIR}star_title.png`)} style={{width: CW, height: th, display: 'block'}} />
      </div>
      <div style={{position: 'absolute', left: X0, top: 806 + th * 0.62 + 12, width: CW, height: qh, overflow: 'hidden', borderRadius: 6, background: '#fff', boxShadow: '0 14px 34px rgba(0,0,0,0.6)', ...rise(quote, 16)}}>
        <Img src={staticFile(`${DIR}star_quote.png`)} style={{width: CW, height: qh, display: 'block'}} />
        <div style={{position: 'absolute', left: '2%', top: '8%', width: `${94 * hl}%`, height: '84%', background: 'rgba(255,176,0,0.22)', borderBottom: `4px solid ${AMBER}`}} />
      </div>
      <div style={{position: 'absolute', left: X0, top: 806 + th * 0.62 + qh + 20, ...tag, opacity: quote}}>TANGKAP LAYAR: THE STAR, 1 DIS 2026</div>
      {stamp > 0 ? (
        <div style={{position: 'absolute', left: X0 + 470, top: 788, ...chip(AMBER, '#050505'), transform: `rotate(-3deg) scale(${0.6 + 0.4 * stamp})`, opacity: Math.min(1, stamp * 1.5), boxShadow: '0 10px 24px rgba(0,0,0,0.6)'}}>DALAM KAJIAN</div>
      ) : null}
    </div>
  );
};

// ---------- beat 3: the tariff stairs (real ST rows, then steps) ----------
type Step = {name: string; peak: string; off: string; x: number; top: number; chipTxt?: string};
const STEPS: Step[] = [
  {name: 'VOLTAN TINGGI ToU', peak: '44.52', off: '40.43', x: X0, top: 808},
  {name: 'VOLTAN TINGGI ULTRA', peak: '55.18', off: '51.09', x: X0 + 276, top: 698, chipTxt: 'PUSAT DATA\nDI SINI'},
];
const STEP_W = 266;
const BASE_Y = 1010;
export const StairsBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0.05, STAIRS_S, 0.4, 0.3);
  if (k <= 0) return null;
  const crops = life(T, 0.1, 4.0, 0.4, 0.4);
  const s1 = prog(T, 4.0, 4.7, ARRIVE);
  const s2 = prog(T, 4.8, 5.5, ARRIVE);
  const riser = prog(T, 5.8, 6.4, STAMP);
  const ghost = prog(T, 7.6, 8.3, ARRIVE);
  const note = prog(T, 9.0, 9.5, ARRIVE);
  const ks = [s1, s2];
  const ch = (818 / 1573) * 189;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {crops > 0 ? (
        <div style={{position: 'absolute', left: X0, top: 626, width: 818, opacity: crops}}>
          {['st_hvtou_t.png', 'st_ultra_t.png'].map((f, i) => (
            <React.Fragment key={f}>
            <div style={{marginTop: i ? 22 : 0, marginBottom: 8, ...tag, color: INK, fontSize: 24}}>{i ? 'VOLTAN TINGGI ULTRA' : 'VOLTAN TINGGI ToU'}</div>
            <div style={{position: 'relative', width: 818, height: ch * 1.5, overflow: 'hidden', background: '#fff', borderRadius: 4, boxShadow: '0 12px 28px rgba(0,0,0,0.55)', transform: `translateY(${(1 - prog(T, 0.1 + i * 0.4, 0.7 + i * 0.4, ARRIVE)) * 20}px)`}}>
              <Img src={staticFile(DIR + f)} style={{position: 'absolute', left: 0, top: ch * 0.25, width: 818, height: ch, display: 'block', transformOrigin: '93% 64%', transform: `scale(${1 + 0.9 * prog(T, 1.0, 2.6, ARRIVE)})`}} />
              <div style={{position: 'absolute', left: 676, top: ch * 1.18, height: 6, width: 120 * prog(T, 2.6 + i * 0.4, 3.0 + i * 0.4, ARRIVE), background: AMBER}} />
            </div>
            </React.Fragment>
          ))}
          <div style={{marginTop: 12, ...tag}}>TANGKAP LAYAR: JADUAL TARIF SURUHANJAYA TENAGA</div>
        </div>
      ) : null}
      {STEPS.map((s, i) => {
        const kk = ks[i];
        if (kk <= 0) return null;
        const h = BASE_Y - s.top;
        return (
          <div key={s.name} style={{position: 'absolute', left: s.x, top: s.top + (1 - kk) * 40, width: STEP_W, height: h - (1 - kk) * 40, opacity: Math.min(1, kk * 1.4), background: i ? AMBER : PAPER, borderRadius: '4px 4px 0 0', boxSizing: 'border-box', padding: '14px 16px'}}>
            <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 22, letterSpacing: 0.5, color: DARK, lineHeight: 1.2}}>{s.name}</div>
            <div style={{marginTop: 8, fontFamily: SANS, fontWeight: 800, fontSize: 52, lineHeight: 1, color: DARK}}>{s.peak}</div>
            <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, color: DARK}}>PUNCAK</div>
            <div style={{marginTop: 6, fontFamily: SANS, fontWeight: 800, fontSize: 36, lineHeight: 1, color: DARK}}>{s.off}</div>
            <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, color: DARK}}>LUAR PUNCAK</div>
          </div>
        );
      })}
      {s2 > 0.5 ? <div style={{position: 'absolute', left: X0 + 276, top: 618, ...chip('#F2F0E8', '#050505'), fontSize: 22, whiteSpace: 'pre-line', lineHeight: '28px', opacity: prog(T, 5.3, 5.7)}}>{STEPS[1].chipTxt}</div> : null}
      {riser > 0 ? (
        <div style={{position: 'absolute', left: X0 + 12, top: 740, ...chip('#050505', AMBER), border: `2px solid ${AMBER}`, fontSize: 26, transform: `scale(${0.7 + 0.3 * riser})`, transformOrigin: '0 50%', opacity: Math.min(1, riser * 1.5)}}>+10.66 SEN</div>
      ) : null}
      {ghost > 0 ? (
        <div style={{position: 'absolute', left: X0 + 552, top: 590, width: STEP_W, height: BASE_Y - 590, boxSizing: 'border-box', border: `4px dashed ${INK}`, borderBottom: 'none', borderRadius: '4px 4px 0 0', padding: '16px 14px', opacity: ghost}}>
          <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 24, color: INK, lineHeight: 1.25}}>IKUT UNTUNG?</div>
          <div style={{marginTop: 12, fontFamily: SANS, fontWeight: 800, fontSize: 34, lineHeight: 1.1, color: INK}}>Kadar belum ada.</div>
        </div>
      ) : null}
      {s1 > 0 ? <div style={{position: 'absolute', left: X0, top: BASE_Y, width: 818, height: 3, background: '#4A4A47'}} /> : null}
      <div style={{position: 'absolute', left: X0, top: BASE_Y + 14, width: 818, ...tag, color: INK, lineHeight: 1.35, opacity: note}}>SEN SETIAP KWJ. CAJ LAIN SAMA. +10.66 DIKIRA PAKSI.<br />ULTRA UNTUK PUSAT DATA: FADILLAH, THE STAR 21 OKT.</div>
    </div>
  );
};

// ---------- beat 4: households, three official status cards ----------
const CARDS: {k: string; v: React.ReactNode; s: string}[] = [
  {k: 'TARIF ASAS RUMAH', v: <>Kekal hingga {amber('31 Dis 2027.')}</>, s: 'SUMBER: JADUAL TARIF SURUHANJAYA TENAGA'},
  {k: 'CAJ AFA', v: <>Dikira semula {amber('setiap bulan.')}</>, s: 'SUMBER: TNB'},
  {k: 'PERLINDUNGAN BIL RUMAH', v: <>Had dinaikkan ke 800 kWj hingga {amber('31 Dis 2026.')} Lanjut atau tidak, belum diputuskan.</>, s: 'SUMBER: FADILLAH YUSOF MELALUI FMT, 12 NOV'},
];
export const HomeBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0.05, HOME_S, 0.4, 0.35);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      {CARDS.map((c, i) => {
        const v = prog(T, 0.5 + i * 1.6, 1.1 + i * 1.6, ARRIVE);
        return (
          <div key={c.k} style={{position: 'absolute', left: X0, top: 604 + i * 164, width: 818, boxSizing: 'border-box', padding: '14px 20px', background: 'rgba(22,22,21,0.94)', borderLeft: `6px solid ${i === 2 ? AMBER : '#8C8C88'}`, ...rise(v, 14)}}>
            <div style={{...tag, color: INK}}>{c.k}</div>
            <div style={{marginTop: 6, fontFamily: SANS, fontWeight: 800, fontSize: 38, lineHeight: 1.12, color: INK}}>{c.v}</div>
            <div style={{marginTop: 6, ...tag, fontSize: 22}}>{c.s}</div>
          </div>
        );
      })}
    </div>
  );
};

/** The lines (y 412 to ~600): kicker + one line per beat. */
export const Lines: React.FC<{T: number}> = ({T}) => {
  const items: [number, number, string, React.ReactNode][] = [
    [AT.load, AT.quote, 'PUSAT DATA, SEMENANJUNG', <>Beban pusat data di grid TNB naik {amber('lebih dua kali ganda')} dalam setahun.</>],
    [AT.quote, AT.stairs, 'TEMU ANWAR BERSAMA WARGA TNB, 1 DIS', <>PM kata kerajaan sedang {amber('kaji tarif berperingkat.')}</>],
    [AT.stairs, AT.home, 'TARIF SYARIKAT, SEMENANJUNG', <>Kini ikut {amber('voltan dan kategori.')} PM mahu {amber('ikut untung')} juga.</>],
    [AT.home, HERO_S, 'BIL RUMAH', <>PM kata keutamaan kerajaan: {amber('tarif rumah tidak dinaikkan.')}</>],
  ];
  return (
    <>
      {items.map(([a, b, kk, node], i) => {
        const v = life(T, a + 0.05, b, 0.35, 0.28);
        return v > 0 ? (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: X0, top: 412, ...kick, opacity: v}}>{kk}</div>
            <div style={{position: 'absolute', left: X0, top: 452, width: W0, ...said, ...rise(v)}}>{node}</div>
          </React.Fragment>
        ) : null;
      })}
    </>
  );
};

export const CUE_AT = {load: 0.4, peak: 2.7, quote: AT.quote + 0.8, chipStamp: AT.quote + 4.8, stairs: AT.stairs + 4.0, riser: AT.stairs + 5.8, ghost: AT.stairs + 7.6, home: AT.home + 0.5};
