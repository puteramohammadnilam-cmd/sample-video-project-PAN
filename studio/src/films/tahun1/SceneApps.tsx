import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, prog} from '../../lib/motion';
import {APPS, SRC} from './data';
import {Cite} from '../pelajarmotor/Parts';
import {Kicker, Reveal, env, rise, wordsK} from '../pa/ui';

// One outline bar = the original projection (400,000). The amber fill grows to 73,498; the number shows only once the fill moves.
const X = 64;
const BW = 850;
const BAR_Y = 640;
const BAR_H = 96;
const withCommas = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
export const AppsScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const bk = rise(t, a + 1.0);
  const fk = prog(lt, 1.6, 3.0, ARRIVE);
  const fw = (APPS.n / APPS.of) * BW * fk;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={APPS.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: X, top: 340, width: 850}}>
        <Reveal text={APPS.line1} k={wordsK(lt, 0.1, APPS.line1, 3.6)} hot={['73,498']} style={{fontFamily: SANS, fontWeight: 800, fontSize: 52, lineHeight: '62px', letterSpacing: -1.3, color: C.ink}} />
      </div>
      <Cite text={SRC.azamApps} top={488} o={rise(t, a + 0.8)} />
      <div style={{position: 'absolute', left: X, top: BAR_Y - 44, opacity: bk, fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 2, color: C.ink}}>{APPS.barLabel}</div>
      <div style={{position: 'absolute', left: X, top: BAR_Y, width: BW, height: BAR_H, boxSizing: 'border-box', border: `3px solid ${C.mid}`, opacity: bk}} />
      <div style={{position: 'absolute', left: X, top: BAR_Y, width: fw, height: BAR_H, background: BRAND.accent}} />
      <div style={{position: 'absolute', left: X + fw + 20, top: BAR_Y + 14, opacity: fk > 0.05 ? rise(t, a + 1.8, 0.4) : 0, fontFamily: SANS, fontWeight: 800, fontSize: 60, lineHeight: '66px', letterSpacing: -2, color: BRAND.accent}}>{withCommas(APPS.n)}</div>
      <div style={{position: 'absolute', left: X, top: BAR_Y + BAR_H + 12, opacity: rise(t, a + 2.6), fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: C.mid}}>PERMOHONAN UMUR 6, SESI 2027</div>
      <div style={{position: 'absolute', left: X, top: 830, width: 850}}>
        <Reveal text={APPS.line2} k={wordsK(lt, 3.0, APPS.line2, 3.4)} style={{fontFamily: SANS, fontWeight: 600, fontSize: 44, lineHeight: '54px', letterSpacing: -0.7, color: C.ink}} />
      </div>
      <Cite text={SRC.fmtJun} top={896} o={rise(t, a + 3.4)} />
      <div style={{position: 'absolute', left: X, top: 990, width: 850, paddingLeft: 18, borderLeft: `4px solid ${BRAND.accent}`, opacity: rise(t, a + 4.6)}}>
        <Reveal text={APPS.line3} k={wordsK(lt, 4.6, APPS.line3, 3.4)} hot={['satu', 'perlima']} style={{fontFamily: SANS, fontWeight: 800, fontSize: 52, lineHeight: '62px', letterSpacing: -1.3, color: C.ink}} />
      </div>
      <Cite text={SRC.calc} top={1136} o={rise(t, a + 5.2)} calc />
    </div>
  );
};
