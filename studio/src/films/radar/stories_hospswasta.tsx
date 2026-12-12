// FOKUS on the RADAR engine, built Isnin 7 Dis 2026 (user pick #17 from the 21:15 recent-news list). Peg: Anwar at the KKM monthly
// assembly, Putrajaya, 7 Dis (Bernama BM via Utusan Sarawak + TVS): asked Dzulkefly to keep monitoring private hospital charges;
// profits mostly to companies, not doctors. Follow-up FMT 7 Dis 21:22: Dr Zainal Ariffin Omar, KKM powers cover doctors' fees only,
// 60-70% of costs are non-professional. Facts research/fokus_hospswasta_facts.md + _qa.md, plan + Fable MUSTs research/plan_hospswasta.md.
// Nationwide: whole Malaysia lit as one, one chip, slow push toward Putrajaya. Hero: NEW FAMILY "receipt: itemised bill" (ILUSTRASI)
// + real footage (KiniTV clip). Cover C (post before: A). Kit stealth 275; hero SFX receipt (2 posts before: scan, stamp).
import React from 'react';
import {ARRIVE, LEAVE, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from './Radar';
import {SEASIA, WORLD} from './card';
import {MY_VIEW, MalaysiaLand} from './malaysiaLand';
import {minSOf} from './summary/fxSummary';
import {SummaryBeat} from './summary/types';
import {
  ASK, BILL_CUES, BILL_S, BillBeat, OTHER_CUES, OTHER_S, OtherBeat, PAC_CUES, PAC_S, PacBeat, S,
  SHARE_CUES, SHARE_S, ShareBeat, TIPS_CUES, TIPS_S, TipsBeat,
} from './hospswasta/Beats';
import {CLIP_S, ClipBeat} from './hospswasta/Clip';

const HOLD = 2.9;
const BILL_AT = 7.2; // head (11 words) + brief (10) read over the map from frame 0
const SHARE_AT = BILL_AT + BILL_S;
const CLIP_AT = SHARE_AT + SHARE_S;
const PAC_AT = CLIP_AT + CLIP_S;
const OTHER_AT = PAC_AT + PAC_S;
const TIPS_AT = OTHER_AT + OTHER_S; // Fable stills: rail cut, the summary carries its three facts
const SUM_FROM = TIPS_AT + TIPS_S;
const MY_CHIP: [number, number] = [3.4, 108.2];
const PUTRAJAYA = {lat: 3.6, lon: 102.2, alt: 3000, tilt: 0, head: 0};

const STATUS: SummaryBeat = {
  kind: 'known',
  from: 0,
  to: 0,
  known: [
    {text: 'Anwar meminta KKM memantau caj hospital swasta.', src: 'BERNAMA, 7 DIS'},
    {text: 'PAC mengesyorkan Akta 586 dipinda.', src: 'DEWAN RAKYAT, 25 JUN'},
    {text: 'Pindaan Akta 586 belum dibentangkan.', src: 'THE STAR, 3 DIS'},
  ],
  unknown: ['Bilakah pindaan Akta 586 dibentangkan?', 'Caj apakah yang akan dikawal?'],
};
const SUM_TO = SUM_FROM + Math.ceil(Math.max(minSOf(STATUS, ASK) + 0.5, 9) * 10) / 10;
const DUR = Math.round((SUM_TO + 0.4) * 20) / 20;
export const TIMES = {BILL_AT, SHARE_AT, CLIP_AT, PAC_AT, OTHER_AT, TIPS_AT, SUM_FROM, DUR};

const Over: React.FC<OverlayProps> = (p) => <MalaysiaLand {...p} out={HOLD} chipAt={MY_CHIP} />;
const Top: React.FC<OverlayProps> = ({t}) => {
  const cards = prog(t, BILL_AT - 0.3, BILL_AT + 0.1) * (1 - prog(t, SUM_FROM, SUM_FROM + 0.4, LEAVE));
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.86)', opacity: cards}} />
      <BillBeat T={t - BILL_AT} />
      <ShareBeat T={t - SHARE_AT} />
      <ClipBeat t={t} at={CLIP_AT} />
      <PacBeat T={t - PAC_AT} />
      <OtherBeat T={t - OTHER_AT} />
      <TipsBeat T={t - TIPS_AT} />
    </>
  );
};
const myLit = (t: number) => 0.3 * prog(t, 0.6, 1.4, ARRIVE);

export const hospswasta: Story = {
  motion: 'grammar',
  look: 'v2',
  stage: 'tall',
  intro: 'calm',
  map: 'hd',
  floor: true,
  kit: {style: 'stealth', seed: 275},
  label: {series: 'FOKUS', topic: 'Kesihatan'},
  coverCard: {
    layout: 'C',
    kicker: 'PUTRAJAYA, 7 DIS',
    big: [{w: 'CAJ HOSPITAL SWASTA', s: 'a'}, {w: '\nANWAR MINTA KKM'}, {w: '\nPANTAU CAJ'}],
    bigSize: 78,
    sub: 'Menurut KKM, Akta 586 hanya mengawal yuran doktor.',
    hero: {kind: 'image', src: 'radar/hospswasta/cover_hero.jpg', w: 1300, top: 140, tag: {text: 'ILUSTRASI', x: 112, y: 640}},
  },
  dur: DUR,
  date: '08//DIS//2026',
  tag: 'PUTRAJAYA, ISNIN 7 DIS',
  headSize: 56,
  head: [[{w: S.head1, s: 'a'}], [{w: S.head2, s: 'a'}], [{w: S.head3, s: 'b'}]],
  brief: S.brief,
  pill: 'BERNAMA',
  sources: [
    'utusansarawak.com.my (7 Dis, Bernama): PM Anwar arah KKM pantau, cari kaedah kekang hospital swasta kenakan caj berlebihan',
    'freemalaysiatoday.com (7 Dis): Change laws to regulate private hospital charges, says health expert',
    'codeblue.galencentre.org (8 Dis 2025): MOH mulls broadening regulatory scope over private hospital charges',
    'nst.com.my (25 Jun 2026): PAC: Some private hospitals charging for items normally included in room fees',
    'thestar.com.my (3 Dis): Tighter controls on private hospital charges planned',
    'thestar.com.my (10 Feb): Medical price guide launched',
  ],
  barcode: ['PAKSI\\FOKUS', '08.12.2026', 'PUTRAJAYA'],
  patches: [WORLD, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'}],
  hl: {'seasia_malaysia.png': myLit},
  cam: [
    {t: 0, ...MY_VIEW},
    {t: HOLD, ...MY_VIEW},
    {t: DUR, ...PUTRAJAYA},
  ],
  seals: [],
  badges: [],
  pins: [],
  overlay: Over,
  top: Top,
  summary: {
    beats: [{...STATUS, from: SUM_FROM, to: SUM_TO}],
    ask: ASK,
    credit: 'SUMBER: BERNAMA (7 DIS 2026); FMT (7 DIS 2026); CODEBLUE (8 DIS 2025); NST (25 JUN 2026); THE STAR (3 DIS, 10 FEB 2026). VIDEO: KINITV. BIL: ILUSTRASI PAKSI. IMEJ SATELIT: ESRI',
  },
  cues: [
    {at: 0.4, sfx: 'ping', vol: 0.3},
    {at: HOLD, sfx: 'whoosh', vol: 0.22},
    {at: BILL_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: BILL_AT + BILL_CUES.print, sfx: 'receipt', vol: 0.26},
    {at: BILL_AT + BILL_CUES.inB, sfx: 'tick', vol: 0.18},
    {at: BILL_AT + BILL_CUES.outB, sfx: 'blip', vol: 0.18},
    {at: SHARE_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: SHARE_AT + SHARE_CUES.bar, sfx: 'tick', vol: 0.16},
    {at: SHARE_AT + SHARE_CUES.b, sfx: 'tick', vol: 0.14},
    {at: CLIP_AT + 0.05, sfx: 'cut', vol: 0.14},
    {at: PAC_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: PAC_AT + PAC_CUES.big, sfx: 'tick', vol: 0.18},
    ...PAC_CUES.items.map((s) => ({at: PAC_AT + s, sfx: 'tick', vol: 0.13})),
    {at: OTHER_AT + 0.1, sfx: 'cut', vol: 0.16},
    {at: OTHER_AT + OTHER_CUES.b, sfx: 'tick', vol: 0.14},
    {at: TIPS_AT + 0.1, sfx: 'cut', vol: 0.16},
    ...TIPS_CUES.t.map((s) => ({at: TIPS_AT + s, sfx: 'tick', vol: 0.14})),
  ],
};

export const FokusHospSwasta = makeRadar(hospswasta);
