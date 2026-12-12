import React from 'react';
import {Img, OffthreadVideo, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, Body, Chrome, H2, IG, Kick, Page, Rise, Slide, Src, Stamp, useT} from './kit';

/** seconds per slide: text-heavy slides run longer so the loop never wipes text mid-read */
export const DUR = [8, 14, 14, 10, 10, 10, 8];

// IG carousel, RADAR Harimau Sungai Siput (22 Nov 2026). Wording = the Fable-checked static carousel.
const TOTAL = 7;
const P = IG.pad;

/** 1 · cover: the film's map dive in the top band, then the headline lands */
export const IgHarimau1: React.FC = () => {
  const t = useT();
  const zoom = 1 + 0.05 * prog(t, 2.65, DUR[0], CAMERA); // held frame keeps drifting in
  const tag = prog(t, 0.5, 1.0, STAMP);
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 600, overflow: 'hidden'}}>
        <OffthreadVideo src={staticFile('ig/harimau/dive.mp4')} muted style={{width: 1080, height: 600, transform: `scale(${zoom})`}} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(5,5,5,.95) 0%,rgba(5,5,5,0) 30%,rgba(5,5,5,0) 86%,#050505 100%)'}} />
      </div>
      <Stamp at={2.45} style={{position: 'absolute', left: 400, top: 372, zIndex: 2}}>
        <div style={{fontFamily: MONO, fontSize: 24, background: 'rgba(255,176,0,.22)', color: AMBER, padding: '4px 14px', border: `1px solid ${AMBER}`}}>kira-kira 16 km (FMT)</div>
      </Stamp>
      <div style={{position: 'absolute', right: P, top: 128, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 24}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>RADAR</div>
        <div style={{fontFamily: MONO, fontSize: 24}}>#HARIMAU</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 640}}>
        <Kick>Sungai Siput, Perak · 20 Nov 2026</Kick>
        <div style={{margin: '22px 0', fontFamily: SANS, fontWeight: 800, fontSize: 128, lineHeight: 0.98, letterSpacing: -2, wordSpacing: '0.08em'}}>
          <div><span style={{color: AMBER}}>2</span> maut</div>
          <div>dalam <span style={{color: AMBER}}>2</span> bulan.</div>
        </div>
        <Rise at={0.4}><div style={{fontSize: 48, fontWeight: 700, marginBottom: 26}}>Harimau di Sungai Siput, Perak.</div></Rise>
        <Rise at={0.7} dy={16}><p style={{margin: 0, fontSize: 34, lineHeight: 1.35, color: C.mid}}>Perhilitan tembak seekor harimau yang dipercayai terlibat. Nasihat keselamatan di slide 6.</p></Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, fontSize: 22, opacity: prog(t, 2.6, 3.2)}}>IMEJ SATELIT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS</Src>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

const ROWS2 = [
  {at: 0.3, date: 'ISNIN, 21 SEP', text: 'Lelaki Orang Asli, 42 tahun, maut di Kampung Takung, Pos Perwor.', src: 'THE STAR, 23 SEP'},
  {at: 0.9, date: 'RABU, 18 NOV', text: 'Lelaki Orang Asli, 65 tahun, maut ketika mencari buluh, kira-kira 1 km dari Kampung Bawong.', src: 'SINAR HARIAN, BERNAMA, 19 NOV'},
  {at: 1.5, date: 'KHAMIS, 19 NOV, KIRA-KIRA 1.30 PAGI', text: 'Anggota Perhilitan tembak seekor harimau dari jarak kira-kira 10 meter.', src: 'SINAR HARIAN, UTUSAN, RTM, 20 NOV'},
];

/** 2 · timeline: the rail draws down and each date lands as the rail reaches it */
export const IgHarimau2: React.FC = () => {
  const t = useT();
  const rail = prog(t, 0.2, 1.7, CAMERA);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>Harimau Sungai Siput</Kick>
        <H2 lines={['Apa yang berlaku, ikut', 'tarikh.']} />
        <div style={{position: 'relative', marginTop: 60, paddingLeft: 56}}>
          <div style={{position: 'absolute', left: 10, top: 14, width: 3, height: 600, background: '#3A3A37', transform: `scaleY(${rail})`, transformOrigin: 'top'}} />
          {ROWS2.map((r, i) => {
            const last = i === ROWS2.length - 1;
            return (
              <div key={r.date} style={{position: 'relative', marginBottom: 58}}>
                <Stamp at={r.at} style={{position: 'absolute', left: -56, top: 8, transformOrigin: 'center'}}>
                  <div style={{width: 23, height: 23, background: last ? C.bg : AMBER, border: last ? `3px solid ${AMBER}` : 'none', boxSizing: 'border-box'}} />
                </Stamp>
                <Slide at={r.at + 0.1}>
                  <div style={{fontFamily: MONO, fontSize: 28, color: AMBER, marginBottom: 10, letterSpacing: 1}}>{r.date}</div>
                  <p style={{margin: 0, fontSize: 42, lineHeight: 1.28, fontWeight: 500}}>{r.text}</p>
                  <Src style={{marginTop: 8}}>{r.src}</Src>
                </Slide>
              </div>
            );
          })}
        </div>
      </div>
      <Chrome n={2} total={TOTAL} />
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
  {chip: 'ok', label: 'DISAHKAN BEBERAPA PIHAK', text: 'Lelaki Orang Asli, 65 tahun, maut pada 18 Nov.', src: 'LAPOR SINAR HARIAN, BERNAMA'},
  {chip: 'claim', label: 'KENYATAAN PERHILITAN SAHAJA', text: 'Harimau itu agresif dan ditembak "bagi mempertahankan diri".'},
  {chip: 'no', label: 'BELUM DISAHKAN', text: 'Perhilitan percaya harimau yang sama menyerang di Pos Perwor, kata FMT.'},
  {chip: 'no', label: 'BELUM DIUMUMKAN', text: 'Hasil bedah siasat di Sungkai.'},
];

/** 3 · board: each row's divider draws, then its status chip stamps and the line rises */
export const IgHarimau3: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>Harimau Sungai Siput · Siapa kata apa</Kick>
        <H2 lines={['Apa yang disahkan, apa', 'yang belum.']} />
        <div style={{marginTop: 46}}>
          {ROWS3.map((r, i) => {
            const at = 0.3 + i * 0.45;
            return (
              <div key={r.label} style={{padding: '24px 0', position: 'relative'}}>
                <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 2, background: C.line, transform: `scaleX(${prog(t, at - 0.3, at + 0.2, CAMERA)})`, transformOrigin: 'left'}} />
                <Stamp at={at}><span style={{display: 'inline-block', fontFamily: MONO, fontSize: 26, fontWeight: 500, padding: '6px 14px', marginBottom: 14, letterSpacing: 1, ...CHIP[r.chip]}}>{r.label}</span></Stamp>
                <Rise at={at + 0.15} dy={14}>
                  <p style={{margin: 0, fontSize: 36, lineHeight: 1.28, fontWeight: 600}}>{r.text}</p>
                  {r.src ? <Src style={{marginTop: 6}}>{r.src}</Src> : null}
                </Rise>
              </div>
            );
          })}
          <div style={{height: 2, background: C.line, transform: `scaleX(${prog(t, 1.9, 2.3, CAMERA)})`, transformOrigin: 'left'}} />
        </div>
      </div>
      <Src style={{position: 'absolute', right: P, bottom: 44, opacity: prog(t, 2.2, 2.6)}}>SETAKAT 20 NOV 2026</Src>
      <Chrome n={3} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 4 · evidence: the photo wipes up and slowly pushes in, then the finding lines land */
export const IgHarimau4: React.FC = () => {
  const t = useT();
  const push = 1 + 0.08 * prog(t, 0.2, DUR[3], CAMERA);
  const reveal = prog(t, 0.2, 0.9, ARRIVE);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>Kata Perhilitan, 19 dan 20 Nov</Kick>
        <H2 lines={['Apa kata pemeriksaan', 'awal.']} />
        <div style={{display: 'flex', gap: 36, marginTop: 56, alignItems: 'flex-start'}}>
          <div style={{position: 'relative', flex: '0 0 520px', height: 640, overflow: 'hidden', border: `2px solid ${C.line}`, clipPath: `inset(${(1 - reveal) * 100}% 0 0 0)`}}>
            <Img src={staticFile('ig/harimau/paw.jpg')} style={{width: 520, height: 640, objectFit: 'cover', filter: 'grayscale(1) contrast(1.1)', transform: `scale(${push})`}} />
            <Slide at={0.9} style={{position: 'absolute', left: 0, bottom: 6}}>
              <span style={{background: C.bg, fontFamily: MONO, fontSize: 26, padding: '8px 14px'}}>TAPAK KAKI HARIMAU</span>
            </Slide>
          </div>
          <div>
            <Body at={1.1} style={{fontSize: 38, fontWeight: 700}}>Pemeriksaan awal: taring bawah kiri tiada, taring lain tumpul.</Body>
            <Rise at={1.7} dy={20} style={{marginTop: 34}}>
              <p style={{margin: 0, fontSize: 38, lineHeight: 1.28, fontWeight: 700, color: AMBER}}>Hasil bedah siasat belum diumumkan.</p>
            </Rise>
          </div>
        </div>
        <Src style={{marginTop: 24, opacity: prog(t, 2.0, 2.5)}}>FOTO TAPAK KAKI HARIMAU: FB MOHD ZOLKAFLY HARUN,<br />LAPOR SINAR HARIAN DAN BERNAMA</Src>
      </div>
      <Chrome n={4} total={TOTAL} />
    </Page>
  );
};

/** 5 · who: the satellite drifts, and 80–90% rises in whole */
export const IgHarimau5: React.FC = () => {
  const t = useT();
  const pan = prog(t, 0, DUR[4], CAMERA);
  return (
    <Page>
      <div style={{position: 'absolute', inset: -60, transform: `translateX(${-50 * pan}px) scale(${1.04 + 0.04 * pan})`}}>
        <Img src={staticFile('ig/harimau/sat.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 45%', filter: 'grayscale(1) brightness(.55)'}} />
      </div>
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(5,5,5,.75),rgba(5,5,5,.35) 35%,rgba(5,5,5,.92) 70%)'}} />
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>Kampung Bawong, Sungai Siput</Kick>
        <H2 lines={['Hutan ini sumber rezeki', 'mereka.']} />
      </div>
      <div style={{position: 'absolute', left: P, right: P, bottom: 150}}>
        {/* whole figure at once: no counter from 0, no partial "80" mid-wipe */}
        <Rise at={0.3} dy={30}>
          <div style={{color: AMBER, fontFamily: SANS, fontWeight: 800, fontSize: 196, lineHeight: 1, letterSpacing: -4, whiteSpace: 'nowrap'}}>
            80<span style={{margin: '0 10px'}}>–</span>90%
          </div>
        </Rise>
        <Body at={0.9} style={{marginTop: 26}}>Kampung Bawong ada lebih 500 penduduk. Dianggarkan 80 hingga 90 peratus mencari rezeki dari hasil hutan, lapor Sinar Harian.</Body>
        <Src style={{marginTop: 22, opacity: prog(t, 1.6, 2.1)}}>IMEJ SATELIT KAWASAN SUNGAI SIPUT: ESRI, MAXAR, EARTHSTAR GEOGRAPHICS</Src>
      </div>
      <Chrome n={5} total={TOTAL} />
    </Page>
  );
};

const RULES = ['Jangan masuk hutan seorang diri.', 'Elak masuk hutan awal pagi dan lewat petang.', 'Jangan dekati atau kejar harimau.'];
const PHONE = '1-800-88-5151';

/** 6 · save: each warning box draws then its cross stamps; the phone panel rises whole */
export const IgHarimau6: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>Nasihat Perhilitan, 23 Sep dan 20 Nov</Kick>
        <H2 lines={['Kalau anda tinggal dekat', 'hutan.']} />
        <div style={{marginTop: 50}}>
          {RULES.map((r, i) => {
            const at = 0.3 + i * 0.4;
            return (
              <div key={r} style={{display: 'flex', gap: 28, alignItems: 'center', padding: '26px 0', borderBottom: `2px solid ${C.line}`}}>
                <div style={{flex: '0 0 58px', height: 58, position: 'relative'}}>
                  <div style={{position: 'absolute', inset: 0, border: `3px solid ${AMBER}`, clipPath: `inset(0 ${(1 - prog(t, at - 0.2, at + 0.15, CAMERA)) * 100}% 0 0)`}} />
                  <Stamp at={at + 0.1} style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', transformOrigin: 'center'}}>
                    <span style={{color: AMBER, fontSize: 40, fontWeight: 800}}>✕</span>
                  </Stamp>
                </div>
                <Slide at={at + 0.15} dx={-24}><span style={{fontSize: 44, fontWeight: 700, lineHeight: 1.2}}>{r}</span></Slide>
              </div>
            );
          })}
        </div>
        <Rise at={2.0} dy={30} style={{marginTop: 44}}>
          <div style={{background: '#121211', borderLeft: `8px solid ${AMBER}`, padding: '30px 36px'}}>
            <div style={{fontSize: 34, lineHeight: 1.35}}>Jika anda nampak harimau, lapor</div>
            <div style={{fontWeight: 800, fontSize: 96, color: AMBER, letterSpacing: -2, lineHeight: 1.05, height: 101}}>
              {PHONE}
            </div>
          </div>
        </Rise>
        <Rise at={2.4} dy={16} style={{marginTop: 34}}>
          <div style={{fontSize: 32, fontWeight: 600, display: 'flex', gap: 18, alignItems: 'center'}}>
            <svg viewBox="0 0 24 24" width={34} height={34} fill="none" stroke={AMBER} strokeWidth={2.4} style={{flex: '0 0 34px'}}>
              <path d="M6 3h12v18l-6-5-6 5z" />
            </svg>
            Simpan dan kongsi dengan keluarga anda yang tinggal dekat hutan.
          </div>
        </Rise>
      </div>
      <Chrome n={6} total={TOTAL} />
    </Page>
  );
};

/** 7 · close: the question is there from frame 0, the place name underlines, Follow stamps in */
export const IgHarimau7: React.FC = () => {
  const t = useT();
  const line = prog(t, 0.4, 1.0, CAMERA);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 412}}>
        <Kick>Soalan untuk anda</Kick>
        <div style={{marginTop: 26, fontFamily: SANS, fontWeight: 800, fontSize: 96, lineHeight: 0.98, letterSpacing: -2, wordSpacing: '0.08em'}}>
          <div>Apa patut dibuat</div>
          <div>untuk penduduk</div>
          <div>
            <span style={{color: AMBER, position: 'relative', display: 'inline-block'}}>
              Kampung Bawong?
              <span style={{position: 'absolute', left: 0, right: 0, bottom: -10, height: 6, background: AMBER, transform: `scaleX(${line})`, transformOrigin: 'left'}} />
            </span>
          </div>
        </div>
        <Rise at={1.0} dy={16} style={{marginTop: 44}}><p style={{margin: 0, fontSize: 34, lineHeight: 1.35}}>Tulis pendapat anda di ruangan komen.</p></Rise>
        <Stamp at={1.4} style={{marginTop: 46, display: 'inline-block'}}>
          <div style={{background: AMBER, color: C.bg, fontWeight: 800, fontSize: 44, padding: '22px 40px'}}>Follow @paksinews</div>
        </Stamp>
      </div>
      <div style={{position: 'absolute', left: P, right: P, bottom: 110, paddingTop: 26, opacity: prog(t, 1.8, 2.3)}}>
        <div style={{height: 2, background: C.line, marginBottom: 26}} />
        <Src style={{fontSize: 22}}>SUMBER: RTM · SINAR HARIAN · UTUSAN · FMT · BERNAMA · THE STAR</Src>
        <Src style={{fontSize: 22, marginTop: 8}}>PAUTAN PENUH DALAM KOMEN PERTAMA</Src>
      </div>
      <Chrome n={7} total={TOTAL} swipe={false} />
    </Page>
  );
};

export const IG_HARIMAU = [IgHarimau1, IgHarimau2, IgHarimau3, IgHarimau4, IgHarimau5, IgHarimau6, IgHarimau7];
