import React from 'react';
import {C} from '../../lib/theme';
import {AMBER, Badge, MONO, PAPER, Pin, decode, ramp, span} from './ui';
import {OverlayProps, Story, cardCues, makeRadar} from './Radar';
import {Head, Rule, SEASIA, WORLD, light} from './card';
import {Ferry, ProfileFlip, ViralPost, XRayScan} from './fxCheck';
import {LL, alongLL} from './fxStreet';

// Facts: research/radar_syabu_debunk_facts.md (checked 14 Okt 2026). JSJN Bukit Aman: the man held at Teluk Nibung on 10 Okt
// with about 4 kg of syabu is Indonesian, not a Malaysian student; he came by ferry from Port Dickson. Polres Tanjung Balai:
// DQ alias DAI, 21, a student from Medan; X-ray at the ferry terminal; 8 packets, 4,044 g gross; promised Rp30 juta to take it
// to Medan. The viral post on the phone is an illustration of the claim, not a real post.
// Music version: phonk #2 "nightmare atmospheric" (CC), drop (10.77 s in the file) at 2.6 s; hits on its 120 BPM grid.

const PD: LL = [2.52, 101.791];
const TN: LL = [2.9994, 99.8017];
const MEDAN: LL = [3.5952, 98.6722];
const KV: LL = [3.139, 101.687];
const FERRY: LL[] = [PD, [2.56, 101.62], [2.72, 101.1], [2.88, 100.5], [2.97, 100.05], TN];

const beat = (k: number) => 2.6 + k * 0.5;
const STAMP = beat(4); // 4.6
const SAIL: [number, number] = [6.0, 9.5];
const XRAY: [number, number] = [9.6, 13.5];
const FLIP = beat(23); // 14.1 -> lands 14.6
const LEGS: [number, number] = [15.4, beat(30)];
const CARD = beat(30); // 17.6
const CARD_END = beat(42); // 23.6
const DUR = 26;
const easeInOut = (x: number) => 0.5 - 0.5 * Math.cos(Math.PI * x);

const dashed = (pts: {x: number; y: number}[]) => pts.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');

const SyabuMap: React.FC<OverlayProps> = ({t, frame, proj, cover}) => {
  const vis = 1 - cover;
  if (vis <= 0.01) return null;
  const sail = easeInOut(ramp(t, SAIL[0], SAIL[1]));
  const route = Array.from({length: 41}, (_, i) => proj(...alongLL(FERRY, (i / 40) * sail)));
  const at = proj(...alongLL(FERRY, sail));
  const a = proj(...alongLL(FERRY, Math.max(0, sail - 0.01)));
  const b = proj(...alongLL(FERRY, Math.min(1, sail + 0.01)));
  const head = (Math.atan2(b.x - a.x, -(b.y - a.y)) * 180) / Math.PI;
  const routeK = span(t, SAIL[0] - 0.2, XRAY[0] + 0.3, 0.3) + span(t, LEGS[0], LEGS[1] + 0.2, 0.3);
  const legK = ramp(t, LEGS[0], LEGS[0] + 0.9);
  const tn = proj(...TN);
  const md = proj(...MEDAN);
  const kv = proj(...KV);
  const pd = proj(...PD);
  const mdLeg = [tn, {x: tn.x + (md.x - tn.x) * legK, y: tn.y + (md.y - tn.y) * legK}];
  const kvLeg = [kv, {x: kv.x + (pd.x - kv.x) * legK, y: kv.y + (pd.y - kv.y) * legK}];
  const xr = span(t, XRAY[0], XRAY[1], 0.3);
  const pf = span(t, XRAY[1] + 0.1, LEGS[0], 0.3);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: vis}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible', opacity: Math.min(1, routeK)}}>
        <path d={dashed(route)} stroke={AMBER} strokeWidth={6} strokeDasharray="16 12" fill="none" strokeLinecap="round" />
        {legK > 0 ? (
          <>
            <path d={dashed(mdLeg)} stroke={AMBER} strokeWidth={5} strokeDasharray="4 12" fill="none" strokeLinecap="round" />
            <path d={dashed(kvLeg)} stroke={C.ink} strokeWidth={5} strokeDasharray="4 12" fill="none" strokeLinecap="round" />
          </>
        ) : null}
      </svg>
      <Ferry at={at} head={head} k={span(t, SAIL[0] - 0.2, XRAY[0] + 0.2, 0.3)} t={t} size={92} />
      {t > SAIL[0] + 0.6 && t < XRAY[0] + 0.2 ? (
        <div style={{position: 'absolute', right: 1080 - at.x + 56, top: at.y - 10, textAlign: 'right', fontFamily: MONO, opacity: ramp(t, SAIL[0] + 0.6, SAIL[0] + 1.0), whiteSpace: 'nowrap'}}>
          <div style={{background: AMBER, color: C.bg, fontWeight: 800, fontSize: 28, padding: '3px 10px'}}>{decode('FERI, 10 OKT', ramp(t, SAIL[0] + 0.6, SAIL[0] + 1.2), frame, 61)}</div>
          <div style={{fontSize: 17, color: '#BDBCB6', marginTop: 4, letterSpacing: 1}}>tiba 5:20 petang WIB</div>
        </div>
      ) : null}
      {legK > 0 ? (
        <>
          <Pin x={md.x} y={md.y} k={legK * (1 - ramp(t, LEGS[1] - 0.3, LEGS[1]))} t={t} frame={frame} label="MEDAN" sub="DESTINASI, UPAH Rp30 JUTA" side="right" />
          <Pin x={kv.x} y={kv.y} k={legK * (1 - ramp(t, LEGS[1] - 0.3, LEGS[1]))} t={t} frame={frame} label="LEMBAH KLANG" sub="DISERAH WARGA INDONESIA LAIN" side="left" tone="ink" />
        </>
      ) : null}
      <ViralPost x={540} y={640} k={ramp(t, 2.7, 3.2)} stamp={ramp(t, STAMP, STAMP + 0.35)} glitch={ramp(t, STAMP + 0.35, STAMP + 1.0)} out={ramp(t, 5.3, 5.8)} frame={frame} text="Pelajar universiti dari Malaysia kantoi seludup 4kg syabu ke Indonesia" note="DAKWAAN TULAR (ILUSTRASI)" />
      <XRayScan k={xr} t={t - XRAY[0]} frame={frame} packets={8} grams="4,044 G" place="Terminal Feri Teluk Nibung" when="10 Okt, 5:20 ptg WIB" />
      <ProfileFlip k={pf} flip={ramp(t, FLIP, FLIP + 0.5)} frame={frame} frontFlag="flag_malaysia_pd.svg" backEmblem="emblem_indonesia_pd.svg" claim="PELAJAR MALAYSIA?" fact="WARGA INDONESIA" rows={['Lelaki, 21 tahun', 'Mahasiswa dari Medan', 'Ditahan di Teluk Nibung']} />
      <Badge x={720} y={560} k={ramp(t, CARD_END + 0.05, CARD_END + 0.6) * (1 - ramp(t, 25.0, 25.3))} frame={frame} label="SUSPEK" sub="WARGA INDONESIA" img={{src: 'emblem_indonesia_pd.svg', fit: 'emblem'}} slam />
    </div>
  );
};

const SyabuCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const strike = ramp(t, 0.9, 1.3);
  const row = (y: number, at: number, left: string, body: React.ReactNode) => (
    <div style={{position: 'absolute', left: 64, right: 64, top: y, display: 'flex', gap: 20, opacity: ramp(t, at, at + 0.3), transform: `translateX(${(1 - ramp(t, at, at + 0.3)) * -24}px)`}}>
      <div style={{width: 120, flexShrink: 0, fontSize: 24, fontWeight: 800}}>{left}</div>
      <div style={{flex: 1, fontSize: 25, lineHeight: 1.25}}>{body}</div>
    </div>
  );
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: MONO, color: PAPER.ink}}>
      <Head title="SEMAK FAKTA" tag="JSJN & POLRES" t={t} frame={frame} />
      <Rule />
      <div style={{position: 'absolute', left: 64, right: 64, top: 196, border: `3px dashed ${PAPER.mid}`, padding: '14px 20px', opacity: ramp(t, 0.3, 0.6)}}>
        <div style={{fontSize: 18, letterSpacing: 3, color: PAPER.mid}}>DAKWAAN TULAR</div>
        <div style={{position: 'relative', fontSize: 28, fontWeight: 700, marginTop: 6, color: strike > 0.5 ? PAPER.mid : PAPER.ink}}>
          Pelajar universiti dari Malaysia ditahan seludup 4 kg syabu
          <div style={{position: 'absolute', left: 0, top: '50%', height: 5, width: `${strike * 100}%`, background: AMBER}} />
        </div>
      </div>
      {row(400, 1.4, 'SIAPA', <>Lelaki 21 tahun, <b>mahasiswa dari Medan</b>. Warga Indonesia, bukan rakyat Malaysia (JSJN)</>)}
      {row(510, 1.9, 'BILA', <>10 Okt, 5:20 petang WIB, Terminal Feri Teluk Nibung, Tanjung Balai</>)}
      {row(600, 2.4, 'BARANG', <>8 bungkus syabu, 4,044 g berat kasar, dikesan imbasan X-ray</>)}
      {row(690, 2.9, 'DARI', <>Feri dari Port Dickson. Syabu diserah seorang lagi warga Indonesia di Lembah Klang (JSJN)</>)}
      <div style={{position: 'absolute', left: 0, right: 0, top: 840, height: 200, background: PAPER.ink, padding: '30px 64px', boxSizing: 'border-box', clipPath: `inset(0 ${(1 - ramp(t, 3.9, 4.25)) * 100}% 0 0)`}}>
        <div style={{fontSize: 56, fontWeight: 800, color: AMBER, letterSpacing: -1, lineHeight: 1}}>BUKAN RAKYAT MALAYSIA</div>
        <div style={{fontSize: 23, color: C.ink, marginTop: 14, lineHeight: 1.3}}>Semak dulu sebelum kongsi. JSJN akan bekerjasama dengan Indonesia untuk jejak sumber syabu.</div>
      </div>
    </div>
  );
};

const syabu: Story = {
  dur: DUR,
  date: '14//OKT//2026',
  tag: 'SEMAK FAKTA',
  headSize: 56,
  head: [
    [{w: '"PELAJAR MALAYSIA"', s: 'b'}],
    [{w: 'BAWA 4 KG SYABU?'}],
    [{w: 'PALSU:', s: 'a'}, {w: 'WARGA INDONESIA', s: 'a'}],
  ],
  brief: 'Dakwaan tular kata pelajar universiti dari Malaysia ditahan bawa 4 kg syabu di Indonesia. JSJN Bukit Aman kata tidak benar. Suspek, 21, mahasiswa dari Medan, ditahan di Teluk Nibung selepas naik feri dari Port Dickson.',
  pill: 'JSJN Bukit Aman, Polres Tanjung Balai',
  sources: [
    'utusan.com.my/nasional/2026/10/dakwaan-pelajar-universiti-dari-malaysia-seludup-dadah-tidak-benar-suspek-warga-indonesia/',
    'sentralberita.com/sat-narkoba-polres-tanjung-balai-dan-bea-cukai-gagalkan-penyelundupan-404-kg-sabu-asal-malaysia/',
  ],
  barcode: ['PAKSI\\RADAR', '14.10.2026', 'PD/TELUK NIBUNG'],
  patches: [
    WORLD,
    {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png', maskB: 'seasia_idn.png'},
    {tex: 'selat.jpg', box: [99.0, 1.6, 102.6, 4.0], maskA: 'selat_ns.png', maskB: 'selat_idn.png'},
  ],
  cam: [
    {t: 0, lat: 4.0, lon: 108, alt: 26000},
    {t: 2.6, lat: 2.8, lon: 100.8, alt: 1250, tilt: 18, head: 20},
    {t: 5.6, lat: 2.7, lon: 100.86, alt: 1450, tilt: 22, head: 45},
    {t: XRAY[0], lat: 2.72, lon: 100.83, alt: 1420, tilt: 24, head: 48},
    {t: 15.0, lat: 2.72, lon: 100.83, alt: 1420, tilt: 24, head: 48},
    {t: 16.6, lat: 3.1, lon: 100.2, alt: 1600, tilt: 18},
    {t: CARD, lat: 3.1, lon: 100.2, alt: 1600, tilt: 18},
    {t: CARD_END, lat: 2.8, lon: 100.8, alt: 1500, tilt: 18},
    {t: 25.0, lat: 2.8, lon: 100.8, alt: 1700, tilt: 14},
    {t: DUR, lat: 4.0, lon: 108, alt: 26000},
  ],
  fillAlt: [1500, 9000],
  hl: {
    'seasia_malaysia.png': light(1.0, 25.4),
    'seasia_idn.png': light(1.3, 25.4),
    'selat_ns.png': light(5.6, 25.4),
    'selat_idn.png': light(9.4, 25.4),
  },
  badges: [],
  pins: [
    {lat: PD[0], lon: PD[1], from: 5.6, to: XRAY[0] + 0.2, label: 'PORT DICKSON', sub: 'NAIK FERI', side: 'left', icon: 'flag_malaysia_pd.svg'},
    {lat: TN[0], lon: TN[1], from: 5.9, to: XRAY[0] + 0.2, label: 'TELUK NIBUNG', sub: 'TANJUNG BALAI', side: 'right', icon: 'emblem_indonesia_pd.svg'},
  ],
  sweep: {at: 1.9, lat: 2.8, lon: 100.8, blips: [PD, TN]},
  hits: [STAMP, beat(18) + 0.4, beat(24), CARD_END + 0.05],
  overlay: SyabuMap,
  card: {from: CARD, to: CARD_END, credit: 'SUMBER: JSJN BUKIT AMAN VIA UTUSAN · POLRES TANJUNG BALAI', Body: SyabuCard},
  cues: [
    {at: 1.9, sfx: 'ping', vol: 0.6},
    {at: 2.7, sfx: 'blip', vol: 0.35},
    {at: STAMP, sfx: 'impact', vol: 0.75},
    {at: STAMP + 0.35, sfx: 'decode', vol: 0.4},
    {at: 5.6, sfx: 'ping', vol: 0.4},
    {at: SAIL[0], sfx: 'whoosh', vol: 0.35},
    {at: XRAY[0] + 0.4, sfx: 'flyby', vol: 0.3},
    {at: beat(18) + 0.4, sfx: 'impact', vol: 0.55},
    {at: FLIP, sfx: 'whoosh', vol: 0.35},
    {at: beat(24), sfx: 'impact', vol: 0.6},
    {at: LEGS[0], sfx: 'blip', vol: 0.35},
    ...cardCues(CARD, CARD_END),
    {at: CARD_END + 0.05, sfx: 'impact', vol: 0.65},
    {at: 25.0, sfx: 'whoosh', vol: 0.35},
  ],
};

export const RadarSyabu = makeRadar(syabu);
export const RadarSyabuPhonk = makeRadar({...syabu, music: {src: 'phonk_02_nightmare_atmospheric.ogg', start: 10.77 - 2.6, vol: 0.55}});
