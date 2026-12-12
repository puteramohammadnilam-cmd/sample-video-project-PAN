// Self-check for the sound kit (run: tools/check_moverule.sh, from studio/): every sound exists, the removed four stay out, old names map, nothing else slips in.
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {KIT_POOLS, KitJob, KitStyle, kitCues, kitSound, sfxFile} from '../../lib/sfxKit';

const styles = Object.keys(KIT_POOLS) as KitStyle[];
const jobs = Object.keys(KIT_POOLS.tactical) as KitJob[];
const all = new Set(styles.flatMap((s) => jobs.flatMap((j) => KIT_POOLS[s][j])));
assert.equal(all.size, 32);
all.forEach((n) => assert.ok(existsSync(`public/${sfxFile(n, '')}`), n));
['g_dive_sat', 'g_dive_drone', 'g_type_term', 'g_cut_glitch'].forEach((n) => assert.ok(!all.has(n), n));
// rotation reaches every sound in every pool
styles.forEach((s) => jobs.forEach((j) => {
  const got = new Set(Array.from({length: 6}, (_, seed) => kitSound(j, {style: s, seed})));
  assert.deepEqual([...got].sort(), [...KIT_POOLS[s][j]].sort());
}));
// next post never repeats a sound in the same style
styles.forEach((s) => jobs.forEach((j) => assert.notEqual(kitSound(j, {style: s, seed: 112}), kitSound(j, {style: s, seed: 113}))));
assert.equal(kitCues([{sfx: 'whoosh', at: 0}], undefined)[0].sfx, 'whoosh'); // no kit: old films untouched
assert.ok(kitCues([{sfx: 'whoosh', at: 0}], {style: 'stealth', seed: 0})[0].sfx.startsWith('g_dive'));
assert.throws(() => kitSound('rain', {style: 'stealth', seed: 0}));
