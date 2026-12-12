import React from 'react';
import {C} from '../../../lib/theme';
import {MONO, SANS} from '../../../lib/fonts';
import {useBeat} from '../../../lib/timeline';
import {ACCENT, ease, pop} from '../../../components/lab/hud';
import {CamKey, Globe, camAt, projector} from '../../radar/globe';
import {ASIA, WORLD} from '../../radar/card';
import {LogoTile} from '../../radar/fx3d';
import {TagChip, Tag} from '../pisa3/Clues';

// PISA Part 4 world tour: each beat flies the globe from the previous stop to this country, drops a flag pin, then a card
// rises with the PISA 2025 maths score and what the country did (attributed). Facts: research/kupas_pisa_p4_facts.md.
const useT = (id: string) => {
  const {frame, fps, at} = useBeat();
  return {t: (frame - at(id)) / fps};
};
const up = (k: number, d = 24) => ({opacity: k, transform: `translateY(${(1 - k) * d}px)`});

export type Stop = {
  name: string;
  flag: string; // shared/assets file
  lat: number;
  lon: number;
  alt: number;
  score?: string; // PISA 2025 maths
  scoreNote?: string;
  did: string[]; // 2 or 3 short points, attributed below
  src: string;
  tag: Tag;
};
export const TOUR = {fly: [0, 1.6], pin: 1.5, card: 1.9, rows: 2.3, step: 0.3} as const;

export const CountryStop: React.FC<{id: string; from: {lat: number; lon: number; alt: number}; stop: Stop}> = ({id, from, stop}) => {
  const {t} = useT(id);
  const keys: CamKey[] = [
    {t: TOUR.fly[0], lat: from.lat, lon: from.lon, alt: from.alt},
    {t: TOUR.fly[0] + 0.6, lat: (from.lat + stop.lat) / 2, lon: (from.lon + stop.lon) / 2, alt: Math.max(from.alt, stop.alt) * 1.8},
    {t: TOUR.fly[1], lat: stop.lat - stop.alt / 9000, lon: stop.lon, alt: stop.alt, tilt: 18},
    {t: 12, lat: stop.lat - stop.alt / 9000, lon: stop.lon + 0.3, alt: stop.alt * 0.92, tilt: 22},
  ];
  const pose = camAt(keys, t);
  const proj = projector(pose);
  const p = proj(stop.lat, stop.lon);
  const pin = pop(t, TOUR.pin, TOUR.pin + 0.35);
  const card = ease(t, TOUR.card, TOUR.card + 0.45);
  const ring = ((t - TOUR.pin) * 0.8) % 1;
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <Globe patches={[WORLD, {tex: 'asia.jpg', box: ASIA, maskA: 'asia_malaysia.png'}]} pose={pose} hl={{'asia_malaysia.png': 0.35}} fillAlt={[3000, 9000]} />
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(5,5,5,0.95) 0px, rgba(5,5,5,0.85) 560px, rgba(5,5,5,0) 700px, rgba(5,5,5,0) 960px, rgba(5,5,5,0.92) 1080px)'}} />
      {pin > 0 && p.visible ? (
        <>
          <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
            <circle cx={p.x} cy={p.y} r={16 + 70 * ring} fill="none" stroke={ACCENT} strokeWidth={3} opacity={(1 - ring) * Math.min(1, pin)} />
            <circle cx={p.x} cy={p.y} r={14 * Math.min(1, pin)} fill={ACCENT} />
          </svg>
          <div style={{position: 'absolute', left: p.x + 26, top: p.y - 34, display: 'flex', alignItems: 'center', gap: 10, opacity: Math.min(1, pin * 2), fontFamily: MONO}}>
            <LogoTile src={stop.flag} size={58} />
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, color: C.ink, background: 'rgba(5,5,5,0.75)', padding: '2px 10px'}}>{stop.name}</div>
          </div>
        </>
      ) : null}
      <div style={{position: 'absolute', left: 72, top: 1080, width: 936, fontFamily: MONO, ...up(card, 60)}}>
        <div style={{padding: '22px 26px', background: 'rgba(12,12,11,0.96)', border: `2px solid ${ACCENT}`}}>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
            <div style={{fontSize: 19, letterSpacing: 2, color: ACCENT}}>APA {stop.name} BUAT</div>
            {stop.score ? (
              <div style={{textAlign: 'right'}}>
                <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, color: C.ink}}>{stop.score}</span>
                <span style={{fontSize: 16, color: C.mid, marginLeft: 8}}>{stop.scoreNote ?? 'MATEMATIK 2025'}</span>
              </div>
            ) : null}
          </div>
          {stop.did.map((d, i) => (
            <div key={d} style={{display: 'flex', gap: 16, alignItems: 'flex-start', marginTop: 16, ...up(ease(t, TOUR.rows + i * TOUR.step, TOUR.rows + i * TOUR.step + 0.3), 12)}}>
              <div style={{width: 14, height: 14, background: ACCENT, marginTop: 12, flexShrink: 0}} />
              <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 32, lineHeight: 1.22, color: C.ink}}>{d}</div>
            </div>
          ))}
          <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 18, opacity: ease(t, TOUR.rows + stop.did.length * TOUR.step, TOUR.rows + stop.did.length * TOUR.step + 0.3)}}>
            <TagChip tag={stop.tag} />
            <span style={{fontSize: 16, color: C.mid, letterSpacing: 1}}>{stop.src.toUpperCase()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
