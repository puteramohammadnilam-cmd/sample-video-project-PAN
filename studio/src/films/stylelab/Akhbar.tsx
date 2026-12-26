// Demo 6: old newsprint. Story: crossing from Johor Bahru to Singapore, ferry to causeway to RTS (RTS news 22 to 24 Dis 2026).
// Facts: NLB BiblioAsia, "The Making of the Causeway" (1 Jul 2024); research/rtstambang_facts.md. Photos: see SOURCES (Wikimedia Commons, RTSO).
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {loadFont} from '@remotion/google-fonts/OldStandardTT';
import {ARRIVE, CAMERA, prog} from '../../lib/motion';
import {AMBER, Cue, Head, LabFrame, OUTRO_S, Source, X0, hot, rnd, useT} from './Frame';

const SERIF = loadFont('normal', {weights: ['400', '700'], subsets: ['latin']}).fontFamily;
const INK = '#1C1814';
const B = 5.0;
const CC = 9.8;
const D = 14.2;
const OUT = 18.4;
export const AKHBAR_DUR = OUT + OUTRO_S;
const PAGE_H = 1240; // one printed page on the paper roll
const TOP = 380;

/** The roll moves one page at each cut, like a printing press. */
const CUTS = [B, CC, D];
const rollAt = (t: number) => CUTS.reduce((s, c) => s + prog(t, c - 0.3, c + 0.45, CAMERA), 0) * PAGE_H;

type Page = {year: string; img: string; imgH: number; note: string; body: React.ReactNode; mark?: React.ReactNode; at: number};
const LINE_1945 = 'M 880 449 C 980 440 1062 424 1102 398 C 1134 374 1120 350 1086 328 L 968 249';

const PAGES: Page[] = [
  {year: '1909', img: 'n_1879', imgH: 566, note: 'Lukisan Selat Johor, 1879.', at: 0.5, body: <>Feri mula membawa<br />gerabak kereta api<br />merentasi selat.</>},
  {year: '1923', img: 'n_1920', imgH: 580, note: 'Johor Bahru, sekitar 1920-an.', at: B, body: <>Kereta api penumpang<br />mula melalui tambak<br />pada 1 Oktober.</>},
  {year: '1924', img: 'n_1945', imgH: 742, note: 'Tambak Johor, September 1945.', at: CC, body: <>Pembukaan rasmi<br />berlangsung pada<br />28 Jun.</>},
  {year: '2027', img: 'n_rts', imgH: 636, note: 'Pagar tiket RTS. Foto: RTSO.', at: D, body: <>Tarikh ini tertakluk<br />kepada kelulusan<br />keselamatan.</>},
];

const HEADS: Head[] = [
  {at: 0, end: B, lines: ['Sebelum ada tambak,', hot('orang menaiki feri.')]},
  {at: B, end: CC, lines: ['Kemudian, kereta api mula', hot('melalui Tambak Johor.')]},
  {at: CC, end: D, lines: ['Tambak ini dibuka rasmi', hot('pada tahun 1924.')]},
  {at: D, end: OUT, lines: ['Seterusnya, RTS dijangka', hot('bermula pada Februari 2027.')]},
];
const SOURCES: Source[] = [
  {at: 0.6, end: B, text: 'BIBLIOASIA, NLB. LUKISAN: J. E. TAYLOR, WELLCOME COLLECTION, CC BY 4.0'},
  {at: B, end: CC, text: 'BIBLIOASIA, NLB. FOTO: WIKIMEDIA COMMONS, DOMAIN AWAM'},
  {at: CC, end: D, text: 'BIBLIOASIA, NLB. FOTO: WIKIMEDIA COMMONS, DOMAIN AWAM'},
  {at: D, end: OUT, text: 'RTSO, 22 DIS 2026'},
];
const CUES: Cue[] = [
  {at: 0.4, sfx: 'g_type_slow', vol: 0.3},
  {at: 1.4, sfx: 'g_hit_dossier', vol: 0.35},
  ...CUTS.flatMap((c) => [{at: c - 0.3, sfx: 'g_cut_proj', vol: 0.4}, {at: c + 0.65, sfx: 'g_hit_dossier', vol: 0.32}]),
  {at: CC + 1.4, sfx: 'g_tick_pen', vol: 0.4},
];

export const Akhbar: React.FC = () => {
  const real = useT();
  const y = rollAt(real);
  const blur = Math.min(26, Math.abs(rollAt(real + 1 / 60) - rollAt(real - 1 / 60)) * 0.28);
  const t12 = Math.floor(real * 12);
  const shake = [(rnd(t12) - 0.5) * 1.8, (rnd(t12 + 50) - 0.5) * 1.8]; // gate weave, 12 times a second
  return (
    <LabFrame dur={AKHBAR_DUR} heads={HEADS} sources={SOURCES} cues={CUES}>
      <AbsoluteFill style={{background: '#0A0907'}}>
        <svg width={0} height={0}><filter id="roll"><feGaussianBlur stdDeviation={`0 ${blur}`} /></filter></svg>
        <div style={{position: 'absolute', left: 0, top: TOP, width: 1080, height: PAGES.length * PAGE_H, transform: `translate(${shake[0]}px, ${shake[1] - y}px)`, filter: blur > 0.6 ? 'url(#roll)' : undefined}}>
          {PAGES.map((p, i) => {
            const k = prog(real, p.at + 0.35, p.at + 0.95, ARRIVE);
            const zoom = 1.02 + 0.07 * prog(real, p.at, p.at + 5);
            const imgW = 936;
            return (
              <div key={p.year} style={{position: 'absolute', left: 0, top: i * PAGE_H, width: 1080, height: PAGE_H, overflow: 'hidden', backgroundImage: `url(${staticFile('stylelab/kertas.jpg')})`, backgroundSize: `1080px ${PAGE_H}px`}}>
                <div style={{position: 'absolute', left: X0, right: X0, top: 74, borderTop: `7px solid ${INK}`, height: 5, borderBottom: `2px solid ${INK}`}} />
                <div style={{position: 'absolute', left: X0, top: 104, width: imgW, height: p.imgH, overflow: 'hidden', border: `2px solid ${INK}`}}>
                  <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: p.img === 'n_1945' ? '82% 40%' : '55% 55%'}}>
                    <Img src={staticFile(`stylelab/${p.img}.png`)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: p.img === 'n_1879' ? '50% 0%' : '50% 30%', mixBlendMode: 'multiply'}} />
                    {p.img === 'n_1945' ? (
                      <svg viewBox="0 0 1240 920" preserveAspectRatio="xMidYMid slice" style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}}>
                        <path d={LINE_1945} fill="none" stroke={AMBER} strokeWidth={24} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - prog(real, CC + 1.3, CC + 2.7, CAMERA)} style={{mixBlendMode: 'multiply'}} />
                      </svg>
                    ) : null}
                  </div>
                </div>
                <div style={{position: 'absolute', left: X0, top: 104 + p.imgH + 12, fontFamily: SERIF, fontWeight: 400, fontSize: 30, color: INK}}>{p.note}</div>
                <div style={{position: 'absolute', left: X0, right: X0, top: 104 + p.imgH + 62, borderTop: `2px solid ${INK}`}} />
                <div style={{position: 'absolute', left: X0 - 6, top: 104 + p.imgH + 66, display: 'flex', alignItems: 'center', gap: 34, color: INK, opacity: i === 0 ? prog(real, 0.9, 1.3) : k}}>
                  <span style={{position: 'relative', fontFamily: SERIF, fontWeight: 700, fontSize: 190, lineHeight: 1.06, letterSpacing: -5}}>
                    <span style={{position: 'absolute', left: -6, right: -10, bottom: 34, height: 58, background: AMBER, transformOrigin: '0 50%', transform: `scaleX(${prog(real, p.at + 0.9, p.at + 1.5, CAMERA)})`, mixBlendMode: 'multiply'}} />
                    <span style={{position: 'relative'}}>{p.year}</span>
                  </span>
                  <span style={{fontFamily: SERIF, fontWeight: 700, fontSize: 46, lineHeight: 1.16, whiteSpace: 'nowrap'}}>{p.body}</span>
                </div>
              </div>
            );
          })}
        </div>
        <AbsoluteFill style={{background: 'radial-gradient(ellipse 78% 46% at 50% 50%, rgba(0,0,0,0) 62%, rgba(20,12,2,0.55) 100%)'}} />
      </AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 440, background: 'linear-gradient(180deg, rgba(5,5,5,0) 0%, #050505 26%)'}} />
    </LabFrame>
  );
};
