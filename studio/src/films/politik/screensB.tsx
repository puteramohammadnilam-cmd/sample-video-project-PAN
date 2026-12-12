import React from 'react';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, prog} from '../../lib/motion';
import {shapeOf} from '../radar/emblems';
import {AMB, Head, INK, INNER, PAD, PHOTOS, Plate, Row, SealChip, Src, Title, Who, inAt, rise} from './kit';

// Screens 5 to 8 of the FOKUS POLITIK room, 14 Nov 2026. Every line is in research/politik_2026-11-14/*.md.

type Body = React.FC<{u: number}>;

// ---------- 5. Hishammuddin, in his own words (royal institution: his statement only, no commentary) ----------
export const Hisham: Body = ({u}) => (
  <>
    <Head n={5} arena="Isu Najib" />
    {/* Sinar Harian's own headline wording, as reported speech: the article body has no direct quote of this sentence */}
    <Title>Hishammuddin: politik ada batasnya, jangan sampai perlekeh institusi diraja.</Title>
    <Who p={PHOTOS.hisham} name="Hishammuddin Hussein" role="Ahli Parlimen Sembrong" top={400} size={200} k={inAt(u, 0.2)} />
    <div style={{position: 'absolute', left: PAD, top: 680, width: INNER, display: 'flex', gap: 20, alignItems: 'center', ...rise(inAt(u, 1.4))}}>
      <SealChip file="emblem_melaka_pd.png" />
      <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 36, lineHeight: 1.22, color: INK, textWrap: 'pretty'}}>Dia berkata demikian selepas turun membantu kempen BN di Merlimau, Melaka.</div>
    </div>
    <Row u={u} a={2.6} top={836}>
      Sinar Harian lapor, dia merujuk polemik isu Najib.
    </Row>
    <Src>Sinar Harian, 13 Nov</Src>
  </>
);

// ---------- 6. Abang Johari on special fares for voters: one flight home on the map ----------
const MAP = {lon0: 99.4, lat1: 7.7, px: INNER / 20.2}; // px per degree; near the equator one scale does for both axes
const at = (lat: number, lon: number): [number, number] => [(lon - MAP.lon0) * MAP.px, (MAP.lat1 - lat) * MAP.px];
const pathOf = (place: string): string =>
  shapeOf(place)
    .map((r) => `M${r.map(([la, lo]) => at(la, lo).map((v) => v.toFixed(1)).join(' ')).join('L')}Z`)
    .join('');
const KL = at(3.14, 101.69);
const KCH = at(1.55, 110.35);
const MID: [number, number] = [(KL[0] + KCH[0]) / 2, Math.min(KL[1], KCH[1]) - 110];
const bez = (k: number): [number, number] => [0, 1].map((i) => (1 - k) ** 2 * KL[i] + 2 * k * (1 - k) * MID[i] + k * k * KCH[i]) as [number, number];

const MapLabel: React.FC<{p: [number, number]; text: string; k: number; dx?: number; dy?: number}> = ({p, text, k, dx = 0, dy = 0}) => (
  <div style={{position: 'absolute', left: p[0] + dx, top: p[1] + dy, fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 1.5, color: INK, background: 'rgba(5,5,5,0.85)', padding: '2px 8px', whiteSpace: 'nowrap', opacity: k}}>{text}</div>
);

export const AbangJo: Body = ({u}) => {
  const fly = prog(u, 0.9, 3.7, CAMERA);
  const [px, py] = bez(fly);
  const [qx, qy] = bez(Math.min(1, fly + 0.01));
  const head = (Math.atan2(qy - py, qx - px) * 180) / Math.PI;
  const trail = Array.from({length: 40}, (_, i) => bez((fly * i) / 39));
  return (
    <>
      <Head n={6} arena="PRN Sarawak" seal="emblem_sarawak_pd.png" />
      <Title size={54}>Abang Johari: diskaun tambang khas untuk pengundi boleh ditafsir sebagai insentif.</Title>
      <div style={{position: 'absolute', left: PAD, top: 396, width: INNER, height: 290, ...rise(inAt(u, 0.1))}}>
        <svg width={INNER} height={290} style={{position: 'absolute', overflow: 'visible'}}>
          <path d={pathOf('Malaysia')} fill="rgba(242,241,236,0.1)" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
          <path d={pathOf('Sarawak')} fill="rgba(255,176,0,0.3)" stroke={AMB} strokeWidth={2.5} strokeLinejoin="round" />
          <polyline points={trail.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ')} fill="none" stroke={AMB} strokeWidth={4} strokeDasharray="10 9" />
          <circle cx={KL[0]} cy={KL[1]} r={8} fill={INK} />
          <circle cx={KCH[0]} cy={KCH[1]} r={8} fill={AMB} />
          {/* the aircraft: a plain top view, nose along the path */}
          <g transform={`translate(${px.toFixed(1)} ${py.toFixed(1)}) rotate(${head.toFixed(1)})`} opacity={fly > 0 ? 1 : 0}>
            <path d="M26 0 L-6 -7 L-16 -22 L-23 -22 L-17 -6 L-26 -5 L-31 -13 L-35 -13 L-32 0 L-35 13 L-31 13 L-26 5 L-17 6 L-23 22 L-16 22 L-6 7 Z" fill={INK} stroke={C.bg} strokeWidth={2} />
          </g>
        </svg>
        <MapLabel p={KL} text="KUALA LUMPUR" k={inAt(u, 0.5)} dx={-10} dy={18} />
        <MapLabel p={KCH} text="KUCHING" k={prog(u, 3.4, 3.8)} dx={-40} dy={26} />
        <div style={{position: 'absolute', right: 0, top: 0, fontFamily: MONO, fontSize: 22, letterSpacing: 1, color: C.mid, textTransform: 'uppercase'}}>Contoh laluan balik mengundi</div>
      </div>
      <Who p={PHOTOS.abangjo} name="Abang Johari Openg" role="Premier Sarawak" top={700} size={140} k={inAt(u, 0.4)} />
      <Row u={u} a={2.0} top={876}>
        Dia kata, Sarawak takkan minta AirBorneo tawarkan tambang khas untuk pengundi.
      </Row>
      <Row u={u} a={3.0} top={1000}>
        Katanya lagi, kena tengok takrif undang-undang.
      </Row>
      <Src>FMT memetik The Borneo Post, 13 Nov</Src>
    </>
  );
};

// ---------- 7. DAP Sarawak's Gen Z candidate, and the three election dates ----------
const DATES: {x: number; date: string; what: string}[] = [
  {x: 116, date: '28 Nov', what: 'Penamaan calon'},
  {x: INNER / 2, date: '8 Dis', what: 'Undi awal'},
  {x: INNER - 90, date: '12 Dis', what: 'Mengundi'},
];

export const Chong: Body = ({u}) => {
  const draw = prog(u, 2.6, 4.0, CAMERA);
  return (
    <>
      <Head n={7} arena="PRN Sarawak" seal="emblem_sarawak_pd.png" />
      <Title>DAP Sarawak harap dapat letak seorang calon Gen Z.</Title>
      <Who p={PHOTOS.chong} name="Chong Chieng Jen" role="Pengerusi DAP Sarawak" top={300} size={170} k={inAt(u, 0.1)} />
      <Row u={u} a={0.9} top={520}>
        Chong kata, calon itu lahir selepas tahun 2000.
      </Row>
      <Row u={u} a={1.7} top={596}>
        Belum ada pengumuman rasmi, sampai calon itu sahkan dia sedia.
      </Row>
      {/* the dates the Election Commission fixed for the Sarawak state election, on one rail */}
      <div style={{position: 'absolute', left: PAD, top: 770, width: INNER, height: 300}}>
        <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 24, letterSpacing: 2, color: AMB, opacity: inAt(u, 2.4)}}>TARIKH PRN SARAWAK (SPR)</div>
        <div style={{position: 'absolute', left: DATES[0].x, top: 86, width: DATES[2].x - DATES[0].x, height: 6, background: C.dim, opacity: inAt(u, 2.4)}}>
          <div style={{width: `${draw * 100}%`, height: '100%', background: INK}} />
        </div>
        {DATES.map((d, i) => {
          const k = inAt(u, 2.6 + i * 0.7);
          const last = i === DATES.length - 1;
          return (
            <div key={d.date} style={{position: 'absolute', left: d.x - 130, top: 68, width: 260, textAlign: 'center', ...rise(k, 10)}}>
              <div style={{width: 40, height: 40, margin: '0 auto', borderRadius: '50%', background: last ? AMB : C.bg, border: `5px solid ${last ? AMB : INK}`}} />
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 52, lineHeight: 1, color: last ? AMB : INK, marginTop: 18}}>{d.date}</div>
              <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 1, color: INK, marginTop: 10, textTransform: 'uppercase'}}>{d.what}</div>
            </div>
          );
        })}
      </div>
      <Src>FMT memetik Dayak Daily, 13 Nov</Src>
    </>
  );
};

// ---------- 8. Zahidi Zainul Abidin: a quiet card, no slam ----------
export const Zahidi: Body = ({u}) => (
  <>
    <Head n={8} arena="Perlis" seal="emblem_perlis_pd.png" />
    <div style={{position: 'absolute', left: PAD, top: 124, width: INNER, height: 400, border: `2px solid ${C.dim}`}}>
      <Plate p={PHOTOS.zahidi} w={INNER - 4} h={396} faceH={250} fy={0.44} dim={0.4} />
      <div style={{position: 'absolute', left: 20, bottom: 14, fontFamily: MONO, fontWeight: 500, fontSize: 30, letterSpacing: 3, color: INK}}>1961 – 2026</div>
    </div>
    <Title top={548} size={50}>Bekas timbalan menteri, Datuk Zahidi Zainul Abidin, meninggal dunia pada usia 65 tahun.</Title>
    <Row u={u} a={1.0} top={790} size={32}>
      Dia meninggal dunia pada petang Jumaat, 13 November.
    </Row>
    <Row u={u} a={1.8} top={880} size={32}>
      Timbalan Menteri Komunikasi dan Multimedia, 2020 hingga 2022.
    </Row>
    <Row u={u} a={2.6} top={972} size={32}>
      Ahli Parlimen Padang Besar, 2013 hingga 2022.
    </Row>
    <Src>Sinar Harian, FMT, 13 Nov</Src>
  </>
);
