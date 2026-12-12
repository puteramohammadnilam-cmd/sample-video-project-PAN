import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, Stamp, useT} from './kit';
import {CloseSlide} from './parts';

/** seconds per slide: words / 3 per second (+ about 1.5 s) */
export const DUR = [8, 14, 16, 14, 12, 12, 8];

// IG carousel, FOKUS "El Nino terkuat sejak 1950" (4 Dis 2026). Strings match films/radar/elnino/Beats.tsx (audited 4 Dis:
// WMO 3 Dis, MET 17 Nov + 5 Nov, NOAA CPC week centred 25 Nov, Bernama 23 Nov, The Star Metro 4 Dis x2, Business Today 20 Nov).
// WMO owns 'terkuat sejak 1950'; MET owns 'sangat kuat' and the Malaysia dates; Johor's dry-spell dates are MET's, quoted by Johor.
const TOTAL = 7;
const P = IG.pad;
const SST = 'radar/elnino/sst_pac.jpg'; // NOAA CPC relative SST anomaly, lon 120..280, lat -30..30, 1600x600
const SST_SRC = 'PETA: NOAA CPC, SUHU LAUT RELATIF, MINGGU BERPUSAT 25 NOV';

/** 1, cover: the real NOAA field with the Nino 3.4 box, headline static from frame 0 */
export const IgElNino1: React.FC = () => {
  const t = useT();
  const drift = prog(t, 0, DUR[0], CAMERA);
  const box = prog(t, 0.6, 1.2, STAMP);
  // Nino 3.4 (5S-5N, 170W-120W) on a 1080x405 view of the 1600x600 texture
  const k = 1080 / 1600;
  const [bx, by, bw, bh] = [(190 - 120) * 10 * k, 250 * k, 500 * k, 100 * k];
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 150, width: 1080, height: 405, overflow: 'hidden'}}>
        <div style={{position: 'absolute', inset: 0, transform: `scale(${1.03 + 0.06 * drift})`, transformOrigin: '60% 50%'}}>
          <Img src={staticFile(SST)} style={{width: 1080, height: 405, display: 'block'}} />
          <div style={{position: 'absolute', left: bx, top: by, width: bw, height: bh, border: '4px dashed #F2F0E8', opacity: box}} />
          <div style={{position: 'absolute', left: bx, top: by + bh + 10, width: bw, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 52, color: AMBER, textShadow: '0 3px 16px rgba(0,0,0,.9)', opacity: box}}>+2.4°C</div>
        </div>
      </div>
      <div style={{position: 'absolute', right: P, top: 118, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', transform: 'rotate(-4deg)', boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>FOKUS</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#Cuaca</div>
      </div>
      <Src style={{position: 'absolute', left: P, top: 566}}>{SST_SRC}</Src>
      <div style={{position: 'absolute', left: P, right: P, top: 650}}>
        <Kick>WMO, KHAMIS 3 DIS. MET MALAYSIA, 17 NOV</Kick>
        <div style={{margin: '22px 0', fontFamily: SANS, fontWeight: 800, fontSize: 96, lineHeight: 0.98, letterSpacing: -2, wordSpacing: '0.08em'}}>
          <div><span style={{color: AMBER}}>WMO: El Nino terkuat</span></div>
          <div>sejak 1950</div>
        </div>
        <Rise at={0.7} dy={16}><p style={{margin: 0, fontSize: 36, lineHeight: 1.35, color: C.mid}}>MET: Malaysia rasa seawal Januari, boleh berlarutan hingga Mei 2027.</p></Rise>
      </div>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

/** 2, two official verdicts: MET's page (first paragraph only), then WMO */
export const IgElNino2: React.FC = () => {
  const t = useT();
  const z = prog(t, 0.4, 4, CAMERA);
  const hl = prog(t, 0.8, 1.4, CAMERA);
  const K = 920 / 1200;
  const HL = [{x: 431, y: 26, w: 293, h: 30}, {x: 21, y: 64, w: 287, h: 30}];
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>DUA PENILAIAN RASMI</Kick>
        <div style={{position: 'relative', marginTop: 24, width: 920, height: 128, overflow: 'hidden', background: '#F4F6FB'}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 920, height: 675 * K, transform: `scale(${1 + 0.12 * z})`, transformOrigin: '50% 0%'}}>
            <Img src={staticFile('radar/elnino/met_text.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}} />
            {HL.map((h, i) => <div key={i} style={{position: 'absolute', left: h.x * K - 2, top: h.y * K - 2, width: h.w * hl * K + 4, height: h.h * K + 4, background: 'rgba(255,176,0,0.38)'}} />)}
          </div>
        </div>
        <Src style={{marginTop: 10}}>DOKUMEN: MET MALAYSIA, STATUS ENSO, 17 NOV</Src>
        <Rise at={0.6} dy={18} style={{marginTop: 30}}>
          <div style={{fontSize: 40, fontWeight: 800, lineHeight: 1.22}}>MET Malaysia: El Nino kini di tahap sangat kuat, dan dijangka berterusan hingga Mei 2027.</div>
          <Src style={{marginTop: 8}}>SUMBER: MET MALAYSIA, STATUS ENSO, KEMAS KINI 17 NOV</Src>
        </Rise>
        <Rise at={3.2} dy={18} style={{marginTop: 34}}>
          <div style={{fontSize: 42, fontWeight: 800, lineHeight: 1.22, color: AMBER}}>WMO: El Nino ini paling kuat sejak rekod moden bermula 1950.</div>
          <Src style={{marginTop: 8}}>SUMBER: WMO, KENYATAAN 3 DIS</Src>
        </Rise>
        <Stamp at={4.2} style={{marginTop: 26, display: 'inline-block'}}>
          <div style={{transform: 'rotate(3deg)', border: `4px solid ${AMBER}`, padding: '4px 16px', fontFamily: MONO, fontWeight: 800, fontSize: 34, letterSpacing: 2, color: AMBER}}>TERKUAT SEJAK 1950</div>
        </Stamp>
      </div>
      <Chrome n={2} total={TOTAL} swipe={false} />
    </Page>
  );
};

const MONTHS = ['DIS', 'JAN', 'FEB', 'MAC', 'APR', 'MEI'];
const BARS = [
  {m: 3, p: 1, label: 'HINGGA MAC', val: 'HAMPIR\n100%'},
  {m: 4, p: 0.9, label: 'FEB HINGGA APR', val: '90%'},
  {m: 5, p: 0.8, label: 'MAC HINGGA MEI', val: '80%'},
];

/** 3, the season strip (MET dates) + WMO's chance El Nino continues */
export const IgElNino3: React.FC = () => {
  const t = useT();
  const COLW = 920 / MONTHS.length;
  const band = prog(t, 0.6, 1.8, CAMERA);
  const dry = prog(t, 2.6, 3.4, CAMERA);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>BILA MALAYSIA RASA?</Kick>
        <div style={{position: 'relative', marginTop: 30, height: 560}}>
          {MONTHS.map((m, i) => (
            <div key={m} style={{position: 'absolute', left: i * COLW, top: 0, width: COLW - 8, borderTop: `3px solid ${i === 0 ? IG.mid : C.ink}`, paddingTop: 8, fontFamily: MONO, fontWeight: 700, fontSize: 28, color: i === 0 ? IG.mid : C.ink}}>
              {m}<div style={{fontSize: 22, color: IG.mid}}>{i === 0 ? '2026' : '2027'}</div>
            </div>
          ))}
          <div style={{position: 'absolute', left: COLW, top: 90, width: (920 - COLW) * band, height: 54, background: AMBER}} />
          <div style={{position: 'absolute', left: COLW + 14, top: 100, fontFamily: MONO, fontWeight: 800, fontSize: 26, color: '#050505', opacity: prog(t, 1.4, 1.8)}}>KESAN EL NINO DIJANGKA (MET)</div>
          <div style={{position: 'absolute', left: COLW, top: 152, width: 3 * COLW * dry, height: 10, background: C.ink}} />
          <div style={{position: 'absolute', left: COLW, top: 168, fontFamily: MONO, fontWeight: 700, fontSize: 22, opacity: dry}}>JAN HINGGA MAC: PALING KERING</div>
          {BARS.map((br, i) => {
            const g = prog(t, 6 + i * 0.4, 6.6 + i * 0.4, CAMERA);
            const h = 110 * br.p * g;
            return (
              <div key={br.label}>
                <div style={{position: 'absolute', left: br.m * COLW + 8, top: 440 - h, width: COLW - 22, height: h, background: AMBER, opacity: prog(t, 5.6, 6)}}>
                  <div style={{position: 'absolute', left: -6, bottom: '100%', marginBottom: 6, width: COLW + 10, fontFamily: MONO, fontWeight: 800, fontSize: 30, lineHeight: 1, color: AMBER, opacity: g, whiteSpace: 'pre-line'}}>{br.val}</div>
                </div>
                <div style={{position: 'absolute', left: br.m * COLW + 4, top: 450, width: COLW + 4, fontFamily: MONO, fontWeight: 600, fontSize: 22, lineHeight: 1.15, color: IG.mid, opacity: prog(t, 5.6, 6)}}>{br.label}</div>
              </div>
            );
          })}
          <div style={{position: 'absolute', left: 0, top: 330, width: 3 * COLW - 20, fontSize: 34, fontWeight: 800, lineHeight: 1.2, opacity: prog(t, 5.6, 6)}}>Peluang El Nino masih berterusan:</div>
        </div>
        <Rise at={0.8} dy={14}>
          <div style={{fontSize: 34, fontWeight: 700, lineHeight: 1.26}}>MET: kesan El Nino mula terasa seawal Januari, mungkin hingga Mei. Risikonya cuaca panas, kemarau dan jerebu.</div>
          <Src style={{marginTop: 6}}>SUMBER: MET MALAYSIA, STATUS ENSO, 17 NOV; TINJAUAN CUACA JANGKA PANJANG, 5 NOV</Src>
        </Rise>
        <Rise at={6.4} dy={10} style={{marginTop: 14}}>
          <Src>SUMBER BAR: WMO, 3 DIS. INI PELUANG EL NINO BERTERUSAN, BUKAN PELUANG KEMARAU.</Src>
        </Rise>
      </div>
      <Chrome n={3} total={TOTAL} swipe={false} />
    </Page>
  );
};

const DISTRICTS = ['JOHOR BAHRU', 'KULAI', 'KOTA TINGGI', 'KLUANG', 'SEGAMAT'];

/** 4, Johor: 13 treatment plants, the cloud-seeding worry */
export const IgElNino4: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>JOHOR</Kick>
        <div style={{display: 'flex', alignItems: 'flex-end', gap: 20, marginTop: 10}}>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 200, lineHeight: 0.9, color: AMBER}}>{Math.round(13 * prog(t, 0.2, 1.4, CAMERA))}</div>
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 32, lineHeight: 1.2, paddingBottom: 12}}>LOJI RAWATAN AIR<br /><span style={{color: IG.mid}}>5 DAERAH</span></div>
        </div>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 24}}>
          {DISTRICTS.map((d, i) => (
            <div key={d} style={{opacity: prog(t, 0.8 + i * 0.2, 1.2 + i * 0.2, STAMP), fontFamily: MONO, fontSize: 26, padding: '8px 16px', border: `3px solid ${C.ink}`}}>{d}</div>
          ))}
        </div>
        <Rise at={1.4} dy={16} style={{marginTop: 36}}>
          <div style={{fontSize: 38, fontWeight: 700, lineHeight: 1.26}}>13 loji rawatan air di 5 daerah berisiko kurang air mentah ketika musim kering.</div>
          <Src style={{marginTop: 8}}>SUMBER: EXCO JOHOR MOHAMAD FAZLI MOHAMAD SALLEH, DUN JOHOR, VIA BERNAMA 23 NOV</Src>
        </Rise>
        <Rise at={4.6} dy={16} style={{marginTop: 32}}>
          <div style={{fontSize: 38, fontWeight: 700, lineHeight: 1.26, color: AMBER}}>Exco Johor bimbang mungkin tiada awan cukup untuk pembenihan awan ketika musim kering, pertengahan Januari hingga pertengahan Mac.</div>
          <Src style={{marginTop: 8}}>SUMBER: MOHAMAD FAZLI VIA THE STAR, 4 DIS. TARIKH MUSIM KERING: UNJURAN MET, DIPETIK EXCO JOHOR.</Src>
        </Rise>
      </div>
      <Chrome n={4} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 5, Selangor dams + padi irrigation money */
export const IgElNino5: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 192}}>
      <Kick>SELANGOR DAN PADI</Kick>
      <H2 lines={['Apa negeri lain', 'sudah kata?']} size={72} />
      <Rise at={0.5} dy={18} style={{marginTop: 40, borderLeft: `6px solid ${C.ink}`, paddingLeft: 24}}>
        <div style={{fontSize: 40, fontWeight: 800, lineHeight: 1.22}}>Selangor kata empangannya selamat hingga April 2027.</div>
        <Src style={{marginTop: 8}}>SUMBER: EXCO SELANGOR IZHAM HASHIM VIA BUSINESS TODAY, 20 NOV</Src>
      </Rise>
      <Rise at={2.8} dy={18} style={{marginTop: 40, borderLeft: `6px solid ${AMBER}`, paddingLeft: 24}}>
        <div style={{fontSize: 40, fontWeight: 800, lineHeight: 1.22}}>Untuk pengairan padi: <span style={{color: AMBER}}>RM19 juta</span> tahun ini, RM20 juta lagi tahun depan.</div>
        <Src style={{marginTop: 8}}>SUMBER: KSU KEMENTERIAN PERTANIAN, ISHAM ISHAK, VIA THE STAR, 4 DIS</Src>
      </Rise>
      <Rise at={5.2} dy={14} style={{marginTop: 40}}>
        <div style={{fontSize: 34, fontWeight: 700, lineHeight: 1.26, color: C.mid}}>Setakat 4 Dis, kami belum jumpa pengumuman catuan air dari mana-mana negeri.</div>
      </Rise>
    </div>
    <Chrome n={5} total={TOTAL} swipe={false} />
  </Page>
);

const DO = ['Kurangkan aktiviti luar dari tengah hari hingga awal petang.', 'Minum air secukupnya.', 'Pakai pelitup muka bila berjerebu.'];

/** 6, what you can do (MET) */
export const IgElNino6: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>APA ANDA BOLEH BUAT</Kick>
        <H2 lines={['Nasihat MET', 'untuk cuaca panas.']} size={72} />
        {DO.map((d, i) => {
          const at = 0.6 + i * 1.6;
          return (
            <Rise key={d} at={at} dy={16} style={{display: 'flex', gap: 22, alignItems: 'flex-start', marginTop: 34}}>
              <div style={{flex: '0 0 52px', height: 52, border: `4px solid ${AMBER}`, boxSizing: 'border-box', position: 'relative', opacity: prog(t, at + 0.3, at + 0.5)}}><div style={{position: 'absolute', left: 14, top: 4, width: 14, height: 26, borderRight: `5px solid ${AMBER}`, borderBottom: `5px solid ${AMBER}`, transform: 'rotate(40deg)'}} /></div>
              <div style={{fontSize: 40, fontWeight: 700, lineHeight: 1.22}}>{d}</div>
            </Rise>
          );
        })}
        <Rise at={5.6} dy={14} style={{marginTop: 46}}>
          <div style={{display: 'inline-block', border: `3px solid ${C.ink}`, padding: '10px 18px', fontSize: 36, fontWeight: 800}}>Ikuti amaran MET di aplikasi myCuaca.</div>
          <Src style={{marginTop: 10}}>SUMBER: MET MALAYSIA, STATUS ENSO, 17 NOV</Src>
        </Rise>
      </div>
      <Chrome n={6} total={TOTAL} swipe={false} />
    </Page>
  );
};

export const IgElNino7: React.FC = () => (
  <CloseSlide
    n={7} total={TOTAL} kick="EL NINO, SOALAN UNTUK ANDA" size={80}
    lines={[<span key="a"><span style={{color: AMBER}}>Bila</span> patut setiap negeri</span>, 'umumkan pelan air', 'untuk musim kering ini?']}
    sources="SUMBER: WMO, MET MALAYSIA, NOAA CPC, BERNAMA, THE STAR, BUSINESS TODAY."
    more="SUMBER PENUH DALAM KOMEN PERTAMA"
  />
);

export const IG_ELNINO = [IgElNino1, IgElNino2, IgElNino3, IgElNino4, IgElNino5, IgElNino6, IgElNino7];
