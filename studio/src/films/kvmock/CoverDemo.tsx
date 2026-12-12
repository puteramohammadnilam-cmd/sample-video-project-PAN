import React from 'react';
import {Sequence, useVideoConfig} from 'remotion';
import {CoverCard, CoverCardSpec} from '../radar/coverCard';
import {SEASIA, WORLD} from '../radar/card';
import {Patch} from '../radar/globe';

// MOCKUP ONLY: the three RADAR cover-card layouts (key-visual v2) on three real stories, one second each.
const PATCHES: Patch[] = [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_idn.png', maskB: 'seasia_malaysia.png'}];

/** Pasir Gudang: Malaysia as the lit (amber) mask, since Malaysia is the story there. */
const MY_LIT: Patch[] = [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'}];

const COVERS: {spec: CoverCardSpec; topic: string; patches?: Patch[]}[] = [
  {
    topic: 'Jerebu',
    spec: {
      layout: 'A',
      kicker: 'KERAJAAN, 16 OKT',
      big: [{w: 'TIADA', s: 'a'}],
      sub: 'syarikat sawit Malaysia terbabit',
      hero: {
        kind: 'map',
        pose: {lat: -0.9, lon: 112.6, alt: 4200, tilt: 10},
        hl: {'seasia_idn.png': 1},
        marks: [
          {lat: 0.0, lon: 111.0, label: '7 SUSPEK', sub: 'KALIMANTAN BARAT', side: 'right'},
          {lat: -1.7, lon: 113.4, label: '1 SUSPEK', sub: 'KALIMANTAN TENGAH', side: 'right'},
          {lat: -2.9, lon: 115.3, label: '1 SUSPEK', sub: 'KALIMANTAN SELATAN', side: 'left'},
        ],
      },
    },
  },
  {
    topic: 'Sekolah',
    spec: {layout: 'B', kicker: 'SEKOLAH NILAI DAN TAMPIN', big: [{w: 'TEPUNG', s: 'a'}], sub: 'isi bungkusan misteri itu', hero: {kind: 'image', src: 'kvmock/box.png', w: 640, top: 900, rot: -4}},
  },
  {
    topic: 'Jerebu',
    patches: MY_LIT,
    spec: {
      layout: 'C',
      kicker: 'PASIR GUDANG, IPU 24 JAM',
      big: [{w: '208', s: 'a'}],
      sub: 'sangat tidak sihat',
      hero: {kind: 'map', pose: {lat: 1.75, lon: 103.75, alt: 1500, tilt: 12}, hl: {'seasia_malaysia.png': 1}, marks: [{lat: 1.4696, lon: 103.9029, label: 'PASIR GUDANG', sub: 'IPU 208, 11 PAGI JUMAAT', side: 'right'}]},
    },
  },
];

export const COVER_DEMO_S = COVERS.length;
export const CoverDemo: React.FC = () => {
  const {fps} = useVideoConfig();
  return (
    <>
      {COVERS.map((c, i) => (
        <Sequence key={i} from={i * fps} durationInFrames={fps}>
          <CoverCard spec={c.spec} label={{series: 'RADAR', topic: c.topic}} patches={c.patches ?? PATCHES} fillAlt={[2000, 14000]} />
        </Sequence>
      ))}
    </>
  );
};
