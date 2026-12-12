import React, {useEffect, useState} from 'react';
import {AbsoluteFill, CalculateMetadataFunction, continueRender, delayRender, staticFile, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {BRAND, C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {PaksiLockup} from '../../components/PaksiLogo';
import {CamPose, Rig, V3, projector} from '../../components/three/Stage';
import {FogRig} from './Ink';
import {CITY_SCALE, CityData, InkCity} from './InkCity';

// Town atlas (17 Okt 2026): one frame per Malaysian city or town built by tools/build_towns.py, for checking the
// whole set. Render as an image sequence: one PNG per town. Data lives in public/inkline/city/towns/.

export type TownEntry = {slug: string; name: string; place: 'city' | 'town' | 'village'; state: string; buildings: number; roads?: number; hero?: string | null; hero_m?: number | null};
type Props = {towns: TownEntry[]; set?: 'towns' | 'villages'};
const AMBER = BRAND.accent;
const CANVAS_H = 1300;
const DIR: V3 = [1, 0.62, 1.15]; // camera from the south-east, looking down about 24 degrees

const HALF_M = {city: 2780, town: 1670, village: 780}; // half the box built by tools/build_towns.py

export const calculateAtlas: CalculateMetadataFunction<Props> = async ({props}) => {
  const set = props.set ?? 'towns';
  const all = (await (await fetch(staticFile(`inkline/city/${set}/index.json`))).json()) as TownEntry[];
  const towns = all.filter((t) => t.buildings > 0).sort((a, b) => a.state.localeCompare(b.state) || (a.place === b.place ? a.name.localeCompare(b.name) : a.place === 'city' ? -1 : 1));
  return {durationInFrames: Math.max(1, towns.length), props: {towns, set}};
};

const useTown = (slug: string, set: string) => {
  const [data, setData] = useState<CityData | null>(null);
  const [failed, setFailed] = useState(false);
  const [handle] = useState(() => delayRender(`town ${slug}`));
  useEffect(() => {
    fetch(staticFile(`inkline/city/${set}/${slug}.json`))
      .then((r) => r.json())
      .then((d: CityData) => setData(d))
      .catch(() => setFailed(true));
  }, [slug, set]);
  // release only after the commit that mounts the ThreeCanvas (it registers its own delayRender while mounting);
  // releasing straight after fetch let a frame be captured before the canvas existed (blank town, 17 Okt)
  useEffect(() => {
    if (data || failed) continueRender(handle);
  }, [data, failed, handle]);
  return data;
};

export const TownAtlas: React.FC<Props> = ({towns, set = 'towns'}) => {
  const frame = useCurrentFrame();
  const town = towns[frame];
  // keyed by town: Remotion reuses the page between frames, so each town needs a fresh loader (and delayRender)
  return town ? <TownFrame key={town.slug} town={town} set={set} index={frame} total={towns.length} /> : <AbsoluteFill style={{background: C.bg}} />;
};

const TownFrame: React.FC<{town: TownEntry; set: string; index: number; total: number}> = ({town, set, index, total}) => {
  const data = useTown(town.slug, set);
  const R = HALF_M[town.place] * CITY_SCALE; // half the box, in scene units
  const n = Math.hypot(...DIR);
  const pose: CamPose = {pos: DIR.map((v) => (v / n) * R * 1.55) as V3, target: [0, 0, 0], fov: 36};
  const P = projector(pose, W, CANVAS_H, 120);
  const hero = data?.labels.hero ? P(data.labels.hero.map((v) => v * CITY_SCALE) as V3) : null;
  return (
    <AbsoluteFill style={{background: C.bg}}>
      {data ? (
        <ThreeCanvas width={W} height={CANVAS_H} dpr={1.5} style={{position: 'absolute', left: 0, top: 120, maskImage: 'linear-gradient(to bottom, transparent, black 8%, black 80%, transparent)'}}>
          <Rig pose={pose} />
          <FogRig pose={pose} />
          <InkCity data={data} />
        </ThreeCanvas>
      ) : null}
      {hero && town.hero_m ? (
        <div style={{position: 'absolute', left: hero.x, top: hero.y - 112, transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', maxWidth: 420}}>
          <div style={{fontFamily: MONO, fontSize: 20, letterSpacing: 2, color: AMBER, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 420}}>{(town.hero ?? 'BANGUNAN TERTINGGI').toUpperCase()}</div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 32, color: AMBER}}>{`${town.hero_m.toFixed(town.hero_m % 1 ? 1 : 0)} m`}</div>
          <div style={{width: 2, height: 44, background: AMBER, marginTop: 4}} />
        </div>
      ) : null}
      <div style={{position: 'absolute', left: 64, top: 64}}>
        <PaksiLockup height={34} color={C.ink} accent={AMBER} />
      </div>
      <div style={{position: 'absolute', right: 64, top: 70, fontFamily: MONO, fontSize: 22, letterSpacing: 3, color: C.mid}}>{`${index + 1} DARIPADA ${total}`}</div>
      <div style={{position: 'absolute', left: 80, width: 920, top: 1440}}>
        <div style={{display: 'inline-flex', alignItems: 'center', gap: 12, fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 3, color: C.ink, marginBottom: 12}}>
          <span style={{width: 8, height: 30, background: AMBER}} />
          {town.state.toUpperCase()}
        </div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 96, lineHeight: 1, letterSpacing: -3, color: C.ink}}>{town.name}</div>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 36, color: '#D8D7D1', marginTop: 16}}>
          {`${town.buildings.toLocaleString('en-US')} bangunan, ${(town.roads ?? 0).toLocaleString('en-US')} jalan, ${town.place === 'city' ? 'bandar raya' : town.place === 'town' ? 'bandar' : 'kampung'}`}
        </div>
      </div>
      <div style={{position: 'absolute', left: 80, width: 920, top: 1800, fontFamily: MONO, fontSize: 20, color: '#A9A8A2'}}>DATA: © OPENSTREETMAP CONTRIBUTORS (ODBL), EKSTRAK 16 OKT 2026.</div>
    </AbsoluteFill>
  );
};
