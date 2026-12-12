// Self-check for the closing summary rule (run: tools/check_moverule.sh). A 3-beat summary (map, log, known with the question)
// on the state-dive story (relief ground) must pass; overlapping beats, a too-short beat, a missing question, a map place out of
// frame, bad item counts and a story with neither card nor summary must each be flagged.
import assert from 'node:assert/strict';
import {Story, summaryRule} from './Radar';
import {camAt} from './globe';
import {CAMERA} from '../../lib/motion';
import {minSOf} from './summary/fxSummary';
import type {Summary, SummaryBeat} from './summary/types';
import {stateDive} from './stories_state_dive';

const dur = stateDive.dur!;
const ASK = 'Siapa patut pantau laluan pendaki?';
const START = dur - 16;
const at = (t: number) => camAt(stateDive.cam, t, CAMERA); // the camera target at t, so places sit around the frame's centre
const c = at(START);
type Of<K> = Extract<SummaryBeat, {kind: K}>;
const map: Of<'map'> = {
  kind: 'map', from: 0, to: 0, time: '1 NOV, 09:14',
  places: [
    {lat: c.lat, lon: c.lon, name: 'Puncak', fact: 'Pendaki tersesat', src: 'Bomba (CONTOH)'},
    {lat: c.lat + 0.002, lon: c.lon - 0.003, name: 'Pondok', fact: 'Pasukan mencari bermalam', src: 'Taman Sabah (CONTOH)'},
  ],
};
const log: Of<'log'> = {kind: 'log', from: 0, to: 0, entries: [{time: '06:10', text: 'Laporan diterima'}, {time: '09:14', text: 'Pendaki ditemui', live: true}], sources: 'Bomba (CONTOH)'};
const known: Of<'known'> = {kind: 'known', from: 0, to: 0, known: [{text: 'Pendaki selamat', src: 'Bomba'}], unknown: ['Punca tersesat']};
/** Beats laid end to end from START, each `pad` s over its minimum (the last carries the question). */
const chain = (beats: SummaryBeat[], pad = 0.4): SummaryBeat[] =>
  beats.reduce<SummaryBeat[]>((acc, b, i) => {
    const from = acc.length ? acc[acc.length - 1].to : START;
    return [...acc, {...b, from, to: from + minSOf(b, i === beats.length - 1 ? ASK : undefined) + pad}];
  }, []);
const summary: Summary = {beats: chain([map, log, known]), ask: ASK, credit: 'SUMBER: BOMBA, TAMAN-TAMAN SABAH', contoh: true};
const story = (sm?: Summary, card = false): Story => ({...stateDive, card: card ? stateDive.card : undefined, summary: sm});
const errs = (sm?: Summary, card = false) => summaryRule(story(sm, card), dur);

assert.deepEqual(errs(summary), [], 'the 3-beat summary must pass');
assert.deepEqual(summaryRule(stateDive, dur), [], 'a card-only story must pass');

const [b0, b1, b2] = summary.beats;
const SHIFT = stateDive.card!.from - START; // the summary moved onto the card's window
const fails: [string, string[], RegExp][] = [
  ['overlap', errs({...summary, beats: [b0, {...b1, from: b0.to - 0.5}, b2]}), /beat 1 .* starts before beat 0 ends/],
  ['too short', errs({...summary, beats: [b0, b1, {...b2, to: b2.from + 1}]}), /beat 2 \(known .*\) lasts 1\.00 s; needs ≥/],
  ['no ask', errs({...summary, ask: '  '}), /ask .* is empty/],
  ['out of frame', errs({...summary, beats: [{...map, from: b0.from, to: b0.to, places: [...map.places, {lat: c.lat + 0.3, lon: c.lon, name: 'Ranau', fact: 'Jauh', src: 'X'}]}, b1, b2]}), /beat 0 \(map .*\) at [\d.]+ s: .*(outside|behind the globe)/],
  ['counts', errs({...summary, beats: [b0, {...log, from: b1.from, to: b1.to, entries: log.entries.slice(0, 1)}, b2]}), /log entries: 1 \(supported 2–6\)/],
  ['past the end', errs({...summary, beats: [b0, b1, {...b2, to: dur + 1}]}), /outside the story/],
  ['nothing', errs(undefined), /neither card nor summary/],
  ['card overlap', errs({...summary, beats: summary.beats.map((b) => ({...b, from: b.from + SHIFT, to: b.to + SHIFT}))}, true), /card .* overlaps the summary/],
];
fails.forEach(([what, e, re]) => assert.ok(e.some((m) => re.test(m)), `${what}: ${e.join(' | ') || '(no errors)'}`));
console.log(`summaryRule ok: 3 beats ${summary.beats.map((b) => `${b.kind} ${b.from.toFixed(1)}–${b.to.toFixed(1)}`).join(', ')} s pass; flagged:`);
fails.forEach(([what, e, re]) => console.log(`  ${what}: ${e.find((m) => re.test(m))}`));
