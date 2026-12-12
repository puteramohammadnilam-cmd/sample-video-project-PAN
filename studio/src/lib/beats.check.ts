// Self-check for beat sync in both engines (memory paksi-beat-sync); prints where each beat landed. From studio/:
//   npx esbuild src/lib/beats.check.ts --bundle --platform=node --log-level=error --outfile=/tmp/beats_check.cjs && node /tmp/beats_check.cjs
import NOMIX from '../../public/beats/nomix_slowed.json';
import SAWIT from '../../public/beats/nomix_sawit.json';
import ENGINE from '../../public/beats/nomix_engine.json';
import {BeatMap, fromStart, nearestWithin, warpOf} from './beats';
import {radarWarp} from '../films/radar/Radar';
import {sawitBeats} from '../films/radar/stories_sawit_beats';
import {beatLines, silentTimeline} from '../components/silent/SilentFilm';
import {engineBeatCfg} from '../films/motiontest/EngineBeatDemo';

const ok = (cond: boolean, msg: string) => {
  if (!cond) throw new Error(`FAIL: ${msg}`);
};
const near = (a: number, b: number, eps = 1e-6) => Math.abs(a - b) <= eps;
const onGrid = (grid: number[], t: number) => grid.some((g) => near(g, t));

// warpOf: through the pairs, slope 1 outside, and toStory undoes toVideo
const w0 = warpOf([[0, 0], [2, 2.2], [10, 10]]);
ok(near(w0.toVideo(1), 1.1) && near(w0.toVideo(2), 2.2) && near(w0.toVideo(11), 11), 'warpOf interpolation');
for (let t = -1; t <= 12; t += 0.37) ok(near(w0.toStory(w0.toVideo(t)), t), `warpOf inverse at ${t}`);

// fromStart: the 23.4 s map heard from 22.568 s matches the map made at 22.568 s (same song, same grid within 15 ms)
const moved = fromStart(NOMIX as BeatMap, 22.568);
ok(moved.beats.slice(0, 30).every((b) => Math.abs((nearestWithin(SAWIT.beats, b, 0.3) ?? 99) - b) < 0.015), 'fromStart vs fresh map');

// RADAR: anchors on beats, endpoints fixed, speed within 0.8–1.25, dives still ≥2.4 s
const m = SAWIT as BeatMap;
const dur = sawitBeats.dur ?? 16;
const w = radarWarp(sawitBeats, m, dur);
ok(near(w.toVideo(0), 0) && near(w.toVideo(dur), dur), 'warp keeps 0 and dur');
w.pairs.slice(1, -1).forEach(([st, v]) => ok(onGrid(m.beats, v) && Math.abs(v - st) <= 0.6 + 1e-9, `anchor ${st} → ${v} on a beat`));
w.pairs.slice(1).forEach(([a, x], i) => {
  const r = (x - w.pairs[i][1]) / (a - w.pairs[i][0]);
  ok(r >= 0.8 - 1e-9 && r <= 1.25 + 1e-9, `rate ${r} between ${w.pairs[i][0]} and ${a}`);
});
sawitBeats.cam.slice(1).forEach((b, i) => {
  const a = sawitBeats.cam[i];
  const z = Math.max(a.alt / b.alt, b.alt / a.alt);
  if (z >= 4) ok(w.toVideo(b.t) - w.toVideo(a.t) >= 2.4, `dive ${a.t}–${b.t} still ≥2.4 s`);
});
console.log('RADAR (story s → video s, beat?):');
w.pairs.slice(1, -1).forEach(([st, v]) => console.log(`  ${st.toFixed(3)} → ${v.toFixed(3)}  ${onGrid(m.downbeats, v) ? 'BAR' : 'beat'}${m.drops.some((d) => near(d.t, v)) ? ' + DROP' : ''}`));

// FOKUS/KUPAS: same total, no line shorter than its script by more than 0.25 s, moved starts on beats
const em = ENGINE as BeatMap;
const orig = engineBeatCfg.script.lines;
const lines = beatLines(engineBeatCfg, em, 0);
ok(silentTimeline(lines, 60, 0.5).total === silentTimeline(orig, 60, 0.5).total, 'same total frames');
lines.forEach((l, i) => ok(l.dur >= orig[i].dur - 0.25 - 1e-9, `line ${l.id} keeps reading time (${l.dur} vs ${orig[i].dur})`));
let a0 = 0;
let b0 = 0;
console.log('FOKUS/KUPAS (line: script start → beat start):');
lines.forEach((l, i) => {
  const moved = !near(a0, b0);
  ok(!moved || onGrid(em.beats, a0), `line ${l.id} start ${a0} on a beat`);
  const tag = `${orig[i].reveal ? ' reveal' : ''}${orig[i].move === 'slide' || engineBeatCfg.timeline?.slice(1).some((n) => n.line === l.id) ? ' slide' : ''}`;
  const where = onGrid(em.drops.map((d) => d.t), a0) ? 'DROP' : onGrid(em.downbeats, a0) ? 'BAR' : onGrid(em.beats, a0) ? 'beat' : '-';
  console.log(`  ${l.id}${tag}: ${b0.toFixed(3)} → ${a0.toFixed(3)} ${where}  dur ${orig[i].dur} → ${l.dur.toFixed(3)}`);
  a0 += l.dur;
  b0 += orig[i].dur;
});
console.log('beat sync check: OK');
