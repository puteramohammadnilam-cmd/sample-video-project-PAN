import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {prog} from '../../lib/motion';
import {KERJA, KERJA_CLIP_END, KERJA_WORDS} from './data';
import {DAERAH, MAP_H, MAP_W} from './johorMap';
import {Kicker, Say, Src, env, rise, wordsK} from './ui';
import {ClipBox} from './ClipBox';

// Kerja (line KJ). Local timeline: clip 0.3 to 10.0 (line a 0.3), clip + line a leave 10.0 to 10.4, map 10.4, line b 10.6,
// daerah light one by one 11.6 + 0.35 each (all lit by 15.0), count chip 15.0.
const CLIP = {x0: 1056, y0: 0, x1: 1640, y1: 740}; // clear of the logo (x >= 1640, y <= 135) and the sign box (x 1500 to 1810, y >= 740)
const CLIP_AT = 0.3;
const LEAVE_AT = 10.0;
const MAP_AT = 10.4;
const LIGHT_AT = 11.6;
const LIGHT_STEP = 0.35;
const ORDER = ['Johor Bahru', 'Kulai', 'Pontian', 'Kota Tinggi', 'Kluang', 'Batu Pahat', 'Muar', 'Tangkak', 'Segamat', 'Mersing'];
const MAP_WIN = {w: 850, h: 700};
const MS = 0.85; // map scale into the window

const BigNum: React.FC<{text: string; top: number; o: number; hot?: boolean}> = ({text, top, o, hot}) => {
  const [n, u] = [text.split(' ')[0], text.split(' ').slice(1).join(' ')];
  return (
    <div style={{position: 'absolute', left: 690, top, width: 230, opacity: o, transform: `translateX(${(1 - o) * 30}px)`}}>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 76, lineHeight: '78px', letterSpacing: -2, color: hot ? BRAND.accent : C.ink}}>{n}</div>
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 40, lineHeight: '46px', letterSpacing: -0.6, color: C.ink}}>{u}</div>
    </div>
  );
};

export const KerjaScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const clipO = 1 - prog(lt, LEAVE_AT, LEAVE_AT + 0.4);
  const mapO = rise(t, a + MAP_AT, 0.5);
  const push = prog(lt, MAP_AT, 18.5);
  const dr = prog(lt, 0, 10);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={KERJA.kicker} t={t} s={a} />
      {lt < LEAVE_AT + 0.5 ? (
        <div style={{opacity: clipO, transform: `translateY(${-dr * 8}px)`}}>
          <Say text={KERJA.a} top={330} k={wordsK(lt, 0.3, KERJA.a, 3.2)} size={46} weight={800} hot={KERJA.hotA} />
          <ClipBox file={KERJA.file} endImg="usahawan/clip2_end.jpg" crop={CLIP} t={t} a={a + CLIP_AT} len={KERJA_CLIP_END} top={560} w={584} words={KERJA_WORDS} lt={lt - CLIP_AT} kSize={34} />
          <BigNum text={KERJA.big} top={600} o={rise(t, a + 2.0, 0.5)} hot />
          <BigNum text={KERJA.small} top={820} o={rise(t, a + 3.6, 0.5)} />
          <Src text={KERJA.who + '. ' + KERJA.src1} top={1365} o={rise(t, a + 0.8)} />
        </div>
      ) : null}
      <div style={{position: 'absolute', left: 64, top: 1445, width: 850, fontFamily: SANS, fontWeight: 600, fontSize: 38, lineHeight: '46px', letterSpacing: -0.5, color: '#a8a39a', opacity: rise(t, a + 3.6, 0.5)}}>{KERJA.note}</div>
      {lt > MAP_AT - 0.4 ? (
        <div>
          <div style={{position: 'absolute', left: 64, top: 330, width: MAP_WIN.w, height: MAP_WIN.h, overflow: 'hidden', background: 'rgba(12,12,11,0.9)', border: `2px solid ${C.line}`, boxSizing: 'content-box', opacity: mapO, boxShadow: '0 30px 60px rgba(0,0,0,0.6)'}}>
            <div style={{position: 'absolute', left: 0, top: 0, width: MAP_WIN.w, height: MAP_WIN.h, transformOrigin: '50% 50%', transform: `scale(${1 + 0.05 * push})`}}>
              <svg width={MAP_WIN.w} height={MAP_WIN.h} viewBox={`${(MAP_W - MAP_WIN.w / MS) / 2} ${(MAP_H - MAP_WIN.h / MS) / 2} ${MAP_WIN.w / MS} ${MAP_WIN.h / MS}`}>
                {DAERAH.map((d) => {
                  const i = ORDER.indexOf(d.name);
                  const lit = prog(lt, LIGHT_AT + i * LIGHT_STEP, LIGHT_AT + i * LIGHT_STEP + 0.4);
                  return <path key={d.name} d={d.d} fill={lit > 0 ? `rgba(255,176,0,${0.12 + 0.3 * lit})` : 'rgba(255,255,255,0.06)'} stroke={lit > 0 ? BRAND.accent : '#6d6960'} strokeWidth={lit > 0 ? 3 : 2} strokeLinejoin="round" />;
                })}
                {DAERAH.map((d) => {
                  const i = ORDER.indexOf(d.name);
                  const lit = prog(lt, LIGHT_AT + i * LIGHT_STEP, LIGHT_AT + i * LIGHT_STEP + 0.4);
                  return (
                    <text key={d.name} x={d.name === 'Tangkak' ? d.cx + 48 : d.cx} y={d.cy} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={29} fill={lit > 0.5 ? C.ink : '#a8a39a'} stroke="rgba(5,5,5,0.85)" strokeWidth={5} paintOrder="stroke">
                      {d.name}
                    </text>
                  );
                })}
              </svg>
            </div>
            <div style={{position: 'absolute', left: 0, bottom: 20, borderLeft: `8px solid ${BRAND.accent}`, padding: '4px 18px', fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 2, color: C.ink, background: 'rgba(5,5,5,0.78)', opacity: rise(t, a + 15.0, 0.4)}}>{KERJA.mapLabel}</div>
          </div>
          <Say text={KERJA.b} top={1110} k={wordsK(lt, 10.6, KERJA.b, 3.2)} size={46} weight={800} hot={KERJA.hotB} o={mapO} />
          <Src text={KERJA.src2} top={1370} o={rise(t, a + 11.6)} />
        </div>
      ) : null}
    </div>
  );
};
