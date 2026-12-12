import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, useT} from './kit';
import {BoardSlide, CloseSlide, TimelineSlide} from './parts';

/** seconds per slide: words / 3 per second */
export const DUR = [8, 13, 12, 9, 10, 8];

// IG carousel, RADAR Pelajar UKM dipercayai hilang (27 Nov 2026). SENSITIVE: missing adult, ONE source (sister via Bernama).
// Same rules as the film (research/plan_ukmhilang_advisor.md, stills_ukmhilang_advisor.md): no route line, no day counter,
// no kampung, no faculty, no housemate claim, phone numbers cropped off the poster, viral five weeks never put on a date.
const TOTAL = 6;
const P = IG.pad;
const KICK = 'Pelajar UKM hilang';
// ONE constant for the status: update here (and in the film's STATUS) on the re-check before posting.
const STATUS = {day: 'Jumaat 27 Nov', src: 'KATA KAKAK, LAPORAN BERNAMA, 26 NOV'};
const APPEAL = 'Ada maklumat atau ternampak dia? Hubungi balai polis berhampiran.';

/** 1, cover: his face (viral poster portrait), headline static from frame 0 */
export const IgUkmhilang1: React.FC = () => {
  const t = useT();
  const push = 1.02 + 0.05 * prog(t, 0, DUR[0], CAMERA);
  const tag = prog(t, 0.5, 1.0, STAMP);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, top: 150, width: 440, height: 431, overflow: 'hidden', border: `5px solid ${C.ink}`, boxShadow: '0 18px 40px rgba(0,0,0,.6)'}}>
        <Img src={staticFile('radar/ukmhilang/portrait.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${push})`, transformOrigin: '50% 40%'}} />
      </div>
      <Src style={{position: 'absolute', left: P, top: 596, fontSize: 26}}>FOTO TULAR, VIA SINAR HARIAN</Src>
      <div style={{position: 'absolute', right: P, top: 168, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>RADAR</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#Keselamatan</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 680}}>
        <Kick>Laporan Bernama, 26 Nov</Kick>
        <div style={{margin: '22px 0', fontFamily: SANS, fontWeight: 800, fontSize: 104, lineHeight: 0.98, letterSpacing: -2, wordSpacing: '0.08em'}}>
          <div>Pelajar UKM</div>
          <div style={{color: AMBER}}>dipercayai hilang</div>
        </div>
        <Rise at={0.7} dy={16}><p style={{margin: 0, fontSize: 36, lineHeight: 1.35, color: C.mid}}>22 tahun, kira-kira lima minggu. Kakak rayu maklumat orang ramai.</p></Rise>
      </div>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

export const IgUkmhilang2: React.FC = () => (
  <TimelineSlide
    n={2} total={TOTAL} kick={KICK} title={['Apa kata kakaknya,', 'ikut tarikh.']} size={36} gap={38} railH={700}
    rows={[
      {date: '3 OKT', text: 'Kakak hantar dia naik bas ke Kajang. Dia masih balas mesej.', src: 'KATA KAKAK'},
      {date: 'SELEPAS ITU', text: 'Panggilan kakak tidak dijawab.', src: 'KATA KAKAK'},
      {date: 'KIRA-KIRA 23 NOV', text: 'Kakak dapat tahu melalui mesej WhatsApp yang tular. Sebelum itu, dia sangka adiknya belajar seperti biasa.', src: 'KATA KAKAK'},
      {date: '26 NOV', text: 'Dia masih belum ditemui, kata kakak.', src: STATUS.src},
    ]}
  />
);

export const IgUkmhilang3: React.FC = () => (
  <BoardSlide
    n={3} total={TOTAL} kick={KICK} title={['Apa yang diketahui,', 'apa yang belum.']}
    note={`${STATUS.src}. TIADA KENYATAAN POLIS SETAKAT ${STATUS.day.toUpperCase()} PAGI.`}
    rows={[
      {chip: 'claim', label: 'LAPORAN POLIS', text: 'Kakak dan UKM sudah buat laporan polis, kata kakak.'},
      {chip: 'claim', label: 'MESEJ TULAR', text: 'Dia tidak hadir hampir lima minggu. Tarikh mula tidak dinyatakan.'},
      {chip: 'no', label: 'TERAKHIR DILIHAT', text: 'Di mana dan bila dia kali terakhir dilihat, belum dinyatakan.'},
      {chip: 'no', label: 'KENYATAAN POLIS', text: 'Polis belum keluarkan kenyataan setakat Jumaat pagi, ikut laporan.'},
    ]}
  />
);

/** 4, the viral photos: poster (cropped above the numbers) + Kosmo photo (background blurred), name in Bernama spelling */
export const IgUkmhilang4: React.FC = () => {
  const t = useT();
  const k1 = prog(t, 0.2, 0.9);
  const k2 = prog(t, 0.6, 1.3);
  const push = 1.02 + 0.04 * prog(t, 0, DUR[3], CAMERA);
  const PW = 500;
  const PH = Math.round((PW * 874) / 1026);
  const KW = 340;
  const KH = Math.round((KW * 660) / 460);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 150}}>
        <Kick>{`${KICK}, gambar yang tular`}</Kick>
        <H2 lines={['Muhammad Shafik', 'Hidayat, 22 tahun.']} size={68} />
        <Src style={{marginTop: 10}}>EJAAN BERNAMA. EJAAN DALAM POSTER BERBEZA.</Src>
      </div>
      <div style={{position: 'absolute', left: P, top: 470, width: PW, height: PH, overflow: 'hidden', opacity: k1, boxShadow: '0 18px 40px rgba(0,0,0,.55)'}}>
        <Img src={staticFile('radar/ukmhilang/poster.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${push})`, transformOrigin: '50% 92%'}} />
      </div>
      <Src style={{position: 'absolute', left: P, top: 470 + PH + 12, width: PW, fontSize: 26, opacity: k1}}>POSTER TULAR DI MEDIA SOSIAL, VIA SINAR HARIAN</Src>
      <div style={{position: 'absolute', left: P + PW + 30, top: 470, width: KW, height: KH, overflow: 'hidden', opacity: k2, boxShadow: '0 18px 40px rgba(0,0,0,.55)'}}>
        <Img src={staticFile('radar/ukmhilang/kosmo.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${push})`, transformOrigin: '50% 25%'}} />
      </div>
      <Src style={{position: 'absolute', left: P + PW + 30, top: 470 + KH + 12, width: KW, fontSize: 26, opacity: k2}}>VIA KOSMO. TARIKH GAMBAR TIDAK DINYATAKAN</Src>
      <Chrome n={4} total={TOTAL} />
    </Page>
  );
};

/** 5, the useful slide to save */
export const IgUkmhilang5: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 170}}>
        <Kick>{`${KICK}, anda boleh bantu`}</Kick>
        <H2 lines={['Ada maklumat?', 'Hubungi polis.']} />
        <Rise at={0.3} dy={26} style={{marginTop: 40}}>
          <div style={{background: '#121211', borderLeft: `8px solid ${AMBER}`, padding: '30px 36px'}}>
            <div style={{fontSize: 40, lineHeight: 1.3, fontWeight: 700}}>{APPEAL}</div>
          </div>
        </Rise>
        <Rise at={1.0} dy={20} style={{marginTop: 30}}>
          <div style={{background: '#121211', borderLeft: `8px solid ${C.ink}`, padding: '26px 36px'}}>
            <div style={{fontFamily: MONO, fontSize: 26, color: IG.mid, marginBottom: 8}}>UNTUK SEMUA</div>
            <div style={{fontSize: 38, lineHeight: 1.3, fontWeight: 600}}>Laporan orang hilang boleh dibuat terus. <span style={{color: AMBER}}>Tak perlu tunggu 24 jam.</span></div>
            <div style={{fontFamily: MONO, fontSize: 26, color: IG.mid, marginTop: 12}}>KETUA POLIS NEGARA KETIKA ITU, 18 JULAI 2024</div>
          </div>
        </Rise>
        <Rise at={1.6} dy={16} style={{marginTop: 34}}>
          <div style={{fontSize: 32, fontWeight: 600, display: 'flex', gap: 18, alignItems: 'center'}}>
            <svg viewBox="0 0 24 24" width={34} height={34} fill="none" stroke={AMBER} strokeWidth={2.4} style={{flex: '0 0 34px'}}><path d="M6 3h12v18l-6-5-6 5z" /></svg>
            Simpan dan kongsi slide ini.
          </div>
        </Rise>
        <Src style={{marginTop: 24, opacity: prog(t, 2.0, 2.5)}}>{STATUS.src}</Src>
      </div>
      <Chrome n={5} total={TOTAL} />
    </Page>
  );
};

export const IgUkmhilang6: React.FC = () => (
  <CloseSlide
    n={6} total={TOTAL} kick={KICK} size={84}
    lines={['Semoga dia ditemui', <span key="k" style={{color: AMBER}}>selamat.</span>]}
    note={APPEAL}
    sources="SUMBER: KAKAK, NUR FATIHAH MAT DAUD, KEPADA BERNAMA (SINAR HARIAN, KOSMO, 26 NOV). FOTO: TULAR DI MEDIA SOSIAL."
    more="SUMBER PENUH DALAM KOMEN PERTAMA"
  />
);

export const IG_UKMHILANG = [IgUkmhilang1, IgUkmhilang2, IgUkmhilang3, IgUkmhilang4, IgUkmhilang5, IgUkmhilang6];
