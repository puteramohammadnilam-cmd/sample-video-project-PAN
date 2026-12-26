// Demo 5: live-match scoreboard. Story: unit 801 on a TNB bill, 24 Dis 2026. Facts: research/bilelektrik_facts.md.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, Cue, Head, LabFrame, OUTRO_S, Source, hot, rnd, useT} from './Frame';

const INK = '#F4F2EC';
const B = 5.2;
const CC = 11.4;
const OUT = 16.6;
export const PAPAN_DUR = OUT + OUTRO_S;

const LED = 'radial-gradient(circle, rgba(0,0,0,0) 0 1.7px, rgba(0,0,0,0.62) 2.3px)';
/** LED wall: everything on it is seen through the lamp grid. */
const Screen: React.FC<{x: number; y: number; w: number; h: number; k: number; children: React.ReactNode; tone?: string}> = ({x, y, w, h, k, children, tone = '#0C0B09'}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, background: tone, border: '10px solid #1B1A18', borderRadius: 10, boxShadow: '0 40px 90px rgba(0,0,0,0.8), inset 0 0 60px rgba(255,176,0,0.10)', overflow: 'hidden', opacity: Math.min(1, k * 2), transform: `translateY(${(1 - k) * 90}px)`}}>
    {children}
    <div style={{position: 'absolute', inset: 0, backgroundImage: LED, backgroundSize: '5px 5px', opacity: 0.5}} />
  </div>
);

/** Odometer digits: each wheel starts blank (never a false 0), rolls to its number and stops. */
const Roll: React.FC<{text: string; k: number; size: number; color: string}> = ({text, k, size, color}) => (
  <div style={{display: 'flex', fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: `${size * 1.06}px`, height: size * 1.06, overflow: 'hidden', color, letterSpacing: -size * 0.03, fontVariantNumeric: 'tabular-nums'}}>
    {text.split('').map((ch, i) => {
      if (!/\d/.test(ch)) return <span key={i}>{ch}</span>;
      const n = Number(ch) + 10;
      const kk = prog(k, 0.05 * i, 0.55 + 0.06 * i, ARRIVE);
      return (
        <span key={i} style={{display: 'inline-block', height: size * 1.06, overflow: 'hidden'}}>
          <span style={{display: 'block', transform: `translateY(${-(n * kk) * size * 1.06}px)`}}>
            {Array.from({length: n + 1}, (_, d) => <span key={d} style={{display: 'block', height: size * 1.06}}>{d === 0 ? '\u00a0' : d % 10}</span>)}
          </span>
        </span>
      );
    })}
  </div>
);

const Lights: React.FC<{t: number}> = ({t}) => (
  <>
    {[90, 990].map((x, s) => (
      <div key={x} style={{position: 'absolute', left: x - 420, top: 380, width: 840, height: 1180, background: `radial-gradient(ellipse at 50% 0%, rgba(255,214,140,${0.24 + 0.03 * Math.sin(t * 1.7 + s)}) 0%, rgba(255,176,0,0.06) 38%, rgba(0,0,0,0) 68%)`, transform: `rotate(${s ? 16 : -16}deg)`, transformOrigin: '50% 0'}} />
    ))}
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      {Array.from({length: 260}, (_, i) => {
        const y = 1330 + rnd(i) * 230;
        const on = Math.sin(t * (1 + rnd(i + 900) * 3) + i) > 0.93;
        return <circle key={i} cx={rnd(i + 300) * 1080} cy={y} r={on ? 4.5 : 2.4 + rnd(i + 600) * 2} fill={on ? '#FFE9BE' : '#3B362C'} opacity={on ? 1 : 0.75} />;
      })}
    </svg>
  </>
);

const Side: React.FC<{x: number; unit: string; amount: string; k: number; win?: boolean}> = ({x, unit, amount, k, win}) => (
  <div style={{position: 'absolute', left: x, top: 0, width: 465, height: '100%', background: win ? AMBER : 'transparent'}}>
    <div style={{position: 'absolute', left: 34, top: 40, fontFamily: SANS, fontWeight: 800, fontSize: 118, letterSpacing: -4, lineHeight: 1, color: win ? '#0B0A08' : INK}}>{unit}</div>
    <div style={{position: 'absolute', left: 38, top: 160, fontFamily: SANS, fontWeight: 700, fontSize: 42, color: win ? '#0B0A08' : INK}}>unit sebulan</div>
    <div style={{position: 'absolute', left: 34, top: 306}}>
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 40, color: win ? '#0B0A08' : INK}}>RM</div>
      <Roll text={amount} k={k} size={112} color={win ? '#0B0A08' : AMBER} />
    </div>
  </div>
);

const ROWS: {name: string; a: string; b: string; w: number}[] = [
  {name: 'Pelarasan bahan api (AFA)', a: 'RM0', b: 'RM30.36', w: 1},
  {name: 'Insentif cekap tenaga', a: '−RM32.00', b: '−RM20.03', w: 11.97 / 30.36},
  {name: 'Caj peruncitan', a: 'RM0', b: 'RM10.00', w: 10 / 30.36},
  {name: 'Cukai perkhidmatan', a: 'RM0', b: 'RM0.84', w: 0.84 / 30.36},
];

const HEADS: Head[] = [
  {at: 0, end: B, lines: ['Unit ke-801 menaikkan bil', hot('sebanyak RM53.81.')]},
  {at: B, end: CC, lines: ['Empat perkara ini', hot('menaikkan bil anda.')]},
  {at: CC, end: OUT, lines: ['Perlindungan 800 unit', hot('tamat pada 31 Disember.')]},
];
const SOURCES: Source[] = [
  {at: 0.6, end: B, text: 'KALKULATOR TNB, DIS 2026, DOMESTIK (AM). BEZA DIKIRA PAKSI'},
  {at: B, end: CC, text: 'KALKULATOR TNB, DIS 2026. BAKI RM0.64: TENAGA DAN KUMPULAN WANG'},
  {at: CC, end: OUT, text: 'TNB; PETRA, 24 DIS 2026. SEMENANJUNG SAHAJA'},
];
const CUES: Cue[] = [
  {at: 0.6, sfx: 'g_cut_lock', vol: 0.35},
  {at: 1.1, sfx: 'g_type_hud', vol: 0.3},
  {at: 2.9, sfx: 'g_hit_horn', vol: 0.32},
  {at: B, sfx: 'g_cut_proj', vol: 0.3},
  ...ROWS.map((_, i) => ({at: B + 0.35 + i * 1.05, sfx: 'g_tick_relay', vol: 0.4})),
  {at: CC, sfx: 'g_cut_lock', vol: 0.35},
  {at: CC + 0.8, sfx: 'g_tick_beep', vol: 0.3},
  {at: CC + 1.6, sfx: 'g_hit_case', vol: 0.35},
];

export const Papan: React.FC = () => {
  const t = useT();
  const inn = (a: number, d = 0.5) => prog(t, a, a + d, ARRIVE);
  const push = 1 + 0.05 * prog(t, 0, OUT, CAMERA);
  const sway = Math.sin(t * 0.5) * 3;
  return (
    <LabFrame dur={PAPAN_DUR} heads={HEADS} sources={SOURCES} cues={CUES}>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #050505 20%, #15120C 62%, #050505 84%)'}}>
        <Lights t={t} />
      </AbsoluteFill>
      <AbsoluteFill style={{perspective: 1700, perspectiveOrigin: '50% 50%'}}>
        <AbsoluteFill style={{transform: `scale(${push}) rotateX(4deg) rotateY(${sway}deg)`, transformOrigin: '50% 48%'}}>
          {t < B + 0.2 ? (
            <div style={{opacity: 1 - prog(t, B - 0.2, B + 0.1)}}>
              <Screen x={65} y={490} w={950} h={560} k={inn(0.35)}>
                <Side x={0} unit="800" amount="328.62" k={prog(t, 0.9, 2.3)} />
                <Side x={465} unit="801" amount="382.43" k={prog(t, 1.2, 2.7)} win />
                <div style={{position: 'absolute', left: 418, top: 214, width: 94, height: 58, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#050505', border: `4px solid ${AMBER}`, fontFamily: SANS, fontWeight: 800, fontSize: 32, color: INK}}>lwn</div>
              </Screen>
              <Screen x={125} y={1100} w={830} h={190} k={prog(t, 2.7, 3.05, STAMP)}>
                <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26, fontFamily: SANS, fontWeight: 800, color: AMBER}}>
                  <span style={{fontSize: 44, color: INK, lineHeight: 1.1, whiteSpace: 'nowrap'}}>Beza<br />satu unit</span>
                  <span style={{fontSize: 118, letterSpacing: -4}}>RM53.81</span>
                </div>
              </Screen>
            </div>
          ) : null}

          {t >= B && t < CC + 0.2 ? (
            <div style={{opacity: 1 - prog(t, CC - 0.2, CC + 0.1)}}>
              <Screen x={65} y={470} w={950} h={960} k={inn(B)}>
                <div style={{display: 'flex', justifyContent: 'space-between', padding: '26px 36px 20px', borderBottom: '4px solid #3A352A', fontFamily: SANS, fontWeight: 800, fontSize: 46, color: INK}}>
                  <span>800 unit</span><span style={{color: AMBER}}>801 unit</span>
                </div>
                {ROWS.map((r, i) => {
                  const a = B + 0.35 + i * 1.05;
                  const k = inn(a);
                  return (
                    <div key={r.name} style={{padding: '22px 36px 0', height: 176, opacity: k}}>
                      <div style={{textAlign: 'center', fontFamily: SANS, fontWeight: 700, fontSize: 38, color: INK}}>{r.name}</div>
                      <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 4, fontFamily: SANS, fontWeight: 800, fontSize: 58, letterSpacing: -1.5, fontVariantNumeric: 'tabular-nums'}}>
                        <span style={{color: INK}}>{r.a}</span><span style={{color: AMBER}}>{r.b}</span>
                      </div>
                      <div style={{position: 'relative', height: 16, background: '#26221A', marginTop: 8}}>
                        <div style={{position: 'absolute', right: 0, top: 0, bottom: 0, width: `${Math.max(1.5, r.w * 100) * prog(t, a + 0.15, a + 0.8, CAMERA)}%`, background: AMBER}} />
                      </div>
                    </div>
                  );
                })}
                <div style={{position: 'absolute', left: 36, right: 36, bottom: 24, display: 'flex', justifyContent: 'flex-end', fontFamily: MONO, fontWeight: 500, fontSize: 28, color: INK, opacity: inn(B + 4.6)}}>Bar menunjukkan beza bagi setiap perkara.</div>
              </Screen>
            </div>
          ) : null}

          {t >= CC ? (
            <>
              <Screen x={65} y={500} w={950} h={470} k={inn(CC)}>
                <div style={{position: 'absolute', left: 0, right: 0, top: 34, textAlign: 'center', fontFamily: SANS, fontWeight: 700, fontSize: 44, color: INK}}>Baki masa, dikira dari 26 Dis</div>
                <div style={{position: 'absolute', left: 0, right: 0, top: 96, display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 28}}>
                  <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 300, lineHeight: 1.06, letterSpacing: -9, color: AMBER}}>5</span>
                  <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 150, letterSpacing: -5, color: INK}}>hari</span>
                </div>
              </Screen>
              <Screen x={65} y={1020} w={950} h={270} k={prog(t, CC + 1.5, CC + 1.9, STAMP)} tone={AMBER}>
                <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 40px', fontFamily: SANS, fontWeight: 800, fontSize: 62, lineHeight: 1.12, letterSpacing: -1.5, color: '#0B0A08'}}>
                  <span>Had baharu telah diputuskan,</span><span>tetapi belum diumumkan.</span>
                </div>
              </Screen>
            </>
          ) : null}
        </AbsoluteFill>
      </AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 430, background: 'linear-gradient(180deg, rgba(5,5,5,0) 0%, #050505 30%)'}} />
    </LabFrame>
  );
};
