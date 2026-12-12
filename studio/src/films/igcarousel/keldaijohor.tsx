import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Src, Stamp, useT} from './kit';
import {BoardSlide, CloseSlide} from './parts';

/** seconds per slide: words / 3 per second (+ about 1.5 s) */
export const DUR = [9, 9, 10, 18, 15, 8];

// IG carousel, RADAR "Akaun keldai: 13 didakwa" (4 Dis 2026). Strings match films/radar/keldaijohor/Beats.tsx (Johor police chief
// via The Star 4 Dis, single source). Fable MUSTs: 13 people not accounts, charges counted by case, charged not convicted, no penalty,
// no "seksual" in big text, police advice and PAKSI's general steps apart. No people, no illustration of the act.
const TOTAL = 6;
const P = IG.pad;
const KICK = 'Polis Johor, 4 Dis';
const SRC = 'SUMBER: POLIS JOHOR MELALUI THE STAR, 4 DIS 2026';

/** 1, cover: typographic, headline static from frame 0; promises the useful slide */
export const IgKeldaiJohor1: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', right: P, top: 128, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', transform: 'rotate(-4deg)', boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>RADAR</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#Scam</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 330}}>
        <Kick>{KICK}</Kick>
        <div style={{margin: '30px 0', fontFamily: SANS, fontWeight: 800, fontSize: 128, lineHeight: 0.98, letterSpacing: -3, wordSpacing: '0.08em'}}>
          <div style={{color: AMBER}}>Akaun keldai:</div>
          <div>13 didakwa</div>
        </div>
        <p style={{margin: 0, fontSize: 40, lineHeight: 1.3, fontWeight: 700}}>Kes ugut sebar gambar peribadi di Johor, rugi RM66,819.</p>
        <Rise at={0.7} dy={16} style={{marginTop: 34}}><p style={{margin: 0, fontSize: 34, lineHeight: 1.35, color: IG.mid}}>Nasihat polis tentang akaun bank anda di slaid 5.</p></Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, width: 760, opacity: prog(t, 2.0, 2.6)}}>{SRC}</Src>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

/** 2, the 12 cases on the film's Johor map (cases reported, not victims' homes) */
export const IgKeldaiJohor2: React.FC = () => {
  const t = useT();
  const drift = prog(t, 0, DUR[1], CAMERA);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 150}}>
        <Kick>{KICK}</Kick>
        <H2 size={62} lines={['12 kes dilaporkan', 'di 6 daerah polis Johor.']} />
      </div>
      <div style={{position: 'absolute', left: 0, top: 430, width: 1080, height: 600, overflow: 'hidden'}}>
        <Img src={staticFile('ig/keldaijohor/map.jpg')} style={{width: 1080, height: 720, marginTop: -60, display: 'block', transform: `scale(${1.0 + 0.04 * drift})`, transformOrigin: '30% 55%'}} />
      </div>
      <Stamp at={1.0} style={{position: 'absolute', left: P, top: 1060, display: 'inline-block'}}>
        <div style={{background: AMBER, color: C.bg, fontFamily: SANS, fontWeight: 800, fontSize: 48, padding: '16px 30px'}}>Jumlah kerugian 12 kes: RM66,819</div>
      </Stamp>
      <Src style={{position: 'absolute', left: P, bottom: 56, width: 900, opacity: prog(t, 1.8, 2.4)}}>{`${SRC}. PETA: PAKSI, IMEJ SATELIT ESRI, MAXAR`}</Src>
      <Chrome n={2} total={TOTAL} />
    </Page>
  );
};

/** 3, how victims were threatened, in the police chief's order (no icons of people) */
const STEPS = ['Panggilan video, kononnya nak berkenalan.', 'Mangsa dipujuk buka pakaian. Skrin dirakam.', 'Gambar dihantar di WhatsApp: bayar, atau disebar.', 'Wang dibayar ke akaun keldai.'];
export const IgKeldaiJohor3: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>Cara mangsa diugut, menurut polis</Kick>
        <div style={{marginTop: 40}}>
          {STEPS.map((s, i) => {
            const last = i === STEPS.length - 1;
            return (
              <Rise key={s} at={0.3 + i * 0.45} dy={14} style={{display: 'flex', gap: 26, alignItems: 'center', padding: '26px 28px', marginBottom: 20, border: `${last ? 3 : 2}px solid ${last ? AMBER : C.line}`}}>
                <div style={{fontFamily: MONO, fontSize: 40, fontWeight: 700, color: last ? AMBER : IG.mid, width: 40}}>{i + 1}</div>
                <div style={{fontFamily: SANS, fontSize: 46, fontWeight: 800, lineHeight: 1.12, color: last ? AMBER : C.ink}}>{s}</div>
              </Rise>
            );
          })}
        </div>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, width: 760, opacity: prog(t, 2.2, 2.6)}}>{SRC}</Src>
      <Chrome n={3} total={TOTAL} />
    </Page>
  );
};

export const IgKeldaiJohor4: React.FC = () => (
  <BoardSlide
    n={4} total={TOTAL} kick={KICK} title={['Ditahan 1 Dis,', 'didakwa 2 Dis.']}
    note={`${SRC}. DAKWAAN DIKIRA IKUT KES, BUKAN IKUT ORANG.`}
    size={34}
    rows={[
      {chip: 'ok', label: 'DITAHAN 1 DIS, 7 LOKASI', text: '13 orang disyaki pemegang akaun keldai: Johor, Melaka, Selangor, Kuala Lumpur, Pahang, Sarawak, Pulau Pinang.'},
      {chip: 'ok', label: 'DIDAKWA 2 DIS', text: 'Semua 13 didakwa di mahkamah Johor Bahru. Belum disabitkan.'},
      {chip: 'ok', label: 'IKUT KES', text: '10 kes: Seksyen 424C Kanun Keseksaan. 2 kes: Seksyen 29(1) Akta Kesalahan Kecil 1955.'},
      {chip: 'no', label: 'BELUM DIKETAHUI', text: 'Siapa yang membuat panggilan video itu.'},
    ]}
  />
);

/** 5, the slide to save: the police's own advice, then PAKSI's general steps, kept apart */
export const IgKeldaiJohor5: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>Nasihat Polis Johor</Kick>
        <div style={{marginTop: 30, borderLeft: `10px solid ${AMBER}`, paddingLeft: 30}}>
          <p style={{margin: 0, fontFamily: SANS, fontSize: 58, fontWeight: 800, lineHeight: 1.08}}>Jangan benarkan orang lain guna akaun bank anda.</p>
          <p style={{margin: '16px 0 0', fontSize: 38, lineHeight: 1.3, fontWeight: 700, color: AMBER}}>Anda boleh dikenakan tindakan.</p>
          <p style={{margin: '26px 0 0', fontSize: 36, lineHeight: 1.3, fontWeight: 600}}>Hati-hati berkenalan dengan orang asing di media sosial. Jangan kongsi gambar peribadi.</p>
        </div>
        <Src style={{marginTop: 14}}>{SRC}</Src>
        <Rise at={0.9} dy={16} style={{marginTop: 60, border: `3px dashed ${IG.mid}`, padding: '24px 28px'}}>
          <div style={{fontFamily: MONO, fontSize: 26, letterSpacing: 1, color: IG.mid}}>LANGKAH UMUM, BUKAN DARI KENYATAAN POLIS</div>
          <p style={{margin: '14px 0 0', fontSize: 40, lineHeight: 1.25, fontWeight: 800}}>Kalau diugut: putuskan panggilan, jangan bayar, simpan bukti, buat laporan polis.</p>
        </Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, opacity: prog(t, 2.0, 2.6)}}>SIMPAN SLAID INI</Src>
      <Chrome n={5} total={TOTAL} />
    </Page>
  );
};

export const IgKeldaiJohor6: React.FC = () => (
  <CloseSlide
    n={6} total={TOTAL} kick={KICK} size={84}
    lines={['Apa patut bank buat', <span key="a" style={{color: AMBER}}>supaya akaun keldai</span>, <span key="b" style={{color: AMBER}}>susah dibuka</span>, 'dan disewa?']}
    note="Tulis di ruang komen."
    sources="SUMBER: KENYATAAN KETUA POLIS JOHOR, MELALUI THE STAR, 4 DIS 2026."
  />
);

export const IG_KELDAIJOHOR = [IgKeldaiJohor1, IgKeldaiJohor2, IgKeldaiJohor3, IgKeldaiJohor4, IgKeldaiJohor5, IgKeldaiJohor6];
