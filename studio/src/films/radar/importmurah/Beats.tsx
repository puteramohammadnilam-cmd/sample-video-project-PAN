// RADAR Import Murah (26 Nov 2026) hero beats. Family PARCEL: one courier parcel with a shipping label and an empty
// SIJIL KUALITI slot (ILUSTRASI), then the minister's real quote (FMT crop) beside his photo, then the certification-cost
// bars (ILUSTRASI, not to scale), then the July spot check on phone chargers (Liew, The Star 23 Jul).
// Facts: research/importmurah_facts.md, _coverage.md, _rules.md.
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
const KRAFT = '#A9825A';
const DARK = '#26241C';

export const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
export const amber = (s: string) => <span style={{color: AMBER}}>{s}</span>;
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1.1, letterSpacing: -0.6, color: INK, textWrap: 'balance'};
const chip = (bg: string, fg: string): React.CSSProperties => ({display: 'inline-block', padding: '6px 14px', background: bg, color: fg, fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 1, whiteSpace: 'nowrap'});
const tag: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: LBL};

// Scene lengths: at most 3 words a second over everything on screen in the scene (kicker + line + labels).
export const PARCEL_S = 8.6; // 3 kicker + 13 line + 9 label words
export const QUOTE_S = 9.4; // 2 kicker + 9 line + 3 name + 12 highlighted quote words + 4 crop label
export const COST_S = 8.8; // 2 kicker + 13 line + 8 bar words + 4 tag words
export const CHARGER_S = 10.4; // 3 kicker + 11 line + 2 big + 7 sub + 8 source words
export const HERO_S = PARCEL_S + QUOTE_S + COST_S + CHARGER_S;
export const AT = {parcel: 0, quote: PARCEL_S, cost: PARCEL_S + QUOTE_S, charger: PARCEL_S + QUOTE_S + COST_S};

// ---------- beat 1: the parcel (hero lives in y 600-1120; the head block owns y ~1140 down) ----------
const BOX = {x: 190, y: 650, w: 660, h: 400};
export const ParcelBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0.05, PARCEL_S, 0.4, 0.35);
  if (k <= 0) return null;
  const slide = prog(T, 0.1, 1.0, ARRIVE);
  const label = prog(T, 1.0, 1.6, ARRIVE);
  const slot = prog(T, 2.2, 2.7, ARRIVE);
  const stamp = prog(T, 3.4, 3.9, STAMP);
  const drift = 1 + 0.025 * prog(T, 0, PARCEL_S);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k, transform: `scale(${drift})`, transformOrigin: '50% 60%'}}>
      <div style={{position: 'absolute', left: BOX.x, top: BOX.y, width: BOX.w, height: BOX.h, transform: `translateX(${(1 - slide) * 420}px) rotate(${(1 - slide) * 6 - 2}deg)`, opacity: Math.min(1, slide * 1.5)}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: `linear-gradient(160deg, ${KRAFT} 0%, #8A6744 100%)`, boxShadow: '0 22px 44px rgba(0,0,0,0.65)'}} />
        {/* tape */}
        <div style={{position: 'absolute', left: BOX.w / 2 - 50, top: 0, width: 100, height: BOX.h, background: 'rgba(222,205,170,0.55)'}} />
        {/* shipping label */}
        <div style={{position: 'absolute', left: 40, top: 40, width: 380, padding: '18px 22px', background: PAPER, borderRadius: 4, boxShadow: '0 6px 14px rgba(0,0,0,0.35)', opacity: label, transform: `translateY(${(1 - label) * 10}px)`}}>
          <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 1.5, color: '#5E5D58'}}>BUNGKUSAN INDIVIDU</div>
          <div style={{marginTop: 10, fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.05, color: DARK}}>Dari luar negara</div>
          <div style={{marginTop: 6, fontFamily: SANS, fontWeight: 700, fontSize: 30, color: '#5E5D58'}}>terus kepada pembeli</div>
          <div style={{marginTop: 14, height: 34, background: 'repeating-linear-gradient(90deg, #26241C 0 3px, transparent 3px 7px, #26241C 7px 9px, transparent 9px 14px)'}} />
        </div>
        {/* certification slot */}
        <div style={{position: 'absolute', right: 40, bottom: 44, width: 196, height: 150, borderRadius: 8, border: `4px dashed ${DARK}`, background: 'rgba(237,231,211,0.25)', opacity: slot}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 18, textAlign: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 1, color: DARK, lineHeight: 1.2}}>SIJIL<br />KUALITI</div>
          {stamp > 0 ? (
            <div style={{position: 'absolute', left: 14, bottom: 14, ...chip(AMBER, '#050505'), fontSize: 30, transform: `rotate(-6deg) scale(${0.5 + 0.5 * stamp})`, opacity: Math.min(1, stamp * 1.6)}}>TIADA</div>
          ) : null}
        </div>
      </div>
      <div style={{position: 'absolute', left: BOX.x, top: BOX.y + BOX.h + 18, ...tag, opacity: label}}>ILUSTRASI. GAMBARAN KATA-KATA MENTERI.</div>
    </div>
  );
};

// ---------- beat 2: photo + real FMT quote ----------
export type Crop = {src: string; w: number; h: number; hl: [number, number, number, number][]};
const FMT_QUOTE: Crop = {src: 'radar/importmurah/fmt_quote.png', w: 1020, h: 130, hl: [[35, 916, 24, 58], [33, 490, 80, 107]]}; // crop y 3222-3352 of the BM page shot
const Highlight: React.FC<{crop: Crop; k: number}> = ({crop, k}) => (
  <>
    {crop.hl.map(([x0, x1, y0, y1], i) => {
      const ki = prog(k * crop.hl.length, i, i + 1);
      return <div key={i} style={{position: 'absolute', left: `${(x0 / crop.w) * 100}%`, width: `${((x1 - x0) / crop.w) * 100 * ki}%`, top: `${((y0 - 6) / crop.h) * 100}%`, height: `${((y1 - y0 + 12) / crop.h) * 100}%`, background: 'rgba(255,176,0,0.3)', borderBottom: `4px solid ${AMBER}`}} />;
    })}
  </>
);
export const QuoteBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0.05, QUOTE_S, 0.4, 0.3);
  if (k <= 0) return null;
  const photo = prog(T, 0.1, 0.7, ARRIVE);
  const card = prog(T, 0.6, 1.2, ARRIVE);
  const hl = prog(T, 1.6, 4.2);
  const CW = 836;
  const ch = (CW / FMT_QUOTE.w) * FMT_QUOTE.h;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 610, width: 300, height: 208, overflow: 'hidden', borderRadius: 6, boxShadow: '0 12px 28px rgba(0,0,0,0.6)', ...rise(photo, 12)}}>
        <Img src={staticFile('radar/importmurah/johari.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '55% 20%', transform: `scale(${1.04 + 0.04 * prog(T, 0, QUOTE_S)})`}} />
      </div>
      <div style={{position: 'absolute', left: X0 + 324, top: 640, ...rise(photo, 10)}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, color: INK, lineHeight: 1.05}}>Johari Abdul Ghani</div>
        <div style={{marginTop: 10, ...tag, fontSize: 22, lineHeight: 1.35}}>MENTERI PELABURAN,<br />PERDAGANGAN DAN INDUSTRI</div>
        <div style={{marginTop: 10, ...tag, fontSize: 22}}>GAMBAR: BERNAMA, 24 OKT</div>
      </div>
      <div style={{position: 'absolute', left: X0, top: 840, width: CW, height: ch, overflow: 'hidden', borderRadius: 6, background: '#fff', boxShadow: '0 14px 34px rgba(0,0,0,0.6)', ...rise(card, 16)}}>
        <div style={{position: 'absolute', inset: 0, transform: `scale(${1 + 0.03 * prog(T, 0, QUOTE_S)})`, transformOrigin: '20% 20%'}}>
          <Img src={staticFile(FMT_QUOTE.src)} style={{width: '100%', height: '100%', display: 'block'}} />
          <Highlight crop={FMT_QUOTE} k={hl} />
        </div>
      </div>
      <div style={{position: 'absolute', left: X0, top: 840 + ch + 12, ...tag, opacity: card}}>TANGKAP LAYAR: FMT, 25 NOV 2026</div>
    </div>
  );
};

// ---------- beat 3: who pays for certification (ILUSTRASI, bars not to scale) ----------
const Bar: React.FC<{y: number; k: number; cert: number; label: string; note: string; certLabel?: string}> = ({y, k, cert, label, note, certLabel}) => {
  const base = 470;
  const certW = 190;
  return (
    <div style={{position: 'absolute', left: X0, top: y, width: W0, opacity: Math.min(1, k * 1.5)}}>
      <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 1, color: INK}}>{label}</div>
      <div style={{position: 'relative', marginTop: 12, height: 92}}>
        <div style={{position: 'absolute', left: 0, top: 0, height: 92, width: base * k, background: PAPER, borderRadius: '6px 0 0 6px', display: 'flex', alignItems: 'center', paddingLeft: 22, overflow: 'hidden'}}>
          <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 32, color: DARK, whiteSpace: 'nowrap'}}>Harga barang</span>
        </div>
        {certLabel ? (
          <div style={{position: 'absolute', left: base, top: 0, height: 92, width: certW * cert, background: AMBER, borderRadius: '0 6px 6px 0', display: 'flex', alignItems: 'center', paddingLeft: 16, overflow: 'hidden'}}>
            <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 28, lineHeight: 1, color: '#050505', whiteSpace: 'nowrap'}}>{certLabel}</span>
          </div>
        ) : null}
      </div>
      <div style={{marginTop: 10, ...tag, fontSize: 24}}>{note}</div>
    </div>
  );
};
export const CostBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0.05, COST_S, 0.4, 0.3);
  if (k <= 0) return null;
  const b1 = prog(T, 0.2, 1.0, ARRIVE);
  const c1 = prog(T, 1.2, 2.0, ARRIVE);
  const b2 = prog(T, 2.6, 3.4, ARRIVE);
  const gap = prog(T, 3.8, 4.3, STAMP);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Bar y={640} k={b1} cert={c1} label="BUATAN TEMPATAN" note="PENGELUAR TANGGUNG KOS PENSIJILAN" certLabel="+ kos sijil" />
      <Bar y={850} k={b2} cert={0} label="IMPORT TANPA SIJIL" note="TIADA KOS PENSIJILAN, KATA MENTERI" />
      {gap > 0 ? (
        <div style={{position: 'absolute', left: X0 + 500, top: 902, ...chip(AMBER, '#050505'), fontSize: 30, transform: `rotate(-3deg) scale(${0.6 + 0.4 * gap})`, opacity: Math.min(1, gap * 1.5), boxShadow: '0 10px 24px rgba(0,0,0,0.6)'}}>LEBIH MURAH</div>
      ) : null}
      <div style={{position: 'absolute', left: X0, top: 1070, ...tag, opacity: b1}}>ILUSTRASI, BUKAN SKALA SEBENAR</div>
    </div>
  );
};

// ---------- beat 4: the July spot check on phone chargers ----------
export const ChargerBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0.05, CHARGER_S, 0.4, 0.3);
  if (k <= 0) return null;
  const big = prog(T, 0.3, 0.9, STAMP);
  const half = prog(T, 1.0, 2.2, ARRIVE);
  const sub = prog(T, 1.6, 2.2, ARRIVE);
  const src = prog(T, 2.4, 2.9, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 630, fontFamily: SANS, fontWeight: 800, fontSize: 132, lineHeight: 0.95, letterSpacing: -4, color: AMBER, opacity: Math.min(1, big * 1.4), transform: `scale(${0.85 + 0.15 * big})`, transformOrigin: '0% 50%'}}>LEBIH<br />SEPARUH</div>
      {/* a bar split at the half mark: the fill passes it, with no exact share */}
      <div style={{position: 'absolute', left: X0, top: 900, width: W0, height: 26, background: 'rgba(242,240,232,0.14)', borderRadius: 13}}>
        <div style={{position: 'absolute', left: 0, top: 0, height: 26, width: `${(0.5 + 0.06) * 100 * half}%`, background: AMBER, borderRadius: 13}} />
        <div style={{position: 'absolute', left: '50%', top: -12, width: 4, height: 50, background: INK}} />
        <div style={{position: 'absolute', left: '50%', top: 44, transform: 'translateX(-50%)', ...tag, color: INK}}>SEPARUH</div>
      </div>
      <div style={{position: 'absolute', left: X0, top: 990, width: W0, fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.12, color: INK, ...rise(sub, 10)}}>pengecas telefon yang dijual tiada sijil <span style={{color: AMBER, whiteSpace: 'nowrap'}}>ST-SIRIM.</span></div>
      <div style={{position: 'absolute', left: X0, top: 1090, ...tag, opacity: src}}>PEMERIKSAAN RAWAK, KATA TIMBALAN MENTERI KEWANGAN, 23 JUL</div>
    </div>
  );
};

/** The lines (y 412 to ~600): kicker + one line per beat. */
export const Lines: React.FC<{T: number}> = ({T}) => {
  const items: [number, number, string, React.ReactNode][] = [
    [AT.parcel, AT.quote, 'KATA MENTERI, 25 NOV', <>Banyak barang import sampai sebagai {amber('bungkusan individu,')} tanpa sijil kualiti.</>],
    [AT.quote, AT.cost, 'MAJLIS SIRIM, KUALA LUMPUR', <>Kata menteri, produk tanpa sijil boleh {amber('jejas keselamatan')} pengguna.</>],
    [AT.cost, AT.charger, 'KOS PENSIJILAN', <>Pengeluar tempatan tanggung kos sijil. Produk asing tidak, {amber('sebab itu lebih murah,')} katanya.</>],
    [AT.charger, HERO_S, 'PANDUAN SURUHANJAYA TENAGA', <>Cari label {amber('ST-SIRIM')} pada barang elektrik itu sendiri, bukan pada kotaknya.</>],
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

export const CUE_AT = {parcel: 0.15, stamp: 3.4, quote: AT.quote + 1.6, cost: AT.cost + 3.8, charger: AT.charger + 0.3};
