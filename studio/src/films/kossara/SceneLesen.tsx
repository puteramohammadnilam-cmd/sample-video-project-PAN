import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, prog} from '../../lib/motion';
import {PROSES} from './data';
import {Kicker, Say, Src, env, rise, wordsK} from './ui';
import {Stopwatch} from './Drawings';

// Janji proses (line LP). Local timeline: A 0.2, stopwatch runs 0.8 to 2.8 (7 hari), bar 1 fills; B 3.2;
// bar 2 fills 3.6 to 4.4; bar 3 fills 5.2 to 5.6; note 6.4.
// Bars share one scale: 850 px = 7 days, so 24 jam is one day and 1 jam is a sliver.
const BAR_W = 850;
const ROW_TOP = 1000;
const ROW_STEP = 110;
const FILL: [number, number][] = [[0.8, 2.8], [3.6, 4.4], [5.2, 5.6]];

export const LesenScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const phase = lt < 3.4 ? 0 : lt < 5.0 ? 1 : 2;
  const readout = [PROSES.rows[0].label, PROSES.rows[1].label, PROSES.rows[2].label][phase];
  // The hand sweeps one lap per bar fill, then rests.
  const lap = (i: number): number => prog(lt, FILL[i][0], FILL[i][1], CAMERA);
  const angle = lap(0) * 360 + lap(1) * 360 + lap(2) * 360 + Math.sin(lt * 2) * 2;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={PROSES.kicker} t={t} s={a} />
      <Say text={PROSES.a} top={320} k={wordsK(lt, 0.2, PROSES.a, 3.6)} size={50} weight={800} hot={PROSES.hotA} />
      <Say text={PROSES.b} top={520} k={wordsK(lt, 3.2, PROSES.b, 3.4)} size={50} weight={800} hot={PROSES.hotB} o={rise(t, a + 3.2, 0.3)} />
      <div style={{position: 'absolute', left: 64, top: 700, opacity: rise(t, a + 0.5, 0.4)}}>
        <Stopwatch size={250} angle={angle} hot={phase > 0} />
      </div>
      <div style={{position: 'absolute', left: 330, top: 735, width: 590}}>
        <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 4, color: C.mid}}>{PROSES.rows[phase].tag}</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 78, lineHeight: '90px', letterSpacing: -2, color: phase ? BRAND.accent : C.ink, marginTop: 8}}>{readout}</div>
      </div>
      {PROSES.rows.map((r, i) => {
        const w = Math.max(8, (r.days / 7) * BAR_W);
        const fill = prog(lt, FILL[i][0], FILL[i][1], CAMERA);
        return (
          <div key={r.tag} style={{position: 'absolute', left: 64, top: ROW_TOP + i * ROW_STEP, width: BAR_W, height: 90, opacity: rise(t, a + FILL[i][0] - 0.2, 0.3)}}>
            <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 3, color: C.mid}}>{r.tag}</div>
            <div style={{position: 'absolute', left: 0, top: 34, height: 44, width: w, background: '#26261f'}} />
            <div style={{position: 'absolute', left: 0, top: 34, height: 44, width: w * fill, background: i ? BRAND.accent : '#8c8c88'}} />
            <div style={{position: 'absolute', left: i ? w + 14 : 16, top: 38, fontFamily: SANS, fontWeight: 800, fontSize: 36, color: i ? C.ink : '#1b1710', opacity: fill > 0.98 ? 1 : 0}}>{r.label}</div>
          </div>
        );
      })}
      <Say text={PROSES.note} top={1360} k={wordsK(lt, 6.2, PROSES.note, 3.4)} size={46} weight={700} o={rise(t, a + 6.2, 0.3)} />
      <Src text={PROSES.src} top={1440} o={rise(t, a + 6.6)} />
    </div>
  );
};
