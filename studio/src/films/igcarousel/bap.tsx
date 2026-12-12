import React from 'react';
import {Img, OffthreadVideo, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../lib/motion';
import {AMBER, Body, Chrome, H2, IG, Kick, Page, Rise, Slide, Src, Stamp, useT} from './kit';

/** seconds per slide: words / 3 w/s so the loop never wipes text being read */
export const DUR = [8, 16, 16, 10, 8, 14, 10];

// IG carousel, RADAR "BAP RM200" (26 Nov 2026). Facts: research/bap_rm200_facts.md; editorial notes: research/plan_bap_advisor.md.
// Never on screen: "wajib", "arahan", "peraturan" for the PM's words; RM200 x 5.3 juta as a sum.
const TOTAL = 7;
const P = IG.pad;
const KICK = 'BAP RM200';

/** static "Swipe" cue (the kit's Chrome version bobs; this one only fades in once) */
const SwipeCue: React.FC = () => {
  const t = useT();
  return <div style={{position: 'absolute', right: P, bottom: 56, fontFamily: MONO, fontSize: 26, color: AMBER, zIndex: 5, opacity: prog(t, 2.6, 3.2)}}>Swipe</div>;
};

/** 1 · cover: whole-Malaysia map from the film in the top band, hook below */
export const IgBap1: React.FC = () => {
  const t = useT();
  const tag = prog(t, 0.5, 1.0, ARRIVE);
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 600, overflow: 'hidden'}}>
        <OffthreadVideo src={staticFile('ig/bap/map.mp4')} muted style={{width: 1080, height: 600, objectFit: 'cover'}} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(5,5,5,.95) 0%,rgba(5,5,5,0) 30%,rgba(5,5,5,0) 84%,#050505 100%)'}} />
      </div>
      <div style={{position: 'absolute', right: P, top: 128, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: tag, transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>RADAR</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#BAP</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 630}}>
        <Kick>{KICK} · PM, 25 Nov 2026</Kick>
        <div style={{margin: '22px 0 26px', fontFamily: SANS, fontWeight: 800, fontSize: 92, lineHeight: 1, letterSpacing: -2, wordSpacing: '0.08em'}}>
          <div>PM: ibu bapa tak</div>
          <div>datang ke sekolah,</div>
          <div style={{color: AMBER}}>jangan bagi RM200.</div>
        </div>
        <Rise at={0.5} dy={16}>
          <p style={{margin: 0, fontSize: 38, lineHeight: 1.3, color: C.mid}}>Apa perlu anda tahu sebelum sesi 2027, <span style={{color: C.ink, fontWeight: 700}}>slaid 6</span>.</p>
        </Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, fontSize: 26, opacity: prog(t, 1.0, 1.6)}}>SUMBER: VIDEO ANWAR IBRAHIM, YOUTUBE, 25 NOV</Src>
      <Chrome n={1} total={TOTAL} swipe={false} />
    </Page>
  );
};

const ROWS2 = [
  {at: 0.3, date: '5 JAN 2026', text: 'PM: ibu bapa perlu datang ambil RM150, anak tak boleh ambil bagi pihak mereka.', src: 'BERNAMA, 5 JAN 2026'},
  {at: 0.9, date: '9 OKT 2026', text: 'Belanjawan 2027: RM200 setiap murid, naik daripada RM150.', src: 'BELANJAWAN 2027, 9 OKT'},
  {at: 1.5, date: 'RABU, 25 NOV 2026', text: 'PM minta ibu bapa datang ke sekolah. Katanya kepada Menteri Pendidikan: kalau tak datang, jangan bagi wang itu.', src: 'VIDEO ANWAR IBRAHIM, YOUTUBE, 25 NOV'},
];

/** 2 · by date: the rail draws down, each date lands as the rail reaches it */
export const IgBap2: React.FC = () => {
  const t = useT();
  const rail = prog(t, 0.2, 1.7, CAMERA);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK}</Kick>
        <H2 lines={['Syarat ini bukan baru.']} />
        <div style={{position: 'relative', marginTop: 56, paddingLeft: 56}}>
          <div style={{position: 'absolute', left: 10, top: 14, width: 3, height: 560, background: '#3A3A37', transform: `scaleY(${rail})`, transformOrigin: 'top'}} />
          {ROWS2.map((r, i) => {
            const last = i === ROWS2.length - 1;
            return (
              <div key={r.date} style={{position: 'relative', marginBottom: 52}}>
                <Stamp at={r.at} style={{position: 'absolute', left: -56, top: 8, transformOrigin: 'center'}}>
                  <div style={{width: 23, height: 23, background: last ? C.bg : AMBER, border: last ? `3px solid ${AMBER}` : 'none', boxSizing: 'border-box'}} />
                </Stamp>
                <Slide at={r.at + 0.1}>
                  <div style={{fontFamily: MONO, fontSize: 28, color: AMBER, marginBottom: 10, letterSpacing: 1}}>{r.date}</div>
                  <p style={{margin: 0, fontSize: 40, lineHeight: 1.28, fontWeight: 500}}>{r.text}</p>
                  <Src style={{marginTop: 8}}>{r.src}</Src>
                </Slide>
              </div>
            );
          })}
        </div>
      </div>
      <Chrome n={2} total={TOTAL} swipe={false} />
      <SwipeCue />
    </Page>
  );
};

type Chip = 'ok' | 'claim' | 'no';
const CHIP: Record<Chip, React.CSSProperties> = {
  ok: {background: AMBER, color: C.bg},
  claim: {border: `2px solid ${AMBER}`, color: AMBER},
  no: {border: `2px dashed ${C.ink}`, color: C.ink},
};
const ROWS3: {chip: Chip; label: string; text: string; src?: string}[] = [
  {chip: 'ok', label: 'DISAHKAN', text: 'RM200 setiap murid untuk sesi 2027.', src: 'SUMBER: BELANJAWAN 2027, 9 OKT'},
  {chip: 'claim', label: 'KENYATAAN PM SAHAJA', text: 'PM minta ibu bapa datang ke sekolah. PAKSI belum jumpa syarat bertulis KPM setakat 26 Nov.', src: 'SUMBER: VIDEO ANWAR IBRAHIM, 25 NOV, SEMAKAN PAKSI, 26 NOV'},
  {chip: 'no', label: 'BELUM DIPERINCI', text: 'Tarikh bayar, soal penjaga, dan pengecualian yang dilapor RTM.', src: 'SUMBER: RTM, 25 NOV'},
];

/** 3 · board: each group's rule draws, then its label stamps and the line rises */
export const IgBap3: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK} · Siapa kata apa</Kick>
        <H2 lines={['Apa yang disahkan, apa', 'yang belum.']} />
        <div style={{marginTop: 50}}>
          {ROWS3.map((r, i) => {
            const at = 0.3 + i * 0.5;
            return (
              <div key={r.label} style={{padding: '30px 0', position: 'relative'}}>
                <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 2, background: C.line, transform: `scaleX(${prog(t, at - 0.3, at + 0.2, CAMERA)})`, transformOrigin: 'left'}} />
                <Stamp at={at}><span style={{display: 'inline-block', fontFamily: MONO, fontSize: 28, fontWeight: 500, padding: '6px 14px', marginBottom: 16, letterSpacing: 1, ...CHIP[r.chip]}}>{r.label}</span></Stamp>
                <Rise at={at + 0.15} dy={14}>
                  <p style={{margin: 0, fontSize: 40, lineHeight: 1.28, fontWeight: 600}}>{r.text}</p>
                  {r.src ? <Src style={{marginTop: 8}}>{r.src}</Src> : null}
                </Rise>
              </div>
            );
          })}
          <div style={{height: 2, background: C.line, transform: `scaleX(${prog(t, 1.8, 2.2, CAMERA)})`, transformOrigin: 'left'}} />
        </div>
      </div>
      <Src style={{position: 'absolute', right: P, bottom: 44, opacity: prog(t, 2.2, 2.6)}}>SETAKAT 26 NOV 2026</Src>
      <Chrome n={3} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 4 · evidence: real still of the PM, slow push, his line lands under it */
export const IgBap4: React.FC = () => {
  const t = useT();
  const push = 1 + 0.06 * prog(t, 0.2, 2.6, CAMERA); // motion done by 2.6 s
  const reveal = prog(t, 0.2, 0.9, ARRIVE);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK} · PICC Putrajaya, 25 Nov</Kick>
        <H2 lines={['Kata PM kepada', 'Menteri Pendidikan.']} />
        <div style={{display: 'flex', gap: 40, marginTop: 50, alignItems: 'flex-start'}}>
          <div style={{position: 'relative', flex: '0 0 480px', height: 480, overflow: 'hidden', border: `2px solid ${C.line}`, clipPath: `inset(${(1 - reveal) * 100}% 0 0 0)`}}>
            <Img src={staticFile('radar/bap/anwar.jpg')} style={{width: 480, height: 480, objectFit: 'cover', transform: `scale(${push})`}} />
            <div style={{position: 'absolute', left: 0, bottom: 0, background: 'rgba(5,5,5,0.85)', padding: '8px 14px', fontFamily: MONO, fontSize: 26, color: C.ink}}>ANWAR IBRAHIM, PERDANA MENTERI</div>
          </div>
          <div style={{flex: 1}}>
            <Rise at={0.9} dy={20}>
              <div style={{fontFamily: MONO, fontSize: 26, color: AMBER, marginBottom: 14}}>BERCAKAP KEPADA: FADHLINA SIDEK, MENTERI PENDIDIKAN</div>
            </Rise>
          </div>
        </div>
        <Rise at={1.3} dy={20} style={{marginTop: 44}}>
          <p style={{margin: 0, fontSize: 52, lineHeight: 1.2, fontWeight: 800, letterSpacing: -1}}>
            <span style={{color: AMBER}}>“</span>Dan kalau tak datang ke sekolah, Fadhlina, jangan bagi wang itu.<span style={{color: AMBER}}>”</span>
          </p>
        </Rise>
        <Src style={{marginTop: 28, opacity: prog(t, 2.0, 2.5)}}>VIDEO: ANWAR IBRAHIM, YOUTUBE, 25 NOV</Src>
      </div>
      <Chrome n={4} total={TOTAL} swipe={false} />
      <SwipeCue />
    </Page>
  );
};

/** 5 · who is affected: one hero figure, whole at once */
export const IgBap5: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK} · Sesi 2027</Kick>
        <H2 lines={['Berapa satu keluarga dapat?']} />
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 560}}>
        <Rise at={0.3} dy={30}>
          <div style={{color: AMBER, fontFamily: SANS, fontWeight: 800, fontSize: 236, lineHeight: 1, letterSpacing: -6, whiteSpace: 'nowrap'}}>RM200</div>
        </Rise>
        <Rise at={0.8} dy={20}>
          <div style={{fontSize: 54, fontWeight: 700, marginTop: 10}}>setiap murid, sesi 2027</div>
        </Rise>
        <Rise at={1.4} dy={20} style={{marginTop: 60}}>
          <div style={{background: '#121211', borderLeft: `8px solid ${AMBER}`, padding: '28px 36px'}}>
            <div style={{fontSize: 44, fontWeight: 800}}>Anak 4 orang: <span style={{color: AMBER}}>RM800</span></div>
            <div style={{fontSize: 34, marginTop: 8, color: C.mid}}>Naik daripada RM150 setiap murid.</div>
          </div>
        </Rise>
        <Src style={{marginTop: 30, opacity: prog(t, 2.0, 2.5)}}>SUMBER: BELANJAWAN 2027, 9 OKT</Src>
      </div>
      <Chrome n={5} total={TOTAL} swipe={false} />
      <SwipeCue />
    </Page>
  );
};

const LINES6 = [
  'Sesi sekolah mula Isnin, 4 Jan 2027.',
  'Tarikh bayar BAP belum diumumkan setakat 26 Nov.',
  'Ibu bapa diminta datang sendiri ke sekolah.',
  'Tak dapat datang? Tanya sekolah awal.',
  'Januari lalu, PM kata benda sama untuk RM150.',
];

/** 6 · the slide to save: five lines fill in one by one */
export const IgBap6: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK}</Kick>
        <H2 lines={['Sebelum sesi 2027.']} />
        <div style={{marginTop: 46}}>
          {LINES6.map((r, i) => {
            const at = 0.3 + i * 0.4;
            return (
              <div key={r} style={{display: 'flex', gap: 28, alignItems: 'center', padding: '26px 0', borderBottom: `2px solid ${C.line}`}}>
                <Stamp at={at} style={{flex: '0 0 44px', transformOrigin: 'center'}}>
                  <div style={{fontFamily: MONO, fontSize: 34, color: AMBER, fontWeight: 700}}>{i + 1}</div>
                </Stamp>
                <Slide at={at + 0.1} dx={-24}><span style={{fontSize: 42, fontWeight: 700, lineHeight: 1.2}}>{r}</span></Slide>
              </div>
            );
          })}
        </div>
        <Rise at={2.4} dy={16} style={{marginTop: 40}}>
          <div style={{fontSize: 34, fontWeight: 600, display: 'flex', gap: 18, alignItems: 'center'}}>
            <svg viewBox="0 0 24 24" width={36} height={36} fill="none" stroke={AMBER} strokeWidth={2.4} style={{flex: '0 0 36px'}}>
              <path d="M6 3h12v18l-6-5-6 5z" />
            </svg>
            Simpan slaid ini untuk rujukan anda.
          </div>
        </Rise>
        <Src style={{marginTop: 26, opacity: prog(t, 2.6, 3.0)}}>SUMBER: KPM (RTM, 3 OKT) · BERNAMA, 5 JAN 2026 · VIDEO ANWAR IBRAHIM</Src>
      </div>
      <Chrome n={6} total={TOTAL} swipe={false} />
      <SwipeCue />
    </Page>
  );
};

/** 7 · close: question there from frame 0; Follow stamps in; sources line */
export const IgBap7: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 300}}>
        <Kick>{KICK} · Soalan untuk anda</Kick>
        <div style={{marginTop: 26, fontFamily: SANS, fontWeight: 800, fontSize: 88, lineHeight: 1, letterSpacing: -2, wordSpacing: '0.08em'}}>
          <div>Siapa patut</div>
          <div>dibenarkan ambil</div>
          <div><span style={{color: AMBER}}>RM200</span> ini kalau</div>
          <div>ibu bapa kerja jauh?</div>
        </div>
        <Rise at={0.8} dy={16} style={{marginTop: 40}}><p style={{margin: 0, fontSize: 34, lineHeight: 1.35}}>Tulis pendapat anda di ruang komen.</p></Rise>
        <Stamp at={1.3} style={{marginTop: 40, display: 'inline-block'}}>
          <div style={{background: AMBER, color: C.bg, fontWeight: 800, fontSize: 44, padding: '22px 40px'}}>Follow @paksinews</div>
        </Stamp>
      </div>
      <div style={{position: 'absolute', left: P, right: P, bottom: 110, opacity: prog(t, 1.8, 2.3)}}>
        <div style={{height: 2, background: C.line, marginBottom: 26}} />
        <Src>SUMBER: VIDEO ANWAR IBRAHIM (YOUTUBE) · RTM · BELANJAWAN 2027 · BERNAMA</Src>
        <Src style={{marginTop: 8}}>PAUTAN PENUH DALAM KOMEN PERTAMA</Src>
      </div>
      <Chrome n={7} total={TOTAL} swipe={false} />
    </Page>
  );
};

export const IG_BAP = [IgBap1, IgBap2, IgBap3, IgBap4, IgBap5, IgBap6, IgBap7];
