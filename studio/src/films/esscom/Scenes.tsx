import React from 'react';
import {Img, staticFile} from 'remotion';
import {PaksiLockup} from '../../components/PaksiLogo';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, STAMP, prog} from '../../lib/motion';
import {Reveal, env, rise, wordsK} from '../klscah/ui';
import {CH, CH6, CLOSING, Chapter, HOOK, KNOWN, PHOTO, ROLES, SOURCES, TAWAU} from './data';
import OUTLINE from '../ranau/sabah_outline.json';

// FOKUS esscom 2D beats (v3 story order, v2 design pass): laid across y 260 to 1500, reading type 40 to 80 px, rows build fast so no frame
// shows an empty rail or a half-empty board. Text left of x 920 between y 900 and 1550 (TikTok rail).

type Win = {t: number; a: number; b: number};
const LBL = '#B9B5AC';

const Kicker: React.FC<{text: string; o: number; amber?: boolean}> = ({text, o, amber}) => (
  <div style={{position: 'absolute', left: 64, top: 256, opacity: o, fontFamily: MONO, fontWeight: 600, fontSize: 30, letterSpacing: 4, color: amber ? BRAND.accent : C.ink}}>{text}</div>
);

export const HookScene: React.FC<Win> = ({t, a, b}) => {
  const o = 1 - prog(t, b - 0.35, b);
  if (o <= 0) return null;
  const pk = prog(t, a, b, CAMERA);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={HOOK.kicker} o={1} />
      <div style={{position: 'absolute', left: 64, top: 316, width: 900}}>
        <Reveal text={HOOK.headline} k={1} hot={HOOK.hot} style={{fontFamily: SANS, fontWeight: 800, fontSize: 80, lineHeight: '90px', letterSpacing: -2.4, color: C.ink}} />
      </div>
      <div style={{position: 'absolute', left: 64, top: 616, width: 860}}>
        <Reveal text={HOOK.sub} k={wordsK(t, a + 0.5, HOOK.sub, 8)} style={{fontFamily: SANS, fontWeight: 600, fontSize: 46, lineHeight: '56px', letterSpacing: -0.6, color: C.ink}} />
      </div>
      <div style={{position: 'absolute', left: 52, top: 800, width: 866, height: 580, overflow: 'hidden', opacity: rise(t, a + 0.2, 0.6), boxShadow: '0 30px 60px rgba(0,0,0,0.6)', border: `2px solid ${C.line}`}}>
        <Img src={staticFile(PHOTO.file)} style={{width: 866, height: 580, objectFit: 'cover', transformOrigin: '45% 35%', transform: `translate(${-pk * 18}px, ${pk * 6}px) scale(${1.03 + 0.12 * pk})`}} />
      </div>
      <div style={{position: 'absolute', left: 52, top: 1394, fontFamily: MONO, fontSize: 22, letterSpacing: 1.2, color: LBL, opacity: rise(t, a + 0.8)}}>{PHOTO.credit}</div>
    </div>
  );
};

// ---------- chapter strip: 1 to 6, current one amber; shown from chapter 1 to the end of the courtroom chapter ----------
const STRIP = [CH.C1, CH.C2, CH.C3, CH.C5, CH6];
export const ChapterStrip: React.FC<{t: number; starts: number[]; end: number}> = ({t, starts, end}) => {
  const o = prog(t, starts[0] - 0.2, starts[0] + 0.3) * (1 - prog(t, end - 0.4, end));
  if (o <= 0) return null;
  const cur = starts.reduce((c, s, i) => (t >= s - 0.15 ? i : c), 0);
  const W = 194;
  return (
    <div style={{position: 'absolute', left: 52, top: 178, width: 976, height: 48, display: 'flex', gap: 2, opacity: o}}>
      {STRIP.map((c, i) => {
        const on = i === cur;
        const done = i < cur;
        return (
          <div key={c.n} style={{width: W, boxSizing: 'border-box', paddingTop: 10, borderTop: `5px solid ${on ? BRAND.accent : done ? C.ink : C.dim}`}}>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1, color: on ? BRAND.accent : done ? C.ink : C.mid, whiteSpace: 'nowrap'}}>{`${c.n} ${c.short}`}</div>
          </div>
        );
      })}
    </div>
  );
};

/** Shared chapter layout: title, big amber date, the lines one after the other, a source line; the visual comes in as children. */
const lineStarts = (a: number, lines: string[]): number[] => lines.reduce<number[]>((acc, x, i) => [...acc, i === 0 ? a + 0.5 : acc[i - 1] + lines[i - 1].split(' ').length / 3.2], []);
const ChapterText: React.FC<Win & {ch: Chapter; top?: number}> = ({t, a, ch, top = 440}) => {
  const s = lineStarts(a, ch.lines);
  return (
    <>
      <div style={{position: 'absolute', left: 64, top: 268, fontFamily: MONO, fontWeight: 600, fontSize: 30, letterSpacing: 4, color: C.ink, opacity: rise(t, a)}}>{`${ch.n}  ${ch.title}`}</div>
      <div style={{position: 'absolute', left: 60, top: 318, fontFamily: SANS, fontWeight: 800, fontSize: 84, lineHeight: '96px', letterSpacing: -2.6, color: BRAND.accent, opacity: rise(t, a + 0.1), whiteSpace: 'nowrap'}}>{ch.date}</div>
      <div style={{position: 'absolute', left: 64, top, width: 860, display: 'flex', flexDirection: 'column', gap: 20}}>
        {ch.lines.map((x, i) => (
          <div key={x} style={{opacity: rise(t, s[i], 0.4)}}>
            <Reveal text={x} k={wordsK(t, s[i], x, 9)} style={{fontFamily: SANS, fontWeight: 700, fontSize: 46, lineHeight: '56px', letterSpacing: -0.8, color: C.ink}} />
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', left: 64, top: 1480, fontFamily: MONO, fontSize: 22, letterSpacing: 1.2, color: LBL, opacity: rise(t, a + 1.0)}}>{ch.src}</div>
    </>
  );
};
const ChapterFrame: React.FC<Win & {children: React.ReactNode}> = ({t, a, b, children}) => {
  const o = env(t, a, b, 0.35, 0.35);
  if (o <= 0) return null;
  return <div style={{position: 'absolute', inset: 0, opacity: o}}>{children}</div>;
};

/** Chapter 1: Sabah outline (ranau's outline data), the state seal, a pin on Tawau. */
const MAP = {left: 52, top: 700, w: 866, h: 660, lon0: 115.1, lon1: 119.4, lat0: 4.0, lat1: 7.45};
const px = (lon: number, lat: number): [number, number] => [((lon - MAP.lon0) / (MAP.lon1 - MAP.lon0)) * MAP.w, (1 - (lat - MAP.lat0) / (MAP.lat1 - MAP.lat0)) * MAP.h];
const SABAH_D = (OUTLINE as number[][][]).map((ring) => `M${ring.map(([lo, la]) => px(lo, la).map((v) => v.toFixed(1)).join(',')).join('L')}Z`).join(' ');
export const Chapter1: React.FC<Win> = ({t, a, b}) => {
  const [tx, ty] = px(TAWAU.lon, TAWAU.lat);
  const pin = STAMP(prog(t, a + 1.6, a + 2.1));
  const drift = prog(t, a, b, CAMERA);
  return (
    <ChapterFrame t={t} a={a} b={b}>
      <ChapterText t={t} a={a} b={b} ch={CH.C1} />
      <svg width={MAP.w} height={MAP.h} style={{position: 'absolute', left: MAP.left, top: MAP.top, opacity: rise(t, a + 0.4, 0.6), transform: `scale(${1 + 0.05 * drift})`, transformOrigin: `${tx}px ${ty}px`}}>
        <path d={SABAH_D} fill="rgba(242,241,236,0.08)" stroke={C.ink} strokeWidth={2.5} />
        <circle cx={tx} cy={ty} r={14 + 26 * (1 - pin)} fill="none" stroke={BRAND.accent} strokeWidth={4} opacity={pin} />
        <circle cx={tx} cy={ty} r={11 * pin} fill={BRAND.accent} />
      </svg>
      <div style={{position: 'absolute', left: MAP.left + tx - 230, top: MAP.top + ty - 96, width: 200, textAlign: 'right', fontFamily: SANS, fontWeight: 800, fontSize: 48, color: BRAND.accent, opacity: pin}}>{TAWAU.label}</div>
      <div style={{position: 'absolute', left: MAP.left + 270, top: MAP.top + 210, display: 'flex', alignItems: 'center', gap: 16, opacity: rise(t, a + 0.8)}}>
        <div style={{width: 84, height: 84, borderRadius: 42, background: 'rgba(8,8,8,0.92)', border: `3px solid ${BRAND.accent}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <Img src={staticFile(TAWAU.seal)} style={{height: 64, objectFit: 'contain'}} />
        </div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 34, letterSpacing: 6, color: C.ink}}>{TAWAU.state}</div>
      </div>
    </ChapterFrame>
  );
};

/** The eight accused as role chips (no faces): 1 ESSCOM, 6 POLIS, 1 ORANG AWAM (amber). `freed` stamps them in chapter 3. */
const LONG_ROLE = 12; // characters: the ESSCOM chip wraps on three lines at 32 px
const Chips: React.FC<{t: number; s: number; top: number; freed?: number}> = ({t, s, top, freed = 0}) => {
  const roles = [ROLES.esscom, ...Array(6).fill(ROLES.polis), ROLES.awam] as string[];
  return (
    <div style={{position: 'absolute', left: 52, top, width: 868}}>
      <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 26, letterSpacing: 3, color: LBL, opacity: rise(t, s - 0.2)}}>{ROLES.label}</div>
      <div style={{marginTop: 14, display: 'grid', gridTemplateColumns: 'repeat(4, 205px)', gap: 16}}>
        {roles.map((r, i) => {
          const k = STAMP(prog(t, s + i * 0.14, s + i * 0.14 + 0.35));
          const awam = r === ROLES.awam;
          return (
            <div key={i} style={{height: 150, boxSizing: 'border-box', border: `3px solid ${awam ? BRAND.accent : '#6A6862'}`, background: 'rgba(14,14,13,0.92)', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 6px', opacity: Math.min(1, k * 1.5), transform: `scale(${0.85 + 0.15 * k})`, fontFamily: SANS, fontWeight: 800, fontSize: r.length > LONG_ROLE ? 32 : 36, lineHeight: 1.1, color: awam ? BRAND.accent : C.ink}}>
              {r}
            </div>
          );
        })}
      </div>
      {freed > 0 ? (
        <div style={{position: 'absolute', left: 60, top: 150, width: 748, height: 96, boxSizing: 'border-box', border: `6px solid ${BRAND.accent}`, background: 'rgba(5,5,5,0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 40, letterSpacing: 3, color: BRAND.accent, opacity: Math.min(1, freed * 1.6), transform: `rotate(-3deg) scale(${1.3 - 0.3 * STAMP(freed)})`}}>{ROLES.freed}</div>
      ) : null}
    </div>
  );
};

export const Chapter2: React.FC<Win> = ({t, a, b}) => (
  <ChapterFrame t={t} a={a} b={b}>
    <ChapterText t={t} a={a} b={b} ch={CH.C2} />
    <Chips t={t} s={a + 1.2} top={880} />
  </ChapterFrame>
);

export const Chapter3: React.FC<Win> = ({t, a, b}) => {
  const s = lineStarts(a, CH.C3.lines);
  return (
    <ChapterFrame t={t} a={a} b={b}>
      <ChapterText t={t} a={a} b={b} ch={CH.C3} />
      <Chips t={t} s={a - 3} top={1050} freed={prog(t, s[1] + 1.6, s[1] + 2.1)} />
    </ChapterFrame>
  );
};

export const Chapter5: React.FC<Win> = ({t, a, b}) => {
  const s = lineStarts(a, CH.C5.lines);
  const k = STAMP(prog(t, s[2] + 0.3, s[2] + 0.9));
  return (
    <ChapterFrame t={t} a={a} b={b}>
      <ChapterText t={t} a={a} b={b} ch={CH.C5} />
      <div style={{position: 'absolute', left: 64, top: 1000, fontFamily: MONO, fontWeight: 600, fontSize: 30, letterSpacing: 4, color: LBL, opacity: k}}>SAMAN GABUNGAN</div>
      <div style={{position: 'absolute', left: 56, top: 1040, fontFamily: SANS, fontWeight: 800, fontSize: 140, lineHeight: '150px', letterSpacing: -5, color: BRAND.accent, opacity: Math.min(1, k * 1.5), transform: `scale(${0.9 + 0.1 * k})`, transformOrigin: '0 50%', whiteSpace: 'nowrap'}}>RM190 JUTA</div>
      <div style={{position: 'absolute', left: 64, top: 1196, fontFamily: MONO, fontWeight: 600, fontSize: 30, letterSpacing: 3, color: C.ink, opacity: rise(t, s[2] + 1.2)}}>MAHKAMAH TINGGI TAWAU</div>
    </ChapterFrame>
  );
};

const Dash: React.FC = () => <div style={{width: 40, height: 9, marginTop: 34, flexShrink: 0, background: BRAND.accent}} />;

export const KnownScene: React.FC<Win> = ({t, a, b}) => {
  const o = env(t, a, b);
  if (o <= 0) return null;
  const at = [a + 0.25, a + 1.1, a + 2.3];
  const tops = [540, 790, 1100];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <div style={{position: 'absolute', left: 64, top: 360, opacity: rise(t, a), fontFamily: SANS, fontWeight: 800, fontSize: 80, lineHeight: '88px', letterSpacing: -2.4, color: BRAND.accent}}>{KNOWN.kicker}</div>
      <div style={{position: 'absolute', left: 64, top: 480, width: 860 * rise(t, a + 0.1, 0.6), height: 4, background: C.dim}} />
      {KNOWN.rows.map((x, i) => {
        const k = rise(t, at[i], 0.45);
        return (
          <div key={x} style={{position: 'absolute', left: 64, top: tops[i], width: 856, display: 'flex', gap: 26, opacity: k, transform: `translateX(${(1 - k) * -40}px)`}}>
            <Dash />
            <div style={{flex: 1, fontFamily: SANS, fontWeight: 700, fontSize: 60, lineHeight: '72px', letterSpacing: -1.2, color: C.ink}}>{x}</div>
          </div>
        );
      })}
    </div>
  );
};

export const CloseScene: React.FC<Win> = ({t, a, b}) => {
  const o = env(t, a + 0.05, b, 0.35, 0.4);
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <div style={{position: 'absolute', left: 64, top: 470, width: 870}}>
        <Reveal text={CLOSING.premise} k={wordsK(t, a + 0.1, CLOSING.premise, 9)} style={{fontFamily: SANS, fontWeight: 700, fontSize: 56, lineHeight: '68px', letterSpacing: -1.2, color: C.ink}} />
      </div>
      <div style={{position: 'absolute', left: 52, top: 840, width: 868, boxSizing: 'border-box', border: `4px dashed ${BRAND.accent}`, padding: '36px 36px 42px', opacity: rise(t, a + 1.3, 0.45), background: 'rgba(5,5,5,0.55)'}}>
        <span style={{display: 'inline-block', fontFamily: MONO, fontWeight: 600, fontSize: 26, letterSpacing: 3, padding: '6px 16px', background: BRAND.accent, color: C.bg}}>SOALAN</span>
        <div style={{marginTop: 24, fontFamily: SANS, fontWeight: 800, fontSize: 80, lineHeight: '92px', letterSpacing: -2.4, color: C.ink}}>
          <Reveal text={CLOSING.ask} k={prog(t, a + 1.6, a + 2.6)} hot={[CLOSING.hot]} />
        </div>
      </div>
    </div>
  );
};

/** End card: the lockup, a follow pill and one source line; held to the last frame. */
export const EndScene: React.FC<Win> = ({t, a}) => {
  const k = rise(t, a + 0.1, 0.5);
  if (t < a) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <div style={{position: 'absolute', left: 0, width: 1080, top: 640, display: 'flex', justifyContent: 'center', transform: `scale(${0.96 + 0.04 * k})`}}>
        <PaksiLockup height={110} color={C.ink} accent={BRAND.accent} />
      </div>
      <div style={{position: 'absolute', left: 0, width: 1080, top: 820, display: 'flex', justifyContent: 'center'}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, padding: '12px 34px', borderRadius: 40, background: BRAND.accent, color: C.bg, opacity: rise(t, a + 0.5, 0.4)}}>Follow @paksinews</div>
      </div>
      <div style={{position: 'absolute', left: 64, width: 856, top: 980, textAlign: 'center', fontFamily: MONO, fontSize: 24, letterSpacing: 1, color: LBL, opacity: rise(t, a + 0.8, 0.4)}}>{SOURCES}</div>
    </div>
  );
};
