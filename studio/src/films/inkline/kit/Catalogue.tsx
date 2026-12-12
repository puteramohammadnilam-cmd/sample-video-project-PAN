import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {BRAND, C, W} from '../../../lib/theme';
import {MONO, SANS} from '../../../lib/fonts';
import {ARRIVE, prog} from '../../../lib/motion';
import {Grain} from '../../../components/fx';
import {PaksiLockup} from '../../../components/PaksiLogo';
import {CamPose, Rig, projector} from '../../../components/three/Stage';
import {FogRig, Ink} from '../Ink';
import {Train} from '../World';
import {Figure, ON_PHONE, Pawn, RAISE_HAND, SIT, SIT_DROP} from '../Figure';
import {Bus, Car, CargoShip, Lorry, Motorcycle, Plane} from './Vehicles';
import {Factory, Flats, KampungHouse, Office, OilPalm, School, Shed, Shophouses, Terrace} from './Buildings';
import {Barrier, Cash, Cctv, Chair, Container, Documents, Laptop, Parcels, Phone, Rack} from './Props';
import {Fence, Road} from './Ground';
import {cyl} from './geo';

// Starter-kit catalogue (17 Okt 2026): every model on a slow turntable, nine per page, with its Malay name.
// For review only. Models are scaled to fit their pedestal; real sizes are in each model's metres.

const PAGE_S = 5;
export const CATALOGUE_S = PAGE_S * 4;
const CANVAS_TOP = 290;
const CANVAS_H = 1200;
const AMBER = BRAND.accent;

type Item = {name: string; size: [number, number, number]; el: React.ReactNode; lift?: number; dx?: number};
const PAGES: {title: string; items: Item[]}[] = [
  {
    title: 'Pengangkutan',
    items: [
      {name: 'KERETA', size: [4.5, 1.4, 1.8], el: <Car />},
      {name: 'BAS', size: [12.2, 3.2, 2.5], el: <Bus />},
      {name: 'LORI', size: [8.6, 3, 2.5], el: <Lorry />},
      {name: 'MOTOSIKAL', size: [1.9, 1.1, 0.7], el: <Motorcycle />},
      {name: 'KAPAL TERBANG', size: [38, 11.2, 34], el: <Plane />},
      {name: 'KAPAL KONTENA', size: [124, 30, 20], el: <CargoShip />},
      {name: 'TREN', size: [6.7, 0.9, 0.7], el: <Train />, lift: 0.12},
      {name: 'KONTENA', size: [12.3, 2.6, 2.44], el: <Container />},
      {name: 'PALANG', size: [4.5, 1.15, 0.45], el: <Barrier />, dx: -2.01}, // arm runs x 0.25..4.25 from a post at 0: centre it
    ],
  },
  {
    title: 'Bangunan',
    items: [
      {name: 'RUMAH TERES', size: [40, 10, 15], el: <Terrace />},
      {name: 'RUMAH KEDAI', size: [30, 13, 18.6], el: <Shophouses />},
      {name: 'FLAT PPR', size: [52, 58, 13], el: <Flats />},
      {name: 'SEKOLAH', size: [68, 14, 12], el: <School />},
      {name: 'MENARA PEJABAT', size: [44, 184, 44], el: <Office />},
      {name: 'KILANG', size: [50, 24, 30], el: <Factory />},
      {name: 'RUMAH KAMPUNG', size: [12, 8.7, 9.5], el: <KampungHouse />},
      {name: 'KELAPA SAWIT', size: [9, 7.5, 9], el: <OilPalm />},
      {name: 'CCTV', size: [1.2, 3.6, 0.3], el: <Cctv />},
    ],
  },
  {
    title: 'Prop dan orang',
    items: [
      {name: 'DOKUMEN', size: [0.3, 0.03, 0.33], el: <Documents />},
      {name: 'WANG TUNAI', size: [0.5, 0.1, 0.2], el: <Cash />},
      {name: 'TELEFON', size: [0.08, 0.16, 0.1], el: <Phone />},
      {name: 'KOMPUTER RIBA', size: [0.32, 0.22, 0.3], el: <Laptop />},
      {name: 'BUNGKUSAN', size: [0.9, 0.7, 0.5], el: <Parcels />},
      {name: 'DUDUK', size: [0.6, 1.3, 0.9], el: <><Chair /><Figure pose={SIT} pos={[0, -SIT_DROP + 0.04, 0.12]} /></>},
      {name: 'ANGKAT TANGAN', size: [0.6, 2.3, 0.4], el: <Figure pose={RAISE_HAND} pos={[0, 0, 0]} />},
      {name: 'GUNA TELEFON', size: [0.6, 1.8, 0.4], el: <Figure pose={ON_PHONE} pos={[0, 0, 0]} hold={<group rotation={[2.9, Math.PI, 0]} scale={1.3}><Phone /></group>} />},
      {name: 'ORANG RAMAI', size: [2.2, 0.85, 1.2], el: <>{Array.from({length: 7}, (_, i) => <Pawn key={i} pos={[-0.8 + (i % 4) * 0.5 + (i > 3 ? 0.25 : 0), 0, i > 3 ? 0.45 : -0.1]} />)}</>},
    ],
  },
  {
    title: 'Jalan dan tapak',
    items: [ // the sheds are pre-turned so their fronts face the camera mid-page
      {name: 'JALAN', size: [40, 1.1, 7.6], el: <Road posts={8} />},
      {name: 'JALAN 4 LORONG', size: [40, 0.3, 14.5], el: <Road lanes={4} centre="solid" />},
      {name: 'GUDANG', size: [18.6, 4.8, 10.8], el: <group rotation={[0, 4.2, 0]}><Shed /></group>},
      {name: 'GUDANG TERBUKA', size: [18.1, 3.4, 10.1], el: <Shed roof="rim" />},
      {name: 'STOR', size: [10.6, 4.1, 7.8], el: <group rotation={[0, 2.8, 0]}><Shed w={10} d={7} wall={2.8} front="door" /></group>},
      {name: 'RAK PALET', size: [5.5, 4.4, 1.2], el: <Rack loads />},
      {name: 'RAK KEDAI', size: [1.95, 2.45, 0.6], el: <Rack boards bays={1} bayW={1.9} depth={0.5} height={2.45} />},
      {name: 'PAGAR', size: [10.2, 1.25, 6.2], el: <Fence pts={[[-5, 3], [-5, -3], [5, -3], [5, 3]]} />},
      {name: 'PITA POLIS', size: [10.2, 1.25, 6.2], el: <Fence pts={[[-5, -3], [5, -3], [5, 3], [-5, 3], [-5, -3]]} line="tape" />},
    ],
  },
];

const COLS = [-13, 0, 13];
const ROWS = [13, 0, -13];
const POSE: CamPose = {pos: [0, 1.5 + 200 * Math.sin(0.314), 200 * Math.cos(0.314)], target: [0, 1.5, 0], fov: 12};

const Shelf: React.FC<{items: Item[]; t: number}> = ({items, t}) => {
  const disc = useMemo(() => cyl(4.2, 0.3, -0.3, 0, 0, 40), []);
  return (
    <>
      {items.map((it, i) => {
        const [w, h, d] = it.size;
        const fit = 8.4 / Math.max(Math.hypot(w, d), h * 1.05);
        return (
          <group key={it.name} position={[COLS[i % 3], ROWS[Math.floor(i / 3)], 0]}>
            <Ink geo={disc} edges={false} tone={0.2} outline={1.5} />
            <group rotation={[0, 0.4 * t + i * 0.7, 0]} scale={fit}>
              <group position={[it.dx ?? 0, 0, 0]}>
                <group position={[0, it.lift ?? 0, 0]}>{it.el}</group>
              </group>
            </group>
          </group>
        );
      })}
    </>
  );
};

export const Catalogue: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const page = Math.min(PAGES.length - 1, Math.floor(t / PAGE_S));
  const local = t - page * PAGE_S;
  const P = projector(POSE, W, CANVAS_H, CANVAS_TOP);
  const {title, items} = PAGES[page];
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <ThreeCanvas width={W} height={CANVAS_H} dpr={2} style={{position: 'absolute', left: 0, top: CANVAS_TOP}}>
        <Rig pose={POSE} />
        <FogRig pose={POSE} />
        <Shelf key={page} items={items} t={t} />
      </ThreeCanvas>
      {items.map((it, i) => {
        const p = P([COLS[i % 3], ROWS[Math.floor(i / 3)] - 0.4, 4.6]);
        const k = prog(local, 0.2 + i * 0.05, 0.6 + i * 0.05, ARRIVE);
        return (
          <div key={it.name} style={{position: 'absolute', left: p.x, top: p.y + 6, transform: 'translateX(-50%)', opacity: k, fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 2, color: C.ink, whiteSpace: 'nowrap'}}>
            {it.name}
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 112, top: 222}}>
        <PaksiLockup height={40} color={C.ink} accent={AMBER} />
      </div>
      <div style={{position: 'absolute', right: 64, top: 226, fontFamily: MONO, fontSize: 22, letterSpacing: 3, color: C.mid}}>KATALOG</div>
      <div style={{position: 'absolute', left: 112, width: 856, top: 1560}}>
        <div style={{display: 'inline-flex', alignItems: 'center', gap: 12, fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 3, color: C.ink, marginBottom: 14}}>
          <span style={{width: 8, height: 28, background: AMBER}} />
          KIT MODEL 3D
        </div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 76, lineHeight: 1.04, letterSpacing: -2.5, color: C.ink}}>{title}</div>
      </div>
      <Grain opacity={0.07} />
    </AbsoluteFill>
  );
};
