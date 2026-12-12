import React from 'react';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {BALLOT} from './data';
import {Kicker, Reveal, Src, env, rise, wordsK} from '../pa/ui';
import {Ballot, Ghost, PH, PW} from './Paper';

// Hero (ballot papers, flat paper with real shadows). Papers sit on a table; the MAJLIS paper lifts away at the 1965 row.
const S = 0.78;
const TOP = 680;
const PITCH = 252;
const T_ROW = [0.2, 2.6, 4.6];
const T_LIFT = 7.0;
const T_STAMP = 8.4;

export const BallotScene: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a - 0.4 || t > b + 0.3) return null;
  const o = env(t, a, b);
  const lt = t - a;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Kicker text={BALLOT.kicker} t={t} s={a} />
      <div style={{position: 'absolute', left: 64, top: 322, width: 850}}>
        <Reveal text={BALLOT.a} k={wordsK(t, a + 0.1, BALLOT.a, 9)} hot={BALLOT.hot} style={{fontFamily: SANS, fontWeight: 800, fontSize: 50, lineHeight: '60px', letterSpacing: -1.3, color: C.ink}} />
      </div>
      <div style={{position: 'absolute', left: 40, top: TOP - 20, width: 874, height: PITCH * 3 + 20, background: 'linear-gradient(180deg, #1c1a16, #12110e)', boxShadow: 'inset 0 0 0 2px rgba(255,255,255,0.06), 0 24px 50px rgba(0,0,0,0.5)', opacity: rise(t, a, 0.4)}} />
      {BALLOT.rows.map((r, i) => {
        const k = ARRIVE(prog(lt, T_ROW[i], T_ROW[i] + 0.7));
        const top = TOP + i * PITCH;
        return (
          <div key={r.n} style={{position: 'absolute', left: 64, top, width: 850, height: PITCH - 20, opacity: k}}>
            <div style={{position: 'absolute', left: 0, top: 8, width: 262}}>
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 46, lineHeight: '50px', letterSpacing: -1.2, color: C.ink}}>{r.n}</div>
              <div style={{marginTop: 8, fontFamily: MONO, fontWeight: 500, fontSize: 26, lineHeight: '33px', letterSpacing: 0.5, color: '#d6d0c4'}}>{r.who}</div>
            </div>
            {r.papers.map((w, j) => {
              const kk = ARRIVE(prog(lt, T_ROW[i] + 0.35 * j, T_ROW[i] + 0.35 * j + 0.6));
              const isMajlis = i === 2 && w === 'MAJLIS';
              const lift = isMajlis ? ARRIVE(prog(lt, T_LIFT, T_LIFT + 1.3)) : 0;
              const gone = isMajlis ? LEAVE(prog(lt, T_LIFT + 0.8, T_LIFT + 1.5)) : 0;
              return (
                <div key={w} style={{position: 'absolute', left: 306 + j * (PW * S + 18), top: 0, width: PW * S, height: PH * S, opacity: kk * (1 - gone), transform: `translateY(${(1 - kk) * -50 - lift * 70}px)`, zIndex: isMajlis ? 3 : 1}}>
                  <div style={{transformOrigin: '0 0', transform: `scale(${S})`}}>
                    <Ballot word={w} tilt={(j - 1) * 1.4 + (isMajlis ? lift * 7 : 0)} lift={lift} />
                  </div>
                </div>
              );
            })}
            {i === 2 ? (
              <div style={{position: 'absolute', left: 306 + 2 * (PW * S + 18), top: 0, width: PW * S, height: PH * S, opacity: prog(lt, T_LIFT + 0.8, T_LIFT + 1.4)}}>
                <div style={{transformOrigin: '0 0', transform: `scale(${S})`}}>
                  <Ghost label="" o={1} />
                </div>
              </div>
            ) : null}
            {i === 2 ? (() => {
              const k = ARRIVE(prog(lt, T_STAMP, T_STAMP + 0.35));
              return (
                <div style={{position: 'absolute', left: 306 + 2 * (PW * S + 18) + PW * S / 2 - 140, top: PH * S / 2 + 4, width: 280, boxSizing: 'border-box', padding: '8px 10px', textAlign: 'center', background: 'rgba(5,5,5,0.9)', border: `5px solid ${BRAND.accent}`, color: BRAND.accent, fontFamily: SANS, fontWeight: 800, fontSize: 42, lineHeight: '46px', letterSpacing: 1, opacity: k, transform: `rotate(-7deg) scale(${1.5 - 0.5 * k})`, zIndex: 5}}>
                  DIGANTUNG<br />MAC 1965
                </div>
              );
            })() : null}
          </div>
        );
      })}
      <Src text={BALLOT.src} top={1500} o={rise(t, a + 1.0)} />
    </div>
  );
};
