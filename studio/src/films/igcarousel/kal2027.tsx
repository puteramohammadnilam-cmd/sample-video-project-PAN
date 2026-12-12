import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Slide, Src, Stamp, useT} from './kit';
import {CloseSlide} from './parts';

/** seconds per slide: words / 3 per second (+ hold), min 8 */
export const DUR = [10, 10, 12, 12, 14, 12, 12, 10];

// IG carousel, FOKUS "Kalendar sekolah 2027" (10 Dis 2026). Facts: research/kalendar2027_facts.md.
// Sources: KPM Kalendar Akademik 2027 (Lampiran B, C), Bernama 7 dan 9 Dis. Kumpulan B on slides 2 to 6, Kumpulan A on slide 7.
const TOTAL = 8;
const P = IG.pad;
const KICK = 'KALENDAR SEKOLAH 2027';
const SRC = 'SUMBER: KPM KALENDAR AKADEMIK 2027';
export const ASK = 'Apakah yang patut ibu bapa siapkan sebelum 4 Januari?';
const PAPER = '#F2F1EC';
const INKD = '#111110';

type Card = {day: string; month: string; wk?: string};

/** calendar page: amber month strip with binder holes, big day number, weekday */
const DateCard: React.FC<{c: Card; w?: number}> = ({c, w = 190}) => (
  <div style={{width: w, background: PAPER, boxShadow: '0 14px 30px rgba(0,0,0,.55)', flex: 'none'}}>
    <div style={{position: 'relative', height: 50, background: AMBER, color: INKD, fontFamily: MONO, fontWeight: 700, fontSize: 28, letterSpacing: 3, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <span style={{position: 'absolute', left: 18, top: 18, width: 14, height: 14, borderRadius: 7, background: '#7A5400'}} />
      <span style={{position: 'absolute', right: 18, top: 18, width: 14, height: 14, borderRadius: 7, background: '#7A5400'}} />
      {c.month}
    </div>
    <div style={{textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 124, lineHeight: 1, letterSpacing: -4, color: INKD, paddingTop: 10}}>{c.day}</div>
    <div style={{textAlign: 'center', fontFamily: MONO, fontSize: 26, color: '#4A4A46', height: 40, paddingTop: 2}}>{c.wk ?? ''}</div>
  </div>
);

const Joiner: React.FC<{children: string}> = ({children}) => (
  <div style={{fontFamily: MONO, fontSize: 26, color: AMBER, width: 110, textAlign: 'center', flex: 'none'}}>{children}</div>
);

const Label: React.FC<{children: string}> = ({children}) => (
  <div style={{fontFamily: MONO, fontSize: 26, color: AMBER, marginBottom: 12}}>{children}</div>
);

/** one date idea: label, calendar pages (joined by hingga/dan), text beside (single card) or below */
const DateRow: React.FC<{at: number; label: string; cards: Card[]; joins?: string[]; text: string; textSize?: number}> = ({at, label, cards, joins = ['hingga'], text, textSize = 38}) => (
  <Slide at={at} style={{borderTop: `2px solid ${C.line}`, padding: '18px 0 20px'}}>
    <Label>{label}</Label>
    <div style={{display: 'flex', alignItems: 'center', gap: 0}}>
      {cards.map((c, i) => (
        <React.Fragment key={i}>
          {i > 0 ? <Joiner>{joins[i - 1] ?? 'hingga'}</Joiner> : null}
          <DateCard c={c} />
        </React.Fragment>
      ))}
      {cards.length === 1 ? <p style={{margin: 0, marginLeft: 36, fontSize: textSize, lineHeight: 1.22, fontWeight: 700}}>{text}</p> : null}
    </div>
    {cards.length > 1 ? <p style={{margin: '18px 0 0', fontSize: textSize, lineHeight: 1.22, fontWeight: 700}}>{text}</p> : null}
  </Slide>
);

const Group: React.FC<{children: string}> = ({children}) => <Src style={{marginTop: 14}}>{children}</Src>;
const GROUP_B = 'SEMUA NEGERI KECUALI KEDAH, KELANTAN DAN TERENGGANU';

const Foot: React.FC<{n: number; text?: string}> = ({n, text = SRC}) => {
  const t = useT();
  return (
    <>
      <Src style={{position: 'absolute', left: P, right: P, bottom: 44, opacity: prog(t, 2.0, 2.5), lineHeight: 1.3}}>{text}</Src>
      <Chrome n={n} total={TOTAL} swipe={false} />
    </>
  );
};

/** 1, cover: real KPM document with slow push-in */
export const IgKal20271: React.FC = () => {
  const t = useT();
  const k = prog(t, 0, 2.6, CAMERA);
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 150, width: 1080, height: 440, overflow: 'hidden'}}>
        <Img src={staticFile('ig/kal2027/cover_doc.jpg')} style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 533, transform: `scale(${1.0 + 0.12 * k})`, transformOrigin: '540px 120px'}} />
      </div>
      <div style={{position: 'absolute', left: 0, top: 590, width: 1080, height: 6, background: AMBER}} />
      <div style={{position: 'absolute', left: P, right: P, top: 640}}>
        <Kick>{KICK}</Kick>
        <div style={{margin: '20px 0 0', fontFamily: SANS, fontWeight: 800, lineHeight: 1, letterSpacing: -3, wordSpacing: '0.08em', fontSize: 100}}>
          <div style={{color: AMBER}}>4 Januari</div>
          <div>sekolah mula</div>
        </div>
        <Rise at={0.7} dy={16} style={{marginTop: 26}}>
          <p style={{margin: 0, fontSize: 36, lineHeight: 1.3, fontWeight: 500}}>Murid baharu SBP dan SMKA masuk 19 Januari.</p>
          <p style={{margin: '14px 0 0', fontSize: 36, lineHeight: 1.3, fontWeight: 700, color: AMBER}}>Semua tarikh cuti: slaid 4 hingga 6.</p>
        </Rise>
      </div>
      <Src style={{position: 'absolute', left: P, right: P, bottom: 56, opacity: prog(t, 2.0, 2.6), lineHeight: 1.3}}>DOKUMEN: KPM KALENDAR AKADEMIK 2027, LAMPIRAN B</Src>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

/** 2, January start dates */
export const IgKal20272: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 170}}>
      <Kick>{KICK}</Kick>
      <H2 lines={['Januari: dua tarikh', 'mula sekolah']} size={72} />
      <div style={{marginTop: 30}}>
        <DateRow at={0.3} label="SEKOLAH HARIAN, SEMUA NEGERI" cards={[{day: '4', month: 'JAN', wk: 'Isnin'}]} text="Hari pertama persekolahan 2027." />
        <DateRow at={0.8} label="KOLEJ VOKASIONAL" cards={[{day: '5', month: 'JAN', wk: 'Selasa'}]} text="Sehari selepas sekolah harian." />
      </div>
    </div>
    <Foot n={2} text="SUMBER: MENTERI PENDIDIKAN, BERNAMA 9 DIS" />
  </Page>
);

/** 3, SPM ulangan then new SBP and SMKA intake */
export const IgKal20273: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 170}}>
      <Kick>{KICK}</Kick>
      <H2 lines={['SPM ulangan dahulu,', 'murid baharu kemudian']} size={66} />
      <div style={{marginTop: 24}}>
        <DateRow at={0.3} label="SPM 2026 ULANGAN" cards={[{day: '11', month: 'JAN', wk: 'Isnin'}, {day: '18', month: 'JAN', wk: 'Isnin'}]} text="Untuk calon yang terlibat." />
        <DateRow at={0.8} label="MURID BAHARU SBP DAN SMKA" cards={[{day: '19', month: 'JAN', wk: 'Selasa'}]} text="Masuk selepas SPM ulangan." />
      </div>
      <Stamp at={1.4} style={{marginTop: 4, borderTop: `4px solid ${AMBER}`, paddingTop: 14}}>
        <p style={{margin: 0, fontSize: 36, lineHeight: 1.25, fontWeight: 700}}>Sebab: tempat di asrama terhad.</p>
      </Stamp>
    </div>
    <Foot n={3} text="SUMBER: BERNAMA, 7 DAN 9 DIS" />
  </Page>
);

/** 4, Cuti Penggal 1 and Tahun Baharu Cina extras */
export const IgKal20274: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 170}}>
      <Kick>{KICK}</Kick>
      <H2 lines={['Cuti Penggal 1:', '9 hari']} size={72} />
      <Group>{GROUP_B}</Group>
      <div style={{marginTop: 20}}>
        <DateRow at={0.3} label="CUTI PENGGAL 1" cards={[{day: '6', month: 'MAC'}, {day: '14', month: 'MAC'}]} text="Hari Raya Puasa dijangka dalam cuti ini." />
        <DateRow at={0.8} label="TAHUN BAHARU CINA, CUTI TAMBAHAN KPM" cards={[{day: '5', month: 'FEB'}, {day: '9', month: 'FEB'}, {day: '12', month: 'FEB'}]} joins={['dan', 'hingga']} text="Lima hari cuti tambahan." />
      </div>
    </div>
    <Foot n={4} text="SUMBER: KPM KALENDAR AKADEMIK 2027, LAMPIRAN B DAN C" />
  </Page>
);

/** 5, May to June stretch (DIKIRA PAKSI) */
export const IgKal20275: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 170}}>
      <Kick>{KICK}</Kick>
      <H2 lines={['23 hari tanpa sekolah', 'pada Mei hingga Jun']} size={64} />
      <Group>{GROUP_B}</Group>
      <div style={{marginTop: 20}}>
        <DateRow at={0.3} label="TIADA SEKOLAH (DIKIRA PAKSI)" cards={[{day: '15', month: 'MEI'}, {day: '6', month: 'JUN'}]} text="Raya Korban, Wesak dan cuti tambahan KPM bersambung dengan cuti pertengahan tahun." textSize={34} />
        <DateRow at={0.8} label="CUTI PERTENGAHAN TAHUN RASMI" cards={[{day: '22', month: 'MEI'}, {day: '6', month: 'JUN'}]} text="Cuti rasmi 16 hari, di dalam 23 hari itu." textSize={34} />
      </div>
    </div>
    <Foot n={5} text="SUMBER: KPM KALENDAR AKADEMIK 2027, LAMPIRAN B DAN C. DIKIRA PAKSI" />
  </Page>
);

/** 6, Cuti Penggal 2 and last school day */
export const IgKal20276: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 170}}>
      <Kick>{KICK}</Kick>
      <H2 lines={['Cuti Penggal 2 dan', 'hari terakhir sekolah']} size={66} />
      <Group>{GROUP_B}</Group>
      <div style={{marginTop: 20}}>
        <DateRow at={0.3} label="CUTI PENGGAL 2" cards={[{day: '28', month: 'OGOS'}, {day: '5', month: 'SEP'}]} text="Hari Kebangsaan 31 Ogos dalam cuti ini." />
        <DateRow at={0.8} label="HARI TERAKHIR SEKOLAH" cards={[{day: '3', month: 'DIS', wk: 'Jumaat'}]} text="Cuti akhir tahun hingga 31 Disember." />
      </div>
    </div>
    <Foot n={6} text="SUMBER: KPM KALENDAR AKADEMIK 2027, LAMPIRAN B" />
  </Page>
);

const LRow: React.FC<{at: number; label: string; value: string}> = ({at, label, value}) => (
  <Slide at={at} style={{borderTop: `2px solid ${C.line}`, padding: '18px 0 20px', display: 'flex', alignItems: 'baseline', justifyContent: 'space-between'}}>
    <span style={{fontFamily: MONO, fontSize: 26, color: AMBER, width: 330, flex: 'none'}}>{label}</span>
    <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 48, letterSpacing: -1, textAlign: 'right'}}>{value}</span>
  </Slide>
);

/** 7, Kumpulan A: one day earlier */
export const IgKal20277: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 170}}>
      <Kick>{KICK}</Kick>
      <H2 lines={['Kedah, Kelantan,', 'Terengganu:', 'sehari lebih awal']} size={72} />
      <div style={{marginTop: 30}}>
        <LRow at={0.3} label="CUTI PENGGAL 1" value="5 hingga 13 Mac" />
        <LRow at={0.7} label="CUTI PERTENGAHAN" value="21 Mei hingga 5 Jun" />
        <LRow at={1.1} label="CUTI PENGGAL 2" value="27 Ogos hingga 4 Sep" />
        <LRow at={1.5} label="HARI TERAKHIR" value="2 Dis, Khamis" />
      </div>
      <Rise at={1.9} dy={14} style={{marginTop: 14}}>
        <p style={{margin: 0, fontSize: 34, lineHeight: 1.3, fontWeight: 600}}>Setiap cuti penggal bermula sehari lebih awal daripada negeri lain.</p>
      </Rise>
    </div>
    <Foot n={7} text="SUMBER: KPM KALENDAR AKADEMIK 2027, LAMPIRAN A" />
  </Page>
);

/** 8, close */
export const IgKal20278: React.FC = () => (
  <CloseSlide
    n={8} total={TOTAL} kick={KICK} size={60}
    lines={[ASK]}
    note="Tulis jawapan anda di ruangan komen."
    sources="SUMBER: KPM KALENDAR AKADEMIK 2027, BERNAMA 7 DAN 9 DIS."
  />
);

export const IG_KAL2027 = [IgKal20271, IgKal20272, IgKal20273, IgKal20274, IgKal20275, IgKal20276, IgKal20277, IgKal20278];
