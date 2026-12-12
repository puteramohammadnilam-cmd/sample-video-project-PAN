import React from 'react';
import {useBeat} from '../../lib/timeline';
import {CAMERA, blurFor, prog, speedOf} from '../../lib/motion';
import {RollingNumber} from '../../components/motion/RollingNumber';
import {SANS} from '../../lib/fonts';
import {BRAND} from '../../lib/theme';
import {Cover} from '../../components/silent/Cover';
import {SilentConfig, makeSilentFilm} from '../../components/silent/SilentFilm';

// Engine check for the motion grammar (not for posting): the same GST facts run through makeSilentFilm with
// motion: 'grammar' and an event timeline, so date lines slide, other lines step, and the 6 rolls to 0.
// Also exercises the extras: the PAKSI-mark wipe into chapter 2, a reveal line (hush, then hit) and the cover at the end.

/** The rate rolls from 6 to 0 as the line lands. */
const Roll: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const a = at(id) / fps + 0.4;
  const pos = (u: number) => 6 - 6 * prog(u, a, a + 1.1, CAMERA);
  const t = frame / fps;
  return (
    <div style={{position: 'absolute', top: 640, width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'flex-start', gap: 10}}>
      <RollingNumber value={pos(t)} digits={1} size={380} blur={blurFor(speedOf((u) => pos(u) * 380, t, fps), fps)} />
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 190, lineHeight: 1, color: BRAND.accent, marginTop: 20}}>%</div>
    </div>
  );
};

const DemoCover: React.FC = () => (
  <Cover
    photo={{src: 'shared/assets/bursa_exchange_square_2006_ccby.jpg', credit: 'Foto: Wikimedia Commons, CC BY 4.0', focusX: 960, scale: 0.75, top: 0}}
    kicker="Mockup enjin"
    pre="GST ke SST"
    lines={['APA BERUBAH?']}
  />
);
export const engineDemoCoverS = 0.5;

export const cfg: SilentConfig = {
  script: {
    lines: [
      {id: 'g1', dur: 3.5, text: '1 April 2015, GST bermula pada kadar 6%.', hl: ['6%'], viz: 'none'},
      {id: 'g2', dur: 3.2, text: 'Kutipan GST pada 2017, RM44 bilion.', hl: ['RM44 bilion'], viz: 'none'},
      {id: 'g3', dur: 3.8, text: '1 Jun 2018, kadar GST jadi 0%.', hl: ['0%'], viz: 'roll'},
      {id: 'g4', dur: 2.6, text: 'Tiga bulan kadar kosong.', viz: 'none'},
      {id: 'g5', dur: 3.4, text: '1 Sep 2018, SST ganti GST.', hl: ['SST'], viz: 'none'},
      {id: 'g6', dur: 3.0, text: '1 Mac 2024, cukai perkhidmatan naik.', viz: 'none'},
      {id: 'g7', dur: 2.8, text: 'Kadar baru: 8%.', hl: ['8%'], style: 'hook', viz: 'none', reveal: true},
    ],
    chapters: [
      {from: 'g1', label: 'GST'},
      {from: 'g6', label: 'SST'},
    ],
    disclosure: '',
  },
  viz: {roll: Roll},
  cues: [],
  impacts: [],
  ducks: [],
  audioDir: 'najib',
  cover: {component: DemoCover, seconds: engineDemoCoverS, at: 'end'},
  motion: 'grammar',
  timeline: [
    {line: 'g1', label: '1 Apr 2015'},
    {line: 'g3', label: '1 Jun 2018'},
    {line: 'g5', label: '1 Sep 2018'},
  ],
};

export const engineDemoLines = cfg.script.lines;
export const GrammarEngineDemo = makeSilentFilm(cfg);
