// RADAR Beras (25 Nov 2026) hero beats. Family PRICE TAGS: two shelf tags, the real price range on paper and the minister's
// no-blend, no-rebate estimate as a dashed ghost tag; then the same tags roll from a kilo to a 10 kg bag (kiraan PAKSI);
// then the real Star paragraph. Facts: research/radar_beras_facts.md (Star 25 Nov 09:38, written reply 24 Nov).
// Never on screen: a Cabinet date (Star 7 Nov vs FMT 7 Dec), "beras campuran" as the scope of RM2.60-2.80, a complaint line.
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

export const life = (t: number, a: number, b: number, i = 0.35, o = 0.3) => prog(t, a, a + i, ARRIVE) * (1 - prog(t, b - o, b, LEAVE));
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const amber = (s: string) => <span style={{color: AMBER}}>{s}</span>;
const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: LBL};
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1.1, letterSpacing: -0.6, color: INK, textWrap: 'balance'};

// Scene lengths: at most 3 words a second over everything on screen in the scene (kicker + line + tag words).
export const TAGS_S = 9.6; // 3 kicker + 11 line + 15 tag words + 5 sticker words (tags and numbers read at a glance)
export const BAG_S = 6.4; // 3 kicker + 8 line + 6 chip words + 6 relabelled tag words
export const STAR_S = 6.4; // 4 kicker + 8 line + 5 crop label words; the crop proves the two numbers
export const HERO_S = TAGS_S + BAG_S + STAR_S;

const TAG1_AT = 0.3;
const TAG2_AT = 2.3;
const GAP_AT = 4.4;
const ROLL = [0.5, 2.1]; // inside the bag beat

// ---------- shelf tags ----------
// hero lives in y 600-1120: the head block owns y ~1140 down for the whole short (stage tall)
const SHELF = {h: 16, y1: 598, y2: 828};
const TAG_H = 186;

const Shelf: React.FC<{y: number; k: number}> = ({y, k}) => (
  <div style={{position: 'absolute', left: X0 - 20, top: y, width: (W0 + 40) * k, height: SHELF.h, background: 'linear-gradient(180deg, #4A3622 0%, #2B1E12 100%)', borderTop: `2px solid ${AMBER}`, boxShadow: '0 8px 16px rgba(0,0,0,0.5)'}} />
);

const money = (v: number, whole: boolean) => (whole ? `RM${Math.round(v)}` : `RM${v.toFixed(2)}`);

// Fable B1/B9: every tag says whose number it is; after the roll both tags turn into KIRAAN PAKSI (the minister gave no bag price)
type TagProps = {y: number; swing: number; ghost?: boolean; label: string; labelB?: string; lo: number; hi: number; roll: number; unitA: string; unitB: string; note?: string; noteB?: string};
const Swap: React.FC<{a: string; b?: string; k: number}> = ({a, b, k}) =>
  b ? (
    <span style={{position: 'relative', whiteSpace: 'nowrap'}}>
      <span style={{opacity: 1 - k}}>{a}</span>
      <span style={{position: 'absolute', left: 0, top: 0, opacity: k}}>{b}</span>
    </span>
  ) : (
    <>{a}</>
  );
const Tag: React.FC<TagProps> = ({y, swing, ghost, label, labelB, lo, hi, roll, unitA, unitB, note, noteB}) => {
  if (swing <= 0) return null;
  const m = 1 + 9 * roll; // a kilo -> a 10 kg bag
  const whole = roll > 0.985;
  const big = `${money(lo * m, whole)}–${whole ? Math.round(hi * m) : (hi * m).toFixed(2)}`;
  return (
    <div style={{position: 'absolute', left: X0, top: y + SHELF.h, width: W0, height: TAG_H, transformOrigin: '50% 0%', transform: `rotate(${(1 - swing) * -14}deg)`, opacity: Math.min(1, swing * 1.6)}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 8, background: ghost ? 'rgba(5,5,5,0.55)' : PAPER, border: ghost ? `3px dashed ${LBL}` : 'none', boxShadow: ghost ? 'none' : '0 14px 30px rgba(0,0,0,0.55)'}} />
      {/* clip on the shelf edge */}
      <div style={{position: 'absolute', left: W0 / 2 - 34, top: -8, width: 68, height: 22, borderRadius: 4, background: ghost ? '#55544F' : '#CFCBBE', opacity: 0.9}} />
      <div style={{position: 'absolute', left: 30, top: 18, fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 1.5, color: ghost ? LBL : '#5E5D58'}}><Swap a={label} b={labelB} k={roll} /></div>
      <div style={{position: 'absolute', right: 30, top: 18, fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1, color: ghost ? LBL : '#5E5D58', textAlign: 'right'}}>
        <span style={{opacity: 1 - roll}}>{unitA}</span>
        <span style={{position: 'absolute', right: 0, top: 0, whiteSpace: 'nowrap', opacity: roll}}>{unitB}</span>
      </div>
      <div style={{position: 'absolute', left: 26, top: 54, fontFamily: SANS, fontWeight: 800, fontSize: 98, lineHeight: 1, letterSpacing: -3, color: ghost ? LBL : DARK, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap'}}>{big}</div>
      {note ? (
      <div style={{position: 'absolute', right: 30, bottom: 14, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: ghost ? LBL : '#77715F', textAlign: 'right'}}>
        <span style={{opacity: 1 - roll}}>{note}</span>
        <span style={{position: 'absolute', right: 0, top: 0, whiteSpace: 'nowrap', opacity: roll, color: roll > 0.5 ? AMBER : undefined}}>{noteB}</span>
      </div>
      ) : null}
    </div>
  );
};

/** Beats 1 + 2: the tags (T = seconds since the hero started) */
export const TagsBeat: React.FC<{T: number}> = ({T}) => {
  const k = life(T, 0.05, TAGS_S + BAG_S, 0.4, 0.35);
  if (k <= 0) return null;
  const roll = prog(T, TAGS_S + ROLL[0], TAGS_S + ROLL[1], ARRIVE);
  const s1 = prog(T, TAG1_AT, TAG1_AT + 0.9, STAMP);
  const s2 = prog(T, TAG2_AT, TAG2_AT + 0.9, STAMP);
  const gap = prog(T, GAP_AT, GAP_AT + 0.5, STAMP);
  const calc = prog(T, TAGS_S + ROLL[1] + 0.3, TAGS_S + ROLL[1] + 0.8, ARRIVE);
  const drift = 1 + 0.02 * prog(T, 0, TAGS_S + BAG_S);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k, transform: `scale(${drift})`, transformOrigin: '50% 45%'}}>
      <Shelf y={SHELF.y1} k={prog(T, 0, 0.5, ARRIVE)} />
      <Shelf y={SHELF.y2} k={prog(T, TAG2_AT - 0.4, TAG2_AT + 0.1, ARRIVE)} />
      <Tag y={SHELF.y1} swing={s1} label="HARGA DI KEDAI, KATA MENTERI" labelB="SEKILO DARAB 10, KIRAAN PAKSI" lo={2.6} hi={2.8} roll={roll} unitA="SEKILO" unitB="BEG 10 KILO" />
      <Tag y={SHELF.y2} swing={s2} ghost label="IKUT KOS PENGELUARAN TEMPATAN" lo={3.0} hi={3.2} roll={roll} unitA="SEKILO" unitB="BEG 10 KILO" note="ANGGARAN MENTERI" noteB="KIRAAN PAKSI" />
      {gap > 0 ? (
        <div style={{position: 'absolute', left: 460, top: SHELF.y2 - 48, padding: '8px 16px', background: AMBER, color: '#050505', fontFamily: SANS, fontWeight: 800, fontSize: 36, borderRadius: 6, whiteSpace: 'nowrap', opacity: Math.min(1, gap * 1.5), transform: `rotate(-3deg) scale(${0.6 + 0.4 * gap})`, transformOrigin: '50% 50%', boxShadow: '0 10px 24px rgba(0,0,0,0.6)'}}>
          <span style={{opacity: 1 - roll}}>BEZA 40 HINGGA 60 SEN</span>
          <span style={{position: 'absolute', left: 16, top: 8, opacity: roll}}>BEZA RM4 HINGGA RM6</span>
        </div>
      ) : null}
      <div style={{position: 'absolute', left: X0, top: SHELF.y2 + SHELF.h + TAG_H + 16, padding: '6px 14px', background: AMBER, fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 1, color: '#050505', ...rise(calc, 8)}}>
        DIKIRA PAKSI: HARGA SEKILO DIDARAB 10
      </div>
    </div>
  );
};

// ---------- beat 3: the real Star paragraph ----------
export type Crop = {src: string; w: number; h: number; hl: [number, number, number, number][]}; // hl: [x0, x1, y0, y1] in image px
/** star_price.png (1040x450, research/radar_beras_artifacts.md): highlight "alongside wholesaler rebates", "RM2.60 and RM2.80 per kg", "RM3 to RM3.20 per" */
export const STAR_PRICE: Crop = {src: 'radar/beras/star_price.png', w: 1040, h: 450, hl: [[160, 626, 78, 118], [421, 864, 134, 174], [671, 989, 342, 382]]}; // Fable B10: rebates line first
const CARD = {x: X0, y: 640, w: 836};

const Highlight: React.FC<{crop: Crop; k: number}> = ({crop, k}) => (
  <>
    {crop.hl.map(([x0, x1, y0, y1], i) => {
      const ki = prog(k * crop.hl.length, i, i + 1);
      return <div key={i} style={{position: 'absolute', left: `${(x0 / crop.w) * 100}%`, width: `${((x1 - x0) / crop.w) * 100 * ki}%`, top: `${(y0 / crop.h) * 100}%`, height: `${((y1 - y0) / crop.h) * 100}%`, background: 'rgba(255,176,0,0.3)', borderBottom: `4px solid ${AMBER}`}} />;
    })}
  </>
);

export const StarBeat: React.FC<{T: number; crop?: Crop}> = ({T, crop = STAR_PRICE}) => {
  const k = life(T, 0.05, STAR_S, 0.4, 0.3);
  if (k <= 0) return null;
  const h = (CARD.w / crop.w) * crop.h;
  const zoom = 1 + 0.03 * prog(T, 0, STAR_S);
  const hl = prog(T, 0.8, 3.6);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: CARD.x, top: CARD.y, width: CARD.w, height: h, overflow: 'hidden', borderRadius: 6, background: '#fff', boxShadow: '0 14px 34px rgba(0,0,0,0.6)', ...rise(prog(T, 0.1, 0.6, ARRIVE), 16)}}>
        <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: '50% 40%'}}>
          <Img src={staticFile(crop.src)} style={{width: '100%', height: '100%', display: 'block'}} />
          <Highlight crop={crop} k={hl} />
        </div>
      </div>
      <div style={{position: 'absolute', left: CARD.x, top: CARD.y + h + 14, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: LBL}}>TANGKAP LAYAR: THE STAR, 25 NOV 2026</div>
    </div>
  );
};

/** The lines (y 412 to ~600): kicker + one line at a time. */
export const Lines: React.FC<{T: number}> = ({T}) => {
  const items: [number, number, string, React.ReactNode][] = [
    [0.1, TAGS_S, 'ANGGARAN MENTERI PERTANIAN', <>Ikut kos pengeluaran, harga dianggar {amber('RM3 hingga RM3.20')} sekilo.</>],
    [TAGS_S + 0.1, TAGS_S + BAG_S, 'KIRAAN PAKSI, BEG 10 KILO', <>Untuk beg 10 kilo, bezanya kira-kira {amber('RM4 hingga RM6.')}</>],
    [TAGS_S + BAG_S + 0.1, HERO_S, 'THE STAR, 25 NOV', <>Laporan The Star {amber('tidak menyebut')} jumlah rebat itu.</>],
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

export const CUE_AT = {tag1: TAG1_AT, tag2: TAG2_AT, gap: GAP_AT, roll: TAGS_S + ROLL[0], star: TAGS_S + BAG_S};
