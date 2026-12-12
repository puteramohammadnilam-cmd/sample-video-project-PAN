// RADAR Banjir Kuala Selangor (14 Nov 2026), the two story scenes.
// 1. Trend: people in Kuala Selangor's relief centres on three afternoons, as reported by Bernama from JKM's InfoBencana
//    portal: 583 (9 Nov, 3.40 pm), 848 (10 Nov, 4 pm), 1,511 (14 Nov, 4 pm), plus the live portal figure as a hollow fourth
//    bar. Four bars to one scale under a real photo of the flood (Bernama picture via Malay Mail: a firefighter on a
//    flooded road in Kampung Parit Mahang, 9 Nov).
// 2. Forecast: MetMalaysia's statement of 14 Nov (via Malay Mail): thunderstorms, heavy rain and strong winds in most
//    Peninsular states from 15 to 17 Nov. One banner with one drawn weather mark: the statement gives a single outlook for
//    the three days, not a forecast per day, and not one for Kuala Selangor alone.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {ARRIVE, CAMERA, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {INK, LBL, X0, kick, rise, said} from '../hpg/Targets';

const DARK = '#050505';
const mono = (size: number, color: string, weight = 700): React.CSSProperties => ({fontFamily: MONO, fontWeight: weight, fontSize: size, letterSpacing: 1, color, whiteSpace: 'nowrap'});
const SHADOW = '0 2px 14px rgba(5,5,5,0.9)';

// ---------- 1. the trend ----------
export type Day = {date: string; when: string; people: number; live?: true};
/** Kuala Selangor only, afternoon counts (Bernama, from the JKM portal). */
export const TREND: Day[] = [
  {date: '9 NOV', when: '3.40 PTG', people: 583},
  {date: '10 NOV', when: '4 PTG', people: 848},
  {date: '14 NOV', when: '4 PTG', people: 1511},
];
const FIRST = TREND[0];
const PEAK = TREND[TREND.length - 1];
// the cover says "dari 583 ke 1,511 dalam 5 hari": checked here, so an edited figure cannot leave it false
if (!(PEAK.people / FIRST.people > 2 && PEAK.people / FIRST.people < 3)) throw new Error('banjir14: the cover says the count more than doubled; the figures no longer do');

const PHOTO = {w: 1080, h: 720}; // parit_mahang.jpg is 3:2
const BASE_Y = 966; // bar feet stay above the headline block's shade (y 1020 on stage 'tall')
const BAR_MAX = 248; // px for the largest count (its value label clears the chart label above by about 25 px)
const BAR_W = 172;
const BAR_GAP = 26;
/** Scene seconds at which each bar starts to rise (also the sound cues). The fourth is the live portal figure. */
export const TREND_AT = {photo: 0, kick: 0.3, bars: [0.8, 1.5, 2.2, 3.1]};
const RISE_S = 0.6;

/** live: the portal's own figure at the time shown, drawn hollow beside Bernama's 4 pm bar so the headline number and the
 * chart agree in plain sight (a fresh reviewer read 1,493 against 1,511 as an error). */
export const Trend: React.FC<{s: number; live: {people: number; at: string}}> = ({s, live}) => {
  const at = (a: number, d = 0.3) => prog(s, a, a + d, ARRIVE);
  const days: Day[] = [...TREND, {date: '14 NOV', when: live.at, people: live.people, live: true}];
  const top = Math.max(...days.map((d) => d.people));
  const barH = (people: number): number => (BAR_MAX * people) / top;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: DARK}} />
      <div style={{position: 'absolute', left: 0, top: 0, width: PHOTO.w, height: PHOTO.h - 60, overflow: 'hidden'}}>
        <Img src={staticFile('radar/banjir14/parit_mahang.jpg')} style={{position: 'absolute', left: 0, top: -40, width: PHOTO.w, height: PHOTO.h, transformOrigin: '46% 62%', transform: `scale(${1.02 + 0.08 * prog(s, 0, 7, CAMERA)})`}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 400, background: 'linear-gradient(180deg, rgba(5,5,5,0.82) 0px, rgba(5,5,5,0.4) 280px, rgba(5,5,5,0) 400px)'}} />
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 260, background: 'linear-gradient(180deg, rgba(5,5,5,0) 0px, rgba(5,5,5,0.86) 180px, #050505 260px)'}} />
      </div>
      <div style={{position: 'absolute', left: X0, top: 534, ...mono(24, INK), textShadow: SHADOW, opacity: at(0.5)}}>FOTO: BERNAMA, KAMPUNG PARIT MAHANG, 9 NOV</div>

      <div style={{position: 'absolute', left: X0, top: 606, ...kick, fontSize: 24, color: INK, opacity: at(TREND_AT.kick)}}>ORANG DI PPS KUALA SELANGOR (BERNAMA, PORTAL JKM)</div>

      {days.map((d, i) => {
        const k = prog(s, TREND_AT.bars[i], TREND_AT.bars[i] + RISE_S, CAMERA);
        const h = barH(d.people) * k;
        const x = X0 + i * (BAR_W + BAR_GAP);
        const hot = d === PEAK;
        return (
          <React.Fragment key={d.date + d.when}>
            <div style={{position: 'absolute', left: x, top: BASE_Y - h, width: BAR_W, height: h, boxSizing: 'border-box', background: d.live ? 'rgba(5,5,5,0.5)' : hot ? AMBER : INK, border: d.live ? `4px solid ${INK}` : 'none'}} />
            <div style={{position: 'absolute', left: x, width: BAR_W, top: BASE_Y - barH(d.people) - 62, textAlign: 'center', ...said(50), color: hot ? AMBER : INK, opacity: prog(k, 0.75, 1)}}>{d.people.toLocaleString('en-US')}</div>
            <div style={{position: 'absolute', left: x, width: BAR_W, top: BASE_Y + 8, textAlign: 'center', ...mono(24, INK, 800), opacity: at(TREND_AT.bars[i])}}>{d.date}</div>
            <div style={{position: 'absolute', left: x, width: BAR_W, top: BASE_Y + 36, textAlign: 'center', ...mono(22, d.live ? INK : LBL), opacity: at(TREND_AT.bars[i])}}>{d.when}</div>
          </React.Fragment>
        );
      })}
      <div style={{position: 'absolute', left: X0, top: BASE_Y, width: days.length * BAR_W + (days.length - 1) * BAR_GAP, height: 3, background: LBL}} />
    </>
  );
};

// ---------- 2. the forecast ----------
export const FORECAST_AT = {kick: 0.1, line: 0.3, banner: 1.2, src: 2.1};

/** Cloud, bolt and rain, one stroke weight: MetMalaysia's "ribut petir, hujan lebat" as a plain mark. */
const Storm: React.FC<{k: number; w: number}> = ({k, w}) => (
  <svg width={w} height={(w * 118) / 150} viewBox="0 0 150 118" style={{opacity: k, flex: 'none'}}>
    <path d="M38 62 C16 62 14 34 36 32 C40 12 70 8 80 26 C100 16 124 30 116 50 C132 54 130 62 116 62 Z" fill="none" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M78 58 L60 86 L76 86 L66 112 L96 78 L80 78 L90 58 Z" fill={AMBER} />
    {[34, 50, 104, 120].map((x) => (
      <line key={x} x1={x} y1={76} x2={x - 8} y2={100} stroke={INK} strokeWidth={5} strokeLinecap="round" />
    ))}
  </svg>
);

export const Forecast: React.FC<{s: number}> = ({s}) => {
  const at = (a: number, d = 0.3) => prog(s, a, a + d, ARRIVE);
  const k = at(FORECAST_AT.banner, 0.4);
  return (
    <>
      <div style={{position: 'absolute', left: X0, top: 412, ...kick, opacity: at(FORECAST_AT.kick)}}>RAMALAN METMALAYSIA</div>
      <div style={{position: 'absolute', left: X0, top: 452, width: 800, ...said(46), ...rise(at(FORECAST_AT.line, 0.35))}}>
        Ribut petir, hujan lebat dan angin kencang dijangka di <span style={{color: AMBER}}>kebanyakan negeri Semenanjung.</span>
      </div>
      {/* one banner, one mark: the statement gives a single outlook for the three days, not a forecast per day */}
      <div style={{position: 'absolute', left: X0, top: 646, width: 800, height: 250, boxSizing: 'border-box', border: `3px solid ${INK}`, background: 'rgba(5,5,5,0.72)', display: 'flex', alignItems: 'center', gap: 34, padding: '0 38px', ...rise(k, 16)}}>
        <Storm k={prog(k, 0.4, 1)} w={212} />
        <div>
          <div style={{...said(86), lineHeight: 1, whiteSpace: 'nowrap'}}>15 hingga 17</div>
          <div style={{...mono(34, INK, 800), marginTop: 10}}>NOVEMBER</div>
          <div style={{...mono(26, LBL, 800), marginTop: 6}}>AHAD HINGGA SELASA</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: X0, top: 916, width: 800, ...kick, fontSize: 22, whiteSpace: 'normal', lineHeight: 1.35, opacity: at(FORECAST_AT.src)}}>KENYATAAN METMALAYSIA, VIA MALAY MAIL (14 NOV)</div>
    </>
  );
};
