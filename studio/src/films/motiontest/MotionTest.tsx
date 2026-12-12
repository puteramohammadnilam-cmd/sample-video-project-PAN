import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {BRAND, C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CurrentScene} from './Current';
import {GrammarScene} from './Grammar';
import {TOTAL_S} from './shared';

// 1920x1080 side-by-side motion test: today's line transitions (left) vs the proposed motion grammar (right).
// Same words, same three beats, no audio. Not for posting.

export const MOTION_TEST_S = TOTAL_S;
const PANEL = {w: 540, h: 960, top: 96};
const LEFT_X = 330;
const RIGHT_X = 1050;

type Note = {from: number; to: number; text: string};
const NOTES_NOW: Note[] = [
  {from: 0, to: 4.6, text: 'Number slams in with an overshoot. Then nothing moves until the next line.'},
  {from: 4.6, to: 9.4, text: 'Whip, because this is line 2. The rotation picks the transition by line number, not by meaning.'},
  {from: 9.4, to: 15, text: 'Zoom, because this is line 3. Each line is a fresh slide, nothing carries over.'},
];
const NOTES_NEW: Note[] = [
  {from: 0, to: 3.7, text: 'The fact is on screen from frame 0. The date stamps in, then everything holds almost still.'},
  {from: 3.7, to: 5.6, text: 'Date changes, so the camera slides along the timeline. The same 6 rolls down to 0. Motion blur only while moving.'},
  {from: 5.6, to: 8.3, text: 'Stillness beat on the new fact, with a slight drift so the frame never looks frozen.'},
  {from: 8.3, to: 10.1, text: 'Next date, same move. The GST number leaves first, then the camera slides on. Never two scenes at once.'},
  {from: 10.1, to: 15, text: 'Bars rise from the timeline. Numbers appear only once the bars start moving.'},
];

const Notes: React.FC<{notes: Note[]; x: number; align: 'left' | 'right'; accent: string}> = ({notes, x, align, accent}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  return (
    <>
      {notes.map((n) => {
        const o = Math.min(interpolate(t, [n.from, n.from + 0.25], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}), interpolate(t, [n.to - 0.2, n.to], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
        if (o <= 0) return null;
        return (
          <div key={n.from} style={{position: 'absolute', left: x, top: 470, width: 270, textAlign: align, opacity: o}}>
            <div style={{width: 40, height: 4, background: accent, marginBottom: 16, marginLeft: align === 'right' ? 'auto' : 0}} />
            <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 22, lineHeight: 1.35, color: C.ink}}>{n.text}</div>
          </div>
        );
      })}
    </>
  );
};

const Panel: React.FC<{x: number; label: string; tone: string; children: React.ReactNode}> = ({x, label, tone, children}) => (
  <>
    <div style={{position: 'absolute', left: x, top: 40, width: PANEL.w, textAlign: 'center', fontFamily: MONO, fontSize: 22, letterSpacing: 3, color: tone}}>{label}</div>
    <div style={{position: 'absolute', left: x, top: PANEL.top, width: PANEL.w, height: PANEL.h, overflow: 'hidden', borderRadius: 18, boxShadow: `0 0 0 2px ${C.line}`}}>
      <div style={{width: 1080, height: 1920, transform: 'scale(0.5)', transformOrigin: '0 0', position: 'relative'}}>{children}</div>
    </div>
  </>
);

export const MotionTest: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  return (
    <AbsoluteFill style={{background: '#0e0e0d'}}>
      <Panel x={LEFT_X} label="SEKARANG · CURRENT" tone={C.mid}>
        <CurrentScene />
      </Panel>
      <Panel x={RIGHT_X} label="BAHARU · NEW GRAMMAR" tone={BRAND.accent}>
        <GrammarScene />
      </Panel>
      <Notes notes={NOTES_NOW} x={30} align="right" accent={C.mid} />
      <Notes notes={NOTES_NEW} x={1620} align="left" accent={BRAND.accent} />
      <div style={{position: 'absolute', left: 30, bottom: 30, fontFamily: MONO, fontSize: 18, letterSpacing: 2, color: C.dim}}>PAKSI · UJIAN GERAK · {t.toFixed(1).padStart(4, '0')} S</div>
    </AbsoluteFill>
  );
};
