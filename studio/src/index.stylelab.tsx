import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {H, W} from './lib/theme';
import {LAB_FPS} from './films/stylelab/Frame';
import {KOLAJ_DUR, Kolaj} from './films/stylelab/Kolaj';
import {ANALISIS_DUR, Analisis} from './films/stylelab/Analisis';
import {PELAN_DUR, Pelan} from './films/stylelab/Pelan';
import {KOMIK_DUR, Komik} from './films/stylelab/Komik';
import {PAPAN_DUR, Papan} from './films/stylelab/Papan';
import {AKHBAR_DUR, Akhbar} from './films/stylelab/Akhbar';
import {MODEL_DUR, Model} from './films/stylelab/Model';

// Style lab, 26 Dis 2026: guest styles on the PAKSI frame. Style tests, not posts.
const LAB = [
  {id: 'LabKolaj', component: Kolaj, dur: KOLAJ_DUR},
  {id: 'LabAnalisis', component: Analisis, dur: ANALISIS_DUR},
  {id: 'LabPelan', component: Pelan, dur: PELAN_DUR},
  {id: 'LabKomik', component: Komik, dur: KOMIK_DUR},
  {id: 'LabPapan', component: Papan, dur: PAPAN_DUR},
  {id: 'LabAkhbar', component: Akhbar, dur: AKHBAR_DUR},
  {id: 'LabModel', component: Model, dur: MODEL_DUR},
];
const Root: React.FC = () => (
  <>
    {LAB.map((c) => (
      <Composition key={c.id} id={c.id} component={c.component} durationInFrames={Math.round(c.dur * LAB_FPS)} fps={LAB_FPS} width={W} height={H} />
    ))}
  </>
);
registerRoot(Root);
