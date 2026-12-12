import React from 'react';
import {Img, staticFile} from 'remotion';
import {C} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../lib/motion';
import {AMBER, Chrome, H2, IG, Kick, Page, Rise, Slide, useT} from './kit';
import {S} from '../radar/jssez/Beats';
import {ASK} from '../radar/stories_jssez';

/** seconds per slide: words / 3 w/s, plus time for chips. */
export const DUR = [8, 8, 15, 9, 10, 10];

// IG carousel, RADAR "JS-SEZ: pelancaran pelan induk ditangguh lagi" (27 Nov 2026). Wording from radar/jssez/Beats + stories_jssez.
const TOTAL = 6;
const P = IG.pad;
const W = IG.w - 2 * P;
const KICK = 'PELAN INDUK JS-SEZ, 27 NOV';

const Chip: React.FC<{children: React.ReactNode; at: number; calc?: boolean; style?: React.CSSProperties}> = ({children, at, calc, style}) => {
  const o = prog(useT(), at, at + 0.5, ARRIVE);
  return (
    <div style={{opacity: o, transform: `translateY(${(1 - o) * 8}px)`, ...style}}>
      <span style={{display: 'inline-block', fontFamily: MONO, fontWeight: 500, fontSize: 24, lineHeight: '32px', letterSpacing: 1, color: '#d6d3ca', background: calc ? 'transparent' : 'rgba(22,22,21,0.94)', border: calc ? '2px dashed #8C8C88' : `2px solid ${C.dim}`, padding: '3px 12px'}}>{children}</span>
    </div>
  );
};

const Text: React.FC<{at: number; size?: number; weight?: number; color?: string; children: React.ReactNode; style?: React.CSSProperties}> = ({at, size = 42, weight = 600, color = C.ink, children, style}) => (
  <Rise at={at} dy={20}>
    <p style={{margin: 0, fontFamily: SANS, fontSize: size, fontWeight: weight, lineHeight: 1.26, color, ...style}}>{children}</p>
  </Rise>
);

/** 1 · cover */
export const IgJsSez1: React.FC = () => {
  const t = useT();
  const plate = prog(t, 0.6, 1.4, CAMERA);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 150}}>
        <Kick>{KICK}</Kick>
        <div style={{marginTop: 22, fontFamily: SANS, fontWeight: 800, fontSize: 150, lineHeight: 1.0, letterSpacing: -4, color: AMBER, wordSpacing: '0.06em'}}>
          <div>DITANGGUH</div>
          <div>LAGI</div>
        </div>
        <Text at={0.4} size={44} weight={600} style={{marginTop: 28}}>Siap seawal Mac, kata MB Johor. Menteri Ekonomi: dijangka awal 2027.</Text>
        <div style={{marginTop: 40, width: W, height: W / (1040 / 440), overflow: 'hidden', border: `2px solid ${C.dim}`, clipPath: `inset(0 ${(1 - plate) * 100}% 0 0)`}}>
          <Img src={staticFile('jssez/sinar_head.png')} style={{width: W, display: 'block'}} />
        </div>
        <Chip at={1.4} style={{marginTop: 14}}>TANGKAPAN SKRIN: SINAR HARIAN, 27 NOV</Chip>
      </div>
      <Chrome n={1} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 2 · what is JS-SEZ: official map, slow push */
export const IgJsSez2: React.FC = () => {
  const t = useT();
  const push = 1 + 0.08 * prog(t, 0.3, 7, CAMERA);
  const h = W / (1920 / 1080);
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 150}}>
        <Kick>{KICK}</Kick>
        <H2 lines={[S.mapK]} size={76} />
        <div style={{marginTop: 40, width: W, height: h, overflow: 'hidden', border: `2px solid ${C.dim}`}}>
          <Img src={staticFile('jssez/jssez_map.png')} style={{width: W, display: 'block', transform: `scale(${push})`, transformOrigin: '50% 60%'}} />
        </div>
        <Text at={0.6} size={44} weight={600} style={{marginTop: 36}}>{S.map}</Text>
        <Chip at={1.2} style={{marginTop: 18}}>{S.mapSrc}</Chip>
      </div>
      <Chrome n={2} total={TOTAL} swipe={false} />
    </Page>
  );
};

const CW = 280;
const CG = 40;
const DateCard: React.FC<{i: number}> = ({i}) => {
  const t = useT();
  const c = S.cards[i];
  const a = 0.3 + i * 0.4;
  const k = prog(t, a, a + 0.45, ARRIVE);
  const expect = i === 2;
  const strike = expect ? 0 : prog(t, a + 0.9, a + 1.25, ARRIVE);
  const stamp = expect ? 0 : prog(t, a + 1.2, a + 1.45, ARRIVE);
  const bigPx = c.big.length > 6 ? 48 : 66;
  return (
    <div style={{position: 'absolute', left: i * (CW + CG), top: 0, width: CW, height: 230, opacity: k, transform: `translateY(${(1 - k) * 16}px)`}}>
      <div style={{position: 'absolute', inset: 0, boxSizing: 'border-box', background: expect ? 'rgba(5,5,5,0.6)' : 'rgba(242,240,232,0.96)', border: expect ? `3px dashed ${AMBER}` : 'none'}} />
      <div style={{position: 'absolute', left: 18, top: 16, fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 1, color: expect ? AMBER : '#4a4a47'}}>{c.head}</div>
      <div style={{position: 'absolute', left: 18, top: 58, fontFamily: SANS, fontWeight: 800, fontSize: bigPx, lineHeight: '72px', letterSpacing: -1.5, color: expect ? AMBER : '#111', whiteSpace: 'nowrap'}}>{c.big}</div>
      <div style={{position: 'absolute', left: 18, top: 130, fontFamily: SANS, fontWeight: 800, fontSize: 46, lineHeight: '52px', letterSpacing: -1, color: expect ? AMBER : '#111'}}>{c.small}</div>
      {!expect ? <div style={{position: 'absolute', left: 12, top: 110, width: (CW - 24) * strike, height: 7, background: AMBER, transform: 'rotate(-4deg)', transformOrigin: '0 50%'}} /> : null}
      {!expect ? <div style={{position: 'absolute', right: 12, bottom: 12, opacity: stamp, fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 0.5, color: '#050505', background: AMBER, padding: '3px 8px', whiteSpace: 'nowrap'}}>{c.stamp}</div> : null}
    </div>
  );
};

/** 3 · the track (hero) */
export const IgJsSez3: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 150}}>
      <Kick>{KICK}</Kick>
      <H2 lines={[S.trackK]} size={62} />
      <div style={{position: 'relative', marginTop: 34, height: 230}}>
        {S.cards.map((_, i) => <DateCard key={i} i={i} />)}
      </div>
      <div style={{marginTop: 38}}>
        {S.says.map((s, i) => (
          <div key={i} style={{marginBottom: 30, paddingLeft: 24, borderLeft: `4px solid ${i === 2 ? AMBER : C.dim}`}}>
            <Slide at={1.8 + i * 0.7}>
              <p style={{margin: 0, fontFamily: SANS, fontSize: 38, fontWeight: 700, lineHeight: 1.22, color: i === 2 ? AMBER : C.ink}}>{s.t}</p>
            </Slide>
            <Chip at={2.1 + i * 0.7} style={{marginTop: 10}}>{s.src}</Chip>
          </div>
        ))}
      </div>
    </div>
    <Chrome n={3} total={TOTAL} swipe={false} />
  </Page>
);

const Person: React.FC<{v: (typeof S.voices)[number]; n: number; h: number; zoomTo?: number; extra?: React.ReactNode}> = ({v, n, h, zoomTo, extra}) => {
  const t = useT();
  const zoom = (zoomTo ?? v.zoom) * (1 + 0.04 * prog(t, 0.3, 8, CAMERA));
  return (
    <Page>
      <div style={{position: 'absolute', left: P, right: P, top: 150}}>
        <Kick>{KICK}</Kick>
        <div style={{marginTop: 34, width: W, height: h, overflow: 'hidden', border: `2px solid ${C.dim}`}}>
          <Img src={staticFile(v.photo)} style={{width: W, height: h, objectFit: 'cover', objectPosition: v.focus, transformOrigin: v.focus, transform: `scale(${zoom})`, display: 'block'}} />
        </div>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 1, color: AMBER, marginTop: 28}}>{v.who}</div>
        <Text at={0.5} size={44} weight={700} style={{marginTop: 12}}>{v.text}</Text>
        <Chip at={1.1} style={{marginTop: 16}}>{v.src}</Chip>
        {extra}
      </div>
      <Chrome n={n} total={TOTAL} swipe={false} />
    </Page>
  );
};

/** 4 · MB Johor */
export const IgJsSez4: React.FC = () => <Person v={S.voices[0]} n={4} h={540} />;

/** 5 · Menteri Ekonomi */
export const IgJsSez5: React.FC = () => (
  <Person
    v={S.voices[1]}
    n={5}
    h={500}
    zoomTo={1}
    extra={
      <>
        <Text at={2.4} size={36} weight={600} color="#d6d3ca" style={{marginTop: 26}}>JS-SEZ jadi agenda utama pertemuan tahunan pemimpin Malaysia dan Singapura minggu depan.</Text>
        <Chip at={3.0} style={{marginTop: 12}}>SUMBER: MENTERI EKONOMI, FMT 27 NOV</Chip>
      </>
    }
  />
);

/** 6 · question + follow */
export const IgJsSez6: React.FC = () => (
  <Page>
    <div style={{position: 'absolute', left: P, right: P, top: 150}}>
      <Kick>{KICK}</Kick>
      <div style={{marginTop: 40, fontFamily: MONO, fontWeight: 700, fontSize: 28, letterSpacing: 1.5, color: AMBER}}>BELUM DIKETAHUI</div>
      <p style={{margin: '10px 0 0', fontFamily: SANS, fontSize: 42, fontWeight: 600, lineHeight: 1.26}}>Sebab pelancaran ditangguh kali ini, dan tarikh tepatnya.</p>
      <div style={{marginTop: 56, fontFamily: SANS, fontWeight: 800, fontSize: 84, lineHeight: 1.02, letterSpacing: -2, wordSpacing: '0.08em'}}>{ASK}</div>
      <Rise at={1.0} dy={20} style={{marginTop: 56, display: 'inline-block'}}>
        <div style={{background: AMBER, color: C.bg, fontWeight: 800, fontSize: 44, padding: '22px 40px'}}>Follow @paksinews</div>
      </Rise>
    </div>
    <Chrome n={6} total={TOTAL} swipe={false} />
  </Page>
);

export const IG_JSSEZ = [IgJsSez1, IgJsSez2, IgJsSez3, IgJsSez4, IgJsSez5, IgJsSez6];
