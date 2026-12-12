import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, Stamp, Wipe, useT} from './kit';
import {BoardSlide, CloseSlide, TimelineSlide} from './parts';

/** seconds per slide: words / 3 per second (+ about 1 s), minimum about 5 s */
export const DUR = [8, 15, 12, 11, 15, 16, 9];

// IG carousel, FOKUS "EV terpakai: harga ikut bateri?" (8 Dis 2026). Facts only from radar/evresale (Beats, stories, post.txt).
// The lot picture is an ILUSTRASI; the Atto 3 photo is real (Ethan Llamas, CC BY-SA 4.0). No battery report is shown.
const TOTAL = 7;
const P = IG.pad;
const LOT = 'ig/evresale/lot.jpg';
const ATTO = 'ig/evresale/atto3.jpg';
const KICK = 'EV terpakai dan bateri';
const rm = (n: number) => 'RM' + Math.round(n).toLocaleString('en-US');

/** 1, cover: lot plate, slow push that ends by 2.6 s */
export const IgEvresale1: React.FC = () => {
  const t = useT();
  const k = prog(t, 0, 2.6, CAMERA);
  const tag = prog(t, 0.5, 1.0, STAMP);
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 560, overflow: 'hidden'}}>
        <Img src={staticFile(LOT)} style={{width: 1080, height: 560, objectFit: 'cover', objectPosition: '50% 40%', transform: `scale(${1.02 + 0.1 * k})`, filter: 'grayscale(1) brightness(.8)'}} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(5,5,5,.9) 0%,rgba(5,5,5,0) 24%,rgba(5,5,5,0) 84%,#050505 100%)'}} />
      </div>
      <div style={{position: 'absolute', right: P, top: 128, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>FOKUS</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#Ekonomi</div>
      </div>
      <div style={{position: 'absolute', left: P, top: 500, zIndex: 2}}>
        <span style={{fontFamily: MONO, fontSize: 26, color: C.ink, background: 'rgba(5,5,5,.8)', border: `1px solid ${AMBER}`, padding: '2px 12px'}}>ILUSTRASI</span>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 590}}>
        <Kick>EV TERPAKAI: HARGA IKUT BATERI?</Kick>
        <div style={{margin: '22px 0 0', fontFamily: SANS, fontWeight: 800, lineHeight: 1.0, letterSpacing: -2, wordSpacing: '0.08em'}}>
          <div style={{fontSize: 70}}>Dua model EV kekal</div>
          <div style={{fontSize: 70, color: AMBER}}>47.4% hingga 63.3%</div>
          <div style={{fontSize: 70}}>nilainya selepas tiga tahun.</div>
        </div>
        <Rise at={0.7} dy={16} style={{marginTop: 26}}>
          <p style={{margin: 0, fontSize: 36, lineHeight: 1.3, fontWeight: 500}}>Slaid 6: tiga semakan sebelum menjual atau membeli.</p>
        </Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, width: 760, opacity: prog(t, 2.0, 2.6)}}>Anggaran paultan daripada harga iklan. Gambar: ilustrasi PAKSI.</Src>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

/** 2, what happened, by date */
export const IgEvresale2: React.FC = () => (
  <TimelineSlide
    n={2} total={TOTAL} kick={`${KICK}, mengikut tarikh`} title={['Apa yang berlaku']} size={38} gap={36} railH={800}
    rows={[
      {date: '7 DIS, BERNAMA', text: 'Dalam jawapan di laman Parlimen kepada Ismail Sabri Yaakob (BN-Bera), MITI berkata kesihatan bateri ialah faktor penentu utama nilai EV terpakai.'},
      {date: '7 DIS, BERNAMA', text: 'MITI sedang meneliti kerjasama dengan industri automotif, insurans, pembiayaan dan platform jual beli supaya laporan bateri menjadi asas harga.'},
      {date: '8 DIS, HARIAN METRO', text: 'Kerajaan meneliti keperluan pemeriksaan bateri yang lebih seragam. Tiada syarikat dinamakan dan tiada tarikh diumumkan.'},
    ]}
  />
);

const RACE = [
  {n: 'BYD ATTO 3', v: 47.4, ev: true, c: '64 IKLAN'},
  {n: 'TESLA MODEL 3', v: 63.3, ev: true, c: '84 IKLAN'},
  {n: 'PROTON X50', v: 68.5, ev: false, c: '2,701 IKLAN'},
  {n: 'HONDA CITY', v: 72.2, ev: false, c: '2,663 IKLAN'},
];

/** 3, race bars: bars grow, the figures are whole from the start */
export const IgEvresale3: React.FC = () => {
  const t = useT();
  const barW = 700;
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 170}}>
        <Kick>{KICK}, nilai selepas 3 tahun</Kick>
        <H2 lines={['Nilai yang kekal']} size={68} />
      </div>
      <div style={{position: 'absolute', left: P, top: 372, display: 'flex', gap: 28, fontFamily: MONO, fontSize: 26, color: IG.mid}}>
        <span><span style={{display: 'inline-block', width: 22, height: 22, background: AMBER, verticalAlign: -3, marginRight: 8}} />ELEKTRIK</span>
        <span><span style={{display: 'inline-block', width: 22, height: 22, background: C.ink, verticalAlign: -3, marginRight: 8}} />PETROL</span>
      </div>
      {RACE.map((r, i) => {
        const g = prog(t, 0.4 + i * 0.4, 1.6 + i * 0.4, CAMERA);
        return (
          <div key={r.n} style={{position: 'absolute', left: P, top: 440 + i * 140, width: 920}}>
            <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, letterSpacing: 1, color: r.ev ? AMBER : C.ink}}>{r.n}<span style={{marginLeft: 16, fontWeight: 500, fontSize: 26, color: IG.mid}}>{r.c}</span></div>
            <div style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 10}}>
              <div style={{position: 'relative', width: barW - 150, height: 58, border: `2px solid ${C.line}`, background: '#121211', flex: 'none'}}>
                <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${r.v * g}%`, background: r.ev ? AMBER : C.ink}} />
              </div>
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 58, lineHeight: 1, color: r.ev ? AMBER : C.ink}}>{r.v.toFixed(1)}%</div>
            </div>
          </div>
        );
      })}
      <Rise at={2.2} dy={14} style={{position: 'absolute', left: P, right: P, top: 1020}}>
        <p style={{margin: 0, fontSize: 42, lineHeight: 1.22, fontWeight: 700}}>Dua model EV ini hilang lebih banyak nilai daripada dua model petrol ini.</p>
      </Rise>
      <Src style={{position: 'absolute', left: P, right: P, top: 1170, opacity: prog(t, 2.6, 3.2)}}>ANGGARAN PAULTAN DARIPADA HARGA IKLAN, 8 DIS 2026. KAEDAH TIDAK DIDEDAHKAN.</Src>
      <Chrome n={3} total={TOTAL} swipe={false} />
    </Page>
  );
};

const STEPS = [
  {d: 'DIS 2022', p: 167800, n: 'EXTENDED RANGE, SEMASA DILANCARKAN'},
  {d: 'MAC 2025', p: 123800, n: 'MODEL 2025'},
  {d: 'JUN 2026', p: 125800, n: 'MODEL 2026, VARIAN ULTRA'},
];

/** 4, Atto 3 price ladder over the real photo; the used tag lands on the car */
export const IgEvresale4: React.FC = () => {
  const t = useT();
  const tagK = prog(t, 0.8, 1.25, STAMP);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 170}}>
        <Kick>Contoh: harga BYD Atto 3</Kick>
        <H2 lines={['Harga baharu pernah turun']} size={68} />
      </div>
      <Rise at={0.1} dy={16} style={{position: 'absolute', left: P, top: 340}}>
        <div style={{position: 'relative', width: 920, height: 400, overflow: 'hidden'}}>
          <Img src={staticFile(ATTO)} style={{width: 920, height: 400, objectFit: 'cover', objectPosition: '50% 62%', display: 'block'}} />
          <div style={{position: 'absolute', right: 24, top: 22, background: AMBER, padding: '10px 20px', opacity: prog(t, 0.8, 1.0), transform: `rotate(-3deg) scale(${0.6 + 0.4 * tagK})`, boxShadow: '0 10px 24px rgba(0,0,0,.5)'}}>
            <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 26, letterSpacing: 1, color: '#050505'}}>UNIT 2023 TERPAKAI</div>
            <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 68, lineHeight: 1, color: '#050505'}}>{rm(76800)}</div>
            <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, color: '#050505'}}>HARGA DIMINTA</div>
          </div>
        </div>
      </Rise>
      <div style={{position: 'absolute', left: P, right: P, top: 770}}>
        {STEPS.map((s, i) => (
          <Rise key={s.d} at={0.9 + i * 0.5} dy={12}>
            <div style={{display: 'flex', alignItems: 'baseline', gap: 22, marginBottom: 12}}>
              <div style={{width: 170, flex: 'none', fontFamily: MONO, fontWeight: 700, fontSize: 28, color: IG.mid}}>{s.d}</div>
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 54, lineHeight: 1, color: C.ink}}>{rm(s.p)}</div>
              <div style={{fontFamily: MONO, fontSize: 26, color: IG.mid, lineHeight: 1.15}}>{s.n}</div>
            </div>
          </Rise>
        ))}
        <Rise at={2.4} dy={14} style={{marginTop: 22}}>
          <p style={{margin: 0, fontSize: 42, lineHeight: 1.2, fontWeight: 700, color: AMBER}}>Laporan bateri tidak dapat mengubah penurunan harga ini.</p>
        </Rise>
      </div>
      <Src style={{position: 'absolute', left: P, right: P, top: 1190, opacity: prog(t, 2.8, 3.4)}}>SUMBER: PAULTAN. RM76,800: HARGA DIMINTA, BUKAN HARGA JUALAN, UNIT 2023 EXTENDED RANGE. FOTO: ETHAN LLAMAS, CC BY-SA 4.0</Src>
      <Chrome n={4} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 5, board: disahkan / belum diputuskan */
export const IgEvresale5: React.FC = () => (
  <BoardSlide
    n={5} total={TOTAL} kick={`${KICK}, setakat 8 Dis`} title={['Apa yang disahkan', 'dan apa yang belum']} size={38}
    rows={[
      {chip: 'ok', label: 'DISAHKAN', text: 'MITI mengkaji laporan kesihatan bateri sebagai asas harga.', src: 'BERNAMA, 7 DIS'},
      {chip: 'ok', label: 'DISAHKAN, MENURUT MITI', text: 'Standard rekod digital bateri (MS 2818) dilancarkan pada 14 Nov 2025.', src: 'BERNAMA, 7 DIS'},
      {chip: 'no', label: 'BELUM DIPUTUSKAN', text: 'Adakah pemeriksaan seragam akan dilaksanakan, dan bila? Siapakah yang akan menguji bateri?'},
    ]}
    note="Tiada syarikat dinamakan, tiada tarikh, tiada kewajipan diumumkan."
  />
);

type Tip = {t: string; s: string};
const TIPS: Tip[] = [
  {t: 'Minta laporan kesihatan bateri.', s: 'UJIAN BEBAS DARI RM320 SEBELUM SST (PAULTAN, 16 NOV)'},
  {t: 'Tanya pengedar sama ada jaminan bateri berpindah kepada pemilik baharu.', s: 'TERMA BERBEZA MENGIKUT JENAMA'},
  {t: 'Simpan rekod servis dan pengecasan.', s: 'MITI: MAKLUMAT PERLU LEBIH TELUS'},
];

/** 6, the slide to save */
export const IgEvresale6: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 170}}>
      <Kick>{KICK}, simpan slaid ini</Kick>
      <H2 lines={['Sebelum menjual atau', 'membeli EV terpakai']} size={72} />
      <div style={{marginTop: 60}}>
        {TIPS.map((x, i) => (
          <Rise key={x.t} at={0.3 + i * 0.6} dy={14} style={{marginBottom: 44}}>
            <div style={{display: 'flex', gap: 24, borderTop: `2px solid ${C.line}`, padding: '30px 0 4px'}}>
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 80, lineHeight: 0.9, color: AMBER, width: 56}}>{i + 1}</div>
              <div>
                <p style={{margin: 0, fontSize: 48, lineHeight: 1.22, fontWeight: 700}}>{x.t}</p>
                <Src style={{marginTop: 12}}>{x.s}</Src>
              </div>
            </div>
          </Rise>
        ))}
      </div>
    </div>
    <Chrome n={6} total={TOTAL} swipe={false} />
  </Page>
);

/** 7, close */
export const IgEvresale7: React.FC = () => (
  <CloseSlide
    n={7} total={TOTAL} kick={KICK} size={66}
    lines={['Bilakah penjual EV terpakai', 'patut diwajibkan menunjukkan', <span key="a"><span style={{color: AMBER}}>laporan kesihatan bateri?</span></span>]}
    sources="SUMBER: BERNAMA, HARIAN METRO, MALAY MAIL, PAULTAN. FOTO: ETHAN LLAMAS, CC BY-SA 4.0."
  />
);

export const IG_EVRESALE = [IgEvresale1, IgEvresale2, IgEvresale3, IgEvresale4, IgEvresale5, IgEvresale6, IgEvresale7];
