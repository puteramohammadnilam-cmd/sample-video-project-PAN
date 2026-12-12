// Self-check for the engine's no-empty-move rule (run: tools/check_moverule.sh). The LPG locator template must pass; the same
// story with its locator emptied must flag the 1.4 to 1.8 s stretch of the dive (seal gone, pin not up yet).
import assert from 'node:assert/strict';
import {moveRule} from './Radar';
import {lpgLocator} from './stories_lpg_locator';

const loc = lpgLocator.locator!;
assert.deepEqual(moveRule({...lpgLocator, locator: loc}), []);
const empty = moveRule({...lpgLocator, locator: {...loc, ring: undefined, box: undefined, anchors: []}});
assert.equal(empty.length, 1, empty.join('\n'));
assert.match(empty[0], /1\.2–3\.6 s shows only the map from 1\.4\d to 1\.8\d s/);
console.log('moveRule ok:', empty[0]);
