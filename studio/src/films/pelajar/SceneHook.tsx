import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {prog} from '../../lib/motion';
import {HOOK, RAIL} from './data';
import {Kicker, Say, env, rise, wordsK} from './ui';

// Hook (H): Codex school-bag plate, slow push-in. Three paper tags on strings attach to the items one by one
// (uniform SEKOLAH, calculator SPM, bag UNIVERSITI) = the three stages the film walks through. HOOK.a sits on a dark band.
const IMG = {file: 'pelajar/gen/bag.png', w: 941, h: 1672};
const SC = 1080 / IMG.w;
const ORIGIN = '620px 1250px';
const TAGS = [
  {label: RAIL.stages[0], x: 800, y: 880, at: 1.8, rot: 1},
  {label: RAIL.stages[1], x: 232, y: 1170, at: 2.8, rot: -1},
  {label: RAIL.stages[2], x: 640, y: 1290, at: 3.8, rot: 1},
];

const swing = (lt: number, s: number, dir: number): number => {
  const d = Math.max(0, lt - s);
  return dir * (22 * Math.exp(-1.8 * d) * Math.cos(2 * Math.PI * 0.8 * d) + 0.8 * Math.sin(lt * 1.2));
};

const Tag: React.FC<{label: string; k: number; sw: number}> = ({label, k, sw}) => {
  const W = 270, H = 92, STR = 54;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 0, height: 0, opacity: k, transformOrigin: '0 0', transform: `translateY(${(1 - k) * -120}px) rotate(${sw}deg)`}}>
      <div style={{position: 'absolute', left: -2, top: -4, width: 4, height: STR + 10, background: '#e8d9ae'}} />
      <div style={{position: 'absolute', left: -9, top: -13, width: 18, height: 18, borderRadius: '50%', background: BRAND.accent, boxShadow: '0 4px 10px rgba(0,0,0,0.6)'}} />
      <div style={{position: 'absolute', left: -W / 2, top: STR, width: W, height: H, boxSizing: 'border-box', background: BRAND.accent, clipPath: 'polygon(26px 0, 244px 0, 270px 26px, 270px 92px, 0 92px, 0 26px)', boxShadow: '0 18px 30px rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: 14}}>
        <div style={{position: 'absolute', top: 10, left: W / 2 - 7, width: 14, height: 14, borderRadius: '50%', background: '#050505'}} />
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, letterSpacing: 1, color: '#050505'}}>{label}</div>
      </div>
    </div>
  );
};

export const HookScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const lt = t - a;
  const o = env(t, a, b);
  const push = prog(lt, 0, b - a + 0.3);
  const scale = 1.02 + 0.14 * push;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, overflow: 'hidden', background: C.bg}}>
      <div style={{position: 'absolute', inset: 0, transformOrigin: ORIGIN, transform: `scale(${scale}) translate(${-push * 16}px, ${-push * 12}px)`}}>
        <Img src={staticFile(IMG.file)} style={{position: 'absolute', left: 0, top: 0, width: 1080, height: Math.round(IMG.h * SC)}} />
        {TAGS.map((g, i) => (
          <div key={g.label} style={{position: 'absolute', left: g.x, top: g.y}}>
            <Tag label={g.label} k={rise(t, a + g.at, 0.45)} sw={swing(lt, g.at, g.rot)} />
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 880, background: 'linear-gradient(to bottom, rgba(5,5,5,0.94) 0%, rgba(5,5,5,0.9) 62%, rgba(5,5,5,0) 100%)'}} />
      <Kicker text={HOOK.kicker} t={t} s={a} />
      <Say text={HOOK.a} top={350} k={wordsK(lt, 0.4, HOOK.a, 3.6)} size={58} weight={800} hot={HOOK.hot} />
      <div style={{position: 'absolute', left: 64, top: 1484, opacity: rise(t, a + 0.8) * 0.95, fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: C.ink, background: 'rgba(5,5,5,0.82)', padding: '6px 12px'}}>{HOOK.label}</div>
    </div>
  );
};
