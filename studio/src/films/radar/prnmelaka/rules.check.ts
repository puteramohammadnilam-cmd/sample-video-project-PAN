import {RadarPrnMelaka, prnMelaka} from '../stories_prnmelaka';
import {diveRule, mapRule, moveRule, summaryRule} from '../Radar';
console.log('dur', RadarPrnMelaka.dur.toFixed(2));
console.log('map', mapRule(prnMelaka));
console.log('dive', diveRule(prnMelaka.cam));
console.log('move', moveRule({...prnMelaka, locator: prnMelaka.locator!}));
console.log('summary', summaryRule(prnMelaka));
