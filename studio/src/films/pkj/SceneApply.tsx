import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, prog} from '../../lib/motion';
import {APPLY} from './data';
import {Kicker, Reveal, Src, SRC, env, rise, wordsK} from './ui';

// AP: applicant icon, a form travelling straight to the PKPJ counter; middleman struck out.
const Person: React.FC<{color: string; size?: number}> = ({color, size = 120}) => (
  <svg width={size} height={size} viewBox="0 0 120 120" fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round">
    <circle cx={60} cy={36} r={20} />
    <path d="M16 112 C16 78 38 66 60 66 C82 66 104 78 104 112" />
  </svg>
);

export const ApplyScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const e = env(t, a, b);
  const lt = t - a;
  const bTxt = APPLY.b;
  const flow = prog(lt, 3.6, 5.4, CAMERA);
  const strike = prog(lt, 5.6, 6.1);
  const mid = rise(lt, 5.0);
  const Y = 900;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: e}}>
      <Kicker text={APPLY.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: 64, top: 312, width: 850}}>
        <Reveal text={APPLY.a} k={wordsK(lt, 0.2, APPLY.a, 3)} style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: '68px', letterSpacing: -1, color: C.ink}} />
      </div>
      <div style={{position: 'absolute', left: 64, top: 500, width: 850}}>
        <Reveal text={bTxt} k={wordsK(lt, 2, bTxt, 3.4)} hot={APPLY.hotB} style={{fontFamily: SANS, fontWeight: 700, fontSize: 44, lineHeight: '55px', letterSpacing: -0.6, color: C.ink}} />
      </div>

      {/* applicant to counter */}
      <div style={{position: 'absolute', left: 64, top: Y, opacity: rise(lt, 3.0)}}>
        <Person color={C.ink} />
      </div>
      <div style={{position: 'absolute', left: 190, top: Y + 58, width: 440, height: 0, borderTop: `4px dashed ${C.dim}`, opacity: rise(lt, 3.2)}} />
      <div style={{position: 'absolute', left: 190 + 440 * flow - 30, top: Y + 22, width: 60, height: 76, background: '#ece6d8', boxShadow: '0 10px 24px rgba(0,0,0,0.6)', transform: `rotate(${-4 + flow * 4}deg)`, opacity: rise(lt, 3.4) * (1 - prog(lt, 5.4, 5.7)), padding: '12px 8px', boxSizing: 'border-box'}}>
        {[0, 1, 2].map((i) => <div key={i} style={{height: 5, marginBottom: 8, background: 'rgba(42,39,34,0.35)', width: `${100 - i * 18}%`}} />)}
      </div>
      <div style={{position: 'absolute', left: 640, top: Y - 12, width: 270, height: 140, boxSizing: 'border-box', border: `5px solid ${BRAND.accent}`, background: 'rgba(14,14,13,0.92)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: rise(lt, 3.2), fontFamily: SANS, fontWeight: 800, fontSize: 56, letterSpacing: 3, color: BRAND.accent}}>PKPJ</div>

      {/* middleman struck */}
      <div style={{position: 'absolute', left: 380, top: Y + 190, width: 150, height: 150, opacity: mid * 0.55, transform: `translateY(${(1 - mid) * 20}px)`}}>
        <Person color={SRC} size={150} />
        <svg width={170} height={150} style={{position: 'absolute', left: -10, top: 0}}>
          <line x1={6} y1={140} x2={6 + 158 * strike} y2={140 - 130 * strike} stroke={BRAND.accent} strokeWidth={9} strokeLinecap="round" />
        </svg>
      </div>
      <div style={{position: 'absolute', left: 64, top: Y + 230, fontFamily: MONO, fontWeight: 500, fontSize: 28, letterSpacing: 4, color: C.mid, opacity: mid, width: 300}}>ORANG TENGAH</div>

      <div style={{position: 'absolute', left: 64, top: 1330, width: 850, opacity: rise(lt, 6.0), fontFamily: SANS, fontWeight: 500, fontSize: 30, lineHeight: '40px', color: C.mid}}>{APPLY.pkpj}</div>
      <Src text={APPLY.quoteSrc} top={1420} o={rise(lt, 6.4)} />
    </div>
  );
};
