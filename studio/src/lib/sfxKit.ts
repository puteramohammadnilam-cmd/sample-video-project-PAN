// Sound kit for new posts (user, 4 Nov 2026): Tactical (Modern Warfare feel) and Stealth (Hitman feel) only, from public/shared/sfxkit.
// Opt-in per post (Story.kit, SilentConfig.kit), so old films render exactly as before. A post has one style and one sound per job;
// `seed` is the post number in studio/out/_video-log.md, which rotates the pools so every sound gets used and consecutive posts differ.
export type KitStyle = 'tactical' | 'stealth';
export type KitSpec = {style: KitStyle; seed: number};
export type KitJob = 'dive' | 'hit' | 'type' | 'pin' | 'tick' | 'cut';

export const KIT_POOLS: Record<KitStyle, Record<KitJob, string[]>> = {
  tactical: {
    dive: ['g_dive_jet', 'g_dive_alt'], // the user removed satellite zoom and drone dive, so high wind is shared with stealth
    hit: ['g_hit_clang', 'g_hit_horn', 'g_hit_bolt'],
    type: ['g_type_radio', 'g_type_hud'],
    pin: ['g_pin_lock', 'g_pin_radar', 'g_pin_squelch'],
    tick: ['g_tick_toggle', 'g_tick_relay', 'g_tick_beep'],
    cut: ['g_cut_static', 'g_cut_proj'],
  },
  stealth: {
    dive: ['g_dive_rev', 'g_dive_strings', 'g_dive_alt'],
    hit: ['g_hit_stab', 'g_hit_dossier', 'g_hit_case'],
    type: ['g_type_slow', 'g_type_intel', 'g_type_ops'],
    pin: ['g_pin_bell', 'g_pin_latch', 'g_pin_mark'],
    tick: ['g_tick_dial', 'g_tick_pen', 'g_tick_clip'],
    cut: ['g_cut_folder', 'g_cut_photo', 'g_cut_lock'],
  },
};

const JOBS: Record<KitJob, string[]> = {
  dive: ['dive', 'whoosh', 'flyby', 'passby', 'swoosh_up', 'riser', 'streak', 'engine_passby'],
  hit: ['hit', 'impact', 'impact_short', 'bass_drop', 'bass_hit', 'stamp', 'stamp_hard', 'gavel', 'clang', 'vault_close', 'vault_bolts', 'door_shut', 'seal'],
  type: ['type', 'typing', 'typewriter', 'terminal', 'decode', 'printer', 'pen_write', 'receipt'],
  pin: ['pin', 'ping', 'sonar', 'marker', 'notif', 'bell', 'alert', 'alarm', 'card_beep', 'indicator', 'vibrate', 'airport_chime', 'lock', 'pump_beep'],
  tick: ['tick', 'blip', 'tick2', 'tick_slow', 'clock', 'clock_tick', 'data_tick', 'led_tick', 'map_tick', 'tally', 'splitflap', 'counter', 'counter_roll', 'tap', 'cash', 'coin_click', 'coin_drop', 'coins', 'register', 'step', 'roll', 'ratchet', 'chess', 'flap'],
  cut: ['cut', 'tear', 'whip', 'shutter', 'paper_slide', 'page_turn', 'card_flip', 'file_drop', 'drawer', 'glitch', 'redact', 'stripe_wipe', 'scan', 'chart', 'tv_on', 'boot', 'holo', 'cascade'],
};
const JOB_OF: Record<string, KitJob> = Object.fromEntries((Object.keys(JOBS) as KitJob[]).flatMap((j) => JOBS[j].map((n) => [n, j])));
const OFFSET: Record<KitJob, number> = {dive: 0, hit: 1, type: 2, pin: 0, tick: 1, cut: 2}; // so one seed doesn't take every pool's first sound

export const kitSound = (sfx: string, kit: KitSpec): string => {
  if (sfx.startsWith('g_')) return sfx;
  const job = JOB_OF[sfx];
  if (!job) throw new Error(`Sound kit: '${sfx}' has no kit job. New posts use only the kit: dive, hit, type, pin, tick, cut.`);
  const pool = KIT_POOLS[kit.style][job];
  return pool[(kit.seed + OFFSET[job]) % pool.length];
};
export const kitCues = <T extends {sfx: string}>(cues: T[], kit?: KitSpec): T[] => (kit ? cues.map((c) => ({...c, sfx: kitSound(c.sfx, kit)})) : cues);
/** The file for a cue: kit sounds live in shared/sfxkit, anything else stays where the film keeps it. */
export const sfxFile = (sfx: string, fallback: string): string => (sfx.startsWith('g_') ? `shared/sfxkit/${sfx}.wav` : fallback);
