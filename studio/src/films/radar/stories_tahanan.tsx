import React from 'react';
import {C} from '../../lib/theme';
import {SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, LEAVE, prog} from '../../lib/motion';
import {AMBER, MONO, PAPER, ramp, span} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {Band, Head, Rule, SEASIA, WORLD} from './card';
import {LL} from './fxBold';
import {emblem} from './emblems';

// Facts: research/radar_noorizwan_tahanan_facts.md (25 Okt 2026). Noorizwan Zulkefly, 42, held by Cheras district police
// on Saturday 19 Sep (drugs, house-breaking and theft), taken to Hospital Canselor Tuanku Muhriz (HUKM) on 30 Sep, died
// 1 Okt at 1.52 am. Bukit Aman JIPS (Bernama 24 Okt 12:05): no injuries to internal organs, several external injuries, cause
// awaits lab analysis; classed as sudden death; 78 witnesses recorded; referred to the IPCC (s.26 Act 839). v2 (independent
// re-check): police wording exact ("tiada kecederaan pada organ dalaman", not FMT's "no internal bleeding"), "dirujuk", IGP's
// "kecederaan luar biasa", the IPCC referral.
// Family's lawyers, Lawyers for Liberty (25 Okt): the HUKM post-mortem found bleeding throughout the brain and in the
// intestines, and the pathologist gave blunt-force trauma to the head as the cause; they want the AG to order a murder
// probe. The case is still a sudden-death report. 24 Okt: family's letter to the PM, Anwar called the IGP for a transparent
// probe. 25 Okt: IGP Tan Sri Mohd Khalid Ismail told Bukit Aman CID to investigate as soon as possible; official statement
// once the post-mortem report is received. Not on screen: injury photos, his photo, officers' names. Look v2, cover C.
// New: a real calendar from 19 Sep to 25 Okt, and the two statements side by side with the clashing lines marked.

const OPEN: [number, number] = [0, 3.4];
const MAP: [number, number] = [3.4, 8.6];
const CAL: [number, number] = [8.8, 15.2];
const CLAIMS: [number, number] = [15.4, 22.4];
const CARD = 22.6;
const CARD_END = 30.8;
const ASK: [number, number] = [31.0, 34.8];
const DUR = 35.0;
const LINE: [number, number] = [4.6, 6.0]; // IPD Cheras to HUKM, 30 Sep
const CELLS_AT = 9.2;
const CELL_STEP = 0.07;
const BAND_AT = 4.6;

const life = (t: number, [a, b]: [number, number], inS = 0.4, outS = 0.3) => prog(t, a, a + inS, ARRIVE) * (1 - prog(t, b - outS, b, LEAVE));
const LBL = '#A9A8A2';
const DIM = '#3A3A37';
const chipBox: React.CSSProperties = {background: 'rgba(5,5,5,0.92)', border: `2px solid ${DIM}`, padding: '12px 20px', boxSizing: 'border-box'};
const SLOT: React.CSSProperties = {position: 'absolute', left: 64, top: 392, maxWidth: 560};
const Scrim: React.FC<{a?: number}> = ({a = 0.94}) => <div style={{position: 'absolute', inset: 0, background: `rgba(5,5,5,${a})`}} />;

const IPD: LL = [3.1266536, 101.7269768]; // Ibu Pejabat Polis Daerah Cheras, OSM way 516568218
const HUKM: LL = [3.0982349, 101.7256995]; // Hospital Canselor Tuanku Muhriz UKM, OSM way 149160360
const VIEW = {lat: 3.1237, lon: 101.727, alt: 40, tilt: 14, head: 0}; // IPD at about y 600, HUKM at about y 885: under the chip, above the text
const OPEN_VIEW = {lat: 3.32, lon: 101.86, alt: 260, tilt: 8, head: 0};

// ---------- 3.4 to 8.6 s: from IPD Cheras to HUKM ----------
const MapBeat: React.FC<OverlayProps> = ({t, proj}) => {
  const k = life(t, MAP, 0.3, 0.3);
  if (k <= 0) return null;
  const a = proj(...IPD);
  const b = proj(...HUKM);
  const draw = prog(t, LINE[0], LINE[1], CAMERA);
  const ck = prog(t, LINE[0] + 0.2, LINE[0] + 0.6, ARRIVE) * (1 - prog(t, MAP[1] - 0.3, MAP[1], LEAVE));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {draw > 0 ? <line x1={a.x} y1={a.y} x2={a.x + (b.x - a.x) * draw} y2={a.y + (b.y - a.y) * draw} stroke={AMBER} strokeWidth={5} strokeDasharray="14 10" strokeLinecap="round" /> : null}
      </svg>
      <div style={{...SLOT, ...chipBox, opacity: ck, transform: `translateY(${(1 - ck) * 14}px)`}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 36, lineHeight: 1.15, color: C.ink}}>Dirujuk dari IPD Cheras ke HUKM untuk rawatan, 30 Sep</div>
        <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 1.5, color: LBL, marginTop: 6}}>DISAHKAN MENINGGAL 1 OKT, 1.52 PAGI</div>
      </div>
    </div>
  );
};

// ---------- 8.8 to 15.2 s: the calendar, 19 Sep to 25 Okt ----------
type Cell = {d: number; m: 'SEP' | 'OKT'};
const WEEKS: (Cell | null)[][] = (() => {
  const days: Cell[] = [];
  for (let d = 14; d <= 30; d++) days.push({d, m: 'SEP'}); // Monday 14 Sep: six Monday-first weeks end on Sunday 25 Okt
  for (let d = 1; d <= 25; d++) days.push({d, m: 'OKT'});
  return Array.from({length: 6}, (_, w) => days.slice(w * 7, w * 7 + 7).map((c) => (c.m === 'SEP' && c.d < 19 ? null : c)));
})();
const kindOf = (c: Cell) =>
  c.m === 'SEP' ? (c.d === 30 ? 'hosp' : 'held') : c.d === 1 ? 'died' : c.d === 25 ? 'today' : 'wait';
const order = (c: Cell) => (c.m === 'SEP' ? c.d - 19 : 12 + c.d - 1); // 0..36
const COLW = (952 - 6 * 5) / 7;
const ROWH = 54;
const DOW = ['ISN', 'SEL', 'RAB', 'KHA', 'JUM', 'SAB', 'AHD'];
const CalBeat: React.FC<{t: number}> = ({t}) => {
  const k = life(t, CAL, 0.4, 0.35);
  if (k <= 0) return null;
  const shown = (c: Cell) => prog(t, CELLS_AT + order(c) * CELL_STEP, CELLS_AT + order(c) * CELL_STEP + 0.18, ARRIVE);
  const lastAt = CELLS_AT + 37 * CELL_STEP;
  const slotK = prog(t, lastAt + 0.1, lastAt + 0.5, ARRIVE);
  const note = (at: number) => prog(t, at, at + 0.3, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim />
      <div style={{...SLOT, ...chipBox, opacity: slotK, transform: `translateY(${(1 - slotK) * 14}px)`}}>
        <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL}}>SEJAK DIA MENINGGAL</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 64, lineHeight: 1.05, color: AMBER, marginTop: 4}}>24 hari</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 32, lineHeight: 1.15, color: C.ink, marginTop: 4}}>Punca rasmi belum diumumkan</div>
      </div>
      <div style={{position: 'absolute', left: 64, top: 566, width: 952}}>
        <div style={{display: 'flex', gap: 5}}>
          {DOW.map((d) => (
            <div key={d} style={{width: COLW, fontFamily: MONO, fontSize: 22, fontWeight: 800, letterSpacing: 2, color: LBL, textAlign: 'center'}}>{d}</div>
          ))}
        </div>
        {WEEKS.map((row, r) => (
          <div key={r} style={{position: 'relative', display: 'flex', gap: 5, marginTop: 5, height: ROWH}}>
            {row.map((c, i) => {
              if (!c) return <div key={i} style={{width: COLW}} />;
              const kind = kindOf(c);
              const s = shown(c);
              const bg = kind === 'held' ? 'rgba(255,176,0,0.16)' : kind === 'hosp' ? AMBER : kind === 'died' ? C.ink : '#121211';
              const fg = kind === 'hosp' || kind === 'died' ? PAPER.ink : kind === 'wait' ? '#77756F' : C.ink;
              const border = kind === 'held' || kind === 'today' ? AMBER : kind === 'wait' ? DIM : 'transparent';
              const tag = kind === 'hosp' ? 'HUKM' : kind === 'died' ? 'MENINGGAL' : kind === 'today' ? 'HARI INI' : c.m === 'SEP' && c.d === 19 ? 'DITAHAN' : '';
              return (
                <div key={i} style={{width: COLW, height: ROWH, boxSizing: 'border-box', background: bg, border: `2px solid ${border}`, opacity: s, transform: `scale(${0.9 + 0.1 * s})`, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center', padding: '0 7px', fontFamily: MONO, color: fg}}>
                  <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 24, lineHeight: 1}}>{c.d}</span>
                  {tag ? <span style={{fontSize: 20, fontWeight: 800, lineHeight: 1.1, letterSpacing: 0}}>{tag}</span> : null}
                </div>
              );
            })}
            {/* plain words in the empty cells before 19 Sep */}
            {r === 0 ? (
              <div style={{position: 'absolute', left: 0, width: COLW * 5 + 20, top: 0, height: ROWH, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: 12, boxSizing: 'border-box', fontFamily: MONO, fontSize: 22, fontWeight: 800, letterSpacing: 1.5, color: AMBER, opacity: note(CELLS_AT)}}>
                DALAM TAHANAN IPD CHERAS
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
};

// ---------- 15.4 to 22.4 s: two statements, two findings ----------
const Panel: React.FC<{who: string; when: string; lines: {s: string; hot?: boolean}[]; k: number; x: number; hotAt: number; t: number; amber?: boolean}> = ({who, when, lines, k, x, hotAt, t, amber}) => (
  <div style={{position: 'absolute', left: x, top: 572, width: 466, height: 336, boxSizing: 'border-box', background: '#F2F0EA', padding: '16px 20px', opacity: k, transform: `translateY(${(1 - k) * 24}px)`, color: PAPER.ink}}>
    <div style={{fontFamily: MONO, fontSize: 22, fontWeight: 800, letterSpacing: 2, background: amber ? AMBER : PAPER.ink, color: amber ? PAPER.ink : AMBER, display: 'inline-block', padding: '2px 10px'}}>{who}</div>
    <div style={{fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: PAPER.mid, marginTop: 8}}>{when}</div>
    {lines.map((l, i) => {
      const hk = l.hot ? prog(t, hotAt, hotAt + 0.4, CAMERA) : 0;
      return (
        <div key={i} style={{position: 'relative', fontFamily: SANS, fontWeight: 800, fontSize: 28, lineHeight: 1.16, marginTop: 10}}>
          <span style={{position: 'relative', zIndex: 1}}>{l.s}</span>
          {l.hot ? <div style={{position: 'absolute', left: -6, top: 2, bottom: 0, width: `calc((100% + 12px) * ${hk})`, background: 'rgba(255,176,0,0.55)'}} /> : null}
        </div>
      );
    })}
  </div>
);
const ClaimsBeat: React.FC<{t: number}> = ({t}) => {
  const k = life(t, CLAIMS, 0.4, 0.35);
  if (k <= 0) return null;
  const head = prog(t, CLAIMS[0] + 0.2, CLAIMS[0] + 0.6, ARRIVE);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: k}}>
      <Scrim />
      <div style={{...SLOT, ...chipBox, opacity: head}}>
        <div style={{fontFamily: MONO, fontSize: 24, letterSpacing: 2, color: LBL}}>BEDAH SIASAT DI HUKM</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1.1, color: C.ink, marginTop: 4}}>Dua kenyataan berbeza</div>
      </div>
      <Panel
        who="BUKIT AMAN (JIPS)"
        when="24 OKT"
        x={64}
        k={prog(t, CLAIMS[0] + 0.6, CLAIMS[0] + 1.0, ARRIVE)}
        hotAt={CLAIMS[0] + 3.4}
        t={t}
        lines={[{s: 'Beberapa kecederaan luaran.'}, {s: 'Tiada kecederaan pada organ dalaman.', hot: true}, {s: 'Punca: tunggu analisis makmal.'}]}
      />
      <Panel
        who="KATA PEGUAM KELUARGA"
        when="25 OKT, RUJUK LAPORAN HUKM"
        x={550}
        amber
        k={prog(t, CLAIMS[0] + 1.6, CLAIMS[0] + 2.0, ARRIVE)}
        hotAt={CLAIMS[0] + 3.8}
        t={t}
        lines={[{s: 'Pendarahan dalam otak dan usus.', hot: true}, {s: 'Punca, kata pakar patologi: trauma objek tumpul di kepala.'}]}
      />
    </div>
  );
};

// ---------- the ask (user OK 25 Okt) ----------
export const ASK_TEXT = {premise: 'KPN: KENYATAAN RASMI SELEPAS LAPORAN BEDAH SIASAT DITERIMA (25 OKT)', lines: ['Bila patut punca kematian', 'Noorizwan diumumkan?']};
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

const TahananOverlay: React.FC<OverlayProps> = (p) => (
  <div style={{position: 'absolute', inset: 0, opacity: 1 - p.cover}}>
    <MapBeat {...p} />
    <CalBeat t={p.t} />
    <ClaimsBeat t={p.t} />
    <Ask t={p.t} />
  </div>
);

// ---------- card: who has acted ----------
export const ACTION_ROWS: [string, string][] = [
  ['24 OKT', '78 saksi dirakam. Kes dirujuk ke suruhanjaya bebas IPCC.'],
  ['24 OKT', 'PM hubungi KPN selepas surat keluarga.'],
  ['25 OKT', 'KPN: ada kecederaan luar biasa. JSJ diarah siasat.'],
];
const ActionCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const row = (y: number, at: number, when: string, body: string) => {
    const k = prog(t, at, at + 0.35, ARRIVE);
    return (
      <div key={when + body} style={{position: 'absolute', left: 64, right: 64, top: y, opacity: k, transform: `translateX(${(1 - k) * -24}px)`}}>
        <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 2, background: PAPER.ink, color: AMBER, display: 'inline-block', padding: '3px 12px'}}>{when}</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 42, lineHeight: 1.14, marginTop: 10}}>{body}</div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="SIASATAN" tag="CHERAS" t={t} frame={frame} />
      <Rule />
      {ACTION_ROWS.map(([when, body], i) => row(205 + i * 190, 0.4 + i * 1.2, when, body))}
      <Band k={ramp(t, BAND_AT, BAND_AT + 0.4)} big="KEMATIAN MENGEJUT" small="Status kes kini. Keluarga mahu disiasat sebagai bunuh." />
    </div>
  );
};

export const tahanan: Story = {
  motion: 'grammar',
  look: 'v2',
  label: {series: 'RADAR', topic: 'Jenayah'},
  coverCard: {
    layout: 'C',
    kicker: 'DALAM TAHANAN POLIS, 19 SEP HINGGA 1 OKT',
    big: [{w: 'MATI DALAM'}, {w: 'TAHANAN', s: 'a'}],
    sub: 'KPN arah Bukit Aman siasat segera',
    hero: {kind: 'map', pose: {lat: 3.179, lon: 101.727, alt: 26, tilt: 0, head: 0}, hl: {'sel15_kl.png': 0.5}, marks: [{lat: IPD[0], lon: IPD[1], label: 'IPD Cheras', side: 'right'}]},
  },
  dur: DUR,
  date: '25//OKT//2026',
  tag: 'TERKINI',
  headSize: 74,
  head: [
    [{w: 'Mati dalam tahanan', s: 'b'}],
    [{w: 'di Cheras, KPN arah', s: 'b'}],
    [{w: 'Bukit Aman siasat', s: 'a'}],
  ],
  brief: 'Noorizwan, 42, meninggal 1 Okt. Polis dan peguam keluarga beri dapatan berbeza.',
  pill: 'Bernama, FMT, The Star',
  sources: [
    'bernama.com/bm/jenayah_mahkamah/news.php?id=2624924',
    'bernama.com/bm/jenayah_mahkamah/news.php?id=2625375',
    'freemalaysiatoday.com/category/bahasa/tempatan/2026/10/25/peguam-pertikai-dapatan-polis-kes-kematian-dalam-tahanan-di-cheras',
    'freemalaysiatoday.com/category/nation/2026/10/24/anwar-contacts-igp-over-cheras-custodial-death',
    'thestar.com.my/news/nation/2026/10/25/igp-orders-immediate-cip-probe-into-noorizwan039s-death',
  ],
  barcode: ['PAKSI\\RADAR', '25.10.2026', 'CHERAS'],
  patches: [
    WORLD,
    {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'},
    {tex: 'sel15.jpg', box: [100.6, 2.45, 102.1, 4.0], height: 'sel15_h.png', reliefKm: 7, maskA: 'sel15_kl.png'},
  ],
  cam: [
    {t: 0, ...OPEN_VIEW},
    {t: 1.5, ...OPEN_VIEW}, // hold while the KL emblem shows, then dive (about 16x lower in 2.8 s)
    {t: 4.3, ...VIEW},
    {t: DUR, ...VIEW, alt: 44},
  ],
  fillAlt: [10, 3000],
  hl: {'sel15_kl.png': (t) => 0.45 * span(t, 0.2, MAP[1], 0.4) + 0.3 * span(t, CARD_END, DUR, 0.4)},
  seals: [{place: 'Kuala Lumpur', from: 0.2, to: 1.5, style: 'fill'}],
  badges: [],
  pins: [
    {lat: IPD[0], lon: IPD[1], from: 2.0, to: MAP[1], label: 'IPD Cheras', sub: 'DITAHAN 19 SEP', tone: 'amber', side: 'left', icon: emblem('Kuala Lumpur').file},
    {lat: HUKM[0], lon: HUKM[1], from: LINE[1] - 0.2, to: MAP[1], label: 'HUKM, Cheras', sub: 'DIRUJUK 30 SEP', tone: 'ink', side: 'left'},
  ],
  overlay: TahananOverlay,
  hits: [],
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: JIPS BUKIT AMAN, KPN VIA BERNAMA, THE STAR; PEGUAM KELUARGA (LAWYERS FOR LIBERTY) VIA FMT; PM VIA FMT (24 DAN 25 OKT)', Body: ActionCard},
  cues: [
    {at: 0.4, sfx: 'whoosh', vol: 0.3},
    {at: 2.0, sfx: 'ping', vol: 0.35},
    {at: LINE[0], sfx: 'decode', vol: 0.28},
    {at: LINE[1] - 0.2, sfx: 'ping', vol: 0.3},
    {at: CAL[0], sfx: 'whoosh', vol: 0.35},
    ...Array.from({length: 6}, (_, i) => ({at: CELLS_AT + i * 0.45, sfx: 'blip', vol: 0.18})),
    {at: CLAIMS[0], sfx: 'tear', vol: 0.4},
    {at: CLAIMS[0] + 0.6, sfx: 'type', vol: 0.28},
    {at: CLAIMS[0] + 1.6, sfx: 'type', vol: 0.28},
    {at: CLAIMS[0] + 3.4, sfx: 'decode', vol: 0.3},
    ...cardCues(CARD, CARD_END).map((c) => (c.sfx === 'impact' ? {...c, at: CARD + BAND_AT} : c)),
    {at: ASK[0] + 0.2, sfx: 'type', vol: 0.3},
  ],
};

export const RadarTahanan = makeRadar(tahanan);
