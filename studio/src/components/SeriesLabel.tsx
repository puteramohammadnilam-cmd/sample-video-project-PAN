import React from 'react';
import {BRAND, C} from '../lib/theme';
import {MONO, SANS} from '../lib/fonts';

// Series + topic label for the profile grid (from 16 Oct 2026, new posts only). A paper luggage tag (chosen 16 Oct over
// the old chip stack, which read like story text): punched hole, "SIRI PAKSI" kicker, series, #topic. Sized to stay
// readable at grid-thumbnail scale (~125 pt wide). The same words go into the caption as #Paksi<Series> #Paksi<Topic>.

export type Series = 'RADAR' | 'RADAR LITE' | 'SEMAK FAKTA' | 'KUPAS' | 'FOKUS';
export type SeriesTag = {series: Series; topic: string};

const INK = '#0D0D0C';
const AMBER = BRAND.accent;
/** Colour strip on the tag's right edge, one per series. */
const STRIP: Record<Series, string> = {
  RADAR: `inset -14px 0 0 ${AMBER}`,
  'RADAR LITE': `inset -14px 0 0 ${AMBER}`,
  'SEMAK FAKTA': `inset -14px 0 0 ${INK}`,
  KUPAS: `inset -14px 0 0 ${AMBER}, inset -24px 0 0 ${INK}`,
  FOKUS: `inset -14px 0 0 ${INK}, inset -24px 0 0 ${AMBER}`,
};

/** Right-aligned luggage tag. Position it with a wrapper. */
/** `kicker` fades "SIRI PAKSI" (it falls under the 22 px floor when the tag shrinks to a chip). */
export const SeriesLabel: React.FC<{tag: SeriesTag; opacity?: number; kicker?: number}> = ({tag, opacity = 1, kicker = 1}) => (
  <div style={{display: 'flex', justifyContent: 'flex-end', opacity}}>
    <div style={{transform: 'rotate(-4deg)', filter: 'drop-shadow(0 12px 18px rgba(0,0,0,0.6))'}}>
      <div style={{position: 'relative', background: '#F2F0E8', clipPath: 'polygon(40px 0, 100% 0, 100% 100%, 40px 100%, 0 50%)', padding: '14px 44px 16px 74px', boxShadow: STRIP[tag.series]}}>
        <div style={{position: 'absolute', left: 26, top: '50%', width: 24, height: 24, marginTop: -12, borderRadius: '50%', background: C.bg}} />
        <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 5, color: '#5E5D58', opacity: kicker}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 66, lineHeight: 1, letterSpacing: 2, color: INK, marginTop: 6}}>{tag.series}</div>
        <div style={{borderTop: '3px dashed #B4B1A8', marginTop: 12, paddingTop: 8, fontFamily: MONO, fontWeight: 500, fontSize: 44, lineHeight: 1, color: INK, textTransform: 'uppercase'}}>#{tag.topic}</div>
      </div>
    </div>
  </div>
);
