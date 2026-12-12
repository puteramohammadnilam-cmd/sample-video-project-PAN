import React from 'react';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';

export const PW = 226;
export const PH = 272;
const WORD_FS = [46, 38];

/** A paper ballot: cream stock, painted word on top, three blank candidate lines and an empty box. Real shadow, slight tilt. lift 0..1 raises it off the table (bigger, softer shadow). */
export const Ballot: React.FC<{word: string; tilt?: number; lift?: number; dim?: boolean}> = ({word, tilt = 0, lift = 0, dim}) => {
  const sh = 6 + lift * 40;
  return (
    <div style={{width: PW, height: PH, boxSizing: 'border-box', background: '#ece6d8', transform: `rotate(${tilt}deg) scale(${1 + lift * 0.1})`, boxShadow: `0 ${sh}px ${sh * 2.2}px rgba(0,0,0,${0.55 - lift * 0.2}), inset 0 0 0 2px rgba(5,5,5,0.12)`, filter: dim ? 'brightness(0.55)' : undefined, position: 'relative'}}>
      <div style={{position: 'absolute', left: 14, right: 14, top: 12, fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 3, color: '#2b2a27', borderBottom: '3px solid #2b2a27', paddingBottom: 6}}>KERTAS UNDI</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 56, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: WORD_FS[word.length > 6 ? 1 : 0], letterSpacing: -1, color: '#050505'}}>{word}</div>
      {[0, 1].map((i) => (
        <div key={i} style={{position: 'absolute', left: 16, right: 16, top: 128 + i * 64, height: 48, display: 'flex', alignItems: 'center', gap: 12}}>
          <div style={{flex: 1, height: 10, background: '#b9b2a2'}} />
          <div style={{width: 40, height: 40, border: '3px solid #2b2a27', boxSizing: 'border-box'}} />
        </div>
      ))}
    </div>
  );
};

export const Ghost: React.FC<{label: string; o: number}> = ({label, o}) => (
  <div style={{width: PW, height: PH, boxSizing: 'border-box', border: `4px dashed ${C.mid}`, opacity: o, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 14, fontFamily: MONO, fontWeight: 500, fontSize: 30, letterSpacing: 2, lineHeight: '38px', color: C.ink}}>{label}</div>
);
