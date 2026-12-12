import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {Cue, Impact, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {Question} from '../../components/silent/Question';
import {PaksiLockup} from '../../components/PaksiLogo';
import {Grain} from '../../components/fx';
import {BRAND, C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {HostelStill, PerdaWorld} from './World';

// FOKUS 17/18 Okt 2026: Perda chairman charged, 15 counts, RM847,107.61, abandoned Perda-Tech hostel.
// First real FOKUS in the ink-line 3D look (backdrop = films/perda/World.tsx). Facts: research/fokus_perda_facts.md.
// Sub judice: charge-sheet and court facts plus his own words only; no "Kenapa" closing; the August remand and the
// 2015 land case stay out (reports never name him). Closing question is about the hostel's status, not guilt.

const NoViz: React.FC<{id: string}> = () => null;

const SCRIPT: SilentScript = {
  chapters: [
    {from: 'L01', label: 'Tuduhan'},
    {from: 'L04', label: 'Asrama'},
    {from: 'L07', label: 'Aliran wang'},
    {from: 'L11', label: 'Seterusnya'},
  ],
  disclosure: '',
  lines: [
    {id: 'L01', dur: 4.6, style: 'hook', text: '15 pertuduhan. RM847,107.', hl: ['RM847,107'], viz: 'none'},
    {id: 'L02', dur: 6.2, text: 'Pengerusi Perda, Shaik Hussein Mydin, 53, mengaku tidak bersalah di Mahkamah Sesyen George Town, 15 Okt.', hl: ['mengaku tidak bersalah'], src: 'The Star, The Vibes, Malaysiakini, 15 Okt', viz: 'none'},
    {id: 'L03', dur: 6.4, text: 'Perda ialah Lembaga Kemajuan Wilayah Pulau Pinang, di bawah KKDW. Dia juga Ahli Majlis Tertinggi UMNO.', hl: ['Ahli Majlis Tertinggi UMNO'], src: 'RTM, FMT, The Star', viz: 'none'},
    {id: 'L04', dur: 5.8, text: 'Kes ini tentang satu blok asrama 10 tingkat yang terbengkalai di Perda-Tech, Bukit Panchor.', hl: ['asrama 10 tingkat'], src: 'The Star, The Vibes, The Edge', viz: 'none'},
    {id: 'L05', dur: 4.6, text: 'Kontrak untuk siapkan asrama itu bernilai RM23.27 juta.', hl: ['RM23.27 juta'], src: 'The Edge, The Vibes', viz: 'none'},
    {id: 'L06', dur: 5.4, text: 'Sudah siap atau belum? Setakat 17 Okt, kami belum jumpa laporan tentang statusnya.', hl: ['belum jumpa laporan'], viz: 'none'},
    {id: 'L07', dur: 5.2, text: 'Pertuduhan: dia terima wang supaya ATSH Management Sdn Bhd dilantik subkontraktor.', hl: ['Pertuduhan:'], src: 'Bernama, The Star', viz: 'none'},
    {id: 'L08', dur: 6.4, text: 'Wang itu didakwa datang daripada pengarah ATSH, Datuk R. Albert Suresh, melalui Aliran Ilham Sdn Bhd.', hl: ['Aliran Ilham Sdn Bhd.'], src: 'The Vibes, The Edge, Bernama', viz: 'none'},
    {id: 'L09', dur: 6.0, text: '15 transaksi, 26 Jun 2025 hingga 9 Julai 2026, di Bank Islam Bandar Baru Perda.', hl: ['15 transaksi,'], src: 'Bernama, The Star', viz: 'none'},
    {id: 'L10', dur: 5.4, text: 'Paling kecil RM45.51. Paling besar RM244,620. Jumlah RM847,107.61.', hl: ['RM244,620.'], src: 'The Star, Bernama', viz: 'amounts'},
    {id: 'L11', dur: 6.6, text: 'Setiap pertuduhan boleh membawa penjara hingga 20 tahun dan denda sekurang-kurangnya 5 kali nilai suapan.', hl: ['20 tahun'], src: 'Akta SPRM 2009, seksyen 16 dan 24', viz: 'none'},
    {id: 'L12', dur: 5.4, text: 'Jaminan RM300,000. Pasport diserahkan. Kes disebut semula 8 Jan 2027.', hl: ['8 Jan 2027.'], src: 'The Star, The Vibes', viz: 'date'},
    {id: 'L13', dur: 6.8, text: 'Kepada The Star, dia kata mahu buktikan dirinya tidak bersalah. Kuasa tender terbuka, katanya, di bawah KKDW, bukan Perda.', hl: ['tidak bersalah.'], src: 'The Star, 16 Okt', viz: 'none'},
    {id: 'L14', dur: 6.8, text: 'Pemberi suapan pun boleh didakwa, seksyen 17(b). Setakat 17 Okt, kami belum jumpa laporan pemberi didakwa.', hl: ['belum jumpa laporan'], src: 'Akta SPRM 2009, seksyen 17(b) dan 24', viz: 'none'},
    {id: 'L15', dur: 5.4, style: 'hook', text: 'Bila patut Perda dedahkan status asrama ini?', hl: ['Bila patut'], viz: 'question'},
    {
      id: 'L16',
      dur: 8.4,
      style: 'credits',
      text: 'Sumber: The Star (15 dan 16 Okt), The Vibes, Malaysiakini, The Edge, Bernama, FMT, RTM, Akta SPRM 2009. Foto: TVS (15 Okt), Timothy Tye (penang-traveltips.com), Perda-Tech. Logo: Perda; SPRM (Wikimedia, domain awam); Bank Islam (Wikimedia, CC BY-SA 3.0). Peta: © OpenStreetMap contributors (ODbL). Asrama dan blok kampus ialah ilustrasi 3D.',
      viz: 'credits',
    },
  ],
};

/** Paper-and-amber card style used by the date and amount overlays. */
const card = {background: 'rgba(5,5,5,0.94)', border: `3px solid ${C.ink}`, padding: '16px 24px 14px'} as const;
const Amounts: React.FC<{id: string}> = () => (
  <div style={{position: 'absolute', left: 72, top: 1180, display: 'flex', gap: 24}}>
    {[
      ['PALING KECIL', 'RM45.51'],
      ['PALING BESAR', 'RM244,620'],
    ].map(([k, v]) => (
      <div key={k} style={{...card, transform: `rotate(${k === 'PALING KECIL' ? -2 : 2}deg)`}}>
        <div style={{fontFamily: MONO, fontSize: 21, letterSpacing: 2, color: C.mid}}>{k}</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 60, color: BRAND.accent, lineHeight: 1.05}}>{v}</div>
      </div>
    ))}
  </div>
);
const DateCard: React.FC<{id: string}> = () => (
  <div style={{position: 'absolute', left: 72, top: 1180, ...card, transform: 'rotate(-2deg)'}}>
    <div style={{fontFamily: MONO, fontSize: 21, letterSpacing: 2, color: C.mid}}>SEBUTAN SEMULA, PENGURUSAN KES</div>
    <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 72, color: BRAND.accent, lineHeight: 1.05}}>8 Jan 2027</div>
    <div style={{borderTop: `2px dashed ${C.dim}`, marginTop: 10, paddingTop: 8, fontFamily: MONO, fontSize: 19, color: C.mid}}>JAMINAN RM300,000, SEORANG PENJAMIN</div>
  </div>
);

/** Real face on the cover (TVS, 15 Okt), framed like the house photo card. */
const CoverPhoto: React.FC = () => (
  <div style={{position: 'absolute', left: 664, top: 522, width: 316}}>
    <div style={{position: 'relative', width: 316, height: 432, boxShadow: '0 24px 60px rgba(0,0,0,0.7)'}}>
      <Img src={staticFile('shared/assets/shaik_hussein_2026-10-15_tvs.jpg')} style={{width: 316, height: 432, objectFit: 'cover', filter: 'grayscale(1) contrast(1.15) brightness(0.95)'}} />
      <div style={{position: 'absolute', left: -6, top: -6, width: 34, height: 34, borderLeft: `5px solid ${BRAND.accent}`, borderTop: `5px solid ${BRAND.accent}`}} />
      <div style={{position: 'absolute', right: -6, bottom: -6, width: 34, height: 34, borderRight: `5px solid ${BRAND.accent}`, borderBottom: `5px solid ${BRAND.accent}`}} />
    </div>
    <div style={{display: 'inline-block', marginTop: 12, background: BRAND.accent, color: C.bg, fontFamily: MONO, fontWeight: 500, fontSize: 20, letterSpacing: 1.5, padding: '3px 10px'}}>SHAIK HUSSEIN MYDIN</div>
    <div style={{fontFamily: MONO, fontSize: 13, color: C.mid, marginTop: 6}}>FOTO: TVS, 15 OKT 2026</div>
  </div>
);

const PerdaCover: React.FC = () => (
  <AbsoluteFill style={{background: C.bg}}>
    <HostelStill />
    <AbsoluteFill style={{background: `linear-gradient(to bottom, ${C.bg} 0%, rgba(5,5,5,0.55) 14%, rgba(5,5,5,0) 30%, rgba(5,5,5,0) 46%, rgba(5,5,5,0.88) 56%, ${C.bg} 64%)`}} />
    <div style={{position: 'absolute', left: 72, top: 268}}>
      <PaksiLockup height={46} color={C.ink} accent={BRAND.accent} />
    </div>
    <CoverPhoto />
    <div style={{position: 'absolute', left: 72, top: 1000, width: W - 144}}>
      <div style={{display: 'inline-block', background: BRAND.accent, color: C.bg, fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 2, padding: '5px 14px'}}>MAHKAMAH SESYEN GEORGE TOWN</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 84, lineHeight: 1, letterSpacing: -3, color: C.ink, marginTop: 22}}>Pengerusi Perda dituduh</div>
      <div style={{marginTop: 14}}>
        <span style={{display: 'inline-block', fontFamily: SANS, fontWeight: 800, fontSize: 104, lineHeight: 1, letterSpacing: -4, color: BRAND.accent, whiteSpace: 'nowrap'}}>15 PERTUDUHAN</span>
      </div>
      <div style={{marginTop: 10}}>
        <span style={{display: 'inline-block', fontFamily: SANS, fontWeight: 800, fontSize: 150, lineHeight: 1, letterSpacing: -6, color: C.bg, background: BRAND.accent, padding: '0 18px 8px', marginLeft: -18}}>RM847,107</span>
      </div>
      <div style={{fontFamily: MONO, fontSize: 15, letterSpacing: 1, color: C.mid, marginTop: 22}}>ASRAMA DALAM GAMBAR IALAH ILUSTRASI 3D</div>
    </div>
    <Grain opacity={0.1} />
  </AbsoluteFill>
);
const COVER_S = 0.5;

const CUES: Cue[] = [
  {line: 'L01', at: 0.35, sfx: 'gavel', vol: 0.6},
  ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({line: 'L02', at: 0.3 + i * 0.6, sfx: 'step', vol: 0.22})),
  {line: 'L03', at: 0.6, sfx: 'marker', vol: 0.4},
  {line: 'L04', at: 0.5, sfx: 'whip', vol: 0.3},
  {line: 'L05', at: 0.5, sfx: 'register', vol: 0.4},
  {line: 'L06', at: 0.6, sfx: 'ping', vol: 0.35},
  {line: 'L07', at: 0.8, sfx: 'paper_slide', vol: 0.45},
  ...[0, 1, 2].map((i) => ({line: 'L08', at: 2.0 + i * 0.9, sfx: 'coin_drop', vol: 0.35})),
  ...Array.from({length: 15}, (_, i) => ({line: 'L09', at: 0.9 + i * 0.28, sfx: 'tick', vol: 0.28})),
  {line: 'L10', at: 0.5, sfx: 'counter', vol: 0.35},
  {line: 'L11', at: 0.6, sfx: 'gavel', vol: 0.5},
  {line: 'L12', at: 0.7, sfx: 'stamp', vol: 0.5},
  {line: 'L13', at: 0.5, sfx: 'paper_slide', vol: 0.35},
  {line: 'L14', at: 1.0, sfx: 'ping', vol: 0.35},
  {line: 'L15', at: -2.56, sfx: 'riser', vol: 0.45},
  {line: 'L15', at: 0, sfx: 'bass_drop', vol: 0.7},
];
const IMPACTS: Impact[] = [
  {line: 'L01', at: 0.35, amp: 8},
  {line: 'L15', at: 0, amp: 12, flash: true},
];

export const PerdaFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {none: NoViz, amounts: Amounts, date: DateCard, question: Question, credits: NoViz},
  cues: CUES,
  impacts: IMPACTS,
  ducks: [],
  audioDir: 'bil',
  backdrop: PerdaWorld,
  cover: {component: PerdaCover, seconds: COVER_S, sfx: 'seal', label: {series: 'FOKUS', topic: 'Rasuah'}},
  motion: 'grammar',
});
export const perdaTimeline = (fps: number) => silentTimeline(SCRIPT.lines, fps, COVER_S);
