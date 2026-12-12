// RADAR Banjir (Sat 21 Nov 2026), the two data scenes over the map.
// 1. Dots: people in Kuala Selangor's relief centres only, one scope. Bernama (from the JKM portal) 9, 10, 14 Nov; Kosmo Fri 20 Nov
//    5.30 pm; JKM portal Sat 21 Nov 2.52 pm. Ordinal axis with an explicit gap slot (no figures held for 15 to 19 Nov): dots and
//    stems, never a line across the gap.
// 2. JKM card: the portal's own Selangor panel (Perak and Sarawak rows cropped out) and a split bar, Kuala Selangor of Selangor.
//    Selangor 1,853 + Perak 488 = 2,341 (JKM 2.52 pm). Negeri Sembilan's 39 (The Star, 8.46 am) is NOT in that total and not shown.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {ARRIVE, CAMERA, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {INK, LBL, X0, kick, rise, said} from '../hpg/Targets';

const mono = (size: number, color: string, weight = 700): React.CSSProperties => ({fontFamily: MONO, fontWeight: weight, fontSize: size, letterSpacing: 1, color, whiteSpace: 'nowrap'});

export type Dot = {date: string; when: string; people: number; src: string} | 'gap';
/** Kuala Selangor only. Order = axis slots; 'gap' is the 15 to 19 Nov slot with no figure held. */
export const DOTS: Dot[] = [
  {date: '9 NOV', when: '3.40 PTG', people: 583, src: 'BERNAMA'},
  {date: '10 NOV', when: '4 PTG', people: 848, src: 'BERNAMA'},
  {date: '14 NOV', when: '4 PTG', people: 1511, src: 'BERNAMA'},
  'gap',
  {date: '20 NOV', when: '5.30 PTG', people: 1655, src: 'KOSMO'},
  {date: '21 NOV', when: '7.15 MLM', people: 1873, src: 'JKM'},
];
export const KS = 1873; // JKM 21 Nov 7.15 pm (re-pull 19:20), Kuala Selangor
export const SEL = 1925; // JKM 21 Nov 7.15 pm, Selangor
export const PRK = 496; // JKM 21 Nov 7.15 pm, Perak
if (SEL + PRK !== 2421) throw new Error('banjir21: Selangor + Perak must equal the JKM flood total 2,421');
if (DOTS[5] === 'gap' || DOTS[5].people !== KS) throw new Error('banjir21: last dot must be the JKM Kuala Selangor figure');

const BASE_Y = 920;
const BAR_MAX = 262;
const SLOT = 128;
const TOP = Math.max(...DOTS.map((d) => (d === 'gap' ? 0 : d.people)));
export const DOT_AT = {kick: 0.1, line: 0.3, dots: [0.6, 0.95, 1.3, 1.8, 2.2]};

export const Dots: React.FC<{s: number}> = ({s}) => {
  const at = (a: number, d = 0.3) => prog(s, a, a + d, ARRIVE);
  let n = -1;
  return (
    <>
      <div style={{position: 'absolute', left: X0, top: 412, ...kick, opacity: at(DOT_AT.kick)}}>MANGSA DI PPS KUALA SELANGOR SAHAJA</div>
      <div style={{position: 'absolute', left: X0, top: 452, width: 770, ...said(46), ...rise(at(DOT_AT.line, 0.35))}}>
        583 mangsa pada 9 Nov,<br />
        <span style={{color: AMBER}}>{KS.toLocaleString('en-US')} pada 21 Nov.</span>
      </div>
      <div style={{position: 'absolute', left: X0, top: BASE_Y, width: 6 * SLOT, height: 3, background: LBL, opacity: at(0.5)}} />
      {DOTS.map((d, i) => {
        const cx = X0 + SLOT * i + SLOT / 2;
        if (d === 'gap') {
          return (
            <div key="gap" style={{position: 'absolute', left: cx - 120, width: 240, top: BASE_Y - 128, textAlign: 'center', opacity: at(DOT_AT.dots[2] + 0.5)}}>
              <div style={{margin: '0 auto', width: 0, height: 88, borderLeft: `3px dashed ${LBL}`}} />
              <div style={{...mono(18, LBL, 800), marginTop: 8, letterSpacing: 0}}>15–19 NOV: tiada angka</div>
            </div>
          );
        }
        n += 1;
        const k = prog(s, DOT_AT.dots[n], DOT_AT.dots[n] + 0.55, CAMERA);
        const h = (BAR_MAX * d.people) / TOP;
        const y = BASE_Y - h * k;
        const hot = n === DOT_AT.dots.length - 1;
        const col = hot ? AMBER : INK;
        if (k <= 0) return null;
        return (
          <React.Fragment key={d.date}>
            <div style={{position: 'absolute', left: cx - 2, top: y, width: 4, height: BASE_Y - y, background: col, opacity: 0.55}} />
            <div style={{position: 'absolute', left: cx - 19, top: y - 19, width: 38, height: 38, borderRadius: 19, background: col}} />
            <div style={{position: 'absolute', left: cx - SLOT / 2, width: SLOT, top: y - 78, textAlign: 'center', ...said(hot ? 46 : 40), color: col, opacity: prog(k, 0.7, 1)}}>{d.people.toLocaleString('en-US')}</div>
            <div style={{position: 'absolute', left: cx - SLOT / 2, width: SLOT, top: BASE_Y + 10, textAlign: 'center', ...mono(22, INK, 800), opacity: at(DOT_AT.dots[n])}}>{d.date}</div>
            <div style={{position: 'absolute', left: cx - SLOT / 2, width: SLOT, top: BASE_Y + 38, textAlign: 'center', ...mono(20, LBL), opacity: at(DOT_AT.dots[n])}}>{d.when}</div>
            <div style={{position: 'absolute', left: cx - SLOT / 2, width: SLOT, top: BASE_Y + 64, textAlign: 'center', ...mono(18, LBL, 500), opacity: at(DOT_AT.dots[n])}}>{d.src}</div>
          </React.Fragment>
        );
      })}
    </>
  );
};

export const CARD_AT = {kick: 0.1, line: 0.3, img: 0.8, bar: 1.8, src: 2.6};
const IMG = {w: 768, h: Math.round((768 * 314) / 960)};
const BAR_Y = 936;

export const JkmCard: React.FC<{s: number}> = ({s}) => {
  const at = (a: number, d = 0.3) => prog(s, a, a + d, ARRIVE);
  const grow = prog(s, CARD_AT.bar, CARD_AT.bar + 0.7, CAMERA);
  const ksW = (768 * KS) / SEL;
  return (
    <>
      <div style={{position: 'absolute', left: X0, top: 412, ...kick, opacity: at(CARD_AT.kick)}}>PORTAL JKM, SABTU 21 NOV, 7.15 MLM</div>
      <div style={{position: 'absolute', left: X0, top: 452, width: 770, ...said(46), ...rise(at(CARD_AT.line, 0.35))}}>
        Selangor {SEL.toLocaleString('en-US')} dan Perak {PRK}: <span style={{color: AMBER}}>{(SEL + PRK).toLocaleString('en-US')} mangsa banjir.</span>
      </div>
      <div style={{position: 'absolute', left: X0, top: 590, width: IMG.w, height: IMG.h, boxShadow: '0 6px 30px rgba(0,0,0,0.6)', ...rise(at(CARD_AT.img, 0.4), 18)}}>
        <Img src={staticFile('radar/banjir21/jkm.png')} style={{width: IMG.w, height: IMG.h, display: 'block'}} />
      </div>
      <div style={{position: 'absolute', left: X0, top: 590 + IMG.h + 10, ...mono(19, LBL, 700), opacity: at(CARD_AT.img + 0.3)}}>TANGKAPAN SKRIN INFOBENCANA JKM</div>
      <div style={{position: 'absolute', left: X0 + 768 - 190, width: 190, top: 590 + IMG.h + 2, boxSizing: 'border-box', textAlign: 'center', padding: '4px 0', border: `2px solid ${INK}`, ...mono(20, INK, 800), opacity: at(CARD_AT.img + 0.5)}}>PERAK {PRK}</div>
      <div style={{position: 'absolute', left: X0, top: BAR_Y - 40, ...mono(22, INK, 800), opacity: at(CARD_AT.bar)}}>
        KUALA SELANGOR <span style={{color: AMBER}}>{KS.toLocaleString('en-US')}</span> DARIPADA {SEL.toLocaleString('en-US')} DI SELANGOR
      </div>
      <div style={{position: 'absolute', left: X0, top: BAR_Y, width: 768, height: 40, background: 'rgba(242,240,232,0.22)', opacity: at(CARD_AT.bar)}}>
        <div style={{width: ksW * grow, height: 40, background: AMBER}} />
      </div>
    </>
  );
};
