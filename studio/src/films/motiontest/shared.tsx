import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {BRAND, C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';

// Same three beats for both styles. Facts from research/radar_gst_facts.md (GST RADAR, 16 Oct 2026).
export const BEATS = [
  {from: 0, to: 4.8}, // GST 6%, 1 Apr 2015
  {from: 4.8, to: 9.6}, // 0% from 1 Jun 2018, three months at zero
  {from: 9.6, to: 15}, // SST from 1 Sep 2018; GST 2017 RM44b vs SST 2025 est. RM55.9b
] as const;
export const TOTAL_S = 15;

const ROWS = [
  {label: 'GST 2017', value: 44, amber: false},
  {label: 'SST 2025 (ANGGARAN)', value: 55.9, amber: true},
];
const MAX_W = W - 144;

/** Collection bars. `grow` is the easing applied to each bar's 0..1 progress. */
export const Bars: React.FC<{at: number; grow: (k: number) => number; dur: number; stagger: number; top: number}> = ({at, grow, dur, stagger, top}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  return (
    <div style={{position: 'absolute', left: 72, top, width: MAX_W}}>
      {ROWS.map((r, i) => {
        const k = grow(interpolate(t, [at + i * stagger, at + i * stagger + dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
        return (
          <div key={r.label} style={{marginBottom: 56}}>
            <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 28, letterSpacing: 1.5, color: C.mid, marginBottom: 14}}>
              <span>{r.label}</span>
              <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 52, letterSpacing: -1, color: r.amber ? BRAND.accent : C.ink, opacity: Math.min(1, k * 6)}}>RM{(r.value * Math.min(1, k)).toFixed(r.value % 1 ? 1 : 0)} bilion</span>
            </div>
            <div style={{height: 64, width: (MAX_W * r.value) / 55.9, background: r.amber ? BRAND.accent : BRAND.muted, transform: `scaleX(${k})`, transformOrigin: '0 0'}} />
          </div>
        );
      })}
      <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1, color: C.mid, opacity: interpolate(t, [at + dur + 0.3, at + dur + 0.7], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        SUMBER: JAWAPAN BERTULIS PM DI PARLIMEN, JAN 2026
      </div>
    </div>
  );
};
