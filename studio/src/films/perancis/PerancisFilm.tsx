import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {Cue, Impact, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {Question} from '../../components/silent/Question';
import {PaksiLockup} from '../../components/PaksiLogo';
import {Grain} from '../../components/fx';
import {RailNode} from '../../components/silent/EventRail';
import {BRAND, C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {OpenGlobe, SwingGlobe} from './GlobeScenes';
import {INK_IDS, InkWorld} from './World';
import {BoardDebt, BoardSchool, Checklist, Choice, Counters, Debt, Deficit, Dots, Lecornu, PhotoMarch, PhotoVests, Race, Reactions, Signals, TwoCauses, Yield} from './Viz';
import {ClipAnwar, ClipMacron} from './Clips';

// FOKUS DUNIA, 19 Okt 2026: France's budget squeeze, the school protests and the 17 Okt cost-of-living day, then the same
// oil price rise in Malaysia. Approved plan in chat (19 Okt); claim table: research/fokus_perancis_facts.md (ids in comments).
// Malaysia is framed by the same world oil shock and the fiscal numbers, never "Malaysia is next". Closing question
// approved by the user: "Tambah cukai, kurang subsidi atau jimat belanja?".

const NoViz: React.FC<{id: string}> = () => null;

const SCRIPT: SilentScript = {
  chapters: [
    {from: 'F01', label: 'Perancis'},
    {from: 'F04', label: 'Hutang'},
    {from: 'F07', label: 'Dua kemarahan'},
    {from: 'F13', label: '17 Okt'},
    {from: 'F17', label: 'Macron'},
    {from: 'F20', label: 'Malaysia'},
  ],
  disclosure: '',
  lines: [
    // D6, D14 / C2, D1 / D2, F4
    {id: 'F01', dur: 4.6, style: 'hook', text: 'Perancis, 17 Okt. 550,000 orang turun ke jalan.', hl: ['550,000 orang'], viz: 'none'},
    {id: 'F02', dur: 6.2, text: 'Dua kemarahan: pelajar marah sekolah sesak, rakyat marah harga minyak melambung.', hl: ['Dua kemarahan:'], viz: 'twocauses'},
    {id: 'F03', dur: 6.4, text: 'Malaysia pun kena kenaikan harga minyak dunia yang sama, tapi cara tanggungnya lain.', hl: ['harga minyak dunia yang sama,'], viz: 'none'},
    // A1 / A3 / A4
    {id: 'F04', dur: 6.2, text: 'Kenapa Perancis berjimat? Hutangnya €3.6 trilion, lebih besar daripada ekonominya setahun.', hl: ['lebih besar'], viz: 'debt'},
    {id: 'F05', dur: 6.0, text: 'Setiap tahun belanja lebih daripada kutipan. Bezanya dipinjam, itulah defisit.', hl: ['Bezanya dipinjam,'], viz: 'deficit'},
    {id: 'F06', dur: 5.6, text: 'Pemberi pinjam pun minta faedah paling tinggi sejak 2002.', hl: ['sejak 2002.'], viz: 'yield'},
    // B1 / D1, D2 / C1, C2, C3 / B2, C4, C5, C6 / C8, C9 / C12
    {id: 'F07', dur: 6.0, text: '17 Sep: PM Sébastien Lecornu umum rancangan jimat €54 bilion untuk 2027.', hl: ['€54 bilion'], viz: 'lecornu'},
    {id: 'F08', dur: 6.0, text: '20 Sep: diesel cecah rekod €2.41 seliter, kesan perang di Asia Barat.', hl: ['€2.41 seliter,'], viz: 'none'},
    {id: 'F09', dur: 7.6, text: 'Akhir September: pelajar di pinggir Paris mula sekat pagar sekolah. Guru tak cukup, kelas padat, bangunan usang.', hl: ['sekat pagar sekolah.'], viz: 'none'},
    {id: 'F10', dur: 6.8, text: '1 Okt: Bajet 2027 dibentang. Bajet sekolah naik 1.7%, harga barang naik 3.1%.', hl: ['naik 1.7%,'], viz: 'race'},
    {id: 'F11', dur: 6.8, text: '2 Okt: sekitar 400 sekolah menengah atas ditutup. Lebih 5,000 ditahan sejak Isnin.', hl: ['400 sekolah menengah atas'], viz: 'dots'},
    {id: 'F12', dur: 7.0, text: '8 Okt: kerajaan pindahkan 3,000 guru ganti sedia ada. Kesatuan guru: masalah cuma berpindah tempat.', hl: ['3,000 guru ganti'], viz: 'none'},
    // D4 / D4, D5 / D8, D9 / D10, D12
    {id: 'F13', dur: 5.0, text: '17 Okt: protes kos sara hidup, bermula di media sosial.', hl: ['kos sara hidup,'], viz: 'photomarch'},
    {id: 'F14', dur: 6.6, text: 'Turut serta: pelajar, kesatuan sekerja dan jaket kuning, gerakan protes cukai minyak sejak 2018.', hl: ['jaket kuning,'], viz: 'photovests'},
    {id: 'F15', dur: 5.4, text: 'Malam itu: 2,397 ditahan. 997 polis dan gendarme cedera.', hl: ['2,397 ditahan.'], viz: 'counters', reveal: true},
    {id: 'F16', dur: 6.0, text: 'Seorang maut akibat serangan jantung, sedang disiasat. Sekitar 1,500 kedai rosak.', hl: ['1,500 kedai'], viz: 'none'},
    // E1 / E3 / E6, E7, E8
    {id: 'F17', dur: 5.4, style: 'none', text: 'Macron: yang merosakkan mesti bayar, yang menjarah mesti bayar balik.', viz: 'clipmacron'},
    {id: 'F18', dur: 6.6, text: 'Tiada darurat. Tiada perintah berkurung. Datuk bandar dan wakil kerajaan boleh larang perhimpunan.', hl: ['Tiada darurat.'], viz: 'checklist'},
    {id: 'F19', dur: 8.0, text: 'Pembangkang kiri dan kanan kritik kerajaan. Pilihan raya presiden: April 2027.', hl: ['April 2027.'], viz: 'reactions'},
    // F4 / F4 / A2, F3, B2, F2 / C4, F5, B4, F7 / F10, F9
    {id: 'F20', dur: 3.8, text: 'Malaysia kena kenaikan harga minyak yang sama.', viz: 'none'},
    {id: 'F21', dur: 6.4, style: 'none', text: 'Anwar: Krisis Asia Barat meningkatkan subsidi bahan api hingga 40 bilion ringgit.', viz: 'clipanwar'},
    {id: 'F22', dur: 7.2, text: 'Hutang dan defisit, sebelah menyebelah.', viz: 'boarddebt'},
    {id: 'F23', dur: 8.8, text: 'Sekolah dan gaji dalam Bajet 2027.', viz: 'boardschool'},
    {id: 'F24', dur: 8.0, text: 'IMF minta Malaysia kutip cukai dari lebih banyak sumber. Kerajaan kata tiada cukai baharu.', hl: ['lebih banyak sumber.'], viz: 'signals'},
    {id: 'F25', dur: 5.6, style: 'hook', text: 'Tambah cukai, kurang subsidi atau jimat belanja?', hl: ['Tambah cukai,', 'kurang subsidi', 'jimat belanja?'], viz: 'choice'},
    {
      id: 'F26',
      dur: 8.0,
      style: 'credits',
      text: 'Sumber: INSEE, Kementerian Pendidikan Perancis (DEPP), Public Sénat, Euronews dan AFP, Reuters, AP, Fortune, LCP, ICI, The Star, Ucapan Belanjawan 2027 (MOF), Bernama. Foto dan video: lihat kapsyen. Peta: © OpenStreetMap contributors (ODbL); rupa bumi AWS Terrain Tiles. Sekolah, pam minyak dan deretan kedai ialah ilustrasi 3D.',
      viz: 'credits',
    },
  ],
};

/** The date rail (motion grammar): one node per dated line, 17 Sep to 17 Okt. */
const TIMELINE: RailNode[] = [
  {line: 'F07', label: '17 SEP'},
  {line: 'F08', label: '20 SEP'},
  {line: 'F09', label: 'AKHIR SEP'},
  {line: 'F10', label: '1 OKT'},
  {line: 'F11', label: '2 OKT'},
  {line: 'F12', label: '8 OKT'},
  {line: 'F13', label: '17 OKT'},
];

const QuestionChoice: React.FC<{id: string}> = ({id}) => (
  <>
    <Question id={id} />
    <Choice id={id} />
  </>
);

// ---------- backdrop: globe runs, 3D ink sets, or the plain grid ----------
const OPEN_IDS = ['F01', 'F02', 'F03'];
const SWING_IDS = ['F20', 'F21'];
const Backdrop: React.FC = () => {
  const {frame, fps, at, active} = useBeat();
  const id = active.id;
  if (OPEN_IDS.includes(id)) return <OpenGlobe id={id} t={(frame - at('F01')) / fps} f2={(at('F02') - at('F01')) / fps} f3={(at('F03') - at('F01')) / fps} />;
  if (SWING_IDS.includes(id)) return <SwingGlobe t={(frame - at('F20')) / fps} />;
  if ((INK_IDS as readonly string[]).includes(id))
    return (
      <>
        <InkWorld id={id} t={(frame - at(id)) / fps} />
        {/* the script text sits on dark, not on window grids */}
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 660, background: 'linear-gradient(to bottom, rgba(5,5,5,0.92) 0%, rgba(5,5,5,0.85) 62%, rgba(5,5,5,0) 100%)'}} />
      </>
    );
  return null;
};

// ---------- cover: the 17 Okt march (photo set in COVER_PHOTO once chosen) ----------
export const COVER_PHOTO = {src: 'shared/assets/protest_2026-10-17_paris_gare-est_ccbysa.jpg', credit: 'FOTO: FRECHA, WIKIMEDIA COMMONS, CC BY-SA 4.0. PARIS, 17 OKT 2026'};
const PerancisCover: React.FC = () => (
  <AbsoluteFill style={{background: C.bg}}>
    {/* the crowd sits at the bottom of the photo: show the photo in the top 1100 px so the crowd lands just above the text */}
    <Img src={staticFile(COVER_PHOTO.src)} style={{position: 'absolute', left: 0, top: 0, width: '100%', height: 1100, objectFit: 'cover', objectPosition: '42% 50%', filter: 'grayscale(1) contrast(1.12) brightness(0.9)'}} />
    <AbsoluteFill style={{background: `linear-gradient(to bottom, ${C.bg} 0%, rgba(5,5,5,0.45) 15%, rgba(5,5,5,0) 30%, rgba(5,5,5,0) 50%, rgba(5,5,5,0.85) 57%, ${C.bg} 60%)`}} />
    <div style={{position: 'absolute', left: 72, top: 268}}>
      <PaksiLockup height={46} color={C.ink} accent={BRAND.accent} />
    </div>
    <div style={{position: 'absolute', left: 72, top: 1110, width: W - 144}}>
      <div style={{display: 'inline-block', background: C.ink, color: C.bg, fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 2, padding: '5px 14px'}}>PERANCIS, 17 OKT 2026</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 96, lineHeight: 0.98, letterSpacing: -4, color: C.ink, marginTop: 20}}>550,000 turun ke jalan</div>
      <div style={{marginTop: 18}}>
        <span style={{display: 'inline-block', fontFamily: SANS, fontWeight: 800, fontSize: 76, lineHeight: 1.05, letterSpacing: -3, color: C.bg, background: BRAND.accent, padding: '0 16px 6px', marginLeft: -16}}>APA KAITAN MALAYSIA?</span>
      </div>
      <div style={{fontFamily: MONO, fontSize: 15, letterSpacing: 1, color: C.mid, marginTop: 20}}>{COVER_PHOTO.credit}</div>
    </div>
    <Grain opacity={0.1} />
  </AbsoluteFill>
);
const COVER_S = 0.5;

// ---------- sound (public/bil/sfxn, reused; no new SFX) ----------
const CUES: Cue[] = [
  {line: 'F01', at: 0, sfx: 'crowd', vol: 0.35},
  ...[0, 1, 2, 3, 4, 5].map((i) => ({line: 'F01', at: 0.4 + i * 0.12, sfx: 'tick', vol: 0.18})),
  {line: 'F02', at: 0.9, sfx: 'paper_slide', vol: 0.3},
  {line: 'F02', at: 1.5, sfx: 'paper_slide', vol: 0.3},
  {line: 'F03', at: 0.6, sfx: 'swoosh_up', vol: 0.3},
  {line: 'F03', at: 2.4, sfx: 'flow', vol: 0.25},
  {line: 'F04', at: 0.5, sfx: 'chart', vol: 0.35},
  {line: 'F04', at: 1.8, sfx: 'counter', vol: 0.35},
  {line: 'F05', at: 0.5, sfx: 'chart', vol: 0.3},
  {line: 'F05', at: 2.2, sfx: 'cash', vol: 0.35},
  {line: 'F06', at: 0.4, sfx: 'scan', vol: 0.25},
  {line: 'F06', at: 1.2, sfx: 'impact_short', vol: 0.35},
  {line: 'F07', at: 0.9, sfx: 'paper_slide', vol: 0.4},
  {line: 'F08', at: 0.2, sfx: 'pump', vol: 0.3},
  {line: 'F08', at: 1.3, sfx: 'stamp', vol: 0.5},
  {line: 'F09', at: 0.3, sfx: 'bell', vol: 0.22},
  {line: 'F10', at: 0.6, sfx: 'chart', vol: 0.3},
  {line: 'F10', at: 2.8, sfx: 'stamp_hard', vol: 0.45},
  ...[0, 1, 2, 3, 4, 5].map((i) => ({line: 'F11', at: 1.0 + i * 0.24, sfx: 'data_tick', vol: 0.2})),
  {line: 'F11', at: 2.8, sfx: 'impact_short', vol: 0.35},
  ...[0, 1, 2, 3, 4, 5].map((i) => ({line: 'F12', at: 0.9 + i * 0.5, sfx: 'step', vol: 0.16})),
  {line: 'F13', at: 0.2, sfx: 'crowd', vol: 0.35},
  {line: 'F14', at: 0.3, sfx: 'crowd', vol: 0.28},
  {line: 'F15', at: 0.3, sfx: 'counter', vol: 0.3},
  {line: 'F15', at: 1.4, sfx: 'radio', vol: 0.22},
  {line: 'F17', at: 0, sfx: 'tv_on', vol: 0.3},
  ...[0, 1, 2].map((i) => ({line: 'F18', at: 0.9 + i * 0.45, sfx: 'stamp', vol: 0.3})),
  {line: 'F19', at: 0.4, sfx: 'card_flip', vol: 0.3},
  {line: 'F19', at: 1.2, sfx: 'card_flip', vol: 0.3},
  {line: 'F19', at: 2.6, sfx: 'marker', vol: 0.35},
  {line: 'F20', at: 0.3, sfx: 'flyby', vol: 0.35},
  {line: 'F21', at: 0, sfx: 'tv_on', vol: 0.3},
  {line: 'F22', at: 1.1, sfx: 'chart', vol: 0.3},
  {line: 'F22', at: 2.4, sfx: 'chart', vol: 0.3},
  {line: 'F23', at: 1.1, sfx: 'chart', vol: 0.3},
  {line: 'F23', at: 2.4, sfx: 'chart', vol: 0.3},
  {line: 'F24', at: 0.6, sfx: 'card_flip', vol: 0.3},
  {line: 'F24', at: 1.3, sfx: 'card_flip', vol: 0.3},
  {line: 'F25', at: -2.56, sfx: 'riser', vol: 0.45},
  {line: 'F25', at: 0, sfx: 'bass_drop', vol: 0.7},
];
const IMPACTS: Impact[] = [
  {line: 'F01', at: 0.3, amp: 6},
  {line: 'F15', at: 0, amp: 10},
  {line: 'F25', at: 0, amp: 12, flash: true},
];

export const PerancisFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {
    none: NoViz,
    twocauses: TwoCauses,
    debt: Debt,
    deficit: Deficit,
    yield: Yield,
    lecornu: Lecornu,
    race: Race,
    dots: Dots,
    counters: Counters,
    photomarch: PhotoMarch,
    photovests: PhotoVests,
    clipmacron: ClipMacron,
    checklist: Checklist,
    reactions: Reactions,
    clipanwar: ClipAnwar,
    boarddebt: BoardDebt,
    boardschool: BoardSchool,
    signals: Signals,
    choice: QuestionChoice,
    credits: NoViz,
  },
  cues: CUES,
  impacts: IMPACTS,
  ducks: [],
  audioDir: 'bil',
  backdrop: Backdrop,
  cover: {component: PerancisCover, seconds: COVER_S, sfx: 'seal', label: {series: 'FOKUS', topic: 'Dunia'}},
  motion: 'grammar',
  timeline: TIMELINE,
});
export const perancisTimeline = (fps: number) => silentTimeline(SCRIPT.lines, fps, COVER_S);
