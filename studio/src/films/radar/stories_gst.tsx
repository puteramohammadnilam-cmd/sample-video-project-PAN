import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {AMBER, MONO, PAPER, ramp} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {Band, Head, Rule, SEASIA, WORLD, light} from './card';
import {Stamp} from './fxBold';

// 15 Okt, Bangkok: IMF (Krishna Srinivasan, REO Asia Pacific briefing; reported in Malaysia 16 Okt) says Malaysia should broaden its tax base and target subsidies better.
// Who has said what on GST since August, with event dates. Facts: research/radar_gst_facts.md.
// New devices: a tax-history receipt that prints and gets stamped "GST BALIK?", and a two-side tug board (portrait tokens on a
// rope that strains left and right) before a "siapa cakap apa" timeline card. Portraits: Commons (CC BY / CC0 / PD), greyscale.

const INTRO = 3.0;
const TUG = 5.2;
const IMF_AT = 12.6;
const REV = 14.8;
const CARD: [number, number] = [18.2, 34.2];
const BADGE_AT = 34.7;
const DUR = 40;

// ---------- cold open: a tax-history receipt ----------
const LINES: [string, string][] = [
  ['1 APR 2015', 'GST 6%'],
  ['1 JUN 2018', 'GST 0%'],
  ['1 SEP 2018', 'SST'],
  ['2026', '?'],
];
const ColdOpen: React.FC<OverlayProps> = ({t}) => {
  const out = ramp(t, INTRO - 0.3, INTRO + 0.1);
  if (out >= 1) return null;
  const up = ramp(t, 0.05, 0.4);
  return (
    <AbsoluteFill style={{opacity: 1 - out, transform: `scale(${1 + 0.3 * out})`}}>
      <AbsoluteFill style={{background: C.bg}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 60% 40% at 50% 48%, rgba(255,176,0,0.12), rgba(5,5,5,0) 70%)'}} />
      <div style={{position: 'absolute', left: 250, top: 420, width: 580, transform: `translateY(${(1 - up) * 500}px) rotate(-2deg)`, background: '#F4F2EA', color: PAPER.ink, fontFamily: MONO, padding: '30px 36px 44px', boxShadow: '0 30px 60px rgba(0,0,0,0.6)', clipPath: 'polygon(0 0,100% 0,100% 96%,95% 100%,90% 96%,85% 100%,80% 96%,75% 100%,70% 96%,65% 100%,60% 96%,55% 100%,50% 96%,45% 100%,40% 96%,35% 100%,30% 96%,25% 100%,20% 96%,15% 100%,10% 96%,5% 100%,0 96%)'}}>
        <div style={{textAlign: 'center', fontSize: 26, fontWeight: 800, letterSpacing: 3}}>RESIT CUKAI MALAYSIA</div>
        <div style={{textAlign: 'center', fontSize: 15, letterSpacing: 2, color: PAPER.mid, marginTop: 4}}>ILUSTRASI</div>
        <div style={{borderTop: `2px dashed ${PAPER.line}`, margin: '16px 0 10px'}} />
        {LINES.map(([d, v], i) => {
          const at = 0.45 + i * 0.32;
          const k = ramp(t, at, at + 0.2);
          const last = i === LINES.length - 1;
          return (
            <div key={d} style={{display: 'flex', justifyContent: 'space-between', fontSize: last ? 44 : 34, fontWeight: 800, marginTop: 10, opacity: k, color: last ? '#B8320F' : PAPER.ink}}>
              <span>{d.slice(0, Math.ceil(d.length * k))}</span>
              <span>{v}</span>
            </div>
          );
        })}
        <div style={{borderTop: `2px dashed ${PAPER.line}`, margin: '18px 0 0'}} />
      </div>
      <div style={{position: 'absolute', left: 540, top: 1010}}>
        <Stamp text="GST BALIK?" k={ramp(t, 1.95, 2.2)} size={92} rot={-8} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1140, textAlign: 'center', fontFamily: MONO, fontSize: 26, color: '#BDBCB6', opacity: ramp(t, 2.3, 2.5)}}>IMF, 15 Okt: luaskan asas cukai</div>
    </AbsoluteFill>
  );
};

// ---------- the tug board ----------
type Voice = {img?: string; pos?: string; initials?: string; name: string; role: string; date: string};
const LEFT: Voice[] = [
  {img: 'zahid_2026-02_commons.jpg', pos: '50% 22%', name: 'AHMAD ZAHID', role: 'TPM, PRESIDEN UMNO', date: '11 SEP'},
  {img: 'hamzah_2024-11_commons.jpg', pos: '50% 18%', name: 'HAMZAH ZAINUDIN', role: 'KETUA PEMBANGKANG', date: '12 OKT'},
  {initials: 'WJS', name: 'WEE JECK SENG', role: 'MP BN TANJUNG PIAI', date: '15 OKT'},
];
const RIGHT: Voice[] = [
  {img: 'anwar_2025-10_asean_ccby.jpg', pos: '50% 22%', name: 'ANWAR', role: 'PM, MENTERI KEWANGAN', date: '18 OGOS'},
  {img: 'liew_commons.jpg', pos: '55% 20%', name: 'LIEW CHIN TONG', role: 'TIMB. MENTERI KEWANGAN', date: '7 OKT'},
  {img: 'amirhamzah_commons.jpg', pos: '52% 25%', name: 'AMIR HAMZAH', role: 'MENTERI KEWANGAN II', date: '12 OKT'},
];

const Token: React.FC<{v: Voice; k: number; right?: boolean}> = ({v, k, right}) => (
  <div style={{display: 'flex', flexDirection: right ? 'row-reverse' : 'row', alignItems: 'center', gap: 14, opacity: k, transform: `translateX(${(1 - k) * (right ? 80 : -80)}px)`}}>
    <div style={{width: 104, height: 104, flex: '0 0 104px', borderRadius: '50%', overflow: 'hidden', border: `3px solid ${right ? C.ink : AMBER}`, background: '#1A1A18', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 20px rgba(0,0,0,0.6)'}}>
      {v.img ? <Img src={staticFile(`shared/assets/${v.img}`)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: v.pos, filter: 'grayscale(1) contrast(1.1)'}} /> : <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 30, color: C.ink}}>{v.initials}</div>}
    </div>
    <div style={{fontFamily: MONO, textAlign: right ? 'right' : 'left', background: 'rgba(5,5,5,0.82)', padding: '6px 10px'}}>
      <div style={{fontSize: 24, fontWeight: 800, color: C.ink, whiteSpace: 'nowrap'}}>{v.name}</div>
      <div style={{fontSize: 16, letterSpacing: 1, color: '#BDBCB6', whiteSpace: 'nowrap', marginTop: 2}}>{v.role}</div>
      <div style={{display: 'inline-block', marginTop: 5, fontSize: 16, fontWeight: 800, color: C.bg, background: right ? C.ink : AMBER, padding: '0 8px'}}>{v.date}</div>
    </div>
  </div>
);

const TugBoard: React.FC<OverlayProps> = ({t, cover}) => {
  const vis = (1 - cover) * ramp(t, TUG - 0.3, TUG) * (1 - ramp(t, REV - 0.4, REV));
  if (vis <= 0.01) return null;
  const strain = ramp(t, TUG + 2.4, TUG + 3.0);
  const pull = strain * 14 * Math.sin(t * 2.6);
  const ropeY = 528;
  const wig = (x: number) => ropeY + strain * 6 * Math.sin(x / 60 + t * 9);
  const rope = Array.from({length: 49}, (_, i) => {
    const x = 70 + i * (940 / 48);
    return `${x + pull},${wig(x)}`;
  }).join(' ');
  return (
    <div style={{position: 'absolute', inset: 0, opacity: vis}}>
      <div style={{position: 'absolute', left: 72, top: 330, fontFamily: MONO, fontSize: 24, fontWeight: 800, color: C.bg, background: AMBER, padding: '2px 12px', opacity: ramp(t, TUG, TUG + 0.3)}}>CADANG GST</div>
      <div style={{position: 'absolute', right: 72, top: 330, fontFamily: MONO, fontSize: 24, fontWeight: 800, color: C.bg, background: C.ink, padding: '2px 12px', opacity: ramp(t, TUG + 0.2, TUG + 0.5)}}>KEMENTERIAN KEWANGAN</div>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible', opacity: ramp(t, TUG + 0.3, TUG + 0.7)}}>
        <polyline points={rope} fill="none" stroke="#8C7A55" strokeWidth={12} strokeLinecap="round" />
        <polyline points={rope} fill="none" stroke="#D8C9A2" strokeWidth={5} strokeDasharray="14 10" strokeLinecap="round" />
      </svg>
      <div style={{position: 'absolute', left: 540 + pull, top: ropeY, transform: 'translate(-50%, -50%) rotate(-3deg)', fontFamily: MONO, fontSize: 26, fontWeight: 800, color: C.bg, background: AMBER, padding: '6px 14px', border: `3px solid ${C.bg}`, boxShadow: '0 8px 20px rgba(0,0,0,0.6)', opacity: ramp(t, TUG + 0.4, TUG + 0.7)}}>GST ATAU SST?</div>
      {LEFT.map((v, i) => (
        <div key={v.name} style={{position: 'absolute', left: 64 + pull, top: i < 1 ? 400 : 560 + (i - 1) * 150}}>
          <Token v={v} k={ramp(t, TUG + 0.5 + i * 0.45, TUG + 0.85 + i * 0.45)} />
        </div>
      ))}
      {RIGHT.map((v, i) => (
        <div key={v.name} style={{position: 'absolute', right: 64 - pull, top: i < 1 ? 400 : 560 + (i - 1) * 150}}>
          <Token v={v} right k={ramp(t, TUG + 0.7 + i * 0.45, TUG + 1.05 + i * 0.45)} />
        </div>
      ))}
      <div style={{position: 'absolute', left: 540, top: 878}}>
        <Stamp text="IMF, 15 OKT: LUASKAN ASAS CUKAI" k={ramp(t, IMF_AT, IMF_AT + 0.3)} size={30} rot={-3} />
      </div>
      <div style={{position: 'absolute', right: 72, top: 818, fontFamily: MONO, fontSize: 13, letterSpacing: 1, color: '#8C8C88', opacity: ramp(t, TUG, TUG + 0.3)}}>FOTO: WIKIMEDIA COMMONS</div>
    </div>
  );
};


// ---------- revenue duel: the government's own comparison (PM's written reply, Jan 2026) ----------
const BARS: [string, string, number, string][] = [
  ['GST 2017', 'KUTIPAN SEBENAR', 44, '44'],
  ['SST 2025', 'ANGGARAN', 55.9, '55.9'],
];
const RevenueDuel: React.FC<OverlayProps> = ({t, cover}) => {
  const vis = (1 - cover) * ramp(t, REV - 0.2, REV + 0.2) * (1 - ramp(t, CARD[0] - 0.4, CARD[0]));
  if (vis <= 0.01) return null;
  const base = 770;
  const maxH = 310;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: vis, fontFamily: MONO}}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 40% at 50% 38%, rgba(5,5,5,0.85) 30%, rgba(5,5,5,0) 100%)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 318, textAlign: 'center', fontSize: 22, letterSpacing: 2, color: '#BDBCB6'}}>KUTIPAN SETAHUN, RM BILION</div>
      {BARS.map(([name, sub, v, label], i) => {
        const g = 1 - (1 - ramp(t, REV + 0.3 + i * 0.35, REV + 1.3 + i * 0.35)) ** 3;
        const h = (v / 55.9) * maxH * g;
        const x = i === 0 ? 300 : 780;
        const gst = i === 0;
        return (
          <React.Fragment key={name}>
            <div style={{position: 'absolute', left: x - 110, top: base - h, width: 220, height: h, background: gst ? AMBER : C.ink, boxShadow: '0 10px 30px rgba(0,0,0,0.6)'}} />
            <div style={{position: 'absolute', left: x - 160, width: 320, top: base - h - 78, textAlign: 'center', fontSize: 66, fontWeight: 800, color: gst ? AMBER : C.ink, lineHeight: 1}}>{(v * g).toFixed(label.includes('.') ? 1 : 0)}</div>
            <div style={{position: 'absolute', left: x - 160, width: 320, top: base + 14, textAlign: 'center'}}>
              <div style={{fontSize: 30, fontWeight: 800, color: C.ink}}>{name}</div>
              <div style={{fontSize: 18, letterSpacing: 1.5, color: '#BDBCB6', marginTop: 4}}>{sub}</div>
            </div>
          </React.Fragment>
        );
      })}
      <div style={{position: 'absolute', left: 0, right: 0, top: 884, textAlign: 'center', opacity: ramp(t, REV + 1.6, REV + 1.9)}}>
        <span style={{fontSize: 18, letterSpacing: 1, color: C.bg, background: C.ink, padding: '3px 10px'}}>ANGKA KERAJAAN: JAWAPAN BERTULIS PM DI PARLIMEN, JAN 2026</span>
      </div>
    </div>
  );
};

const Layers: React.FC<OverlayProps> = (o) => (
  <>
    <TugBoard {...o} />
    <RevenueDuel {...o} />
  </>
);

// ---------- the card: siapa cakap apa ----------
const SAID: [string, string, string, boolean][] = [
  ['18 OGOS', 'Anwar', 'Asasnya kekal SST. Bimbang GST kena pada semua orang.', false],
  ['11 SEP', 'Ahmad Zahid', 'Jika UMNO terajui kerajaan, GST kembali. Tolak sistem hibrid.', true],
  ['7 OKT', 'Liew Chin Tong', 'Jawab soalan Hamzah: SST kekal, elemen GST diserap.', false],
  ['12 OKT', 'Hamzah Zainudin', '"Namakanlah GST, apa salahnya."', true],
  ['12 OKT', 'Amir Hamzah', 'Belanjawan 2027 tanpa cukai baharu.', false],
  ['15 OKT', 'Wee Jeck Seng', 'Pertimbang GST yang ditambah baik, kadar awal rendah.', true],
];
const SaidCard: React.FC<{t: number; frame: number}> = ({t, frame}) => (
  <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
    <Head title="SIAPA CAKAP APA" tag="GST ATAU SST" t={t} frame={frame} />
    <Rule />
    {SAID.map(([d, who, line, gst], i) => (
      <div key={d + who} style={{position: 'absolute', left: 64, right: 64, top: 196 + i * 104, display: 'flex', gap: 16, alignItems: 'flex-start', opacity: ramp(t, 0.5 + i * 0.9, 0.85 + i * 0.9)}}>
        <div style={{flex: '0 0 120px', fontSize: 22, fontWeight: 800, paddingTop: 4}}>{d}</div>
        <div style={{flex: '0 0 8px', alignSelf: 'stretch', background: gst ? AMBER : PAPER.ink}} />
        <div>
          <div style={{fontSize: 22, fontWeight: 800}}>{who}</div>
          <div style={{fontSize: 24, lineHeight: 1.25, marginTop: 2}}>{line}</div>
        </div>
      </div>
    ))}
    <Band k={ramp(t, 6.4, 6.8)} big="GST ATAU SST?" small="Bila patut kerajaan dedah butiran elemen GST dalam SST?" />
  </div>
);

const gst: Story = {
  dur: DUR,
  date: '16//OKT//2026',
  tag: 'TERKINI',
  headSize: 58,
  textDelay: INTRO,
  head: [
    [{w: 'IMF:', s: 'b'}, {w: 'LUASKAN ASAS CUKAI', s: 'a'}],
    [{w: 'GST', s: 'a'}, {w: 'BALIK?', s: 'b'}],
    [{w: 'PM ANWAR:'}, {w: 'SST KEKAL', s: 'b'}],
  ],
  brief: 'IMF minta Malaysia luaskan asas cukai. Ahmad Zahid, Hamzah Zainudin dan Wee Jeck Seng cadang GST. Kementerian Kewangan kata SST kekal, elemen GST diserap. Angka kerajaan: SST 2025 dianggar kutip RM55.9 bilion, GST 2017 RM44 bilion.',
  pill: 'Bernama, The Star, Malaysiakini',
  sources: [
    'nationthailand.com/business/economy/40072306 (IMF)',
    'thestar.com.my/news/nation/2026/09/11 (Zahid)',
    'malaysiakini.com/news/886427 (Liew)',
    'bharian.com.my/berita/nasional/2026/10/1666390 (Hamzah)',
    'utusan.com.my/nasional/2026/01 (kutipan SST, GST)',
  ],
  barcode: ['PAKSI\\RADAR', '16.10.2026', 'GST/SST'],
  patches: [
    WORLD,
    {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'},
    {tex: 'selatan.jpg', box: [100.6, 1.2, 104.6, 4.3], height: 'selatan_h.png', reliefKm: 14},
  ],
  cam: [
    {t: 0, lat: 4.0, lon: 108, alt: 26000},
    {t: 2.6, lat: 4.0, lon: 108, alt: 26000},
    {t: 5.2, lat: 3.6, lon: 101.75, alt: 1400, tilt: 26, head: -10},
    {t: CARD[0], lat: 3.6, lon: 101.8, alt: 1300, tilt: 28, head: 4},
    {t: CARD[1], lat: 3.6, lon: 101.8, alt: 1500, tilt: 24, head: 0},
    {t: 37.4, lat: 4.0, lon: 104, alt: 5000, tilt: 8, head: 0},
    {t: DUR, lat: 4.0, lon: 108, alt: 26000},
  ],
  fillAlt: [600, 3000],
  hl: {'seasia_malaysia.png': light(INTRO + 0.2, TUG - 0.9)},
  badges: [{lat: 3.15, lon: 101.69, on: [[BADGE_AT, DUR - 2.6]], label: 'BELANJAWAN 2027', big: 'RM510', unit: 'BILION', sub: 'TANPA CUKAI BAHARU', slam: true}],
  pins: [],
  hits: [2.0, TUG + 2.4, IMF_AT, BADGE_AT],
  overlay: Layers,
  top: ColdOpen,
  card: {from: CARD[0], to: CARD[1], credit: 'SUMBER: BERNAMA, THE STAR, MALAYSIAKINI, BH. FOTO: COMMONS', Body: SaidCard},
  cues: [
    {at: 0.1, sfx: 'whoosh', vol: 0.4},
    ...LINES.map((_, i) => ({at: 0.45 + i * 0.32, sfx: 'type', vol: 0.4})),
    {at: 2.0, sfx: 'impact', vol: 0.85},
    {at: 2.8, sfx: 'whoosh', vol: 0.5},
    ...LEFT.map((_, i) => ({at: TUG + 0.5 + i * 0.45, sfx: 'blip', vol: 0.3})),
    ...RIGHT.map((_, i) => ({at: TUG + 0.7 + i * 0.45, sfx: 'blip', vol: 0.3})),
    {at: TUG + 2.4, sfx: 'impact', vol: 0.55},
    {at: IMF_AT, sfx: 'impact', vol: 0.7},
    {at: REV - 0.3, sfx: 'whoosh', vol: 0.4},
    {at: REV + 0.3, sfx: 'decode', vol: 0.3},
    {at: REV + 1.6, sfx: 'impact', vol: 0.6},
    ...cardCues(CARD[0], CARD[1]),
    {at: BADGE_AT, sfx: 'impact', vol: 0.65},
    {at: 37.4, sfx: 'whoosh', vol: 0.35},
  ],
};

export const RadarGst = makeRadar(gst);
