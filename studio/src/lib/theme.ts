// Design tokens for PAKSI films.
// BRAND palette locked 9 Oct 2026 (user): amber on near-black with off-white is the PAKSI primary look for all future films.
export const W = 1080;
export const H = 1920;
export const FPS = 60;

/** Type floor for labels (key-visual review 17 Oct 2026; 28 px for text meant to be read). Opt-in via `floor` so posted films re-render unchanged. */
export const LABEL_PX = 22;

export const C = {
  bg: '#050505',
  ink: '#F2F1EC',
  mid: '#8C8C88',
  dim: '#4A4A47',
  line: '#2A2A28',
  faint: '#161615',
} as const;

/** PAKSI primary accent. Use for highlights, key numbers, logo arm, stamps. Keep everything else monochrome. */
export const BRAND = {
  accent: '#FFB000',
  onAccent: '#050505', // text on amber boxes
  muted: '#3A3A37', // secondary bars / inactive data
} as const;

export const LAYOUT = {
  gutter: 64,
  labelY: 250,
  captionY: 1450,
  disclosureY: 1700,
} as const;
