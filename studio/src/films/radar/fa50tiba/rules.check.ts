import {RadarFa50Tiba, fa50Tiba} from '../stories_fa50tiba';
import {diveRule, mapRule, moveRule, summaryRule} from '../Radar';
console.log('dur', RadarFa50Tiba.dur.toFixed(2));
console.log('map', mapRule(fa50Tiba));
console.log('dive', diveRule(fa50Tiba.cam));
console.log('move', moveRule({...fa50Tiba, locator: fa50Tiba.locator!}));
console.log('summary', summaryRule(fa50Tiba));
