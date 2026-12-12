import React from 'react';
import {Img, Loop, OffthreadVideo, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {CAMERA, STAMP, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Slide, Src, Stamp, useT} from './kit';
import {CloseSlide} from './parts';
import {ASK, COVER, DEPOT, HOOK, RAIL, ROUTES, CRITICS, CLIP_A, ANWAR_A} from '../myanmarfokus/data';

/** seconds per slide: words / 3 per second + about 1.5 s */
export const DUR = [9, 18, 18, 10, 11, 17, 9];

// IG carousel, FOKUS "Turkiye belum bersedia, 11,208 masih di depoh" (24 Nov 2026). Every string comes from films/myanmarfokus/data.ts and post.txt.
// Stance: Malaysia-first, critics grey and brief, the PM last in amber. Figures appear whole.
const TOTAL = 7;
const P = IG.pad;
const KICK = 'ROHINGYA, TURKIYE, 24 NOV';
const A = 'ig/myanmarfokus/';
const GREY = '#A3A39D';

const hl = (text: string, hot: string[]) =>
  text.split(' ').map((w, i, a) => (
    <span key={i} style={hot.includes(w) ? {color: AMBER} : undefined}>{w}{i < a.length - 1 ? ' ' : ''}</span>
  ));

/** 1, cover: map with a short grey stub stopping at an amber barrier, headline static from frame 0 */
export const IgMyanmarfokus1: React.FC = () => {
  const t = useT();
  const drift = prog(t, 0, DUR[0], CAMERA);
  const tag = prog(t, 0.5, 1.0, STAMP);
  const stub = prog(t, 0.4, 1.6, CAMERA);
  // plate 2160x1160 shown 1080 wide (0.5 scale); lon 20..128 / lat 48..-10 -> 20 px per degree
  const my = {x: (102 - 20) * 10, y: (48 - 4) * 10};
  const end = {x: 585, y: 318};
  const cx = (my.x + end.x) / 2 - 20;
  const cy = (my.y + end.y) / 2 - 50;
  const ex = my.x + (end.x - my.x) * stub;
  const ey = my.y + (end.y - my.y) * stub;
  return (
    <Page>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 600, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: 10, width: 1080, height: 580, transform: `scale(${1.02 + 0.05 * drift}) translateX(${-14 * drift}px)`, transformOrigin: '70% 70%'}}>
          <Img src={staticFile(A + 'map_region.jpg')} style={{width: 1080, height: 580, filter: 'brightness(.6) contrast(1.1)'}} />
          <svg width={1080} height={580} style={{position: 'absolute', left: 0, top: 0}}>
            <path d={`M ${my.x} ${my.y} Q ${cx} ${cy} ${ex} ${ey}`} stroke="#A3A39D" strokeWidth={5} fill="none" strokeDasharray="14 10" />
            <circle cx={my.x} cy={my.y} r={9} fill={AMBER} />
            <g opacity={prog(t, 1.5, 1.9)}>
              <line x1={end.x - 26} y1={end.y + 34} x2={end.x + 26} y2={end.y - 34} stroke={AMBER} strokeWidth={12} />
            </g>
          </svg>
          <div style={{position: 'absolute', left: my.x - 60, top: my.y + 18, fontFamily: MONO, fontSize: 26, color: C.ink, background: 'rgba(5,5,5,.7)', padding: '0 8px'}}>{ROUTES.labels.MY}</div>
          <div style={{position: 'absolute', left: 160, top: 130, fontFamily: MONO, fontSize: 26, color: C.ink, background: 'rgba(5,5,5,.7)', padding: '0 8px'}}>{ROUTES.labels.TR}</div>
        </div>
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(5,5,5,.95) 0%,rgba(5,5,5,0) 30%,rgba(5,5,5,0) 86%,#050505 100%)'}} />
      </div>
      <div style={{position: 'absolute', right: P, top: 128, zIndex: 3, background: C.ink, color: C.bg, padding: '14px 22px', opacity: prog(t, 0.5, 0.6), transform: `translateY(${(1 - tag) * -60}px) rotate(-4deg)`, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        <div style={{fontFamily: MONO, fontSize: 26}}>SIRI PAKSI</div>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>FOKUS</div>
        <div style={{fontFamily: MONO, fontSize: 26}}>#Pelarian</div>
      </div>
      <div style={{position: 'absolute', left: P, right: P, top: 640}}>
        <Kick>{KICK}</Kick>
        <div style={{margin: '22px 0', fontFamily: SANS, fontWeight: 800, fontSize: 80, lineHeight: 1.0, letterSpacing: -2, wordSpacing: '0.08em'}}>
          <div>10,000 Rohingya ke</div>
          <div>Turkiye: <span style={{color: AMBER}}>belum</span></div>
          <div><span style={{color: AMBER}}>bersedia</span> menimbangkan,</div>
          <div>kata PM.</div>
        </div>
        <Rise at={0.7} dy={16}><p style={{margin: 0, fontSize: 34, lineHeight: 1.35, color: C.mid}}>{COVER.sub}</p></Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, opacity: prog(t, 1.6, 2.2)}}>Angka penting di slaid 6. {ROUTES.illus}.</Src>
      <Chrome n={1} total={TOTAL} />
    </Page>
  );
};

const ROWS2 = [
  {d: '20 NOV', t: 'Zahid kata Turkiye setuju terima 10,000 Rohingya. Hantaran Facebook itu kemudian dipadam.', s: 'THE RAKYAT POST, 22 NOV'},
  {d: '21 NOV', t: 'Pusat anti-disinformasi Turkiye nafikan dakwaan itu.', s: 'DMM TURKIYE, DI X (TERJEMAHAN MALAYSIAKINI)'},
  {d: 'SELEPAS ITU', t: 'Setiausaha akhbar Zahid kata usaha itu masih diteruskan.', s: 'THE RAKYAT POST, 22 NOV'},
  {d: '24 NOV', t: 'PM di Dewan Rakyat: Turkiye belum bersedia menimbangkan.', s: 'SIARAN DEWAN RAKYAT'},
];

/** 2, timeline by date */
export const IgMyanmarfokus2: React.FC = () => {
  const t = useT();
  const rail = prog(t, 0.2, 1.7, CAMERA);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK}</Kick>
        <H2 lines={['Apa berlaku, ikut', 'tarikh.']} size={72} />
        <div style={{position: 'relative', marginTop: 40, paddingLeft: 56}}>
          <div style={{position: 'absolute', left: 10, top: 14, width: 3, height: 780, background: '#3A3A37', transform: `scaleY(${rail})`, transformOrigin: 'top'}} />
          {ROWS2.map((r, i) => {
            const at = 0.3 + i * 0.5;
            const last = i === ROWS2.length - 1;
            return (
              <div key={r.d} style={{position: 'relative', marginBottom: 34}}>
                <Stamp at={at} style={{position: 'absolute', left: -56, top: 8, transformOrigin: 'center'}}>
                  <div style={{width: 23, height: 23, background: last ? C.bg : AMBER, border: last ? `3px solid ${AMBER}` : 'none', boxSizing: 'border-box'}} />
                </Stamp>
                <Slide at={at + 0.1}>
                  <div style={{fontFamily: MONO, fontSize: 28, color: AMBER, marginBottom: 6, letterSpacing: 1}}>{r.d}</div>
                  <p style={{margin: 0, fontSize: 38, lineHeight: 1.24, fontWeight: last ? 700 : 500}}>{r.t}</p>
                  <Src style={{marginTop: 4}}>{r.s}</Src>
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

type Item = {text: string; src: string};
const GROUPS: {label: string; kind: 'ok' | 'claim' | 'no'; items: Item[]}[] = [
  {label: 'DISAHKAN', kind: 'ok', items: [
    {text: '11,208 rakyat Myanmar di depoh, 31 Okt.', src: 'JAWAPAN BERTULIS KDN'},
    {text: 'Turkiye belum bersedia menimbangkan.', src: 'PM DI DEWAN RAKYAT'},
  ]},
  {label: 'KENYATAAN SAHAJA', kind: 'claim', items: [
    {text: 'Kapal diluluskan untuk 1,500 orang, 6 hingga 7 Dis.', src: 'LAPORAN FMT'},
    {text: '5,303 naik pesawat pada Disember, kos Myanmar.', src: 'LAPORAN FMT'},
  ]},
  {label: 'BELUM DIUMUMKAN', kind: 'no', items: [
    {text: 'Pemilik kapal.', src: ''},
    {text: 'Negara ketiga lain.', src: ''},
  ]},
];
const CHIPS: Record<string, React.CSSProperties> = {
  ok: {background: AMBER, color: C.bg},
  claim: {border: `2px solid ${AMBER}`, color: AMBER},
  no: {border: `2px dashed ${C.ink}`, color: C.ink},
};

/** 3, board */
export const IgMyanmarfokus3: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK}</Kick>
        <H2 lines={['Apa yang disahkan.']} size={72} />
        <div style={{marginTop: 24}}>
          {GROUPS.map((g, i) => {
            const at = 0.3 + i * 0.6;
            return (
              <div key={g.label} style={{padding: '22px 0 16px', position: 'relative'}}>
                <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 2, background: C.line, transform: `scaleX(${prog(t, at - 0.3, at + 0.2, CAMERA)})`, transformOrigin: 'left'}} />
                <Stamp at={at}><span style={{display: 'inline-block', fontFamily: MONO, fontSize: 26, fontWeight: 500, padding: '4px 14px', marginBottom: 16, letterSpacing: 1, ...CHIPS[g.kind]}}>{g.label}</span></Stamp>
                <Rise at={at + 0.15} dy={14}>
                  {g.items.map((it) => (
                    <div key={it.text} style={{marginBottom: 14}}>
                      <p style={{margin: 0, fontSize: 40, lineHeight: 1.22, fontWeight: 600}}>{it.text}</p>
                      {it.src ? <Src>{it.src}</Src> : null}
                    </div>
                  ))}
                </Rise>
              </div>
            );
          })}
          <div style={{height: 2, background: C.line}} />
        </div>
      </div>
      <Chrome n={3} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 4, evidence: the PM's real clip (muted loop) plus the FMT headline crop */
export const IgMyanmarfokus4: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK}</Kick>
        <div style={{marginTop: 20, fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: 1.06, letterSpacing: -1.5, wordSpacing: '0.06em'}}>
          “Tetapi pihak Turki secara rasminya {hl('belum bersedia menimbangkan.”', ['belum', 'bersedia', 'menimbangkan.”'])}
        </div>
        <Rise at={0.3} dy={20} style={{marginTop: 28}}>
          <div style={{width: 920, height: 554, overflow: 'hidden', border: `2px solid ${C.line}`, boxSizing: 'border-box'}}>
            <Loop durationInFrames={170}><OffthreadVideo src={staticFile(A + 'clip_loop.mp4')} muted style={{width: 920, height: 550, display: 'block'}} /></Loop>
          </div>
        </Rise>
        <Src style={{marginTop: 10}}>{CLIP_A.label}</Src>
        <Rise at={1.2} dy={14} style={{marginTop: 14, display: 'flex', gap: 28, alignItems: 'flex-start'}}>
          <div style={{width: 300, height: 187, overflow: 'hidden', background: '#fff', flex: '0 0 300px'}}>
            <Img src={staticFile(A + 'fmt_turkey.png')} style={{width: 300, display: 'block'}} />
          </div>
          <Src style={{opacity: prog(t, 1.4, 1.9)}}>{ANWAR_A.src}. TANGKAPAN SKRIN: FMT.</Src>
        </Rise>
      </div>
      <Chrome n={4} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 5, one hero figure */
export const IgMyanmarfokus5: React.FC = () => {
  const t = useT();
  const share = 6294 / 11208;
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{DEPOT.kicker} · {KICK}</Kick>
        <div style={{marginTop: 24, fontFamily: SANS, fontWeight: 800, fontSize: 240, lineHeight: 1, letterSpacing: -8, color: AMBER}}>{DEPOT.big.toLocaleString('en-US')}</div>
        <p style={{margin: '28px 0 0', fontSize: 44, lineHeight: 1.26, fontWeight: 700}}>{DEPOT.line}</p>
        <Rise at={0.5} dy={16} style={{marginTop: 44}}>
          <div style={{width: 920, height: 44, background: '#2A2A27', position: 'relative'}}>
            <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 920 * share, background: '#E8E2D0'}} />
          </div>
          <p style={{margin: '14px 0 0', fontSize: 38, lineHeight: 1.26, fontWeight: 600}}>{DEPOT.r1}</p>
        </Rise>
        <Rise at={1.2} dy={16} style={{marginTop: 40}}>
          <div style={{background: '#fff', width: 920, overflow: 'hidden'}}>
            <Img src={staticFile(A + 'star_kdn.png')} style={{width: 920, display: 'block'}} />
          </div>
          <Src style={{marginTop: 10, opacity: prog(t, 1.6, 2.2)}}>{DEPOT.src}</Src>
        </Rise>
      </div>
      <Chrome n={5} total={TOTAL} swipe={false} />
    </Page>
  );
};

const NUMS = [
  {n: '10,476', t: 'sudah dibawa pulang atas kos Myanmar', s: 'KATA PM'},
  {n: '1,500', t: 'kapal, 6 hingga 7 Dis', s: 'LAPORAN FMT'},
  {n: '5,303', t: 'pesawat, Disember, kos Myanmar', s: 'LAPORAN FMT'},
  {n: '11,208', t: 'di depoh, 31 Okt', s: 'JAWAPAN BERTULIS KDN'},
];

/** 6, the save slide */
export const IgMyanmarfokus6: React.FC = () => {
  const t = useT();
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 192}}>
        <Kick>{KICK}</Kick>
        <H2 lines={['Angka penting.']} size={88} />
        <div style={{marginTop: 28}}>
          {NUMS.map((r, i) => (
            <Rise key={r.n} at={0.3 + i * 0.4} dy={16}>
              <div style={{display: 'flex', alignItems: 'baseline', gap: 28, padding: '14px 0', borderTop: `2px solid ${C.line}`}}>
                <div style={{flex: '0 0 270px', fontFamily: SANS, fontWeight: 800, fontSize: 64, letterSpacing: -2, color: i === 3 ? AMBER : C.ink}}>{r.n}</div>
                <div>
                  <div style={{fontSize: 34, lineHeight: 1.2, fontWeight: 600}}>{r.t}</div>
                  <Src>{r.s}</Src>
                </div>
              </div>
            </Rise>
          ))}
        </div>
        <Rise at={2.0} dy={14}>
          <div style={{borderTop: `2px solid ${C.line}`, padding: '14px 0'}}>
            <div style={{fontSize: 32, lineHeight: 1.25, color: GREY}}>{`ICJ, 19 Nov: genosid. SUHAKAM, 21 Nov: minta hentikan penghantaran pulang.`}</div>
          </div>
        </Rise>
        <Rise at={2.3} dy={14}>
          <div style={{borderLeft: `8px solid ${AMBER}`, background: '#121211', padding: '16px 30px', fontSize: 38, lineHeight: 1.24, fontWeight: 700, color: AMBER}}>
            Kata PM: Turkiye belum bersedia menimbangkan.
          </div>
        </Rise>
      </div>
      <Src style={{position: 'absolute', left: P, bottom: 56, opacity: prog(t, 2.5, 2.9)}}>Simpan slaid ini.</Src>
      <Chrome n={6} total={TOTAL} swipe={false} />
    </Page>
  );
};

export const IgMyanmarfokus7: React.FC = () => (
  <CloseSlide
    n={7} total={TOTAL} kick={KICK} size={84}
    lines={[<span key="a"><span style={{color: AMBER}}>Siapa</span> patut</span>, <span key="b">tanggung kos</span>, 'depoh mereka?']}
    note={ASK.premise}
    sources="SUMBER: SIARAN DEWAN RAKYAT, FMT, THE STAR, THE RAKYAT POST, SUHAKAM, AL JAZEERA."
  />
);

export const IG_MYANMARFOKUS = [IgMyanmarfokus1, IgMyanmarfokus2, IgMyanmarfokus3, IgMyanmarfokus4, IgMyanmarfokus5, IgMyanmarfokus6, IgMyanmarfokus7];
