import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {ACCENT, ease, pop} from '../../components/lab/hud';
import {ScreenshotCard} from '../../components/Cards';
import licenses from '../../../public/shared/assets/licenses.json';

const lic = licenses as unknown as Record<string, {credit: string}>; // '_rules' entry is a string; only asset keys are read

const Car: React.FC<{lit: number}> = ({lit}) => (
  <svg width={56} height={32} viewBox="0 0 64 36">
    <path d="M8 22 L14 10 Q16 6 21 6 L43 6 Q48 6 50 10 L56 22 L60 24 L60 30 L4 30 L4 24 Z" fill={lit > 0 ? `rgba(255,176,0,${0.25 + 0.75 * lit})` : '#2A2A28'} />
    <circle cx={16} cy={30} r={5} fill="#050505" stroke={lit > 0 ? ACCENT : '#4A4A47'} strokeWidth={2} />
    <circle cx={48} cy={30} r={5} fill="#050505" stroke={lit > 0 ? ACCENT : '#4A4A47'} strokeWidth={2} />
  </svg>
);

// ---------- L08: the government's data (Dewan Rakyat, 25 Jun 2026) ----------
export const GOV_CARD_AT = 0.4;
export const GRID_AT = 2.0;
export const ONE_AT = 4.2;
export const Gov: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const card = ease(t, GOV_CARD_AT, GOV_CARD_AT + 0.45);
  const one = pop(t, ONE_AT, ONE_AT + 0.3);
  return (
    <AbsoluteFill>
      <ScreenshotCard src="shared/assets/rtm_budi1pct_2026-06-25.jpg" credit={lic['rtm_budi1pct_2026-06-25.jpg'].credit} k={card} x={72} y={620} w={W - 144} ratio={200 / 700} rotate={-1} />
      <div style={{position: 'absolute', left: 120, top: 935, display: 'grid', gridTemplateColumns: 'repeat(10, 84px)', rowGap: 4}}>
        {Array.from({length: 100}, (_, i) => {
          const k = ease(t, GRID_AT + i * 0.012, GRID_AT + i * 0.012 + 0.3);
          return (
            <div key={i} style={{opacity: k, transform: `translateY(${(1 - k) * 10}px)`}}>
              <Car lit={i === 99 ? one * 0.8 : 0} />
            </div>
          );
        })}
      </div>
      {one > 0 ? (
        <div style={{position: 'absolute', right: 72, top: 1316, transform: `scale(${one})`, transformOrigin: '100% 50%', background: ACCENT, color: C.bg, fontFamily: MONO, fontWeight: 500, fontSize: 22, padding: '5px 12px', whiteSpace: 'nowrap'}}>Kurang 1 daripada 100 guna lebih 200 L</div>
      ) : null}
      <div style={{position: 'absolute', left: 72, top: 1322, fontFamily: MONO, fontSize: 14, color: C.mid, textTransform: 'uppercase', opacity: ease(t, GRID_AT, GRID_AT + 0.5)}}>Data Okt 2025–Mei 2026</div>
    </AbsoluteFill>
  );
};

// ---------- L09: who says it is not enough ----------
const CARDS = [
  {file: 'utusan_ehailing300_2025-10-01.jpg', ratio: 100 / 810, label: 'E-hailing, Okt 2025', at: 0.4, x: 72, y: 640, w: 900, rot: -1.2},
  {file: 'sinar_tpad_2025-10-30.jpg', ratio: 175 / 550, label: 'TPAD, Okt 2025', at: 1.9, x: 200, y: 815, w: 700, rot: 1.2},
  {file: 'bernama_ehailing800_2026-03-26.jpg', ratio: 190 / 750, label: 'Had e-hailing: 800 L', at: 3.6, x: 72, y: 1120, w: 860, rot: -1},
] as const;
export const REACT_AT = CARDS.map((c) => c.at);
export const Reactions: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  return (
    <AbsoluteFill>
      {CARDS.map((c) => {
        const k = ease(t, c.at, c.at + 0.45);
        return (
          <React.Fragment key={c.file}>
            <ScreenshotCard src={`shared/assets/${c.file}`} credit={lic[c.file].credit} k={k} x={c.x} y={c.y} w={c.w} ratio={c.ratio} rotate={c.rot} />
            {k > 0 ? <div style={{position: 'absolute', left: c.x + c.w - 300, top: c.y - 46, transform: `rotate(${c.rot}deg) scale(${pop(t, c.at + 0.2, c.at + 0.5)})`, transformOrigin: '100% 50%', background: ACCENT, color: C.bg, fontFamily: MONO, fontWeight: 500, fontSize: 20, letterSpacing: 1, padding: '5px 12px', textTransform: 'uppercase', whiteSpace: 'nowrap'}}>{c.label}</div> : null}
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};
