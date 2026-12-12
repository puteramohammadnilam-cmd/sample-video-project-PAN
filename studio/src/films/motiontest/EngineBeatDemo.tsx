import {SilentConfig, makeSilentFilm} from '../../components/silent/SilentFilm';
import {cfg} from './EngineDemo';

// Beat-sync proof (mockup, not for posting): the grammar engine demo with SilentConfig.beats on "NOMIX (Slowed)" from
// 0:10.968, so the song's big drop (0:30.47) hits the reveal line at 19.5 s. Map: tools/beatmap.py --start 10.968 --slug nomix_engine.
// Same total length as GrammarEngineDemo, so it registers with the same silentTimeline(...).total.
export const engineBeatCfg: SilentConfig = {...cfg, beats: {map: 'nomix_engine'}};
export const GrammarEngineBeatDemo = makeSilentFilm(engineBeatCfg);
