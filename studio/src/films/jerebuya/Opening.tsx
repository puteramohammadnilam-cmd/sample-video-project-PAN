import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ACCENT, clamp, ease, pop} from '../../components/lab/hud';
import {decode} from '../radar/ui';
import {Stamp} from '../radar/fxBold';

// L01: the viewer's question and the literal answer inside 2 s (lesson from the 14 Okt friend test), then the "tapi".
// L11: the same answer again before the closing question, so the film ends on it. Times in seconds from line start.
export const ANSWER = {card: 0.25, yes: 1.8, chip: 2.35, tapi: 3.7} as const;
export const VERDICT = {jadi: 0.15, slam: 0.43, rows: [1.3, 1.9, 3.3, 3.9, 4.5]} as const;

const FlagChip: React.FC<{size: number}> = ({size}) => (
  <div style={{width: size, height: size, borderRadius: '50%', background: '#0B0B0A', border: `2px solid ${ACCENT}`, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', flexShrink: 0}}>
    <Img src={staticFile('shared/assets/flag_malaysia_pd.svg')} style={{width: size * 0.72, height: size * 0.72, objectFit: 'contain'}} />
  </div>
);

export const Answer: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const card = ease(t, ANSWER.card, ANSWER.card + 0.45);
  const chip = ease(t, ANSWER.chip, ANSWER.chip + 0.4);
  const tapi = pop(t, ANSWER.tapi, ANSWER.tapi + 0.35);
  const sub = ease(t, ANSWER.tapi + 0.5, ANSWER.tapi + 0.9);
  const push = 1.06 + 0.06 * (t / 6.5);
  return (
    <AbsoluteFill>
      <Img src={staticFile('shared/assets/haze_kl_2026-09_cc0.jpg')} style={{position: 'absolute', left: -1330, top: 0, height: 1920, transform: `scale(${push})`, transformOrigin: '60% 40%', filter: 'grayscale(1) contrast(1.15) brightness(0.42)'}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(5,5,5,0.9) 0%, rgba(5,5,5,0.35) 30%, rgba(5,5,5,0.55) 60%, #050505 88%)'}} />
      <div style={{position: 'absolute', left: 72, right: 72, top: 330, opacity: card, transform: `translateY(${(1 - card) * -30}px)`}}>
        <div style={{display: 'flex', gap: 18, background: 'rgba(12,12,11,0.92)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 24, padding: '22px 26px', boxShadow: '0 24px 60px rgba(0,0,0,0.6)'}}>
          <div style={{width: 60, height: 60, borderRadius: '50%', background: '#3A3A37', flexShrink: 0}} />
          <div>
            <div style={{fontFamily: MONO, fontSize: 20, color: C.mid}}>Soalan penonton</div>
            <div style={{fontFamily: SANS, fontSize: 40, lineHeight: 1.25, color: C.ink, marginTop: 6, fontWeight: 700}}>{decode('"Dakwaan jerebu Indonesia tu, betul ke ada company Malaysia?"', ease(t, ANSWER.card + 0.1, ANSWER.card + 1.1), frame, 13)}</div>
          </div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 380, top: 690}}>
        <Stamp text="YA, ADA" k={interpolate(t, [ANSWER.yes, ANSWER.yes + 0.35], [0, 1], clamp)} size={112} rot={-6} />
      </div>
      {chip > 0 ? (
        <div style={{position: 'absolute', left: 72, top: 820, display: 'flex', alignItems: 'center', gap: 18, opacity: chip, transform: `translateX(${(1 - chip) * 60}px)`, background: 'rgba(5,5,5,0.92)', border: `3px solid ${ACCENT}`, padding: '12px 26px 12px 12px'}}>
          <FlagChip size={84} />
          <div>
            <div style={{fontFamily: SANS, fontSize: 56, fontWeight: 800, color: C.ink, lineHeight: 1, letterSpacing: -1}}>KUMPULAN KLK</div>
            <div style={{fontFamily: MONO, fontSize: 22, color: ACCENT, marginTop: 8}}>disebut dalam laporan Greenpeace</div>
          </div>
        </div>
      ) : null}
      {tapi > 0 ? (
        <div style={{position: 'absolute', left: 72, top: 1010, width: W - 144}}>
          <div style={{display: 'inline-block', fontFamily: SANS, fontWeight: 800, fontSize: 170, lineHeight: 1, letterSpacing: -7, background: ACCENT, color: C.bg, padding: '0 22px 12px', transform: `scale(${2 - tapi})`, transformOrigin: '0 50%', opacity: Math.min(1, tapi * 3)}}>TAPI...</div>
          <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 50, color: C.ink, marginTop: 26, opacity: sub, transform: `translateY(${(1 - sub) * 20}px)`}}>tengok dulu angka penuh.</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

type Row = {text: string; side: 'ya' | 'tapi'};
const ROWS: Row[] = [
  {text: 'KLK disebut Greenpeace', side: 'ya'},
  {text: 'KLK nafi', side: 'ya'},
  {text: '19 daripada 20 bukan kumpulan Malaysia', side: 'tapi'},
  {text: '93% senarai WALHI tak berkait Malaysia', side: 'tapi'},
  {text: 'Indonesia belum namakan sesiapa', side: 'tapi'},
];

const Tick: React.FC<{k: number; amber: boolean}> = ({k, amber}) => (
  <svg width={38} height={38} viewBox="0 0 38 38" style={{flexShrink: 0, opacity: k}}>
    <rect x={1.5} y={1.5} width={35} height={35} fill="none" stroke={amber ? ACCENT : C.ink} strokeWidth={3} />
    <path d="M9 19 L16 26 L29 11" fill="none" stroke={amber ? ACCENT : C.ink} strokeWidth={4.5} strokeDasharray={34} strokeDashoffset={34 * (1 - k)} />
  </svg>
);

export const Verdict: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const jadi = ease(t, VERDICT.jadi, VERDICT.jadi + 0.35);
  const slam = pop(t, VERDICT.slam, VERDICT.slam + 0.3);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 72, top: 330, fontFamily: MONO, fontSize: 30, letterSpacing: 4, color: C.mid, opacity: jadi}}>JADI, JAWAPANNYA</div>
      {slam > 0 ? (
        <div style={{position: 'absolute', left: 72, top: 400, display: 'flex', alignItems: 'baseline', gap: 26, transform: `scale(${1.9 - 0.9 * slam})`, transformOrigin: '0 60%', opacity: Math.min(1, slam * 3)}}>
          <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 190, letterSpacing: -8, color: C.ink, lineHeight: 1}}>YA,</span>
          <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 190, letterSpacing: -8, lineHeight: 1, background: ACCENT, color: C.bg, padding: '0 20px 12px'}}>TAPI...</span>
        </div>
      ) : null}
      <div style={{position: 'absolute', left: 72, width: W - 144, top: 680, display: 'flex', flexDirection: 'column', gap: 22}}>
        {ROWS.map((r, i) => {
          const k = ease(t, VERDICT.rows[i], VERDICT.rows[i] + 0.35);
          const head = i === 0 || ROWS[i - 1].side !== r.side;
          return (
            <React.Fragment key={r.text}>
              {head ? <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 4, color: r.side === 'ya' ? C.ink : ACCENT, marginTop: i ? 26 : 0, opacity: k}}>{r.side === 'ya' ? 'YA' : 'TAPI'}</div> : null}
              <div style={{display: 'flex', alignItems: 'center', gap: 22, opacity: k, transform: `translateX(${(1 - k) * 50}px)`, background: r.side === 'tapi' ? 'rgba(255,176,0,0.08)' : 'rgba(255,255,255,0.04)', borderLeft: `6px solid ${r.side === 'tapi' ? ACCENT : C.ink}`, padding: '18px 24px'}}>
                <Tick k={ease(t, VERDICT.rows[i] + 0.15, VERDICT.rows[i] + 0.5)} amber={r.side === 'tapi'} />
                <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 44, lineHeight: 1.15, color: C.ink, letterSpacing: -0.5}}>{r.text}</div>
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
