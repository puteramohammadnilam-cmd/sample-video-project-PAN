import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, ARRIVE, prog} from '../../lib/motion';
import {HOOK} from './data';
import {Kicker, Say, Src, env, rise, wordsK} from './ui';

// Hook (H): sharp road plate, the dashed centre line draws itself forward, odometer in a road-sign plate rolls 26,100 to 27,000.
const IMG = {file: 'infra/gen/road.png', w: 941, h: 1672};
const SC = 1080 / IMG.w;
// centre-line dashes in plate px, from the near bottom-left to the far bend (read off road.png)
const CENTRE: [number, number][] = [[40, 1470], [120, 1360], [215, 1250], [330, 1125], [430, 1010], [505, 925], [555, 850], [600, 790], [612, 730], [632, 660], [655, 590], [660, 545]];
const PATH = CENTRE.map(([x, y], i) => `${i ? 'L' : 'M'}${(x * SC).toFixed(1)} ${(y * SC).toFixed(1)}`).join(' ');
const FROM = 26100;
const SIGN_TOP = 880;

/** Odometer with a thousands comma: lowest wheel turns continuously, higher wheels move only on carry. */
const Odo: React.FC<{value: number; size: number; color: string}> = ({value, size, color}) => {
  const digits = 5;
  const places = Array.from({length: digits}, (_, i) => digits - 1 - i);
  return (
    <div style={{display: 'inline-flex', alignItems: 'flex-start'}}>
      {places.map((p) => {
        const unit = 10 ** p;
        const wheel = (Math.floor(value / unit) % 10) + Math.max(0, (value % unit) - (unit - 1));
        return (
          <React.Fragment key={p}>
            <div style={{height: size, overflow: 'hidden', maskImage: 'linear-gradient(transparent, black 12%, black 88%, transparent)'}}>
              <div style={{transform: `translateY(${-wheel * size}px)`}}>
                {Array.from({length: 11}, (_, d) => (
                  <div key={d} style={{height: size, width: size * 0.6, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1, color}}>{d % 10}</div>
                ))}
              </div>
            </div>
            {p === 3 ? <div style={{height: size, width: size * 0.25, fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1, color}}>,</div> : null}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export const HookScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const push = prog(lt, 0, 7.5);
  const draw = prog(lt, 0.4, 5.2, CAMERA);
  const roll = prog(lt, 1.6, 5.4, CAMERA);
  const value = FROM + (HOOK.km - FROM) * roll;
  const sign = rise(t, a + 1.0, 0.6);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, overflow: 'hidden', background: C.bg}}>
      <div style={{position: 'absolute', inset: 0, transformOrigin: '60% 62%', transform: `scale(${1.02 + 0.12 * push}) translate(${-push * 10}px, ${push * 14}px)`}}>
        <Img src={staticFile(IMG.file)} style={{position: 'absolute', left: 0, top: 0, width: 1080, height: Math.round(IMG.h * SC), filter: 'brightness(0.82)'}} />
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
          <defs>
            <mask id="reveal" maskUnits="userSpaceOnUse" x={0} y={0} width={1080} height={1920}>
              <path d={PATH} fill="none" stroke="white" strokeWidth={60} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
            </mask>
          </defs>
          <g mask="url(#reveal)">
            <path d={PATH} fill="none" stroke="rgba(0,0,0,0.5)" strokeWidth={13} strokeDasharray="34 30" transform="translate(2 3)" />
            <path d={PATH} fill="none" stroke="#fff" strokeWidth={9} strokeDasharray="34 30" />
          </g>
        </svg>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 820, background: 'linear-gradient(to bottom, rgba(5,5,5,0.92) 0%, rgba(5,5,5,0.84) 60%, rgba(5,5,5,0) 100%)'}} />
      <Kicker text={HOOK.kicker} t={t} s={a} />
      <Say text={HOOK.a} top={340} k={wordsK(t, a + 0.4, HOOK.a, 3.4)} size={60} weight={800} hot={HOOK.hot} />
      <div style={{position: 'absolute', left: 64, top: SIGN_TOP, width: 850, opacity: sign, transform: `translateY(${(1 - sign) * 40}px)`}}>
        <div style={{background: '#0d5c3b', border: '6px solid #f3f1ea', borderRadius: 22, boxShadow: '0 0 0 5px #0d5c3b, 0 30px 60px rgba(0,0,0,0.7)', padding: '22px 30px 26px'}}>
          <div style={{display: 'flex', alignItems: 'flex-end', gap: 22}}>
            <Odo value={value} size={150} color="#f3f1ea" />
          </div>
          <div style={{marginTop: 10, borderTop: '3px solid rgba(243,241,234,0.5)', paddingTop: 12, fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 3, color: '#f3f1ea'}}>{HOOK.kmLabel}</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 64, top: 1484, opacity: rise(t, a + 0.8) * 0.9, fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: C.ink, background: 'rgba(5,5,5,0.78)', padding: '6px 12px'}}>{HOOK.label}</div>
      <div style={{position: 'absolute', left: 56, top: 1418, width: 600, height: 44, background: 'rgba(5,5,5,0.78)', opacity: ARRIVE(prog(lt, 2.0, 2.6))}} />
      <Src text={HOOK.src} top={1430} o={ARRIVE(prog(lt, 2.0, 2.6))} />
    </div>
  );
};
