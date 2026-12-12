import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C} from '../../lib/theme';
import {makeRadar} from './Radar';
import {emblem, shapeOf} from './emblems';
import {ASIA, SEASIA, WORLD} from './card';
import {Globe, projector} from './globe';
import {Territory, TerritoryStyle} from './territory';
import REG from './emblems.json';
import {Seal} from './ui';
import {swkbubar} from './stories_swkbubar';
import {ketamin} from './stories_ketamin';

// Seal demo (24 Oct 2026): two delivered stories with territory seals added, for stills only. Not for posting.
export const RadarSealDemoSwk = makeRadar({...swkbubar, seals: [{place: 'Sarawak', from: 2.0, to: 4.6, lat: 1.85, lon: 113.4}]});
// Seal on the establishing beat, pins after it (the IG pattern): the first two pins wait until the seal is gone.
export const RadarSealDemoKet = makeRadar({
  ...ketamin,
  seals: [{place: 'Malaysia', from: 0.3, to: 2.3}],
  pins: ketamin.pins.map((p) => (p.from < 2.3 ? {...p, from: 2.3} : p)),
});

/** Every place in emblems.json as a seal, 6 across: the review sheet for new emblems. */
export const SealSheet: React.FC = () => (
  <AbsoluteFill style={{background: C.bg}}>
    {Object.keys(REG).map((place, i) => {
      const e = emblem(place);
      return <Seal key={place} x={90 + (i % 6) * 180} y={130 + Math.floor(i / 6) * 205} k={1} frame={0} src={e.silver} name={place} ring={e.ring} flag={e.kind === 'flag'} size={160} />;
    })}
  </AbsoluteFill>
);

export type LabProps = {place: string; style: 'seal' | TerritoryStyle; lat: number; lon: number; alt: number};
/** Design lab: one place, one territory design, on the bare globe (no story text), for comparing designs side by side. */
export const TerritoryLab: React.FC<LabProps> = ({place, style, lat, lon, alt}) => {
  const t = useCurrentFrame() / 60;
  const pose = {lat, lon, alt, tilt: 8, head: 0};
  const proj = projector(pose);
  const e = emblem(place);
  const k = Math.min(1, t / 1.2);
  const c = proj(e.lat, e.lon);
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <Globe patches={[WORLD, {tex: 'asia.jpg', box: ASIA}, {tex: 'seasia.jpg', box: SEASIA}]} pose={pose} hl={{}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 42% at 50% 33%, rgba(5,5,5,0) 45%, rgba(5,5,5,0.75) 100%)'}} />
      {style === 'seal' ? (
        <Seal x={c.x} y={c.y} k={k} frame={0} src={e.silver} name={place} ring={e.ring} flag={e.kind === 'flag'} />
      ) : (
        <Territory style={style} k={k} t={t} frame={0} e={e} rings={shapeOf(place)} proj={proj} name={place} place={(x, y) => ({x, y})} />
      )}
    </AbsoluteFill>
  );
};
