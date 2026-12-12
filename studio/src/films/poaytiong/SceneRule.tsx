import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, prog} from '../../lib/motion';
import {RULE} from './data';
import {Kicker, Reveal, Src, env, rise, wordsK} from '../pa/ui';

// The rule is old: two dated chips, then the Datuk Bandar's own words with his photo (Sinar Harian, credited).
export const RuleScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const k1 = ARRIVE(prog(lt, 0.3, 0.8));
  const k2 = ARRIVE(prog(lt, 1.8, 2.3));
  const kq = rise(t, a + 3.4, 0.6);
  const chip = (txt: string, k: number, top: number): React.ReactNode => (
    <div style={{position: 'absolute', left: 64, top, width: 850, boxSizing: 'border-box', padding: '20px 28px', background: 'rgba(18,18,17,0.95)', borderLeft: `10px solid ${C.mid}`, opacity: k, transform: `translateX(${(1 - k) * 70}px)`, fontFamily: SANS, fontWeight: 700, fontSize: 52, lineHeight: '64px', letterSpacing: -0.8, color: C.ink}}>{txt}</div>
  );
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, transform: `translateY(${-prog(lt, 0, 9) * 8}px)`}}>
      <Kicker text={RULE.kicker} t={t} s={a} />
      {chip(RULE.d1, k1, 430)}
      {chip(RULE.d2, k2, 630)}
      <div style={{position: 'absolute', left: 64, top: 900, width: 850, boxSizing: 'border-box', padding: '28px 30px', background: 'rgba(18,18,17,0.95)', borderLeft: `10px solid ${BRAND.accent}`, opacity: kq, transform: `translateY(${(1 - kq) * 40}px)`, display: 'flex', gap: 26}}>
        <Img src={staticFile('poaytiong/rosli_face.jpg')} style={{width: 240, height: 297, objectFit: 'cover', border: `2px solid ${C.line}`, flex: 'none', transform: `scale(${1 + 0.05 * prog(lt, 3.4, 9)})`, transformOrigin: '50% 30%'}} />
        <div>
          <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 24, lineHeight: '32px', letterSpacing: 2, color: C.mid}}>{RULE.who}</div>
          <div style={{marginTop: 12}}>
            <Reveal text={`“${RULE.quote}”`} k={wordsK(t, a + 3.8, RULE.quote, 3.2)} style={{fontFamily: SANS, fontWeight: 700, fontSize: 46, lineHeight: '56px', letterSpacing: -0.8, color: C.ink}} />
          </div>
        </div>
      </div>
      <Src text={RULE.src} top={1500} o={rise(t, a + 1.0)} />
    </div>
  );
};
