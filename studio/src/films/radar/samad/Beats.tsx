// On-screen layers for RADAR samad (Tue 24 Nov 2026): portrait card, the bookshelf hero (year rail 1935 to 2026 with three real covers
// landing on a shelf), the Prime Minister's tribute card, and the sign-off card. Somber, non-political (no Bersih, no sedition probe).
// Every string traces to research/radar_samad_facts.md (sections 1, 4, 7, 8); Fable fixes in research/plan_samad_advisor.md are binding.
import React from 'react';
import {Audio, Img, Sequence, staticFile} from 'remotion';
import {SANS} from '../../../lib/fonts';
import {FPS} from '../../../lib/theme';
import {ARRIVE, CAMERA, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {FollowPill} from '../../../components/silent/Follow';
import {INK, LBL, X0, life, wordsOf} from '../sbpkk/Beats';

// Re-checked right before render (Fable fix 9): replace with the family's or an official line + source once announced.
export const FUNERAL = 'Butiran pengebumian belum diumumkan setakat 10 malam, 24 Nov.'; // checked ~21:58: Kosmo, Sinar, Star, FMT, SAYS

export const S = {
  pKick: 'SASTERAWAN NEGARA, 1935 HINGGA 2026', // Fable fix 6: no title (Dato' Seri) on screen
  pName: 'A. Samad Said',
  p1: 'Beliau sedang menerima rawatan di hospital itu.', // FMT 'while being treated ... at Hospital Kuala Lumpur'; Bernama via Star 'after receiving treatment at Kuala Lumpur Hospital'. Cause conflicts (FMT lung infection vs Bernama age-related), so no cause on screen
  pSrc: 'SUMBER: FMT DAN BERNAMA, 24 NOV',
  pCredit: 'GAMBAR: THE STAR, JUN 2025',
  railKick: '1935 HINGGA 2026',
  railSrc: 'KULIT BUKU: CETAKAN SEMULA',
  tKick: 'TAKZIAH PERDANA MENTERI, 24 NOV',
  tQuote: '“Kasihnya kepada rakyat akan terus hidup dalam karya-karyanya.”', // Utusan Sarawak + Buletin TV3 (verbatim); FMT English matches
  tName: 'Anwar Ibrahim',
  tRole: 'PERDANA MENTERI, DI FACEBOOK',
  tSrc: 'SUMBER: BULETIN TV3, UTUSAN SARAWAK, 24 NOV',
  bye: 'Al-Fatihah buat Pak Samad.', // Fable Q4; needs the user's OK at audit
  sources:
    'SUMBER: FMT, BERNAMA, KOSMO, RTM, BULETIN TV3, UTUSAN SARAWAK (24 NOV). ANUGERAH MERDEKA 2024. GAMBAR: AHMAD ALI KARIM (WIKIMEDIA COMMONS), THE STAR, ANWAR (WIKIMEDIA COMMONS). KULIT BUKU: GOODREADS.',
};

// year stops: 2 s each (Fable Q2: 1979 cut). cover = file under public/radar/samad.
type Stop = {year: number; line: string; cover?: string};
export const STOPS: Stop[] = [
  {year: 1935, line: 'Lahir di Durian Tunggal, Melaka.'}, // FMT
  {year: 1961, line: 'Novel Salina terbit.', cover: 'cover_salina.jpg'}, // FMT (Anwar's post): 'Salina' (1961)
  {year: 1967, line: 'Sungai Mengalir Lesu terbit.', cover: 'cover_sungai_mengalir_lesu.jpg'}, // Anugerah Merdeka page
  {year: 1985, line: 'Jadi Sasterawan Negara keempat.'}, // Anugerah Merdeka + PNM: 1985; FMT: fourth
  {year: 1987, line: 'Hujan Pagi terbit.', cover: 'cover_hujan_pagi.jpg'}, // Anugerah Merdeka page
  {year: 2026, line: 'Pergi pada 24 November.'}, // FMT (Fable polish: the head already says 91)
];
const STEP = 2.0;
const LAST = 2.6;
const S0 = 0.35;
export const HERO_S = Math.round((S0 + STEP * (STOPS.length - 1) + LAST) * 20) / 20;
export const PAPER_SFX = 'kupas/sfxn/paper_slide.mp3'; // hero sound outside the kit: one soft slide per cover (last two posts used impact)

const kick: React.CSSProperties = {fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1.5, color: LBL};
const said: React.CSSProperties = {fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: 1.12, letterSpacing: -0.5, color: INK, textWrap: 'balance'};
const rise = (k: number, px = 14): React.CSSProperties => ({opacity: k, transform: `translateY(${(1 - k) * px}px)`});
const on = (s: number, at: number) => life(s, at, 999, 0.4, 0.01);
const rs = (words: number) => words / 3;

// ---------- portrait card ----------
const P1_AT = 0.9;
export const PORTRAIT_S = Math.round((P1_AT + rs(wordsOf(S.p1)) + 1.4) * 20) / 20; // son line cut for length (the open already dates it)
const PH = 360;

export const PortraitCard: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from - 0.1, to, 0.45, 0.35);
  if (k <= 0) return null;
  const T = t - from;
  const push = 1 + 0.04 * prog(T, 0, to - from, CAMERA);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 400, width: PH, height: PH, overflow: 'hidden', border: '3px solid #8C9690', boxSizing: 'border-box', ...rise(on(T, 0), 10)}}>
        <Img src={staticFile('radar/samad/portrait_star.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${push})`, filter: 'saturate(0.85)'}} />
      </div>
      <div style={{position: 'absolute', left: X0 + PH + 28, top: 400 + PH - 30, ...kick, fontSize: 22, transform: 'rotate(-90deg)', transformOrigin: 'left top', opacity: on(T, 0.3)}}>{S.pCredit}</div>
      <div style={{position: 'absolute', left: X0, top: 790, ...kick, color: AMBER, ...rise(on(T, 0.25), 8)}}>{S.pKick}</div>
      <div style={{position: 'absolute', left: X0, top: 822, fontFamily: SANS, fontWeight: 800, fontSize: 68, letterSpacing: -1.5, color: INK, ...rise(on(T, 0.3), 10)}}>{S.pName}</div>
      <div style={{position: 'absolute', left: X0, top: 912, width: 790, ...said, fontSize: 40, ...rise(on(T, P1_AT))}}>{S.p1}</div>
      <div style={{position: 'absolute', left: X0, top: 1020, ...kick, fontSize: 22, opacity: on(T, P1_AT + 0.6)}}>{S.pSrc}</div>
    </div>
  );
};

// ---------- hero: bookshelf on a year rail ----------
const RAIL_Y = 712;
const RAIL_W = 768;
const railX = (y: number) => X0 + ((y - 1935) / (2026 - 1935)) * RAIL_W;
const SHELF_Y = 1034;
const COVER_H = 270;
const stopAt = (i: number) => S0 + STEP * i;

const Cover: React.FC<{src: string; x: number; k: number; dim: number}> = ({src, x, k, dim}) => (
  <div style={{position: 'absolute', left: x, top: SHELF_Y - COVER_H, height: COVER_H, opacity: k, transform: `translateY(${(1 - k) * 70}px)`, filter: `brightness(${1 - 0.25 * dim}) drop-shadow(0 18px 22px rgba(0,0,0,0.75))`}}>
    <Img src={staticFile(`radar/samad/${src}`)} style={{height: COVER_H, display: 'block'}} />
  </div>
);

export const Shelf: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from - 0.1, to, 0.45, 0.4);
  if (k <= 0) return null;
  const T = t - from;
  const cur = STOPS.reduce((acc, _, i) => (T >= stopAt(i) ? i : acc), 0);
  // marker glides between stops (one move per stop, eased; never a jump)
  const seg = prog(T, stopAt(cur), stopAt(cur) + 0.9, CAMERA);
  const prevYear = STOPS[Math.max(0, cur - 1)].year;
  const markX = cur === 0 ? railX(1935) : railX(prevYear) + (railX(STOPS[cur].year) - railX(prevYear)) * seg;
  const railIn = prog(T, 0, 0.6, ARRIVE);
  const covers = STOPS.map((s, i) => ({...s, i})).filter((s) => s.cover);
  let cx = X0;
  const placed = covers.map((c) => {
    const x = cx;
    cx += Math.round((COVER_H * (c.cover === 'cover_salina.jpg' ? 318 / 471 : c.cover === 'cover_sungai_mengalir_lesu.jpg' ? 200 / 313 : 629 / 950)) + 34);
    return {...c, x};
  });
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 410, ...kick, ...rise(railIn, 8)}}>{S.railKick}</div>
      {STOPS.map((s, i) => {
        const v = life(T, stopAt(i), i === STOPS.length - 1 ? 999 : stopAt(i + 1) + 0.05, 0.4, 0.3);
        if (v <= 0) return null;
        return (
          <div key={s.year} style={{position: 'absolute', left: X0, top: 450, width: 790, ...rise(v, 12)}}>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 140, lineHeight: 1, letterSpacing: -4, color: AMBER}}>{s.year}</div>
            <div style={{...said, marginTop: 14}}>{s.line}</div>
          </div>
        );
      })}
      {/* year rail: every stop is a tick; only the marker moves */}
      <div style={{position: 'absolute', left: X0, top: RAIL_Y, width: RAIL_W * railIn, height: 4, background: '#4A4944'}} />
      {STOPS.map((s, i) => (
        <div key={s.year} style={{position: 'absolute', left: railX(s.year) - 2, top: RAIL_Y - 10, width: 4, height: 24, background: T >= stopAt(i) ? AMBER : '#6A6963', opacity: railIn}} />
      ))}
      <div style={{position: 'absolute', left: X0, top: RAIL_Y + 22, ...kick, fontSize: 22, opacity: railIn}}>1935</div>
      <div style={{position: 'absolute', left: X0 + RAIL_W - 52, top: RAIL_Y + 22, ...kick, fontSize: 22, opacity: railIn}}>2026</div>
      <div style={{position: 'absolute', left: markX - 13, top: RAIL_Y - 11, width: 26, height: 26, borderRadius: '50%', background: AMBER, boxShadow: '0 0 18px rgba(255,176,0,0.55)', opacity: railIn}} />
      {/* shelf: covers land in order and stay */}
      {placed.map((c) => (
        <Cover key={c.cover} src={c.cover!} x={c.x} k={prog(T, stopAt(c.i) + 0.15, stopAt(c.i) + 0.85, ARRIVE)} dim={T >= stopAt(STOPS.length - 1) ? 0 : c.i === cur ? 0 : 1} />
      ))}
      <div style={{position: 'absolute', left: X0 - 20, top: SHELF_Y, width: RAIL_W + 40, height: 10, background: '#5C5A52', boxShadow: '0 10px 18px rgba(0,0,0,0.6)', opacity: railIn}} />
      <div style={{position: 'absolute', left: X0, top: SHELF_Y + 18, width: 790, ...kick, fontSize: 22, letterSpacing: 1, color: '#CFCDC5', opacity: railIn}}>{S.railSrc}</div>
      {placed.map((c) => (
        <Sequence key={c.cover} from={Math.round((from + stopAt(c.i) + 0.15) * FPS)} durationInFrames={FPS}>
          <Audio src={staticFile(PAPER_SFX)} volume={0.22} />
        </Sequence>
      ))}
    </div>
  );
};

// ---------- tribute card ----------
const Q_AT = 0.4;
export const TRIBUTE_S = Math.round(Math.max(Q_AT + rs(wordsOf(S.tQuote)) + 2.6, 6.0) * 20) / 20;

export const TributeCard: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const k = life(t, from - 0.1, to, 0.45, 0.35);
  if (k <= 0) return null;
  const T = t - from;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: X0, top: 420, ...kick, color: AMBER, ...rise(on(T, 0), 8)}}>{S.tKick}</div>
      <div style={{position: 'absolute', left: X0, top: 470, width: 800, ...said, fontSize: 60, lineHeight: 1.1, letterSpacing: -1, ...rise(on(T, Q_AT))}}>{S.tQuote}</div>
      <div style={{position: 'absolute', left: X0, top: 760, display: 'flex', alignItems: 'center', gap: 24, ...rise(on(T, Q_AT + 1.2), 10)}}>
        <div style={{width: 132, height: 132, borderRadius: '50%', overflow: 'hidden', border: '3px solid #8C9690', boxSizing: 'border-box'}}>
          <Img src={staticFile('radar/samad/anwar.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 18%'}} />
        </div>
        <div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, letterSpacing: -0.5, color: INK}}>{S.tName}</div>
          <div style={{...kick, fontSize: 22, marginTop: 4}}>{S.tRole}</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: X0, top: 930, ...kick, fontSize: 22, opacity: on(T, Q_AT + 1.6)}}>{S.tSrc}</div>
    </div>
  );
};

// ---------- sign-off ----------
const B_AT = 0.5;
const F_AT = B_AT + rs(wordsOf(S.bye)) + 0.3;
const FOLLOW_AT = F_AT + 0.8;
export const SIGN_S = Math.round(Math.max(FOLLOW_AT + 3.3, F_AT + rs(wordsOf(FUNERAL)) + 1.6) * 20) / 20;

export const SignOffCard: React.FC<{t: number; from: number; to: number}> = ({t, from, to}) => {
  const followAt = from + FOLLOW_AT;
  const k = life(t, from, to + 1, 0.5, 0.01);
  if (k <= 0) return null;
  const T = t - from;
  const push = 1.02 + 0.05 * prog(T, 0, to - from, CAMERA);
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <div style={{position: 'absolute', inset: 0, background: 'rgb(5,5,5)', opacity: k}} />
      <div style={{position: 'absolute', inset: 0, opacity: k}}>
        <div style={{position: 'absolute', left: 0, top: 300, width: 1080, height: 600, overflow: 'hidden'}}>
          <Img src={staticFile('radar/samad/calligraphy_star.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 40%', transform: `scale(${push})`, filter: 'saturate(0.7)'}} />
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(5,5,5,0.55) 0%, rgba(5,5,5,0.35) 45%, rgb(5,5,5) 100%)'}} />
          <div style={{position: 'absolute', right: 140, bottom: 18, ...kick, fontSize: 22}}>GAMBAR: THE STAR, JUN 2025</div>
        </div>
        <div style={{position: 'absolute', left: X0, top: 930, width: 820, fontFamily: SANS, fontWeight: 800, fontSize: 80, lineHeight: 1.04, letterSpacing: -1.5, color: INK, textWrap: 'balance', ...rise(life(T, B_AT, 99, 0.6, 0.01))}}>{S.bye}</div>
        <div style={{position: 'absolute', left: X0, top: 1122, width: 790, fontFamily: SANS, fontWeight: 700, fontSize: 36, lineHeight: 1.16, color: '#D6D4CB', ...rise(life(T, F_AT, 99, 0.5, 0.01), 10)}}>{FUNERAL}</div>
        <div style={{position: 'absolute', left: X0, top: 1250, width: 820, ...kick, fontWeight: 500, fontSize: 22, letterSpacing: 0.5, lineHeight: 1.4, ...rise(life(T, 0.8, 99, 0.5, 0.01), 6)}}>{S.sources}</div>
      </div>
      <div style={{position: 'absolute', right: 56, top: 236}}>{t - followAt > 0 && t - followAt < 3.2 ? <FollowPill t={t - followAt} dur={3.2} floor /> : null}</div>
    </div>
  );
};
