import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {Line, Timing, TimelineProvider, buildSlots, lerp, useBeat} from '../../lib/timeline';
import {Caption, Disclosure, Masthead} from '../../components/Chrome';
import {SegmentBlocks} from '../../components/SegmentBlocks';
import {Calendar} from '../../components/Calendar';
import {DocCard} from '../../components/DocCard';
import script from './script.json';
import timing from './timing.json';

const ACCENT = '#C8B400';
const lines = script.lines as Line[];
export const bajetTimeline = (fps: number) => buildSlots(lines, (timing as {lines: Timing}).lines, fps);

// Budget 2026 baseline, RM billion (research/budget_facts.md, MOF documents)
const B = {oe: 338.2, de: 81, invest: 50.8, core: 419.2, rev: 343.1, deficit: 74.6, emol: 109.4, debt: 58.3};
const OE_ROWS = [
  {label: 'Emolumen (gaji dan elaun)', v: 109.4, hi: true},
  {label: 'Khidmat hutang', v: 58.3, hi: true},
  {label: 'Subsidi dan bantuan sosial', v: 49.0, hi: false},
  {label: 'Bayaran persaraan', v: 42.8, hi: false},
  {label: 'Bekalan dan perkhidmatan', v: 40.3, hi: false},
  {label: 'Lain-lain', v: 38.4, hi: false},
];
const DISCLOSURE = 'Video ini dihasilkan dengan bantuan sistem kecerdasan buatan. PAKSI bertanggungjawab atas maklumat yang dipaparkan.';
const fmt = (n: number) => n.toLocaleString('en-US', {maximumFractionDigits: 1});

const Label: React.FC<{x: number; y: number; title: string; value: string; note?: string; color?: string; o?: number}> = ({x, y, title, value, note, color = C.ink, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 460, opacity: o}}>
    <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 28, color}}>{title}</div>
    <div style={{fontFamily: MONO, fontSize: 30, color: C.ink, marginTop: 4}}>{value}</div>
    {note ? <div style={{fontFamily: MONO, fontSize: 18, color: C.mid, marginTop: 4, whiteSpace: 'pre-line'}}>{note}</div> : null}
  </div>
);

/** The single RM1 billion box that opens and closes the film. */
const Box: React.FC = () => {
  const {fps, frame, at, end, p, window} = useBeat();
  const o = Math.max(window(-30, at('k2', 2)), window(at('b4', -0.4), end('b4', 3)));
  if (o <= 0) return null;
  const s = lerp(1, 1.06, (frame % (8 * fps)) / (8 * fps));
  return (
    <AbsoluteFill style={{opacity: o}}>
      <div style={{position: 'absolute', left: W / 2 - 110, top: 700, width: 220, height: 220, border: `2px solid ${C.ink}`, background: `rgba(200,180,0,${0.9 * p(at('k1', 1.2), at('k1', 2))})`, transform: `scale(${s})`}} />
      <div style={{position: 'absolute', left: 0, width: W, top: 960, textAlign: 'center', fontFamily: MONO, fontSize: 26, color: C.ink}}>1 kotak = RM1 bilion</div>
    </AbsoluteFill>
  );
};

const Schedule2027: React.FC = () => {
  const {at, end, p, window} = useBeat();
  const o = window(at('j1', -0.4), end('j3', 0.4));
  if (o <= 0) return null;
  return (
    <Calendar x={113} y={470} year={2026} month={10} title="Oktober 2026" accent={ACCENT} opacity={o}
      marks={[{day: 9, accent: true, note: '9 Okt, 15:30 · Belanjawan 2027 dibentangkan', o: p(at('j1', 0.5), at('j1', 1.3))}]} />
  );
};

const Totals: React.FC = () => {
  const {at, end, p, window} = useBeat();
  const o = window(at('u1', -0.4), end('u6', 0.5));
  if (o <= 0) return null;
  const inv = p(at('u3'), at('u3', 1));
  const drop = p(at('u5'), at('u5', 1));
  const split = p(at('u6'), at('u6', 1));
  return (
    <AbsoluteFill style={{opacity: o}}>
      <div style={{position: 'absolute', left: 110, top: 470, fontFamily: MONO, fontSize: 19, color: C.mid}}>1 kotak = RM1 bilion · Belanjawan 2026</div>
      <SegmentBlocks x={110} bottom={1180} cols={20} cell={17} gap={3} fill={p(at('u1', -0.2), at('u1', 2.2))}
        segments={[
          {count: B.oe, color: split > 0.5 ? C.ink : C.ink},
          {count: B.de, color: split > 0.5 ? C.mid : C.ink},
          {count: drop > 0.5 ? 0 : B.invest, color: inv > 0.5 ? ACCENT : C.ink, hollow: inv > 0.5},
        ]}
        opacity={1}
      />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - drop}} />
      <Label x={560} y={560} title="Angka ucapan" value="RM470 bilion" note="Ucapan Belanjawan 2026" o={1 - drop} />
      <Label x={560} y={760} title="Pelaburan" value={`RM${fmt(B.invest)} bilion`} note={'tidak diundi\noleh Ahli Parlimen'} color={ACCENT} o={inv * (1 - drop)} />
      <Label x={560} y={560} title="Kerajaan persekutuan" value={`RM${fmt(B.core)} bilion`} note="Tinjauan Fiskal 2026" o={drop} />
      <Label x={560} y={760} title="Mengurus" value={`RM${fmt(B.oe)} bilion`} o={split} />
      <Label x={560} y={900} title="Pembangunan" value={`RM${fmt(B.de)} bilion`} color={C.mid} o={split} />
    </AbsoluteFill>
  );
};

const Operating: React.FC = () => {
  const {at, end, p, window} = useBeat();
  const o = window(at('m1', -0.4), end('m4', 0.5));
  if (o <= 0) return null;
  const hi = p(at('m2'), at('m2', 1));
  const share = p(at('m3'), at('m3', 0.8));
  let y = 460;
  return (
    <AbsoluteFill style={{opacity: o}}>
      <div style={{position: 'absolute', left: 90, top: 420, fontFamily: MONO, fontSize: 19, color: C.mid}}>Perbelanjaan mengurus 2026 · RM338.2 bilion · 1 kotak = RM1 bilion</div>
      {OE_ROWS.map((r) => {
        const rows = Math.ceil(r.v / 60);
        const top = y;
        y += rows * 11 + 66;
        const color = r.hi && hi > 0.5 ? ACCENT : C.ink;
        const dim = r.hi ? 1 : 1 - 0.55 * hi;
        return (
          <div key={r.label} style={{position: 'absolute', inset: 0, opacity: dim}}>
            <div style={{position: 'absolute', left: 90, top, fontFamily: SANS, fontWeight: 600, fontSize: 24, color: C.ink}}>{r.label}</div>
            <div style={{position: 'absolute', right: 90, top, fontFamily: MONO, fontSize: 24, color}}>{`RM${fmt(r.v)}b`}</div>
            <SegmentBlocks x={90} bottom={top + 40 + rows * 11} cols={60} cell={9} gap={2} fill={p(at('m1', -0.2), at('m1', 1.6))} segments={[{count: r.v, color}]} />
          </div>
        );
      })}
      <div style={{position: 'absolute', right: 90, top: y + 6, textAlign: 'right', opacity: share}}>
        <div style={{fontFamily: MONO, fontSize: 84, color: ACCENT, letterSpacing: -2}}>49.6%</div>
        <div style={{fontFamily: MONO, fontSize: 18, color: C.mid}}>emolumen + khidmat hutang · kiraan Paksi</div>
      </div>
    </AbsoluteFill>
  );
};

const Deficit: React.FC = () => {
  const {at, end, p, window} = useBeat();
  const o = window(at('d1', -0.4), end('d3', 0.5));
  if (o <= 0) return null;
  const gap = p(at('d2'), at('d2', 1.2));
  return (
    <AbsoluteFill style={{opacity: o}}>
      <div style={{position: 'absolute', left: 110, top: 470, fontFamily: MONO, fontSize: 19, color: C.mid}}>1 kotak = RM1 bilion · 2026</div>
      <SegmentBlocks x={110} bottom={1180} cols={20} cell={17} gap={3} fill={p(at('d1'), at('d1', 1.8)) * (1 - gap * 0) } segments={[{count: B.rev, color: C.ink}, {count: gap > 0 ? B.deficit : 0, color: ACCENT, hollow: true}]} />
      <Label x={560} y={760} title="Hasil" value={`RM${fmt(B.rev)} bilion`} note="anggaran 2026" />
      <Label x={560} y={560} title="Defisit, dipinjam" value={`RM${fmt(B.deficit)} bilion`} note={'3.5% daripada KDNK\nsasaran 2026'} color={ACCENT} o={gap} />
    </AbsoluteFill>
  );
};

const Process: React.FC = () => {
  const {at, end, p, window} = useBeat();
  const card = window(at('p1', -0.4), end('p1', 0.3));
  const oct = window(at('p2', -0.3), end('p2', 0.3));
  const nov = window(at('p3', -0.3), end('p4', 0.5));
  return (
    <>
      {card > 0 ? (
        <DocCard x={80} y={560} width={W - 160} mono accent={ACCENT} opacity={card}
          quote={'Belanjawan 2026\nDewan Rakyat lulus: 1.12.2025\nDewan Negara lulus: 15.12.2025\nAkta Perbekalan 2026 diwartakan: 31.12.2025'}
          attribution="Bernama · MOF" />
      ) : null}
      {oct > 0 ? (
        <Calendar x={113} y={470} year={2026} month={10} title="Oktober 2026" accent={ACCENT} opacity={oct}
          range={{from: 12, to: 22, o: p(at('p2', 0.5), at('p2', 1.5))}}
          marks={[{day: 12, note: '12 hingga 22 Okt · peringkat dasar', o: p(at('p2', 0.5), at('p2', 1.2))}]} />
      ) : null}
      {nov > 0 ? (
        <Calendar x={113} y={470} year={2026} month={11} title="November 2026" accent={ACCENT} opacity={nov}
          range={{from: 2, to: 26, o: p(at('p3', 0.5), at('p3', 1.5))}}
          marks={[
            {day: 2, note: '2 hingga 26 Nov · peringkat jawatankuasa', o: p(at('p3', 0.5), at('p3', 1.2))},
            {day: 0, accent: true, note: 'undian akhir · tarikh belum diumumkan', o: p(at('p4'), at('p4', 0.8))},
          ]} />
      ) : null}
    </>
  );
};

const After: React.FC = () => {
  const {at, end, p, window} = useBeat();
  const c1 = window(at('b1', -0.3), end('b1', 0.3));
  const c2 = window(at('b2', -0.3), end('b2', 0.3));
  const cmp = window(at('b3', -0.3), end('b3', 0.4));
  return (
    <>
      {c1 > 0 ? <DocCard x={80} y={600} width={W - 160} accent={ACCENT} opacity={c1} quote="Belanjawan 2027 berkemungkinan belanjawan terakhir sebelum PRU16." highlight="belanjawan terakhir" mark={p(at('b1', 1.5), at('b1', 2.5))} attribution="Rafizi Ramli, Parti Bersama Malaysia · Utusan, 5.10.2026 · parafrasa" /> : null}
      {c2 > 0 ? <DocCard x={80} y={600} width={W - 160} mono accent={ACCENT} opacity={c2} quote={'Parlimen ke-15\ntamat dengan sendirinya: 19.12.2027'} attribution="The Star, 6.10.2026" /> : null}
      {cmp > 0 ? (
        <AbsoluteFill style={{opacity: cmp}}>
          <div style={{position: 'absolute', left: 110, top: 470, fontFamily: MONO, fontSize: 19, color: C.mid}}>Perbelanjaan kerajaan persekutuan · 1 kotak = RM1 bilion</div>
          <SegmentBlocks x={110} bottom={1180} cols={20} cell={17} gap={3} fill={1} segments={[{count: B.core, color: C.ink}]} />
          <Label x={560} y={560} title="2026" value="RM419.2 bilion" note="Tinjauan Fiskal 2026" />
          <div style={{position: 'absolute', left: 560, top: 760, width: 400, height: 300, border: `1px dashed ${C.dim}`, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, color: ACCENT}}>2027 · 9.10.2026, 15:30</div>
        </AbsoluteFill>
      ) : null}
    </>
  );
};

const Scene: React.FC = () => {
  const {slots} = useBeat();
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <Box />
      <Schedule2027 />
      <Totals />
      <Operating />
      <Deficit />
      <Process />
      <After />
      <Masthead />
      <div style={{position: 'absolute', top: 250, right: 64, fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 3, color: C.dim}}>PAKSI</div>
      <Caption />
      <Disclosure text={DISCLOSURE} />
      {slots.map((s) => (
        <Sequence key={s.id} from={s.start} durationInFrames={s.end - s.start + 30} layout="none">
          <Audio src={staticFile(`bajet2027/vo/${s.id}.mp3`)} />
        </Sequence>
      ))}
      <Audio src={staticFile('bajet2027/music.wav')} volume={0.12} />
    </AbsoluteFill>
  );
};

export const BajetFilm: React.FC<{fps: number}> = ({fps}) => (
  <TimelineProvider slots={bajetTimeline(fps).slots}>
    <Scene />
  </TimelineProvider>
);
