import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {Line, Timing, TimelineProvider, buildSlots, lerp, useBeat} from '../../lib/timeline';
import {Caption, Disclosure, Masthead} from '../../components/Chrome';
import {Microscope} from '../../components/Microscope';
import {ApiChart} from '../../components/ApiChart';
import {LineChart} from '../../components/LineChart';
import {GeoData, MapView} from '../../components/MapView';
import {UnitBlocks} from '../../components/UnitBlocks';
import {DocCard} from '../../components/DocCard';
import {Calendar} from '../../components/Calendar';
import script from './script.json';
import timing from './timing.json';
import geoJson from '../../../public/haze/geo.json';
import johor72 from '../../../public/haze/johor72.json';

const ACCENT = '#E8A33D';
const geo = geoJson as unknown as GeoData;
const lines = script.lines as Line[];

export const hazeTimeline = (fps: number) => buildSlots(lines, (timing as {lines: Timing}).lines, fps);

// Chart window: 5 Oct 17:00 to 8 Oct 17:00 (hourly). Index helpers keep annotations tied to real hours.
const START = 24;
const times = johor72.times.slice(START);
const ser = (name: keyof typeof johor72.series) => johor72.series[name].slice(START);
const idx = (iso: string) => times.indexOf(iso);

const DISCLOSURE = 'Video ini dihasilkan dengan bantuan sistem kecerdasan buatan. PAKSI bertanggungjawab atas maklumat yang dipaparkan.';

const ParticleLayer: React.FC = () => {
  const {frame, fps, at, end, p, window} = useBeat();
  const outro = p(at('n4', -0.6), at('n4'));
  const back = p(at('n4'), end('n4', 1.2));
  const o = Math.max(window(-30, end('z5', 0.6)), outro);
  if (o <= 0) return null;
  const zoomOut = p(at('z3'), end('z3', 0.4));
  const logZ = lerp(Math.log(170), Math.log(9.5), zoomOut);
  const intro = lerp(Math.log(185), Math.log(170), p(0, at('z2')));
  const z = frame < at('n4', -0.6) ? Math.exp(zoomOut > 0 ? logZ : intro) : Math.exp(lerp(Math.log(9.5), Math.log(185), back));
  const swarm = frame < at('n4', -0.6) ? p(at('z5'), end('z5')) : 1 - p(at('n4'), at('n4', 1.5));
  return (
    <AbsoluteFill style={{opacity: o}}>
      <Microscope
        pxPerUm={z}
        cy={800}
        spin={frame / fps / 6}
        hairUm={70}
        particleUm={2.5}
        labels={p(at('z2'), at('z2', 0.8))}
        swarm={swarm}
        accent={ACCENT}
        hairLabel="rambut · purata 70 µm"
        particleLabel="PM2.5 · 2.5 µm"
      />
    </AbsoluteFill>
  );
};

const IndexLayer: React.FC = () => {
  const {at, end, p, window} = useBeat();
  const o = window(at('i1', -0.5), end('i5', 0.5));
  if (o <= 0) return null;
  return (
    <ApiChart
      top={520}
      height={720}
      max={300}
      bands={[
        {from: 0, to: 50, label: 'Baik'},
        {from: 51, to: 100, label: 'Sederhana'},
        {from: 101, to: 200, label: 'Tidak sihat'},
        {from: 201, to: 300, label: 'Sangat tidak sihat'},
      ]}
      stations={[
        {name: 'Segamat', value: 191, time: '17:00'},
        {name: 'Seremban', value: 188, time: '17:00'},
        {name: 'Nilai', value: 184, time: '17:00'},
        {name: 'Kluang', value: 181, time: '17:00'},
        {name: 'Rompin', value: 178, time: '17:00'},
        {name: 'Johan Setia', value: 178, time: '17:00'},
      ]}
      grow={p(at('i4'), at('i4', 1.6))}
      focus={p(at('i5'), at('i5', 0.8))}
      threshold={{value: 200, label: '200', o: p(at('i3', 1.5), at('i3', 2.3))}}
      accent={ACCENT}
      opacity={o}
    />
  );
};

const RuleLayer: React.FC = () => {
  const {at, end, p, window} = useBeat();
  const o = window(at('p1', -0.5), end('d5', 0.5));
  if (o <= 0) return null;
  const card = window(at('p1'), at('p3', 0.2));
  const others = p(at('d3'), at('d3', 0.8));
  const bp = ser('Batu Pahat');
  const sg = ser('Segamat');
  return (
    <AbsoluteFill style={{opacity: o}}>
      <LineChart
        top={600}
        height={600}
        times={times}
        min={140}
        max={220}
        reveal={p(at('p3'), at('p3', 3.2)) * 0.62 + p(at('d1'), at('d1', 3)) * 0.38}
        series={[
          ...(['Kluang', 'Larkin', 'Pasir Gudang', 'Tangkak', 'Kota Tinggi', 'Pengerang'] as const).map((n) => ({name: n, values: ser(n), color: C.dim, width: 1.5, o: p(at('p3'), at('p3', 1)) * (1 - 0.4 * others)})),
          {name: 'Segamat', values: sg, color: C.ink, width: 2.5, o: p(at('p3'), at('p3', 1)), label: others > 0.5},
          {name: 'Batu Pahat', values: bp, color: ACCENT, width: 3.5, o: p(at('p3'), at('p3', 1)), label: true},
        ]}
        threshold={{v: 200, text: 'syarat Johor, 7 Sep · lebih 200', o: p(at('p2', 0.4), at('p2', 1.2))}}
        band={{from: 150, to: 180, text: 'nasihat Agong, 8 Okt · 150 hingga 180, berpanjangan', o: p(at('d4', 0.5), at('d4', 1.5)), color: ACCENT}}
        notes={[
          {i: idx('2026-10-06T22:00:00'), v: 211, text: '211 · 6 Okt, 22:00', o: p(at('p3', 2.5), at('p3', 3.3)), color: ACCENT},
          {i: idx('2026-10-06T20:00:00'), v: 203, text: 'Daerah Batu Pahat\n335 institusi ditutup', o: p(at('p4'), at('p4', 0.8)), side: 'left', color: ACCENT, dy: 150},
          {i: idx('2026-10-07T17:00:00'), v: 179, text: '179 · tertinggi\ndi Johor, 7 Okt 17:00', o: p(at('d3'), at('d3', 0.8)), side: 'left', dy: 90},
        ]}
        vlines={[{i: idx('2026-10-07T19:00:00'), text: '7 Okt, malam · titah\nsemua sekolah Johor', o: p(at('d1'), at('d1', 0.8))}]}
        opacity={1 - 0.88 * window(at('d2', -0.2), end('d2', 0.3), 0.4)}
      />
      <DocCard
        x={80}
        y={420}
        width={W - 160}
        quote="Sekiranya bacaan melebihi 200, sesi persekolahan akan ditutup."
        highlight="melebihi 200"
        mark={p(at('p2', 0.3), at('p2', 1.3))}
        attribution="Dr Muhammad Naqib Md Ghazali · Bernama, 7.09.2026"
        accent={ACCENT}
        opacity={card}
      />
      <BigFigures o={window(at('d2', -0.2), end('d2', 0.3), 0.4)} />
    </AbsoluteFill>
  );
};

const BigFigures: React.FC<{o: number}> = ({o}) => {
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 90, top: 700, opacity: o}}>
      <div style={{fontFamily: MONO, fontSize: 110, color: C.ink, letterSpacing: -2}}>1,198</div>
      <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 32, color: C.mid, marginTop: -4}}>sekolah KPM</div>
      <div style={{fontFamily: MONO, fontSize: 110, color: C.ink, letterSpacing: -2, marginTop: 40}}>617,258</div>
      <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 32, color: C.mid, marginTop: -4}}>murid</div>
      <div style={{fontFamily: MONO, fontSize: 18, color: C.mid, marginTop: 26}}>angka exco negeri Johor · tiada angka KPM diterbitkan</div>
    </div>
  );
};

const SmokeLayer: React.FC = () => {
  const {frame, at, end, p, window} = useBeat();
  const o = window(at('h1', -0.6), end('h8', 0.8));
  if (o <= 0) return null;
  const blocksO = window(at('h3', -0.2), end('h5', 0.2), 0.5);
  const sumatra = p(at('h6'), at('h6', 2.2));
  const view = {
    x: lerp(lerp(390, 560, p(at('h1', 0.3), end('h1'))), 340, sumatra),
    y: lerp(lerp(249, 330, p(at('h1', 0.3), end('h1'))), 380, sumatra),
    s: Math.exp(lerp(lerp(Math.log(3.2), Math.log(1.0), p(at('h1', 0.3), end('h1'))), Math.log(1.75), sumatra)),
  };
  const firesIn = p(at('h1', 1), end('h1', 0.5));
  const highOnly = p(at('h8'), at('h8', 1.2));
  const count = Math.round(interpolate(frame, [at('h7'), at('h7', 1.4), at('h8'), at('h8', 1.2)], [0, 3172, 3172, 129], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const counterO = window(at('h7', -0.2), end('h8', 0.6), 0.4);
  return (
    <AbsoluteFill style={{opacity: o}}>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - 0.8 * blocksO}}>
        <MapView
          geo={geo}
          view={view}
          top={470}
          height={700}
          outline={1}
          johor={1 - 0.6 * sumatra}
          fires={{h: firesIn, n: firesIn * (1 - highOnly), l: firesIn * (1 - highOnly)}}
          accent={ACCENT}
          pins={[{lon: 102.82, lat: 2.51, label: 'Segamat', o: 1 - p(at('h1', 0.3), at('h1', 1.2))}]}
        />
      </div>
      <div style={{opacity: blocksO}}>
        <div style={{position: 'absolute', left: 90, top: 470, fontFamily: MONO, fontSize: 19, color: C.mid}}>1 kotak = 1 titik panas · Sumatera</div>
        <UnitBlocks count={203} fill={p(at('h3'), at('h3', 1.2))} cols={110} cell={6} gap={2} color={ACCENT} x={90} y={560} title="ASMC" value="203" note="NOAA-20 · keyakinan tinggi · siang · 7 Okt" />
        <UnitBlocks count={4845} fill={p(at('h4'), at('h4', 2.4))} cols={110} cell={6} gap={2} color={C.ink} x={90} y={1150} title="BMKG Pekanbaru" value="4,845" note="NOAA20, S-NPP, Terra, Aqua · siang dan malam" opacity={p(at('h4', -0.3), at('h4', 0.3))} />
      </div>
      {counterO > 0 ? (
        <div style={{position: 'absolute', right: 80, top: 1215, textAlign: 'right', opacity: counterO}}>
          <div style={{fontFamily: MONO, fontSize: 18, color: C.mid}}>{highOnly > 0.5 ? 'Sumatera · keyakinan tinggi sahaja' : 'Sumatera · semua pengesanan'}</div>
          <div style={{fontFamily: MONO, fontSize: 84, color: ACCENT, letterSpacing: -2}}>{count.toLocaleString('en-US')}</div>
        </div>
      ) : null}
      <div style={{position: 'absolute', left: 90, top: 1180, fontFamily: MONO, fontSize: 17, color: C.mid, opacity: (1 - blocksO) * firesIn}}>
        NASA FIRMS · VIIRS NOAA-20 · 7 Okt 13:08 hingga 8 Okt 14:31
      </div>
    </AbsoluteFill>
  );
};

const LawLayer: React.FC = () => {
  const {at, end, p, window} = useBeat();
  const o = window(at('g3', -0.5), end('g5', 0.5));
  if (o <= 0) return null;
  const card = (from: string, to: string) => window(at(from, -0.2), end(to, 0.1), 0.5);
  return (
    <AbsoluteFill style={{opacity: o}}>
      <DocCard x={80} y={560} width={W - 160} mono quote={'Rang Undang-Undang Jerebu Rentas Sempadan, Malaysia\ndigugurkan: November 2023\nstatus 26.09.2026: kementerian mengkaji akta Singapura\nrang undang-undang: tiada'} highlight="tiada" mark={p(at('g3', 2), at('g3', 3))} attribution="FMT, 6.11.2023 · The Star, 26.09.2026" accent={ACCENT} opacity={card('g3', 'g3')} />
      <DocCard x={80} y={560} width={W - 160} quote="“The matter of the haze is at an alarming level and I've personally contacted President Prabowo, and he has agreed to take the necessary steps.”" highlight="he has agreed to take the necessary steps" mark={p(at('g4', 1), at('g4', 2.4))} attribution="Anwar Ibrahim · Malay Mail, 8.10.2026" accent={ACCENT} opacity={card('g4', 'g4')} />
      <div style={{position: 'absolute', left: 80, top: 560, width: W - 160, height: 260, borderRadius: 14, border: `1px dashed ${C.dim}`, opacity: card('g5', 'g5')}}>
        <div style={{position: 'absolute', left: 34, top: 30, fontFamily: MONO, fontSize: 22, color: C.mid}}>kenyataan kerajaan Indonesia</div>
        <div style={{position: 'absolute', left: 34, top: 74, fontFamily: MONO, fontSize: 22, color: C.mid}}>episod Oktober 2026</div>
        <div style={{position: 'absolute', left: 34, bottom: 30, fontFamily: MONO, fontSize: 26, color: C.ink}}>tiada ditemui · 8.10.2026, 17:30</div>
      </div>
    </AbsoluteFill>
  );
};

const NextLayer: React.FC = () => {
  const {at, end, p, window} = useBeat();
  const o = window(at('n1', -0.5), end('n3', 0.6));
  if (o <= 0) return null;
  return (
    <Calendar
      x={113}
      y={480}
      year={2026}
      month={10}
      title="Oktober 2026"
      accent={ACCENT}
      opacity={o}
      range={{from: 9, to: 31, o: p(at('n1', 1), at('n1', 2.5))}}
      marks={[
        {day: 8, note: '8 dan 9 Okt · semua sekolah Johor ditutup', o: p(at('n1'), at('n1', 0.6))},
        {day: 9, accent: true, note: '9 Okt hingga hujung bulan · peralihan monsun', o: p(at('n1', 0.4), at('n1', 1.2))},
        {day: 12, note: '12 Okt, Isnin · keputusan belum diumum', o: p(at('n3'), at('n3', 0.8))},
      ]}
    />
  );
};

const Brand: React.FC = () => (
  <div style={{position: 'absolute', top: 250, right: 64, fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 3, color: C.dim}}>PAKSI</div>
);

const Scene: React.FC = () => {
  const {slots} = useBeat();
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <ParticleLayer />
      <IndexLayer />
      <RuleLayer />
      <SmokeLayer />
      <LawLayer />
      <NextLayer />
      <Masthead />
      <Brand />
      <Caption />
      <Disclosure text={DISCLOSURE} />
      {slots.map((s) => (
        <Sequence key={s.id} from={s.start} durationInFrames={s.end - s.start + 30} layout="none">
          <Audio src={staticFile(`haze/vo/${s.id}.mp3`)} />
        </Sequence>
      ))}
      <Audio src={staticFile('haze/music.wav')} volume={0.13} />
    </AbsoluteFill>
  );
};

export const HazeFilm: React.FC<{fps: number}> = ({fps}) => {
  const {slots} = hazeTimeline(fps);
  return (
    <TimelineProvider slots={slots}>
      <Scene />
    </TimelineProvider>
  );
};
