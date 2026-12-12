import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Slide, Src, Stamp, useT} from './kit';

// Shared slide shapes for the IG carousels (Tercampak, Ampang, Emas14). Same motion rules as harimau.tsx.
const P = IG.pad;

/** 1 · cover: map band drifting slowly, headline static from frame 0 */
export const CoverSlide: React.FC<{
  img: string; dur: number; total: number; kick: string; topic: string;
  head: React.ReactNode[]; headSize?: number; sub: string; band?: string; credit: string;
  objectPosition?: string; bandAt?: {left: number; top: number};
}> = ({img, dur, total, kick, topic, head, headSize = 112, sub, band, credit, objectPosition = 'center', bandAt = {left: 70, top: 360}}) => {
  const t = useT();
  const drift = prog(t, 0, dur, CAMERA);
  const tag = prog(t, 0.5, 1.0, STAMP);
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 600, overflow: 'hidden'}}>
        <Img src={staticFile(img)} style={{width: 1080, height: 600, objectFit: 'cover', objectPosition, transform: `scale(${1.04 + 0.08 * drift}) translateX(${-24 * drift}px)`, filter: 'grayscale(1) brightness(.8)'}} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(5,5,5,.95) 0%,rgba(5,5,5,0) 30%,rgba(5,5,5,0) 86%,#050505 100%)'}} />
      </div>
      {band ? (
        <Stamp at={2.45} style={{position: 'absolute', left: bandAt.left, top: bandAt.top, zIndex: 2}}>
          <div style={{fontFamily: MONO, fontSize: 26, background: 'rgba(5,5,5,.8)', color: AMBER, padding: '4px 14px', border: `1px solid ${AMBER}`}}>{band}</div>
        </Stamp>
      ) : null}
      <div style={{position: 'absolute', right: P, top: 128, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>RADAR</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#{topic}</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 640}}>
        <Kick>{kick}</Kick>
        <div style={{margin: '22px 0', fontFamily: SANS, fontWeight: 800, fontSize: headSize, lineHeight: 0.98, letterSpacing: -2, wordSpacing: '0.08em'}}>
          {head.map((h, i) => <div key={i}>{h}</div>)}
        </div>
        <Rise at={0.7} dy={16}><p style={{margin: 0, fontSize: 34, lineHeight: 1.35, color: C.mid}}>{sub}</p></Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, opacity: prog(t, 2.6, 3.2)}}>{credit}</Src>
      <Chrome n={1} total={total} />
    </Page>
  );
};

export type Row = {date: string; text: string; src?: string};

/** timeline: rail draws down, each date lands as the rail reaches it */
export const TimelineSlide: React.FC<{n: number; total: number; kick: string; title: string[]; rows: Row[]; size?: number; gap?: number; railH?: number}> = ({n, total, kick, title, rows, size = 42, gap = 50, railH = 700}) => {
  const t = useT();
  const rail = prog(t, 0.2, 1.7, CAMERA);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{kick}</Kick>
        <H2 lines={title} />
        <div style={{position: 'relative', marginTop: 50, paddingLeft: 56}}>
          <div style={{position: 'absolute', left: 10, top: 14, width: 3, height: railH, background: '#3A3A37', transform: `scaleY(${rail})`, transformOrigin: 'top'}} />
          {rows.map((r, i) => {
            const at = 0.3 + i * 0.5;
            const last = i === rows.length - 1;
            return (
              <div key={r.date + i} style={{position: 'relative', marginBottom: gap}}>
                <Stamp at={at} style={{position: 'absolute', left: -56, top: 8, transformOrigin: 'center'}}>
                  <div style={{width: 23, height: 23, background: last ? C.bg : AMBER, border: last ? `3px solid ${AMBER}` : 'none', boxSizing: 'border-box'}} />
                </Stamp>
                <Slide at={at + 0.1}>
                  <div style={{fontFamily: MONO, fontSize: 28, color: AMBER, marginBottom: 8, letterSpacing: 1}}>{r.date}</div>
                  <p style={{margin: 0, fontSize: size, lineHeight: 1.26, fontWeight: 500}}>{r.text}</p>
                  {r.src ? <Src style={{marginTop: 6}}>{r.src}</Src> : null}
                </Slide>
              </div>
            );
          })}
        </div>
      </div>
      <Chrome n={n} total={total} />
    </Page>
  );
};

export type Chip = 'ok' | 'claim' | 'no';
const CHIP: Record<Chip, React.CSSProperties> = {
  ok: {background: AMBER, color: C.bg},
  claim: {border: `2px solid ${AMBER}`, color: AMBER},
  no: {border: `2px dashed ${C.ink}`, color: C.ink},
};
export type BoardRow = {chip: Chip; label: string; text: string; src?: string};

/** board: disahkan / kenyataan sahaja / belum disahkan */
export const BoardSlide: React.FC<{n: number; total: number; kick: string; title: string[]; rows: BoardRow[]; note: string; size?: number}> = ({n, total, kick, title, rows, note, size = 36}) => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{kick}</Kick>
        <H2 lines={title} />
        <div style={{marginTop: 40}}>
          {rows.map((r, i) => {
            const at = 0.3 + i * 0.45;
            return (
              <div key={r.label} style={{padding: '20px 0', position: 'relative'}}>
                <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 2, background: C.line, transform: `scaleX(${prog(t, at - 0.3, at + 0.2, CAMERA)})`, transformOrigin: 'left'}} />
                <Stamp at={at}><span style={{display: 'inline-block', fontFamily: MONO, fontSize: 26, fontWeight: 500, padding: '6px 14px', marginBottom: 12, letterSpacing: 1, ...CHIP[r.chip]}}>{r.label}</span></Stamp>
                <Rise at={at + 0.15} dy={14}>
                  <p style={{margin: 0, fontSize: size, lineHeight: 1.26, fontWeight: 600}}>{r.text}</p>
                  {r.src ? <Src style={{marginTop: 6}}>{r.src}</Src> : null}
                </Rise>
              </div>
            );
          })}
          <div style={{height: 2, background: C.line, transform: `scaleX(${prog(t, 1.9, 2.3, CAMERA)})`, transformOrigin: 'left'}} />
        </div>
      </div>
      <Src style={{position: 'absolute', left: P, right: P, bottom: 44, opacity: prog(t, 2.2, 2.6)}}>{note}</Src>
      <Chrome n={n} total={total} swipe={false} />
    </Page>
  );
};

/** photo / map backdrop with scrim, drifting slowly; children sit on top */
export const Backdrop: React.FC<{img: string; dur: number; position?: string; dim?: number; gray?: boolean}> = ({img, dur, position = 'center', dim = 0.5, gray = true}) => {
  const pan = prog(useT(), 0, dur, CAMERA);
  return (
    <>
      <div style={{position: 'absolute', inset: -60, transform: `translateX(${-50 * pan}px) scale(${1.04 + 0.04 * pan})`}}>
        <Img src={staticFile(img)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: position, filter: `${gray ? 'grayscale(1) ' : ''}brightness(${dim})`}} />
      </div>
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(5,5,5,.75),rgba(5,5,5,.35) 35%,rgba(5,5,5,.92) 70%)'}} />
    </>
  );
};

/** closing slide: lines static, Follow stamps in, sources fade */
export const CloseSlide: React.FC<{n: number; total: number; kick: string; lines: React.ReactNode[]; size?: number; note?: string; sources: string; more?: string}> = ({n, total, kick, lines, size = 96, note, sources, more = 'PAUTAN PENUH DALAM KOMEN PERTAMA'}) => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 380}}>
        <Kick>{kick}</Kick>
        <div style={{marginTop: 26, fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 0.98, letterSpacing: -2, wordSpacing: '0.08em'}}>
          {lines.map((l, i) => <div key={i}>{l}</div>)}
        </div>
        {note ? <Rise at={1.0} dy={16} style={{marginTop: 40}}><p style={{margin: 0, fontSize: 34, lineHeight: 1.35}}>{note}</p></Rise> : null}
        <Stamp at={1.4} style={{marginTop: 46, display: 'inline-block'}}>
          <div style={{background: AMBER, color: C.bg, fontWeight: 800, fontSize: 44, padding: '22px 40px'}}>Ikuti @paksinews</div>
        </Stamp>
      </div>
      <div style={{position: 'absolute', left: P, right: P, bottom: 110, paddingTop: 26, opacity: prog(t, 1.8, 2.3)}}>
        <div style={{height: 2, background: C.line, marginBottom: 26}} />
        <Src>{sources}</Src>
        <Src style={{marginTop: 8}}>{more}</Src>
      </div>
      <Chrome n={n} total={total} swipe={false} />
    </Page>
  );
};
