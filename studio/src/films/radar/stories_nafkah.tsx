import React from 'react';
import {OffthreadVideo, Sequence, staticFile} from 'remotion';
import {C, FPS} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO, PAPER, decode, ramp, span} from './ui';
import {OverlayProps, Story, makeRadar} from './Radar';
import {Band, Rule, SEASIA, WORLD} from './card';
import {LL} from './fxBold';
import {emblem} from './emblems';

// Facts: research/radar_nafkah_facts.md (26 Okt 2026). Dewan Rakyat question time, about 10.35 am: Senator Dr Marhamah Rosli,
// Deputy Minister in the PM's Department (Religious Affairs), answering Zulkifli Ismail (PN-Jasin) and then Batu Pahat.
// On screen in her own words (official Parliament feed via MalaysiaGazette TV, YouTube Lp9TVFQ06T0 at 28:13): "JKSM turut
// mencadangkan mekanisme semakan rekod pengabaian nafkah bakal pasangan melalui Bahagian Sokongan Keluarga" (checked with
// Whisper base, small and medium). Also from the recording: JKSM and the Federal Territories Syariah Court are preparing a
// proposed amendment to the Syariah civil procedure law in force in the FT, aimed at people who ignore nafkah orders (no date
// given); enforcement today = salary deduction through the employer, seizure and sale of property, hiwalah, committal to
// prison, all through the courts and never automatic; JKSM is studying nafkah aid that needn't be repaid, and the payer still
// owes. 13,920 arrears cases for ex-wives settled by BSK 2020 to 2025 (Marhamah, Dewan Negara, RTM 12 Mac 2026).
// Look v2, cover A (the post before was C). Hero device: real footage, her answer with word-timed subtitles.

const MAP: [number, number] = [3.6, 6.8];
const CARD = 7.0;
const CLIP_AT = 0.6; // card-local seconds where her clip starts
const CLIP_DUR = 8.95; // her last word ends at 8.72; stop before the file's final frame so the frame never goes black
const P2 = 9.6; // card-local: the "today" rows, after the clip part has faded
const CARD_END = 26.0; // CARD + P2 + 9.4 s of rows and band
const ASK: [number, number] = [26.2, 31.2];
const DUR = 31.4;
const BAND_AT = 4.6; // seconds after P2

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const DIM = '#3A3A37';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: `2px solid ${DIM}`, padding: '12px 20px', boxSizing: 'border-box'};

const PARLIMEN: LL = [3.1500537, 101.6790942]; // Bangunan Parlimen Malaysia, OSM way 229254507
const VIEW = {lat: 3.1500537, lon: 101.6790942, alt: 40, tilt: 14, head: 0}; // Parliament on the target point (y about 634): under the chip, left of the tag
const OPEN_VIEW = {lat: 3.15, lon: 101.70, alt: 260, tilt: 8, head: 0}; // KL in mid-frame so its emblem stays clear of the headline

// ---------- the ask (user pick 26 Okt; the FT procedure Act is federal law, so the amendment goes to Parliament) ----------
export const ASK_TEXT = {premise: 'JKSM SEDANG SEDIAKAN CADANGAN PINDAAN, BELUM ADA TARIKH', lines: ['Bila patut pindaan', 'undang-undang ini dibentang?']};
const Ask: React.FC<{t: number}> = ({t}) => {
  const k = life(t, ASK);
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 64, right: 64, top: 620, opacity: k, transform: `translateY(${(1 - k) * 24}px)`, ...chipBox, padding: '16px 22px'}}>
      <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL, lineHeight: 1.3}}>{ASK_TEXT.premise}</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: 1.1, color: AMBER, marginTop: 10}}>
        {ASK_TEXT.lines[0]}
        <br />
        {ASK_TEXT.lines[1]}
      </div>
    </div>
  );
};

const NafkahOverlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <Ask t={p.t} />
  </div>
);

// ---------- card, part 1: her answer on the official feed ----------
type Word = [string, number, boolean?]; // word, seconds into the clip, amber box
const SUBS: Word[][] = [
  [['JKSM', 0.12], ['turut', 0.82], ['mencadangkan', 1.26], ['mekanisme', 2.04]],
  [['semakan', 3.04, true], ['rekod', 3.66, true], ['pengabaian', 4.14], ['nafkah', 4.68, true]],
  [['bakal', 5.14, true], ['pasangan', 5.7, true]],
  [['melalui', 6.67], ['Bahagian', 7.34], ['Sokongan', 7.86], ['Keluarga.', 8.3]],
];
const PaperSubs: React.FC<{ct: number}> = ({ct}) => {
  const line = SUBS.filter((l) => ct >= l[0][1] - 0.1).pop();
  if (!line) return null;
  return (
    <div style={{position: 'absolute', left: 64, right: 64, top: 760, fontFamily: SANS, fontWeight: 800, fontSize: 52, lineHeight: 1.18, letterSpacing: -1, color: PAPER.ink}}>
      {line.map(([w, at, hl], i) => {
        const shown = ct >= at - 0.05;
        return (
          <React.Fragment key={w + at}>
            <span style={{position: 'relative', display: 'inline-block', opacity: shown ? 1 : 0.2, transform: `translateY(${shown ? 0 : 6}px)`, zIndex: 0}}>
              {hl && shown ? <span style={{position: 'absolute', left: '-0.1em', right: '-0.1em', top: '0.08em', bottom: 0, background: AMBER, zIndex: -1}} /> : null}
              {w}
            </span>
            {i < line.length - 1 ? ' ' : null}
          </React.Fragment>
        );
      })}
    </div>
  );
};

const ClipPart: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const k = prog(t, 0.2, 0.6, ARRIVE) * (1 - prog(t, CLIP_AT + CLIP_DUR - 0.3, CLIP_AT + CLIP_DUR, LEAVE));
  if (k <= 0) return null;
  const ct = t - CLIP_AT;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k, fontFamily: MONO}}>
      <div style={{position: 'absolute', left: 64, top: 64, right: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
        <div style={{fontSize: 64, fontWeight: 800, color: PAPER.ink, letterSpacing: -2}}>{decode('DEWAN RAKYAT', ramp(t, 0.1, 0.6), frame, 51)}</div>
        <div style={{background: PAPER.ink, color: AMBER, fontSize: 22, fontWeight: 800, letterSpacing: 2, padding: '6px 12px'}}>26 OKT, 10.35 PAGI</div>
      </div>
      <Rule />
      <div style={{position: 'absolute', left: 64, right: 64, top: 186, fontFamily: MONO, color: PAPER.ink}}>
        <div style={{fontSize: 28, fontWeight: 800, letterSpacing: 1}}>MARHAMAH ROSLI</div>
        <div style={{fontSize: 22, letterSpacing: 1.5, color: PAPER.mid, marginTop: 2}}>TIMBALAN MENTERI DI JPM (HAL EHWAL AGAMA)</div>
      </div>
      <div style={{position: 'absolute', left: 64, top: 268, width: 812, height: 457, background: '#000', overflow: 'hidden', border: `4px solid ${PAPER.ink}`, boxSizing: 'border-box'}}>
        <Sequence from={Math.round((CARD + CLIP_AT) * FPS)} durationInFrames={Math.round(CLIP_DUR * FPS)} layout="none">
          <OffthreadVideo src={staticFile('radar/nafkah/marhamah_semakan.mp4')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1 + 0.03 * ramp(t, CLIP_AT, CLIP_AT + CLIP_DUR)})`}} />
        </Sequence>
      </div>
      <div style={{position: 'absolute', right: 64, top: 731, fontFamily: MONO, fontSize: 22, letterSpacing: 1, color: PAPER.mid}}>VIDEO: SIARAN PARLIMEN, MALAYSIAGAZETTE TV</div>
      <PaperSubs ct={ct} />
    </div>
  );
};

// ---------- card, part 2: what already exists, and what is being drafted ----------
export const TODAY_ROWS: [string, string][] = [
  ['SEKARANG PUN BOLEH', 'Dengan perintah mahkamah: potong gaji, sita harta, malah penjara.'],
  ['SEDANG DISEDIAKAN', 'Pindaan undang-undang Mahkamah Syariah WP.'],
];
const TodayPart: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const lt = t - P2;
  if (lt < 0) return null;
  const row = (y: number, at: number, tag: string, body: string) => {
    const k = prog(lt, at, at + 0.35, ARRIVE);
    return (
      <div key={tag} style={{position: 'absolute', left: 64, right: 64, top: y, opacity: k, transform: `translateX(${(1 - k) * -24}px)`}}>
        <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 800, letterSpacing: 2, background: PAPER.ink, color: AMBER, display: 'inline-block', padding: '3px 12px'}}>{tag}</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 42, lineHeight: 1.14, color: PAPER.ink, marginTop: 10}}>{body}</div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink, opacity: prog(lt, 0, 0.3, ARRIVE)}}>
      <div style={{position: 'absolute', left: 64, top: 64, right: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
        <div style={{fontSize: 64, fontWeight: 800, letterSpacing: -2}}>{decode('NAFKAH TAK DIBAYAR?', ramp(lt, 0.1, 0.6), frame, 53)}</div>
      </div>
      <Rule />
      {TODAY_ROWS.map(([tag, body], i) => row(200 + i * 205, 0.4 + i * 1.4, tag, body))}
      <Band k={ramp(lt, BAND_AT, BAND_AT + 0.4)} big="13,920 KES" small="Kes tunggakan nafkah bekas isteri diselesaikan Bahagian Sokongan Keluarga, 2020 hingga 2025." />
    </div>
  );
};

const NafkahCard: React.FC<{t: number; frame: number}> = ({t, frame}) => (
  <>
    <ClipPart t={t} frame={frame} />
    <TodayPart t={t} frame={frame} />
  </>
);

export const nafkah: Story = {
  motion: 'grammar',
  look: 'v2',
  label: {series: 'RADAR', topic: 'Keluarga'},
  coverCard: {
    layout: 'A',
    kicker: 'CADANGAN JKSM, DEWAN RAKYAT 26 OKT',
    big: [{w: 'REKOD'}, {w: 'NAFKAH', s: 'a'}],
    sub: 'Disemak sebelum kahwin?',
    hero: {kind: 'image', src: 'radar/nafkah/cover_marhamah.png', w: 820, top: 560}, // under the series tag (ends about y 550), above the kicker
  },
  dur: DUR,
  date: '26//OKT//2026',
  tag: 'TERKINI',
  headSize: 74,
  head: [
    [{w: 'Rekod culas nafkah', s: 'b'}],
    [{w: 'bakal pasangan dicadang', s: 'b'}],
    [{w: 'disemak sebelum kahwin', s: 'a'}],
  ],
  brief: 'Cadangan JKSM, kata Timbalan Menteri di Dewan Rakyat. Pindaan undang-undang sedang disediakan.',
  pill: 'Rakaman Dewan Rakyat, RTM, Sinar, FMT',
  sources: [
    'youtu.be/Lp9TVFQ06T0 (Dewan Rakyat, 26 Okt)',
    'berita.rtm.gov.my/nasional/senarai-berita-nasional/senarai-artikel/pindaan-undang-undang-syariah-bantuan-pendahuluan-nafkah-diteliti',
    'sinarharian.com.my/article/801984',
    'freemalaysiatoday.com/category/nation/2026/10/26/govt-planning-shariah-law-changes-to-tackle-unpaid-nafkah',
    'berita.rtm.gov.my/nasional/senarai-berita-nasional/senarai-artikel/bsk-selesai-13920-kes-tunggakan-nafkah-bekas-isteri-sejak-2020',
  ],
  barcode: ['PAKSI\\RADAR', '26.10.2026', 'DEWAN RAKYAT'],
  patches: [
    WORLD,
    {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'},
    {tex: 'sel15.jpg', box: [100.6, 2.45, 102.1, 4.0], height: 'sel15_h.png', reliefKm: 7, maskA: 'sel15_kl.png'},
  ],
  cam: [
    {t: 0, ...OPEN_VIEW},
    {t: 1.6, ...OPEN_VIEW}, // hold while the KL emblem shows, then dive (about 6x lower in 2.6 s)
    {t: 4.2, ...VIEW},
    {t: DUR, ...VIEW, alt: 44},
  ],
  fillAlt: [10, 3000],
  hl: {'sel15_kl.png': (t) => 0.45 * span(t, 0.2, MAP[1], 0.4) + 0.3 * span(t, CARD_END, DUR, 0.4)},
  seals: [{place: 'Kuala Lumpur', from: 0.2, to: 1.6, style: 'fill'}],
  badges: [],
  pins: [{lat: PARLIMEN[0], lon: PARLIMEN[1], from: MAP[0] + 0.2, to: MAP[1], label: 'Dewan Rakyat', sub: 'DIJAWAB 26 OKT', tone: 'amber', side: 'right', icon: emblem('Kuala Lumpur').file}],
  overlay: NafkahOverlay,
  hits: [],
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: RAKAMAN DEWAN RAKYAT 26 OKT; RTM (26 OKT, 12 MAC); SINAR HARIAN; FMT', Body: NafkahCard},
  cues: [
    {at: 0.4, sfx: 'whoosh', vol: 0.3},
    {at: MAP[0] + 0.2, sfx: 'ping', vol: 0.35},
    {at: CARD - 0.05, sfx: 'tear', vol: 0.5},
    // no sound under her voice (CARD + 0.6 to + 9.7)
    {at: CARD + P2 + 0.4, sfx: 'gavel', vol: 0.45},
    {at: CARD + P2 + 1.8, sfx: 'type', vol: 0.28},
    {at: CARD + P2 + BAND_AT, sfx: 'impact', vol: 0.5},
    {at: CARD_END - 0.15, sfx: 'tear', vol: 0.4},
    {at: ASK[0] + 0.2, sfx: 'type', vol: 0.3},
  ],
};

export const RadarNafkah = makeRadar(nafkah);
