import React from 'react';
import {AbsoluteFill, Img, Sequence, staticFile} from 'remotion';
import {Cue, Impact, SilentScript, makeSilentFilm, silentTimeline} from '../../components/silent/SilentFilm';
import {Question} from '../../components/silent/Question';
import {PaksiLockup} from '../../components/PaksiLogo';
import {Grain} from '../../components/fx';
import {RailNode} from '../../components/silent/EventRail';
import {BlenderShot, useShotAnchor} from '../../components/blender/BlenderShot';
import {BRAND, C, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, prog} from '../../lib/motion';
import {useBeat} from '../../lib/timeline';
import klcc from '../../../public/blender/th_klcc/anchors.json';
import {Accused, Balance17, Balance25, Cases, Charge, Flip, Flow, Guarantee, Minister, Premise, Pwc, Rates, Rci, Rescue, Reval, Rule} from './VizTh';

// FOKUS, 22 Okt 2026: the Tabung Haji hibah charge explained (user: the RADAR was too fast to understand). Claim table:
// research/fokus_th_facts.md (ids in comments). Charged, not convicted: "didakwa" throughout; the RM3.3 bilion went to
// depositors, said on screen. Closing (user pick 22 Okt): the TH Act question, premise = minister's 11 Ogos amendment pledge. The 3D city is the Blender shot from the RADAR (tools/blender/city.py shot:th_klcc).

const NoViz: React.FC<{id: string}> = () => null;
export const QUESTION = 'Apa patut diubah dalam Akta TH supaya hibah tak melebihi untung?';
export const PREMISE = 'MENTERI AGAMA, DEWAN RAKYAT 11 OGOS 2026: AKTA TABUNG HAJI AKAN DIPINDA';

const SCRIPT: SilentScript = {
  chapters: [
    {from: 'T01', label: 'Pertuduhan'},
    {from: 'T04', label: 'Apa itu hibah'},
    {from: 'T07', label: 'Kertas kerja'},
    {from: 'T13', label: 'Akaun sebenar'},
    {from: 'T19', label: 'Duit penyimpan'},
  ],
  disclosure: '',
  lines: [
    // C2 / C1, C3
    {id: 'T01', dur: 4.6, style: 'hook', text: 'Hibah Tabung Haji 2017: kira-kira RM3.3 bilion.', hl: ['RM3.3 bilion.'], viz: 'none'},
    {id: 'T02', dur: 7.4, text: 'Hari ini, bekas CEO dan bekas CFO TH didakwa menipu lembaga pengarah supaya hibah itu dapat dibayar.', hl: ['didakwa menipu'], viz: 'accused'},
    {id: 'T03', dur: 4.0, style: 'hook', text: 'Apa sebenarnya didakwa? Duit penyimpan selamat?', hl: ['Duit penyimpan'], viz: 'none'},
    // H1 / H2 / H3, H4
    {id: 'T04', dur: 5.6, text: 'Hibah ialah bahagian untung TH yang dibayar kepada penyimpan setiap tahun.', hl: ['bahagian untung'], viz: 'flow'},
    {id: 'T05', dur: 7.0, text: 'Akta Tabung Haji kata hibah hanya boleh dibayar jika aset tidak kurang daripada liabiliti, dan ada untung.', hl: ['hanya boleh dibayar'], viz: 'rule'},
    {id: 'T06', dur: 6.0, text: '7 Feb 2018: TH umum hibah 2017 sebanyak 6.25% kepada 8.7 juta penyimpan.', hl: ['6.25%'], viz: 'rates'},
    // C2 / C2 / P1 / P2
    {id: 'T07', dur: 6.6, text: '9 Feb 2018, dua hari kemudian: satu kertas kerja dibentang kepada lembaga pengarah di Menara TH.', hl: ['dua hari kemudian:'], viz: 'none'},
    {id: 'T08', dur: 7.0, text: 'Pertuduhan: kertas itu cadang nilai tiga hartanah TH dinaikkan, walau tahu nilai pasaran lebih rendah.', hl: ['dinaikkan,'], viz: 'none'},
    {id: 'T09', dur: 7.0, text: 'Semakan PwC pada 2018 jumpa rugi nilai ketiga-tiga hartanah itu tidak dicatat dalam akaun 2017.', hl: ['tidak dicatat'], viz: 'pwc'},
    {id: 'T10', dur: 3.8, text: 'Kenapa nilai bangunan boleh ubah untung?', hl: ['ubah untung?'], viz: 'reval'},
    {id: 'T11', dur: 7.0, text: 'Ikut piawaian akaun, kenaikan nilai hartanah pelaburan dikira untung tahun itu, walau tiada wang masuk.', hl: ['dikira untung'], viz: 'reval'},
    {id: 'T12', dur: 4.6, text: 'Untung lebih tinggi, ruang untuk hibah lebih besar.', hl: ['hibah lebih besar.'], viz: 'reval'},
    // R1 / R1 / R2, R3 / R4 / R4 / R4
    {id: 'T13', dur: 6.6, text: '10 Dis 2018: akaun 2017 dibentang di Parlimen. Aset TH kurang RM4.1 bilion daripada liabiliti.', hl: ['kurang RM4.1 bilion'], viz: 'balance17'},
    {id: 'T14', dur: 5.6, text: 'Menteri ketika itu kata hibah sejak 2014 dibayar tidak mengikut Akta.', hl: ['tidak mengikut Akta.'], viz: 'minister'},
    {id: 'T15', dur: 6.8, text: '1 Jan 2019: TH diletak bawah pengawasan Bank Negara. Aset bermasalah dipindah ke syarikat milik kerajaan.', hl: ['Bank Negara.'], viz: 'rescue'},
    {id: 'T16', dur: 5.2, text: '29 Jul 2026: laporan RCI. Akaun 2017 lapor untung RM3.4 bilion.', hl: ['untung RM3.4 bilion.'], viz: 'flip'},
    {id: 'T17', dur: 4.6, text: 'Sepatutnya rugi bersih RM1.4 bilion.', hl: ['rugi bersih RM1.4 bilion.'], viz: 'flip', reveal: true},
    {id: 'T18', dur: 5.6, text: 'RCI juga dapati hibah 2014 hingga 2017 melebihi kemampuan kewangan TH.', hl: ['melebihi kemampuan'], viz: 'rci'},
    // R5 / T1 / T1 / C2
    {id: 'T19', dur: 7.4, text: 'Kes ini bukan yang pertama. 14 Sep lalu, bekas menteri Jamil Khir didakwa berkait aset TH di Arab Saudi.', hl: ['bukan yang pertama.'], viz: 'cases'},
    {id: 'T20', dur: 6.8, text: 'Duit penyimpan? Kementerian Kewangan kata akhir 2025, aset TH RM98.6 bilion, melebihi liabiliti.', hl: ['melebihi liabiliti.'], viz: 'balance25'},
    {id: 'T21', dur: 5.0, text: 'Simpanan dijamin kerajaan bawah Seksyen 24 Akta Tabung Haji.', hl: ['dijamin kerajaan'], viz: 'guarantee'},
    {id: 'T22', dur: 6.2, text: 'Kes disebut semula 8 Dis. Kedua-dua tertuduh mengaku tidak bersalah.', hl: ['mengaku tidak bersalah.'], viz: 'charge'},
    {id: 'T23', dur: 6.4, style: 'hook', text: QUESTION, hl: ['Apa patut diubah'], viz: 'choice'},
    {
      id: 'T24',
      dur: 8.0,
      style: 'credits',
      text: 'Sumber: Bernama, Sinar Harian, The Star, NST, The Edge, Malaysiakini, The Vibes, Business Today, Kementerian Kewangan, IFRS (IAS 40). Model 3D bandar: © OpenStreetMap contributors (ODbL), ketinggian sebahagian bangunan anggaran.',
      viz: 'credits',
    },
  ],
};

/** The date rail (motion grammar): 7 Feb 2018 to the RCI report. */
const TIMELINE: RailNode[] = [
  {line: 'T06', label: '7 FEB 2018'},
  {line: 'T07', label: '9 FEB 2018'},
  {line: 'T13', label: '10 DIS 2018'},
  {line: 'T15', label: '1 JAN 2019'},
  {line: 'T16', label: '29 JUL 2026'},
];

const QuestionPremise: React.FC<{id: string}> = ({id}) => (
  <>
    <Question id={id} />
    <Premise id={id} text={PREMISE} />
  </>
);

// ---------- backdrop: a still of the 3D city for the opening, the moving Blender shot for the working-paper lines ----------
const AMBER = BRAND.accent;
const Tag3D: React.FC<{anchor: string; label: string; sub?: string; k: number; dy: number}> = ({anchor, label, sub, k, dy}) => {
  const a = useShotAnchor(anchor);
  if (!a.visible || k <= 0) return null;
  const y = a.y + dy;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <line x1={a.x} y1={a.y} x2={a.x} y2={y} stroke={AMBER} strokeWidth={3} />
        <circle cx={a.x} cy={a.y} r={9} fill={AMBER} />
      </svg>
      <div style={{position: 'absolute', top: y, right: Math.max(1080 - a.x - 6, 40), background: 'rgba(5,5,5,0.9)', border: `2px solid ${AMBER}`, padding: '6px 14px', whiteSpace: 'nowrap'}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 34, color: C.ink}}>{label}</div>
        {sub ? <div style={{fontFamily: MONO, fontSize: 22, color: AMBER, marginTop: 2}}>{sub}</div> : null}
      </div>
    </div>
  );
};
const TopShade: React.FC = () => <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 640, background: 'linear-gradient(to bottom, rgba(5,5,5,0.94) 0%, rgba(5,5,5,0.86) 70%, rgba(5,5,5,0) 100%)'}} />;
const OPEN_IDS = ['T01', 'T02', 'T03'];
const CITY_IDS = ['T07', 'T08'];
const Backdrop: React.FC = () => {
  const {frame, fps, at, active} = useBeat();
  const id = active.id;
  if (OPEN_IDS.includes(id)) {
    const t = (frame - at('T01')) / fps;
    return (
      <>
        <Img src={staticFile('radar/th_cover.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.04 + t * 0.006})`, opacity: id === 'T02' ? 0.35 : 0.8}} />
        <TopShade />
      </>
    );
  }
  if (CITY_IDS.includes(id)) {
    const t = (frame - at('T07')) / fps;
    return (
      <>
        <Sequence from={at('T07')} durationInFrames={at('T09') - at('T07')} layout="none">
          <BlenderShot shot="th_klcc" data={klcc} rate={0.48}>
            <Tag3D anchor="menara_th" label="Menara TH" sub="KERTAS KERJA, 9 FEB 2018" k={prog(t, 1.2, 1.6, ARRIVE) * (1 - prog(t, 6.0, 6.4))} dy={140} />
            <Tag3D anchor="th_platinum" label="TH Platinum Park" sub="SATU DARIPADA 3 HARTANAH" k={prog(t, 7.4, 7.8, ARRIVE)} dy={60} />
          </BlenderShot>
        </Sequence>
        <TopShade />
        <div style={{position: 'absolute', right: 72, top: 1290, fontFamily: MONO, fontSize: 18, color: C.mid}}>MODEL 3D: OPENSTREETMAP</div>
      </>
    );
  }
  return null;
};

// ---------- cover: the 3D city with the amber TH towers ----------
const ThCover: React.FC = () => (
  <AbsoluteFill style={{background: C.bg}}>
    <Img src={staticFile('radar/th_cover.png')} style={{position: 'absolute', left: 0, top: -80, width: '100%', height: 1920, objectFit: 'cover'}} />
    <AbsoluteFill style={{background: `linear-gradient(to bottom, ${C.bg} 0%, rgba(5,5,5,0.3) 18%, rgba(5,5,5,0) 40%, rgba(5,5,5,0.85) 56%, ${C.bg} 62%)`}} />
    <div style={{position: 'absolute', left: 72, top: 268}}>
      <PaksiLockup height={46} color={C.ink} accent={BRAND.accent} />
    </div>
    <div style={{position: 'absolute', left: 72, top: 1150, width: W - 144}}>
      <div style={{display: 'inline-block', background: C.ink, color: C.bg, fontFamily: MONO, fontWeight: 500, fontSize: 26, letterSpacing: 2, padding: '5px 14px'}}>TABUNG HAJI, 22 OKT 2026</div>
      <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 104, lineHeight: 0.98, letterSpacing: -4, color: C.ink, marginTop: 20}}>Hibah RM3.3 bilion</div>
      <div style={{marginTop: 18}}>
        <span style={{display: 'inline-block', fontFamily: SANS, fontWeight: 800, fontSize: 80, lineHeight: 1.05, letterSpacing: -3, color: C.bg, background: BRAND.accent, padding: '0 16px 6px', marginLeft: -16}}>APA DIDAKWA?</span>
      </div>
      <div style={{fontFamily: MONO, fontSize: 15, letterSpacing: 1, color: C.mid, marginTop: 20}}>MODEL 3D KUALA LUMPUR: © OPENSTREETMAP CONTRIBUTORS</div>
    </div>
    <Grain opacity={0.1} />
  </AbsoluteFill>
);
const COVER_S = 0.5;

// ---------- sound (public/bil/sfxn, reused; no new SFX) ----------
const CUES: Cue[] = [
  {line: 'T01', at: 0.3, sfx: 'cash', vol: 0.35},
  {line: 'T02', at: 0.6, sfx: 'gavel', vol: 0.35},
  {line: 'T02', at: 2.6, sfx: 'card_flip', vol: 0.3},
  {line: 'T03', at: 0.2, sfx: 'impact_short', vol: 0.3},
  ...[0, 1, 2].map((i) => ({line: 'T04', at: 0.5 + i * 0.8, sfx: 'tick', vol: 0.28})),
  {line: 'T04', at: 3.0, sfx: 'counter', vol: 0.3},
  ...[0, 1].map((i) => ({line: 'T05', at: 0.8 + i * 0.8, sfx: 'card_flip', vol: 0.3})),
  {line: 'T05', at: 2.8, sfx: 'stamp', vol: 0.4},
  {line: 'T06', at: 0.5, sfx: 'chart', vol: 0.35},
  {line: 'T07', at: 0.3, sfx: 'flyby', vol: 0.3},
  {line: 'T07', at: 1.2, sfx: 'paper_slide', vol: 0.35},
  {line: 'T08', at: 0.8, sfx: 'marker', vol: 0.3},
  ...[0, 1, 2].map((i) => ({line: 'T09', at: 0.6 + i * 0.7, sfx: 'data_tick', vol: 0.25})),
  {line: 'T09', at: 3.2, sfx: 'stamp', vol: 0.35},
  {line: 'T10', at: 0.4, sfx: 'scan', vol: 0.25},
  {line: 'T11', at: 1.2, sfx: 'swoosh_up', vol: 0.35},
  {line: 'T11', at: 2.6, sfx: 'cash', vol: 0.35},
  {line: 'T12', at: 0.4, sfx: 'register', vol: 0.3},
  {line: 'T13', at: 0.6, sfx: 'chart', vol: 0.35},
  {line: 'T13', at: 2.2, sfx: 'impact_short', vol: 0.35},
  {line: 'T14', at: 0.6, sfx: 'room', vol: 0.25},
  ...[0, 1, 2].map((i) => ({line: 'T15', at: 0.5 + i * 1.0, sfx: 'file_drop', vol: 0.3})),
  {line: 'T16', at: 0.6, sfx: 'chart', vol: 0.35},
  {line: 'T17', at: 2.2, sfx: 'stamp_hard', vol: 0.45},
  {line: 'T18', at: 0.6, sfx: 'card_flip', vol: 0.3},
  ...[0, 1].map((i) => ({line: 'T19', at: 0.6 + i * 1.0, sfx: 'gavel', vol: 0.3})),
  {line: 'T20', at: 0.6, sfx: 'chart', vol: 0.35},
  {line: 'T21', at: 0.8, sfx: 'lock', vol: 0.35},
  {line: 'T22', at: 0.6, sfx: 'card_flip', vol: 0.3},
  {line: 'T23', at: -2.56, sfx: 'riser', vol: 0.45},
  {line: 'T23', at: 0, sfx: 'bass_drop', vol: 0.7},
];
const IMPACTS: Impact[] = [
  {line: 'T01', at: 0.3, amp: 6},
  {line: 'T17', at: 0, amp: 10},
  {line: 'T23', at: 0, amp: 12, flash: true},
];

export const ThFilm = makeSilentFilm({
  script: SCRIPT,
  viz: {
    none: NoViz,
    accused: Accused,
    flow: Flow,
    rule: Rule,
    rates: Rates,
    pwc: Pwc,
    reval: Reval,
    balance17: Balance17,
    minister: Minister,
    rescue: Rescue,
    flip: Flip,
    rci: Rci,
    cases: Cases,
    balance25: Balance25,
    guarantee: Guarantee,
    charge: Charge,
    choice: QuestionPremise,
    credits: NoViz,
  },
  cues: CUES,
  impacts: IMPACTS,
  ducks: [],
  audioDir: 'bil',
  backdrop: Backdrop,
  cover: {component: ThCover, seconds: COVER_S, sfx: 'seal', label: {series: 'FOKUS', topic: 'Mahkamah'}},
  motion: 'grammar',
  timeline: TIMELINE,
});
export const thTimeline = (fps: number) => silentTimeline(SCRIPT.lines, fps, COVER_S);
