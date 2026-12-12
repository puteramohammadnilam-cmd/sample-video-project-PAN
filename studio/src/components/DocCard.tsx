import React from 'react';
import {C} from '../lib/theme';
import {MONO, SANS} from '../lib/fonts';

type Props = {
  x: number;
  y: number;
  width: number;
  quote: string;
  highlight?: string; // substring of quote that gets the accent marker
  mark?: number; // 0..1 marker wipe progress
  attribution: string;
  accent: string;
  opacity: number;
  mono?: boolean; // documents in mono, spoken quotes in sans
};

/** Quote or document excerpt, verbatim, with optional highlighter wipe on the key phrase. */
export const DocCard: React.FC<Props> = ({x, y, width, quote, highlight, mark = 0, attribution, accent, opacity, mono}) => {
  const i = highlight ? quote.indexOf(highlight) : -1;
  const before = i >= 0 ? quote.slice(0, i) : quote;
  const after = i >= 0 ? quote.slice(i + (highlight?.length ?? 0)) : '';
  return (
    <div style={{position: 'absolute', left: x, top: y, width, opacity, padding: '30px 34px', borderRadius: 14, background: '#0D0D0C', border: `1px solid ${C.line}`, boxShadow: '0 30px 80px rgba(0,0,0,0.6)'}}>
      <div style={{fontFamily: mono ? MONO : SANS, fontWeight: mono ? 400 : 600, fontSize: mono ? 25 : 34, lineHeight: 1.35, color: C.ink, letterSpacing: mono ? 0 : -0.3, whiteSpace: 'pre-line'}}>
        {before}
        {i >= 0 ? (
          <span style={{backgroundImage: `linear-gradient(${accent}, ${accent})`, backgroundRepeat: 'no-repeat', backgroundSize: `${mark * 100}% 100%`, color: mark > 0.5 ? '#0B0B0A' : C.ink, padding: '0 4px'}}>{highlight}</span>
        ) : null}
        {after}
      </div>
      <div style={{fontFamily: MONO, fontSize: 18, color: C.mid, marginTop: 18, letterSpacing: 0.4}}>{attribution}</div>
    </div>
  );
};
