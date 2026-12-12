import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, prog} from '../../lib/motion';
import {PEG} from './data';
import {Kicker, Reveal, Src, env, rise, wordsK} from '../pa/ui';

// Two equal cards (same size, same colours): photo, name, role, verbatim quote. Both BN, said once in the kicker.
const CH = 430;
const TOP = 470;
const T = [0.1, 6.0];

export const PegScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={PEG.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: 64, top: 330, width: 850}}>
        <Reveal text={PEG.a} k={wordsK(t, a + 0.1, PEG.a, 8)} hot={PEG.hot} style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: '66px', letterSpacing: -1.1, color: C.ink}} />
      </div>
      {PEG.rows.map((r, i) => {
        const k = ARRIVE(prog(lt, T[i], T[i] + 0.5));
        const push = 1.02 + 0.06 * prog(lt, T[i], T[i] + 6.4);
        const qk = prog(lt, T[i] + 0.3, T[i] + 0.3 + r.q.split(' ').length / 6);
        const words = r.q.split(' ');
        return (
          <div key={r.n} style={{position: 'absolute', left: 64, top: TOP + i * (CH + 24), width: 850, height: CH, boxSizing: 'border-box', background: 'rgba(18,18,17,0.94)', borderLeft: `8px solid ${C.mid}`, display: 'flex', gap: 26, padding: '22px 24px 22px 22px', opacity: k, transform: `translateX(${(1 - k) * 60}px)`}}>
            <div style={{width: 230, height: 386, flex: 'none', overflow: 'hidden', border: `2px solid ${C.line}`}}>
              <Img src={staticFile(`pbt/${r.f}`)} style={{width: 230, height: 386, objectFit: 'cover', objectPosition: r.op, transform: `scale(${push})`}} />
            </div>
            <div style={{flex: 1}}>
              <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 3, color: C.ink}}>{r.n}</div>
              <div style={{marginTop: 2, fontFamily: SANS, fontWeight: 500, fontSize: 28, lineHeight: '34px', color: C.mid}}>{r.r}</div>
              <div style={{marginTop: 14, fontFamily: SANS, fontWeight: 700, fontSize: i === 0 ? 36 : 40, lineHeight: i === 0 ? '45px' : '50px', letterSpacing: -0.5, color: C.ink}}>
                {words.map((w, j) => (
                  <span key={j} style={{opacity: Math.min(1, Math.max(0, qk * (words.length + 2) - j))}}>{w}{j < words.length - 1 ? ' ' : ''}</span>
                ))}
              </div>
            </div>
          </div>
        );
      })}
      <Src text={PEG.src} top={1500} o={rise(t, a + 1.0)} />
    </div>
  );
};
