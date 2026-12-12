import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {STAMP, prog} from '../../lib/motion';
import {FlapT, flapDone} from '../radar/rohingyatr/Flap';
import {HOOK} from './data';
import {Kicker, Reveal, env, rise, wordsK} from '../pa/ui';

// Hook: our own 20 Nov departure board replays in grey, then the update row flips amber and a KEMAS KINI stamp lands.
// The headline sits under the board from the first second (numbers first), the old claim in one small line after it.
const CELL = {w: 31, h: 56, gap: 3};
const BOARD = {left: 52, top: 372, pitch: 74};
const OLD_AT = [0.25, 0.6, 0.95];
export const NEW_AT = 2.2;
const NEW_TOP = BOARD.top + 3 * BOARD.pitch + 22;

export const HookScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  const stampK = prog(lt, flapDone(HOOK.newRow, NEW_AT) + 0.1, flapDone(HOOK.newRow, NEW_AT) + 0.5, STAMP);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={HOOK.kicker} t={t} s={a} hot="KEMAS KINI:" />
      <div style={{position: 'absolute', left: BOARD.left - 14, top: BOARD.top - 14, width: 24 * (CELL.w + CELL.gap) + 24, height: NEW_TOP - BOARD.top + CELL.h + 30, background: '#0c0b09', border: '3px solid #3A3A38', opacity: rise(t, a, 0.35)}} />
      <div style={{position: 'absolute', left: BOARD.left - 14, top: BOARD.top - 54, opacity: rise(t, a + 0.1) * 0.8, fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 3, color: C.mid}}>{HOOK.oldTag}</div>
      {HOOK.oldRows.map((r, i) => (
        <div key={r} style={{position: 'absolute', left: BOARD.left, top: BOARD.top + i * BOARD.pitch, opacity: 0.55}}>
          {lt >= OLD_AT[i] - 0.05 ? <FlapT text={r} t={lt} at={OLD_AT[i]} stagger={0.02} w={CELL.w} h={CELL.h} gap={CELL.gap} /> : null}
        </div>
      ))}
      <div style={{position: 'absolute', left: BOARD.left, top: NEW_TOP}}>
        {lt >= NEW_AT - 0.05 ? <FlapT text={HOOK.newRow} t={lt} at={NEW_AT} w={CELL.w} h={CELL.h} gap={CELL.gap} color="#050505" bg={BRAND.accent} seam="#C98A00" /> : null}
      </div>
      <div style={{position: 'absolute', left: 540, top: BOARD.top - 4, opacity: stampK > 0 ? 1 : 0, transform: `rotate(-6deg) scale(${1.6 - 0.6 * stampK})`, transformOrigin: '50% 50%', fontFamily: MONO, fontWeight: 700, fontSize: 30, letterSpacing: 3, color: BRAND.accent, border: `4px solid ${BRAND.accent}`, padding: '6px 16px', background: 'rgba(5,5,5,0.85)'}}>
        {HOOK.stamp}
      </div>
      <div style={{position: 'absolute', left: 64, top: NEW_TOP + CELL.h + 70, width: 850}}>
        <Reveal text={HOOK.big} k={wordsK(lt, 0.3, HOOK.big, 3.4)} hot={HOOK.hot} style={{fontFamily: SANS, fontWeight: 800, fontSize: 68, lineHeight: '80px', letterSpacing: -2, color: C.ink}} />
      </div>
      <div style={{position: 'absolute', left: 64, top: NEW_TOP + CELL.h + 70 + 268, width: 850, paddingLeft: 18, borderLeft: `4px solid ${C.dim}`}}>
        <Reveal text={HOOK.small} k={wordsK(lt, 4.6, HOOK.small, 3.2)} style={{fontFamily: SANS, fontWeight: 600, fontSize: 38, lineHeight: '48px', letterSpacing: -0.6, color: C.mid}} />
      </div>
    </div>
  );
};
