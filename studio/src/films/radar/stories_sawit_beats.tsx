import {Story, makeRadar} from './Radar';
import {sawit} from './stories_sawit';

// Beat-sync proof (mockup, not for posting): the Sawit RADAR with Story.beats on "NOMIX (Slowed)" from 0:22.568, so the
// song's big drop (0:30.47) hits the NAMA BELUM DIDEDAH stamp at 7.9 s. Map: tools/beatmap.py --start 22.568 --slug nomix_sawit.
export const sawitBeats: Story = {...sawit, beats: {map: 'nomix_sawit'}};
export const RadarSawitFahmiBeats = makeRadar(sawitBeats);
