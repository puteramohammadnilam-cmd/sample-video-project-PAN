import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Cue, Impact, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {Question} from '../../components/silent/Question';
import {PaksiLockup} from '../../components/PaksiLogo';
import {Grain} from '../../components/fx';
import {RailNode} from '../../components/silent/EventRail';
import {Stamp} from '../radar/fxBold';
import {BRAND, C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {Ban, Buy, Clause, Letter, Pm, Privacy, Quotes, Route, Signals, Study, WazeMark} from './VizA';
import {Board, Delete, Down, Gobind, Lim, Mp, Options, Premise, Tuju, TujuCheck, Upgrade, Who} from './VizB';

// FOKUS, 22 Okt 2026: the Waze ban for civil servants, what Waze keeps, why Google Maps is allowed, and whether TuJu is
// ready. Claim table: research/fokus_waze_facts.md (ids in comments). Key message: banned for official duties because
// the data controller and the terms sit under Israeli law; the public is urged, not banned; TuJu is a highway app that
// went down today. Closing question picked by the user (22 Okt): "Apa patut ada pada app tempatan sebelum rakyat diminta beralih?".

const NoViz: React.FC<{id: string}> = () => null;

const SCRIPT: SilentScript = {
  chapters: [
    {from: 'W01', label: 'Larangan'},
    {from: 'W04', label: 'Kenapa Waze'},
    {from: 'W10', label: 'Data awak'},
    {from: 'W14', label: 'Google Maps?'},
    {from: 'W17', label: 'TuJu'},
    {from: 'W23', label: 'Apa patut buat'},
  ],
  disclosure: '',
  lines: [
    // A2, A3 / A6, A8
    {id: 'W01', dur: 4.6, style: 'hook', text: 'Penjawat awam dilarang guna Waze untuk tugas rasmi.', hl: ['dilarang guna Waze'], viz: 'ban'},
    {id: 'W02', dur: 6.6, text: 'Ketua NACSA gesa semua rakyat buang Waze. Ketua MKN kata orang awam tidak dilarang.', hl: ['tidak dilarang.'], viz: 'signals'},
    {id: 'W03', dur: 3.4, style: 'hook', text: 'Jadi, perlu buang atau tidak?', hl: ['buang atau tidak?'], viz: 'none'},
    // B5 / B1, B2 / B3 / A5 / A1, A2 / A4
    {id: 'W04', dur: 6.4, text: '11 Jun 2013: Google beli Waze, syarikat dari Israel.', hl: ['Google beli Waze,'], viz: 'buy'},
    {id: 'W05', dur: 6.8, text: 'Terma Waze versi 2018 sudah sebut: ikut undang-undang Israel, kes dibicara di Tel Aviv.', hl: ['undang-undang Israel,'], viz: 'clause'},
    {id: 'W06', dur: 4.8, text: '8 Jul 2026: terma baharu keluar. Klausa itu kekal sama.', hl: ['kekal sama.'], viz: 'clause'},
    {id: 'W07', dur: 6.0, text: '1 Ogos: NACSA kaji Waze. Risikonya, data lokasi dan pergerakan rakyat disalah guna.', hl: ['data lokasi'], viz: 'study'},
    {id: 'W08', dur: 6.0, text: '20 Okt: mesyuarat keselamatan siber dipengerusi PM. Larangan berkuat kuasa serta-merta.', hl: ['serta-merta.'], viz: 'letter'},
    {id: 'W09', dur: 5.0, text: '21 Okt: PM gesa rakyat beralih ke app tempatan.', hl: ['app tempatan.'], viz: 'pm'},
    // B4 / B4, A3 / A7 / A9, A10
    {id: 'W10', dur: 5.4, text: 'Apa Waze simpan? Lokasi, laluan, alamat rumah dan pejabat.', hl: ['alamat rumah dan pejabat.'], viz: 'route'},
    {id: 'W11', dur: 6.6, text: 'Dasar privasi Waze: lokasi boleh dikumpul walaupun app tidak digunakan.', hl: ['walaupun app tidak digunakan.'], viz: 'privacy'},
    {id: 'W12', dur: 5.4, text: 'NACSA bimbang rutin harian penjawat awam boleh dijejak pihak luar.', hl: ['rutin harian'], viz: 'route'},
    {id: 'W13', dur: 7.0, text: 'Tapi NACSA akui tiada bukti Waze buat analisis begitu. Waze pula nafi.', hl: ['tiada bukti'], viz: 'quotes'},
    // A11 / A12 / A13
    {id: 'W14', dur: 6.0, text: 'Ahli Parlimen Raub tanya di Dewan: Waze milik Google. Apa beza dengan Google Maps?', hl: ['Apa beza'], viz: 'mp'},
    {id: 'W15', dur: 6.8, text: 'Jawapan NACSA: undang-undang. Waze ikut Israel, Google Maps ikut California.', hl: ['undang-undang.'], viz: 'board'},
    {id: 'W16', dur: 5.6, text: 'Menteri Digital: Google Maps dan app lain masih boleh diguna.', hl: ['masih boleh diguna.'], viz: 'gobind'},
    // C1, C2 / C3, C4 / C4 / C2, C5, C6 / C8 / A13
    {id: 'W17', dur: 5.4, text: 'Pengganti yang PM syorkan, TuJu, ialah app Lembaga Lebuhraya Malaysia.', hl: ['TuJu,'], viz: 'tuju'},
    {id: 'W18', dur: 5.6, text: 'Lebih 700,000 muat turun, kata LLM. Hari ini navigasinya terganggu.', hl: ['terganggu.'], viz: 'down', reveal: true},
    {id: 'W19', dur: 5.2, text: 'LLM mohon maaf, tapi tidak beri tarikh navigasi pulih.', hl: ['tidak beri tarikh'], viz: 'down'},
    {id: 'W20', dur: 5.6, text: 'TuJu dibina untuk lebuh raya. Belum ada CarPlay atau Android Auto.', hl: ['dibina untuk lebuh raya.'], viz: 'tujucheck'},
    {id: 'W21', dur: 5.8, text: 'Lim Guan Eng sokong ganti Waze, tapi gelar TuJu memalukan negara.', hl: ['memalukan negara.'], viz: 'lim'},
    {id: 'W22', dur: 6.2, text: 'Menteri Digital: TuJu sedang diluaskan ke jalan menuju lebuh raya utama.', hl: ['diluaskan'], viz: 'upgrade'},
    // A3, A8 / B6 / B6 / A12, A13, C2
    {id: 'W23', dur: 6.0, text: 'Penjawat awam: henti guna Waze untuk tugas rasmi.', hl: ['henti guna Waze'], viz: 'who'},
    {id: 'W24', dur: 6.2, text: 'Orang awam yang nak buang: padam akaun dalam app dulu. Buang app saja tidak padam akaun.', hl: ['padam akaun'], viz: 'delete'},
    {id: 'W25', dur: 4.6, text: 'Waze kata proses padam ambil kira-kira 2 bulan.', hl: ['2 bulan.'], viz: 'delete'},
    {id: 'W26', dur: 5.6, text: 'Pilihan lain ada. TuJu sesuai untuk lebuh raya.', hl: ['Pilihan lain ada.'], viz: 'options'},
    {id: 'W27', dur: 6.4, style: 'hook', text: 'Apa patut ada pada app tempatan sebelum rakyat diminta beralih?', hl: ['Apa patut ada'], viz: 'choice'},
    {
      id: 'W28',
      dur: 8.0,
      style: 'credits',
      text: 'Sumber: Bernama, The Star, NST, FMT, Malaysiakini, Scoop, Kosmo, Sinar Harian, The Vibes, paultan.org, soyacincau, Terma dan Dasar Privasi Waze (Wayback Machine), Times of Israel, Globes. Foto: Wikimedia Commons. Peta laluan ialah ilustrasi.',
      viz: 'credits',
    },
  ],
};

/** The date rail (motion grammar): one node per dated line, 2013 to 21 Okt. */
const TIMELINE: RailNode[] = [
  {line: 'W04', label: '11 JUN 2013'},
  {line: 'W05', label: '2018'},
  {line: 'W06', label: '8 JUL 2026'},
  {line: 'W07', label: '1 OGOS'},
  {line: 'W08', label: '20 OKT'},
  {line: 'W09', label: '21 OKT'},
];

const QuestionPremise: React.FC<{id: string}> = ({id}) => (
  <>
    <Question id={id} />
    <Premise id={id} />
  </>
);

// ---------- cover: the Waze mark under the ban stamp ----------
const WazeCover: React.FC = () => (
  <AbsoluteFill style={{background: C.bg}}>
    <div style={{position: 'absolute', left: 72, top: 268}}>
      <PaksiLockup height={46} color={C.ink} accent={BRAND.accent} />
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 470, display: 'flex', justifyContent: 'center'}}>
      <WazeMark h={200} style={{opacity: 0.85}} />
    </div>
    <Stamp text="DILARANG" k={1} size={78} rot={-7} style={{left: W / 2 + 150, top: 760}} />
    <div style={{position: 'absolute', left: 72, top: 1010, width: W - 144}}>
      <div style={{display: 'inline-block', background: C.ink, color: C.bg, fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 2, padding: '5px 14px'}}>PENJAWAT AWAM, 20 OKT 2026</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 104, lineHeight: 0.98, letterSpacing: -4, color: C.ink, marginTop: 20}}>Waze dilarang</div>
      <div style={{marginTop: 18}}>
        <span style={{display: 'inline-block', fontFamily: SANS, fontWeight: 800, fontSize: 84, lineHeight: 1.05, letterSpacing: -3, color: C.bg, background: BRAND.accent, padding: '0 16px 6px', marginLeft: -16}}>AWAK PERLU BUANG?</span>
      </div>
    </div>
    <Grain opacity={0.1} />
  </AbsoluteFill>
);
const COVER_S = 0.5;

// ---------- sound (public/bil/sfxn, reused; no new SFX) ----------
const CUES: Cue[] = [
  {line: 'W01', at: 1.2, sfx: 'stamp_hard', vol: 0.5},
  {line: 'W02', at: 0.6, sfx: 'notif', vol: 0.3},
  {line: 'W02', at: 2.0, sfx: 'notif', vol: 0.3},
  {line: 'W03', at: 0.2, sfx: 'impact_short', vol: 0.3},
  {line: 'W04', at: 0.4, sfx: 'paper_slide', vol: 0.3},
  {line: 'W04', at: 1.6, sfx: 'lock', vol: 0.35},
  {line: 'W04', at: 2.6, sfx: 'cash', vol: 0.3},
  {line: 'W05', at: 0.3, sfx: 'paper_slide', vol: 0.35},
  {line: 'W05', at: 1.4, sfx: 'marker', vol: 0.35},
  {line: 'W05', at: 2.4, sfx: 'marker', vol: 0.35},
  {line: 'W06', at: 0.5, sfx: 'flap', vol: 0.35},
  {line: 'W06', at: 1.4, sfx: 'stamp', vol: 0.45},
  {line: 'W07', at: 0.7, sfx: 'scan', vol: 0.3},
  {line: 'W07', at: 1.3, sfx: 'data_tick', vol: 0.25},
  {line: 'W08', at: 0.3, sfx: 'file_drop', vol: 0.35},
  {line: 'W08', at: 1.6, sfx: 'stamp_hard', vol: 0.45},
  {line: 'W09', at: 0.4, sfx: 'shutter', vol: 0.3},
  {line: 'W10', at: 0.6, sfx: 'engine', vol: 0.2},
  ...[0, 1, 2].map((i) => ({line: 'W10', at: 0.7 + i * 1.15, sfx: 'ping', vol: 0.25})),
  {line: 'W11', at: 0.3, sfx: 'paper_slide', vol: 0.3},
  {line: 'W11', at: 1.2, sfx: 'marker', vol: 0.35},
  {line: 'W11', at: 2.6, sfx: 'vibrate', vol: 0.3},
  ...[0, 1, 2, 3, 4].map((i) => ({line: 'W12', at: 0.4 + i * 0.35, sfx: 'data_tick', vol: 0.2})),
  {line: 'W13', at: 0.6, sfx: 'card_flip', vol: 0.3},
  {line: 'W13', at: 3.2, sfx: 'card_flip', vol: 0.3},
  {line: 'W14', at: 0.4, sfx: 'room', vol: 0.25},
  {line: 'W14', at: 1.6, sfx: 'marker', vol: 0.3},
  ...[0, 1, 2].map((i) => ({line: 'W15', at: 0.8 + i * 1.2, sfx: 'card_flip', vol: 0.28})),
  {line: 'W15', at: 3.2, sfx: 'stamp', vol: 0.35},
  ...[0, 1].map((i) => ({line: 'W16', at: 1.0 + i * 0.9, sfx: 'tick', vol: 0.3})),
  {line: 'W17', at: 0.3, sfx: 'boot', vol: 0.3},
  {line: 'W18', at: 0.1, sfx: 'counter', vol: 0.35},
  {line: 'W18', at: 1.8, sfx: 'glitch', vol: 0.35},
  {line: 'W19', at: 1.8, sfx: 'stamp_hard', vol: 0.45},
  ...[0, 1, 2].map((i) => ({line: 'W20', at: 0.9 + i * 0.6, sfx: 'tick', vol: 0.28})),
  {line: 'W21', at: 0.3, sfx: 'shutter', vol: 0.3},
  {line: 'W21', at: 1.6, sfx: 'impact_short', vol: 0.3},
  {line: 'W22', at: 1.0, sfx: 'tick', vol: 0.3},
  {line: 'W22', at: 2.8, sfx: 'marker', vol: 0.3},
  {line: 'W23', at: 0.6, sfx: 'card_flip', vol: 0.3},
  {line: 'W23', at: 2.2, sfx: 'card_flip', vol: 0.3},
  ...[0, 1, 2, 3].map((i) => ({line: 'W24', at: 1.0 + i * 0.7, sfx: 'tap', vol: 0.3})),
  {line: 'W25', at: 0.5, sfx: 'clock', vol: 0.3},
  ...[0, 1, 2, 3].map((i) => ({line: 'W26', at: 0.6 + i * 0.5, sfx: 'tick2', vol: 0.25})),
  {line: 'W27', at: -2.56, sfx: 'riser', vol: 0.45},
  {line: 'W27', at: 0, sfx: 'bass_drop', vol: 0.7},
];
const IMPACTS: Impact[] = [
  {line: 'W01', at: 1.2, amp: 6},
  {line: 'W18', at: 0, amp: 10},
  {line: 'W27', at: 0, amp: 12, flash: true},
];

export const WazeFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {
    none: NoViz,
    ban: Ban,
    signals: Signals,
    buy: Buy,
    clause: Clause,
    study: Study,
    letter: Letter,
    pm: Pm,
    route: Route,
    privacy: Privacy,
    quotes: Quotes,
    mp: Mp,
    board: Board,
    gobind: Gobind,
    tuju: Tuju,
    down: Down,
    tujucheck: TujuCheck,
    lim: Lim,
    upgrade: Upgrade,
    who: Who,
    delete: Delete,
    options: Options,
    choice: QuestionPremise,
    credits: NoViz,
  },
  cues: CUES,
  impacts: IMPACTS,
  ducks: [],
  audioDir: 'bil',
  cover: {component: WazeCover, seconds: COVER_S, sfx: 'seal', label: {series: 'FOKUS', topic: 'Digital'}},
  motion: 'grammar',
  timeline: TIMELINE,
});
export const wazeTimeline = (fps: number) => silentTimeline(SCRIPT.lines, fps, COVER_S);
