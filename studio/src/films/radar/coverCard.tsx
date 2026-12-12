import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {Grain} from '../../components/fx';
import {PaksiLockup} from '../../components/PaksiLogo';
import {SeriesLabel, SeriesTag} from '../../components/SeriesLabel';
import {CamPose, Globe, Patch, projector} from './globe';
import {AMBER, MONO, Pin, Seg} from './ui';

// RADAR cover card (key-visual v2, 17 Oct 2026): the FIRST COVER_S of a look 'v2' short (moved from the end the same day:
// an end card flashed oddly when the video looped). Pick frame 0 in TikTok's cover picker. 2 to 4 words or one number, plus one real hero. Map heroes keep the RADAR
// map look (lit region, amber pins), so the story is shown on the map. Three layouts to rotate so the grid doesn't repeat.

export const COVER_S = 0.3;

export type CoverMark = {lat: number; lon: number; label: string; sub?: string; side?: 'left' | 'right'};
export type CoverHero =
  | {kind: 'map'; pose: CamPose; hl?: Record<string, number>; marks?: CoverMark[]}
  | {kind: 'image'; src: string; w: number; top: number; rot?: number; tag?: {text: string; x: number; y: number}}; // src is under public/; tag = optional chip (e.g. ILUSTRASI) at screen x/y
/** A = hero on top, words at the bottom; B = words on top, hero below; C = hero full frame, word centred with a bar. */
export type CoverCardSpec = {layout: 'A' | 'B' | 'C'; kicker: string; big: Seg[]; sub: string; hero: CoverHero; bigSize?: number;
  /** opt-in (11 Dis 2026): kicker in paper colour on a dark chip, for bright map heroes. Unset = as before. */
  kickerChip?: boolean};

const LABEL = '#A9A8A2';
const BIG_W = 920;
const fit = (big: Seg[], max: number) => Math.min(max, Math.floor(BIG_W / (big.map((s) => s.w).join(' ').length * 0.58)));

const Words: React.FC<{big: Seg[]; size: number; align?: 'left' | 'center'}> = ({big, size, align = 'left'}) => (
  <div style={{fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 0.95, letterSpacing: -size * 0.035, color: C.ink, textAlign: align}}>
    {big.map((s, i) => (
      <span key={i} style={{color: s.s === 'a' ? AMBER : C.ink}}>
        {i > 0 ? (s.w.startsWith('\n') ? <br /> : ' ') : ''}
        {s.w.replace(/^\n/, '')}
      </span>
    ))}
  </div>
);

const Hero: React.FC<{hero: CoverHero; patches: Patch[]; fillAlt?: [number, number]}> = ({hero, patches, fillAlt}) => {
  if (hero.kind === 'image') {
    return (
      <>
        <Img src={staticFile(hero.src)} style={{position: 'absolute', left: (1080 - hero.w) / 2, top: hero.top, width: hero.w, transform: `rotate(${hero.rot ?? 0}deg)`, filter: 'drop-shadow(0 30px 40px rgba(0,0,0,0.7))'}} />
        {hero.tag ? <div style={{position: 'absolute', left: hero.tag.x, top: hero.tag.y, background: AMBER, padding: '4px 12px', fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 2, color: '#050505'}}>{hero.tag.text}</div> : null}
      </>
    );
  }
  const proj = projector(hero.pose);
  return (
    <>
      <Globe patches={patches} pose={hero.pose} hl={hero.hl ?? {}} fillAlt={fillAlt} />
      {(hero.marks ?? []).map((m) => {
        const p = proj(m.lat, m.lon);
        return p.visible ? <Pin key={m.label + m.lat} x={p.x} y={p.y} k={1} t={0.4} frame={0} label={m.label} sub={m.sub} side={m.side} /> : null;
      })}
    </>
  );
};

export const CoverCard: React.FC<{spec: CoverCardSpec; label?: SeriesTag; patches: Patch[]; fillAlt?: [number, number]}> = ({spec, label, patches, fillAlt}) => {
  const {layout, kicker, big, sub, hero} = spec;
  const size = spec.bigSize ?? fit(big, layout === 'C' ? 260 : 250);
  const kick = spec.kickerChip ? (
    <div style={{display: 'inline-block', fontFamily: MONO, fontWeight: 700, fontSize: 28, letterSpacing: 3, color: '#F2F0E8', background: 'rgba(5,5,5,0.85)', padding: '6px 14px 4px'}}>{kicker}</div>
  ) : (
    <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, letterSpacing: 3, color: LABEL}}>{kicker}</div>
  );
  const subEl = (align: 'left' | 'center' = 'left') => <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 56, lineHeight: 1.1, letterSpacing: -1, color: C.ink, marginTop: 18, textAlign: align}}>{sub}</div>;
  const shade =
    layout === 'A'
      ? 'linear-gradient(180deg, rgba(5,5,5,0.35) 0px, rgba(5,5,5,0) 420px, rgba(5,5,5,0) 760px, rgba(5,5,5,0.92) 1080px, #050505 1500px)'
      : layout === 'B'
        ? 'linear-gradient(180deg, #050505 0px, rgba(5,5,5,0.92) 700px, rgba(5,5,5,0) 980px, rgba(5,5,5,0) 1500px, rgba(5,5,5,0.7) 1700px)'
        : 'radial-gradient(ellipse 90% 40% at 50% 54%, rgba(5,5,5,0.88) 0%, rgba(5,5,5,0.55) 60%, rgba(5,5,5,0.2) 100%)';
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <Hero hero={hero} patches={patches} fillAlt={fillAlt} />
      <AbsoluteFill style={{background: shade}} />
      <div style={{position: 'absolute', left: 80, top: layout === 'B' ? 1580 : 268}}>
        <PaksiLockup height={46} color={C.ink} accent={AMBER} />
      </div>
      {label ? (
        <div style={{position: 'absolute', right: 64, top: layout === 'B' ? 1400 : 300}}>
          <SeriesLabel tag={label} />
        </div>
      ) : null}
      {layout === 'A' ? (
        <div style={{position: 'absolute', left: 80, right: 80, top: 1040}}>
          {kick}
          <div style={{marginTop: 10}}>
            <Words big={big} size={size} />
          </div>
          {subEl()}
        </div>
      ) : layout === 'B' ? (
        <div style={{position: 'absolute', left: 80, right: 80, top: 300}}>
          {kick}
          <div style={{marginTop: 10}}>
            <Words big={big} size={size} />
          </div>
          {subEl()}
        </div>
      ) : (
        <div style={{position: 'absolute', left: 80, right: 80, top: 800, textAlign: 'center'}}>
          {kick}
          <div style={{marginTop: 14}}>
            <Words big={big} size={size} align="center" />
          </div>
          <div style={{width: 220, height: 14, background: AMBER, margin: '26px auto 0'}} />
          {subEl('center')}
        </div>
      )}
      <Grain opacity={0.08} />
    </AbsoluteFill>
  );
};
