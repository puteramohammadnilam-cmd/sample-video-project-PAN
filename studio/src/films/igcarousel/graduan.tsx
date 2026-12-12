import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, Stamp, useT} from './kit';
import {CloseSlide} from './parts';

/** seconds per slide: words / 3 per second */
export const DUR = [9, 13, 11, 13, 11, 9];

// IG carousel, FOKUS "Graduan kerja bawah kemahiran + kerja terdedah AI" (2 Dis 2026). Same facts and wording as the film
// (radar/graduan/Beats.tsx, Ruler3D.tsx, post.txt). Scope: KPT figures = bachelor's graduates of public universities only;
// the AI chart is UNOFFICIAL (UMT lecturer, ILO 2025 index, 0 to 1), exposure is not job loss.
const TOTAL = 6;
const P = IG.pad;
const KICK = 'Graduan dan kerja';
const INK = '#F2F0E8';
const KPT = 'SUMBER: KPT, KAJIAN PENGESANAN GRADUAN, DEWAN RAKYAT 30 NOV, VIA THE SUN';

/** 1, cover: the 3D columns plate, headline static from frame 0 */
export const IgGraduan1: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: 0, top: 120, width: 1080, height: 560, overflow: 'hidden'}}>
      <Img src={staticFile('graduan/cover3d.png')} style={{position: 'absolute', width: 495, height: 880, left: 292, top: -236, filter: 'brightness(.9)'}} />
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,#050505 0%,rgba(5,5,5,0) 4%,rgba(5,5,5,0) 90%,#050505 100%)'}} />
    </div>
    <div style={{position: 'absolute', left: P, right: P, top: 700}}>
      <Kick>{KICK}</Kick>
      <div style={{margin: '22px 0', fontFamily: SANS, fontWeight: 800, fontSize: 104, lineHeight: 0.98, letterSpacing: -2}}>
        <div style={{color: AMBER}}>27.5% graduan</div>
        <div>kerja bawah kemahiran.</div>
      </div>
      <Rise at={0.7} dy={16}><p style={{margin: 0, fontSize: 34, lineHeight: 1.35, color: C.mid}}>Graduan ijazah universiti awam 2025, data KPT di Dewan Rakyat. Kerja mana pula terdedah kepada AI?</p></Rise>
    </div>
    <Chrome n={1} total={TOTAL} />
  </Page>
);

/** 2, ten fields, bars to scale */
const FIELDS: [string, number][] = [
  ['PERKHIDMATAN', 40.8], ['PENDIDIKAN', 40.3], ['PERTANIAN', 37.8], ['SAINS SOSIAL', 37.3], ['PERNIAGAAN, UNDANG-UNDANG', 33.3],
  ['SASTERA', 33.1], ['SAINS TABII', 28.0], ['KESIHATAN', 19.2], ['KEJURUTERAAN', 14.5], ['ICT', 12.1],
];
export const IgGraduan2: React.FC = () => {
  const t = useT();
  const BAR = 920;
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 150}}>
        <Kick>{`${KICK}, ikut bidang`}</Kick>
        <H2 lines={['Kerja separa mahir atau', 'kemahiran rendah, 2025.']} size={56} />
      </div>
      <div style={{position: 'absolute', left: P, width: BAR, top: 380}}>
        {FIELDS.map(([name, v], i) => {
          const at = 0.3 + i * 0.18;
          const amber = i < 2;
          return (
            <div key={name} style={{height: 76, opacity: prog(t, at, at + 0.3, ARRIVE)}}>
              <div style={{display: 'flex', alignItems: 'baseline'}}>
                <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, color: INK, letterSpacing: 1}}>{name}</span>
                <span style={{marginLeft: 'auto', fontFamily: SANS, fontWeight: 800, fontSize: 36, color: amber ? AMBER : INK}}>{v.toFixed(1)}%</span>
              </div>
              <div style={{marginTop: 6, height: 14, width: BAR, background: '#1B1B19'}}>
                <div style={{height: 14, width: (v / 45) * BAR, background: amber ? AMBER : '#6A6A65', transform: `scaleX(${prog(t, at, at + 0.7, CAMERA)})`, transformOrigin: 'left'}} />
              </div>
            </div>
          );
        })}
      </div>
      <Src style={{position: 'absolute', left: P, right: P, bottom: 56, lineHeight: 1.3}}>{KPT}</Src>
      <Chrome n={2} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 3, scope: KPT (public-university degree) vs DOSM (all graduates) */
export const IgGraduan3: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 190}}>
      <Kick>{`${KICK}, dua angka`}</Kick>
      <H2 lines={['Dua angka,', 'skop berbeza.']} size={92} />
      <Rise at={0.4} dy={18} style={{marginTop: 44}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 88, color: AMBER, lineHeight: 1}}>27.5%</div>
        <p style={{margin: '10px 0 0', fontSize: 38, lineHeight: 1.26, fontWeight: 600}}>KPT, 2025: graduan ijazah universiti awam sahaja. Turun daripada 31.9% pada 2024.</p>
      </Rise>
      <Stamp at={1.4} style={{marginTop: 44, display: 'block'}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 88, color: INK, lineHeight: 1}}>32.2%</div>
        <p style={{margin: '10px 0 0', fontSize: 38, lineHeight: 1.26, fontWeight: 600}}>DOSM, 2024: semua graduan dalam tenaga buruh.</p>
        <Src style={{marginTop: 12}}>SUMBER: DOSM, STATISTIK SISWAZAH 2024</Src>
      </Stamp>
    </div>
    <Chrome n={3} total={TOTAL} swipe={false} />
  </Page>
);

/** 4, the AI exposure scale (unofficial chart), 0 to 1 */
const JOBS: [string, number][] = [['Pengimpal', 0.13], ['Juruelektrik', 0.19], ['Pembangun perisian', 0.53], ['Pembangun web', 0.6], ['Penganalisis kewangan', 0.62]];
export const IgGraduan4: React.FC = () => {
  const t = useT();
  const L = 920;
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 150}}>
        <Kick>{`${KICK}, pendedahan AI`}</Kick>
        <H2 lines={['Kerja mana lebih', 'terdedah kepada AI?']} size={64} />
        <div style={{marginTop: 22, border: `2px dashed ${AMBER}`, padding: '12px 18px', fontFamily: MONO, fontWeight: 700, fontSize: 26, color: AMBER, lineHeight: 1.3}}>
          CARTA TIDAK RASMI OLEH PENSYARAH UMT, GUNA INDEKS ILO 2025. SKALA 0 HINGGA 1, BUKAN PERATUS.
        </div>
      </div>
      <div style={{position: 'absolute', left: P, width: L, top: 640}}>
        {JOBS.map(([n, v], i) => {
          const at = 0.3 + i * 0.3;
          const hot = v >= 0.5;
          return (
            <div key={n} style={{height: 84, opacity: prog(t, at, at + 0.3, ARRIVE)}}>
              <div style={{display: 'flex', alignItems: 'baseline'}}>
                <span style={{fontSize: 34, fontWeight: 700}}>{n}</span>
                <span style={{marginLeft: 'auto', fontFamily: MONO, fontWeight: 800, fontSize: 36, color: hot ? AMBER : INK}}>{v.toFixed(2)}</span>
              </div>
              <div style={{position: 'relative', marginTop: 8, height: 4, width: L, background: '#2A2A27'}}>
                <div style={{position: 'absolute', left: v * L - 10, top: -8, width: 20, height: 20, borderRadius: 10, background: hot ? AMBER : INK}} />
              </div>
            </div>
          );
        })}
        <p style={{margin: '18px 0 0', fontSize: 34, lineHeight: 1.28, fontWeight: 800, color: AMBER}}>Terdedah belum tentu hilang kerja.</p>
      </div>
      <Src style={{position: 'absolute', left: P, right: P, bottom: 56}}>SUMBER: CARTA PENSYARAH UMT, INDEKS ILO 2025, VIA SAYS</Src>
      <Chrome n={4} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 5, the useful slide */
export const IgGraduan5: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 190}}>
      <Kick>{`${KICK}, simpan ini`}</Kick>
      <H2 lines={['Sebelum isi UPU,', <span key="a" style={{color: AMBER}}>semak angka bidang anda.</span>]} size={76} />
      <Rise at={0.5} dy={16} style={{marginTop: 40}}>
        <p style={{margin: 0, fontSize: 38, lineHeight: 1.28, fontWeight: 600}}>Pendidikan 40.3%: sebahagian graduan masih tunggu penempatan guru, kata timbalan menteri.</p>
        <Src style={{marginTop: 10}}>SUMBER: ADAM ADLI, DEWAN RAKYAT 30 NOV, VIA THE SUN</Src>
      </Rise>
      <Stamp at={1.5} style={{marginTop: 40, display: 'block'}}>
        <div style={{background: '#121211', borderLeft: `8px solid ${AMBER}`, padding: '28px 34px', fontSize: 40, lineHeight: 1.24, fontWeight: 700}}>
          <span style={{color: AMBER}}>697,000 pekerjaan</span> berisiko dalam 3 hingga 5 tahun kalau kemahiran tidak dinaik taraf. Kesan AI, digital dan ekonomi hijau.
        </div>
        <Src style={{marginTop: 10}}>SUMBER: MENTERI SUMBER MANUSIA, DEWAN RAKYAT JUN, VIA THE STAR</Src>
      </Stamp>
    </div>
    <Chrome n={5} total={TOTAL} swipe={false} />
  </Page>
);

export const IgGraduan6: React.FC = () => (
  <CloseSlide
    n={6} total={TOTAL} kick={KICK} size={76}
    lines={['Bila patut KPT terbitkan', <span key="k" style={{color: AMBER}}>angka ini ikut kursus, bukan ikut bidang sahaja?</span>]}
    note="Data sekarang hanya 10 bidang. Komen pendapat anda."
    sources="SUMBER: KPT VIA THE SUN, DOSM, CARTA PENSYARAH UMT VIA SAYS, THE STAR."
    more="SUMBER PENUH DALAM KOMEN PERTAMA"
  />
);

export const IG_GRADUAN = [IgGraduan1, IgGraduan2, IgGraduan3, IgGraduan4, IgGraduan5, IgGraduan6];
