import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {Line, Timing, TimelineProvider, buildSlots, useBeat} from '../../lib/timeline';
import {Caption, Disclosure, Masthead} from '../../components/Chrome';
import {SegmentBlocks} from '../../components/SegmentBlocks';
import {Calendar} from '../../components/Calendar';
import script from './script.json';
import data from './data.json';
import timingJson from './timing.json';

const ACCENT = '#D6C341';
type Key = keyof typeof data.y2026;
const v26 = data.y2026;
const v27 = data.y2027 as Record<Key, number | null>;
const has27 = (k: Key) => v27[k] !== null;
const fmt = (n: number | null) => (n === null ? '—' : n.toLocaleString('en-US', {maximumFractionDigits: 1}));

// Captions show "—" for numbers not yet published; the TTS tool refuses to voice those lines.
const lines: Line[] = (script.lines as Line[]).map((l) => ({...l, text: l.text.replace(/\{\{(\w+)\}\}/g, (_, k: Key) => fmt(v27[k]))}));

// Voiced timing when available, otherwise a reading-speed estimate so the template can be previewed.
const voiced = (timingJson as {lines: Timing}).lines;
const timing: Timing = Object.fromEntries(lines.map((l) => [l.id, voiced[l.id] ?? Math.max(2.2, l.text.split(/\s+/).length / 2.2)]));
export const budgetTimeline = (fps: number) => buildSlots(lines, timing, fps);
const isVoiced = lines.every((l) => voiced[l.id] !== undefined);

const DISCLOSURE = 'Video ini dihasilkan dengan bantuan sistem kecerdasan buatan. PAKSI bertanggungjawab atas maklumat yang dipaparkan.';

const Totals: React.FC = () => {
  const {at, end, p, window} = useBeat();
  const o = window(-30, end('b5', 0.5));
  if (o <= 0) return null;
  const split = p(at('b4'), at('b4', 1.2));
  const show27 = p(at('b5', 2), at('b5', 3.2));
  const label = (x: number, title: string, value: string, note: string, op: number, color: string = C.ink) => (
    <div style={{position: 'absolute', left: x, top: 1215, width: 400, opacity: op}}>
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, color}}>{title}</div>
      <div style={{fontFamily: MONO, fontSize: 30, color: C.ink, marginTop: 4}}>{value}</div>
      <div style={{fontFamily: MONO, fontSize: 18, color: C.mid, marginTop: 4, whiteSpace: 'pre-line'}}>{note}</div>
    </div>
  );
  return (
    <AbsoluteFill style={{opacity: o}}>
      <div style={{position: 'absolute', left: 110, top: 470, fontFamily: MONO, fontSize: 19, color: C.mid}}>1 kotak = RM1 bilion</div>
      <SegmentBlocks
        x={110}
        bottom={1190}
        cols={17}
        cell={15}
        gap={3}
        fill={p(at('b3', -0.4), at('b3', 2.2))}
        segments={[
          {count: v26.CORE, color: C.ink},
          {count: v26.NONFED, color: split > 0.5 ? ACCENT : C.ink, hollow: split > 0.5},
        ]}
      />
      {label(110, '2026', `RM${fmt(v26.HEADLINE)}b`, split > 0.5 ? `kerajaan RM${v26.CORE}b\npelaburan lain RM${v26.NONFED}b` : 'angka utama ucapan', 1)}
      <SegmentBlocks
        x={590}
        bottom={1190}
        cols={17}
        cell={15}
        gap={3}
        opacity={show27}
        fill={has27('CORE') ? 1 : 0}
        placeholder={has27('CORE') ? 0 : 0}
        segments={has27('CORE') ? [{count: v27.CORE as number, color: C.ink}, {count: (v27.NONFED ?? 0) as number, color: ACCENT, hollow: true}] : []}
      />
      {!has27('CORE') ? (
        <div style={{position: 'absolute', left: 590, top: 860, width: 300, height: 330, border: `1px dashed ${C.dim}`, borderRadius: 6, opacity: show27, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 22, color: C.mid}}>
          9.10.2026, 15:30
        </div>
      ) : null}
      {label(590, '2027', has27('HEADLINE') ? `RM${fmt(v27.HEADLINE)}b` : '—', has27('CORE') ? `kerajaan RM${fmt(v27.CORE)}b` : 'belum dibentang', show27, ACCENT)}
    </AbsoluteFill>
  );
};

const Spending: React.FC = () => {
  const {at, end, p, window} = useBeat();
  const o = window(at('b6', -0.5), end('b9', 0.5));
  if (o <= 0) return null;
  const year = has27('OE') ? v27 : v26;
  const rows: {label: string; key: Key; at: string}[] = [
    {label: 'Gaji dan elaun', key: 'EMOL', at: 'b7'},
    {label: 'Faedah hutang', key: 'DSC', at: 'b8'},
    {label: 'Subsidi dan bantuan', key: 'SUBS', at: 'b6'},
    {label: 'Pencen dan persaraan', key: 'RETIRE', at: 'b6'},
    {label: 'Bekalan dan perkhidmatan', key: 'SUPPLIES', at: 'b6'},
    {label: 'Pembangunan', key: 'DE', at: 'b9'},
  ];
  let y = 470;
  return (
    <AbsoluteFill style={{opacity: o}}>
      <div style={{position: 'absolute', left: 90, top: 430, fontFamily: MONO, fontSize: 19, color: C.mid}}>{`1 kotak = RM1 bilion · ${has27('OE') ? 'Belanjawan 2027' : 'Belanjawan 2026, rujukan'}`}</div>
      {rows.map((r) => {
        const val = (year[r.key] ?? v26[r.key]) as number;
        const rowsNeeded = Math.ceil(val / 60);
        const top = y;
        y += rowsNeeded * 11 + 70;
        const hi = r.key === 'DSC' || r.key === 'DE' ? ACCENT : C.ink;
        return (
          <div key={r.key} style={{position: 'absolute', inset: 0, opacity: 0.35 + 0.65 * p(at(r.at), at(r.at, 0.6))}}>
            <div style={{position: 'absolute', left: 90, top, fontFamily: SANS, fontWeight: 600, fontSize: 24, color: C.ink}}>{r.label}</div>
            <div style={{position: 'absolute', right: 90, top, fontFamily: MONO, fontSize: 24, color: hi}}>{`RM${fmt(val)}b`}</div>
            <SegmentBlocks x={90} bottom={top + 40 + rowsNeeded * 11} cols={60} cell={9} gap={2} fill={p(at(r.at, -0.3), at(r.at, 1.2))} segments={[{count: val, color: hi}]} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const Deficit: React.FC = () => {
  const {at, end, p, window} = useBeat();
  const o = window(at('b10', -0.5), end('b11', 0.5));
  if (o <= 0) return null;
  const year = has27('REV') ? v27 : v26;
  const rev = (year.REV ?? v26.REV) as number;
  // Official deficit (uses net development spending), not spending minus revenue.
  const gap = (year.DEF_RM ?? v26.DEF_RM) as number;
  return (
    <AbsoluteFill style={{opacity: o}}>
      <div style={{position: 'absolute', left: 110, top: 470, fontFamily: MONO, fontSize: 19, color: C.mid}}>{`1 kotak = RM1 bilion · ${has27('REV') ? '2027' : '2026, rujukan'}`}</div>
      <SegmentBlocks x={110} bottom={1190} cols={17} cell={15} gap={3} fill={p(at('b10'), at('b10', 1.6))} segments={[{count: rev, color: C.ink}, {count: gap, color: ACCENT, hollow: true}]} />
      <div style={{position: 'absolute', left: 450, top: 900, width: 520}}>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, color: C.ink}}>hasil</div>
        <div style={{fontFamily: MONO, fontSize: 30, color: C.ink}}>{`RM${fmt(rev)}b`}</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, color: ACCENT, marginTop: 26}}>defisit, dipinjam</div>
        <div style={{fontFamily: MONO, fontSize: 30, color: ACCENT}}>{`RM${fmt(Math.round(gap * 10) / 10)}b`}</div>
        <div style={{fontFamily: MONO, fontSize: 18, color: C.mid, marginTop: 10, opacity: p(at('b11'), at('b11', 0.8))}}>{`defisit ${fmt(year.DEF_PCT ?? v26.DEF_PCT)}% KDNK`}</div>
      </div>
    </AbsoluteFill>
  );
};

const Schedule: React.FC = () => {
  const {at, end, p, window} = useBeat();
  const oct = window(at('b12', -0.5), end('b12', 0.3));
  const nov = window(at('b13', -0.3), end('b15', 0.8));
  return (
    <>
      {oct > 0 ? (
        <Calendar x={113} y={470} year={2026} month={10} title="Oktober 2026" accent={ACCENT} opacity={oct}
          range={{from: 12, to: 29, o: p(at('b12'), at('b12', 1))}}
          marks={[
            {day: 9, accent: true, note: '9 Okt · bacaan kedua, ucapan belanjawan', o: 1},
            {day: 12, note: '12 hingga 22 Okt · bahas peringkat dasar', o: p(at('b12'), at('b12', 0.6))},
            {day: 26, note: '26 hingga 29 Okt · menteri menggulung', o: p(at('b12', 2), at('b12', 2.6))},
          ]} />
      ) : null}
      {nov > 0 ? (
        <Calendar x={113} y={470} year={2026} month={11} title="November 2026" accent={ACCENT} opacity={nov}
          range={{from: 2, to: 26, o: p(at('b13'), at('b13', 1))}}
          marks={[
            {day: 2, note: '2 hingga 26 Nov · peringkat jawatankuasa', o: p(at('b13'), at('b13', 0.6))},
            {day: 0, accent: true, note: 'undian akhir · tarikh belum diumumkan', o: p(at('b14'), at('b14', 0.6))},
          ]} />
      ) : null}
    </>
  );
};

const Scene: React.FC = () => {
  const {slots} = useBeat();
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <Totals />
      <Spending />
      <Deficit />
      <Schedule />
      <Masthead />
      <div style={{position: 'absolute', top: 250, right: 64, fontFamily: MONO, fontWeight: 500, fontSize: 22, letterSpacing: 3, color: C.dim}}>PAKSI</div>
      {!isVoiced ? <div style={{position: 'absolute', top: 120, left: 64, fontFamily: MONO, fontSize: 22, color: ACCENT}}>TEMPLAT · BELUM DIISI · JANGAN TERBIT</div> : null}
      <Caption />
      <Disclosure text={DISCLOSURE} />
      {isVoiced
        ? slots.map((s) => (
            <Sequence key={s.id} from={s.start} durationInFrames={s.end - s.start + 30} layout="none">
              <Audio src={staticFile(`budget/vo/${s.id}.mp3`)} />
            </Sequence>
          ))
        : null}
    </AbsoluteFill>
  );
};

export const BudgetFilm: React.FC<{fps: number}> = ({fps}) => (
  <TimelineProvider slots={budgetTimeline(fps).slots}>
    <Scene />
  </TimelineProvider>
);
