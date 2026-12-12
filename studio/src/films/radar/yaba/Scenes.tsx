// RADAR Gua Musang (15 Nov 2026), the two story scenes. Flag-safe on purpose (drug topic, memory paksi-flagged-posts): nothing
// drawn of what was inside the bag, no value, no use, no hiding trick; the count lives only in words on the evidence tag.
// 1. Bike: an ink-line underbone in Yamaha Y15ZR blue (police: "Yamaha Y15ZR berwarna biru") rolls in and stops, the camera
//    pushes in to the front basket ("raga") where police found a black plastic bag, and a BARANG KES tag swings on.
// 2. Records: one folder per past drug record the police named (five), then the AADK line (aadk.gov.my footer).
import React from 'react';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, CAMERA, prog} from '../../../lib/motion';
import {AMBER, MONO} from '../ui';
import {INK, LBL, X0, kick, rise, said} from '../hpg/Targets';

const DARK = '#050505';
const BLUE = '#2357D6'; // the bike's colour as police gave it ("biru"), the only hue besides amber
const PAPER = '#EDE6D3';
const mono = (size: number, color: string, weight = 700): React.CSSProperties => ({fontFamily: MONO, fontWeight: weight, fontSize: size, letterSpacing: 1, color, whiteSpace: 'nowrap'});
const mix = (a: number, b: number, k: number): number => a + (b - a) * k;

// ---------- 1. the bike ----------
// Local drawing units: the bike faces right, wheels on y 405, about 800 x 500.
const R = 92;
const REAR = {x: 185, y: 405};
const FRONT = {x: 625, y: 405};
const BASKET = {x: 712, y: 152}; // centre of the raga
const HANG = {x: 662, y: 206}; // where the tag's string is tied (the basket's lower back corner, so the tag hangs left of the wheel)
// The scene lives in a window on the stage: y 400 to 1060 (stage 'tall' free band), the full width.
const WIN = {top: 400, h: 660};
const FAR = {x: 140, y: 150, s: 1}; // whole bike: local (0,0) at window (x, y)
const NEAR = {cx: 640, cy: 312, s: 1.65}; // basket centre lands at window (cx, cy): below the line, the tag still above y 1060
const ROLL_PX = 1000; // the bike rolls in from off-frame left

export const BIKE_AT = {roll: 0, stop: 1.45, push: 1.55, bag: 2.2, tag: 2.6, line: 0.35};
const ROLL_S = 1.45;
const PUSH_S = 1.3;

const Wheel: React.FC<{c: {x: number; y: number}; a: number; disc?: boolean}> = ({c, a, disc}) => (
  <g transform={`translate(${c.x} ${c.y})`}>
    <circle r={R} fill={DARK} stroke={INK} strokeWidth={8} />
    <circle r={R - 26} fill="none" stroke={INK} strokeWidth={3} />
    {disc ? <circle r={40} fill="none" stroke={LBL} strokeWidth={2.5} strokeDasharray="6 6" /> : null}
    <g transform={`rotate(${(a * 180) / Math.PI})`}>
      {Array.from({length: 5}, (_, i) => (
        <line key={i} x1={0} y1={-14} x2={0} y2={-(R - 27)} stroke={INK} strokeWidth={5} strokeLinecap="round" transform={`rotate(${i * 72})`} />
      ))}
    </g>
    <circle r={14} fill={INK} />
  </g>
);

/** The underbone, drawn once in local units; wheel angle in radians, k = how lit the bag's outline is. */
const BikeArt: React.FC<{a: number; bag: number}> = ({a, bag}) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    {/* swingarm and exhaust behind the wheel */}
    <line x1={395} y1={362} x2={REAR.x} y2={REAR.y} stroke={INK} strokeWidth={14} />
    <line x1={395} y1={362} x2={REAR.x} y2={REAR.y} stroke={DARK} strokeWidth={7} />
    <Wheel c={REAR} a={a} />
    <path d="M150 330 Q185 296 228 312" fill="none" stroke={INK} strokeWidth={5} />
    <path d="M430 384 Q360 398 300 378" fill="none" stroke={INK} strokeWidth={9} />
    <rect x={208} y={346} width={128} height={34} rx={15} fill="#1B1B1A" stroke={INK} strokeWidth={4} />
    {/* engine */}
    <rect x={378} y={298} width={104} height={84} rx={12} fill="#121211" stroke={INK} strokeWidth={4} />
    {[316, 334, 352].map((y) => (
      <line key={y} x1={392} y1={y} x2={468} y2={y} stroke={LBL} strokeWidth={2} />
    ))}
    <line x1={360} y1={386} x2={404} y2={386} stroke={INK} strokeWidth={7} />
    {/* tail cowl, seat, body */}
    <path d="M160 284 L178 252 L250 234 L300 258 L420 262 L404 292 L232 300 Z" fill={BLUE} stroke={INK} strokeWidth={5} />
    <path d="M164 262 L184 256 L180 276 L162 280 Z" fill="#C2402F" stroke={INK} strokeWidth={2} />
    <path d="M250 234 Q300 216 420 224 Q462 230 466 244 L440 258 L292 260 Q256 254 250 234 Z" fill="#141413" stroke={INK} strokeWidth={4} />
    <path d="M420 262 L470 250 L520 252 L560 214 L596 246 L566 330 L500 348 L472 300 Z" fill={BLUE} stroke={INK} strokeWidth={5} />
    <line x1={486} y1={292} x2={548} y2={262} stroke={INK} strokeWidth={3} opacity={0.6} />
    {/* fork and front wheel */}
    <line x1={FRONT.x} y1={FRONT.y} x2={578} y2={196} stroke={INK} strokeWidth={18} />
    <line x1={FRONT.x} y1={FRONT.y} x2={578} y2={196} stroke="#2A2A28" strokeWidth={10} />
    <Wheel c={FRONT} a={a} disc />
    <path d="M552 352 Q625 268 700 340" fill="none" stroke={INK} strokeWidth={6} />
    {/* headlamp cowl, lamp on */}
    <path d="M584 176 L648 186 L676 228 L646 262 L598 252 L578 212 Z" fill={BLUE} stroke={INK} strokeWidth={5} />
    <path d="M652 204 L672 228 L652 248 L640 226 Z" fill="#FFF3D6" />
    {/* handlebar and mirrors */}
    <line x1={546} y1={152} x2={604} y2={142} stroke={INK} strokeWidth={9} />
    <line x1={536} y1={154} x2={556} y2={150} stroke={INK} strokeWidth={15} />
    <line x1={566} y1={148} x2={548} y2={96} stroke={INK} strokeWidth={4} />
    <ellipse cx={546} cy={88} rx={18} ry={11} fill="#141413" stroke={INK} strokeWidth={4} />
    {/* raga: wire basket on a bracket from the bar */}
    <line x1={600} y1={146} x2={648} y2={128} stroke={INK} strokeWidth={6} />
    <line x1={640} y1={232} x2={662} y2={204} stroke={INK} strokeWidth={6} />
    <path d="M640 112 L784 104 L768 204 L660 208 Z" fill="rgba(5,5,5,0.55)" stroke={INK} strokeWidth={5} />
    {/* the black bag, sitting in the basket, its knot above the rim */}
    {/* the bag's two handles, tied in a knot above the rim (a plain carrier bag, nothing of its contents drawn) */}
    <g fill="none" stroke={bag > 0 ? AMBER : '#8E8D88'} strokeWidth={3 + 2 * bag}>
      <path d="M700 112 Q690 84 708 80 Q722 82 716 108" />
      <path d="M716 108 Q726 82 742 88 Q752 100 732 116" />
    </g>
    <path d="M664 196 Q650 150 670 124 Q690 106 714 110 Q744 108 760 136 Q770 178 750 198 Z" fill="#0A0A0A" stroke={bag > 0 ? AMBER : '#8E8D88'} strokeWidth={3 + 3 * bag} style={{filter: bag > 0 ? `drop-shadow(0 0 ${14 * bag}px ${AMBER})` : undefined}} />
    <path d="M684 168 Q700 150 696 128 M726 176 Q742 158 738 134" fill="none" stroke="#5E5D59" strokeWidth={2.5} />
    {/* basket mesh in front of the bag */}
    {[662, 684, 706, 728, 750].map((x, i) => (
      <line key={x} x1={x - 2 + i * 0.5} y1={110 - i} x2={x + 4 - i * 2} y2={207} stroke={INK} strokeWidth={2} opacity={0.55} />
    ))}
    {[140, 172].map((y) => (
      <line key={y} x1={645 + (y - 112) * 0.15} y1={y} x2={780 - (y - 104) * 0.16} y2={y - 4} stroke={INK} strokeWidth={2} opacity={0.55} />
    ))}
  </g>
);

const TAG = {w: 420, h: 192};
export const Bike: React.FC<{s: number}> = ({s}) => {
  // constant braking: distance left falls as (1 - p)^2, so the speed drops evenly to zero at the stop (no ease-out snap)
  const p = Math.min(1, Math.max(0, (s - BIKE_AT.roll) / ROLL_S));
  const dx = -ROLL_PX * (1 - p) * (1 - p);
  const a = dx / R; // wheels turn with the distance rolled, no skid
  const dip = Math.sin(Math.PI * prog(s, BIKE_AT.stop - 0.25, BIKE_AT.stop + 0.35)) * 1.6; // the nose dips as it brakes, then settles
  const push = prog(s, BIKE_AT.push, BIKE_AT.push + PUSH_S, CAMERA);
  const sc = mix(FAR.s, NEAR.s, push);
  // one camera move: interpolate the screen position of the basket, so the push is a straight line into it
  const bx = mix(FAR.x + BASKET.x * FAR.s, NEAR.cx, push);
  const by = mix(FAR.y + BASKET.y * FAR.s, NEAR.cy, push);
  const tx = bx - BASKET.x * sc;
  const ty = by - BASKET.y * sc;
  const bag = prog(s, BIKE_AT.bag, BIKE_AT.bag + 0.4, ARRIVE);
  // the tag hangs from the basket wire: its string top follows the camera, the tag swings and settles (damped)
  const hx = tx + HANG.x * sc;
  const hy = ty + HANG.y * sc;
  const tk = prog(s, BIKE_AT.tag, BIKE_AT.tag + 0.25, ARRIVE);
  const ts = Math.max(0, s - BIKE_AT.tag);
  const swing = 16 * Math.exp(-2.6 * ts) * Math.cos(7.5 * ts);
  const STRING = 26;
  const line = (at: number) => prog(s, at, at + 0.3, ARRIVE);
  return (
    <div style={{position: 'absolute', left: 0, top: WIN.top, width: 1080, height: WIN.h, overflow: 'hidden'}}>
      <svg width={1080} height={WIN.h} style={{position: 'absolute', inset: 0}}>
        <g transform={`translate(${tx + dx * sc} ${ty}) scale(${sc}) rotate(${dip} ${FRONT.x} ${FRONT.y})`}>
          <BikeArt a={a} bag={bag} />
        </g>
      </svg>
      {tk > 0 ? (
        <div style={{position: 'absolute', left: hx - TAG.w / 2, top: hy, width: TAG.w, height: STRING + TAG.h, opacity: tk, transformOrigin: `${TAG.w / 2}px 0px`, transform: `rotate(${swing}deg)`}}>
          <div style={{position: 'absolute', left: TAG.w / 2 - 1.5, top: 0, width: 3, height: STRING + 14, background: INK}} />
          <div style={{position: 'absolute', left: 0, top: STRING, width: TAG.w, height: TAG.h, background: PAPER, borderRadius: 10, boxShadow: '0 18px 40px rgba(0,0,0,0.6)', overflow: 'hidden'}}>
            <div style={{position: 'absolute', left: TAG.w / 2 - 9, top: 10, width: 18, height: 18, borderRadius: 9, background: DARK}} />
            <div style={{position: 'absolute', left: 0, right: 0, top: 36, height: 42, background: AMBER, ...mono(28, DARK, 800), display: 'flex', alignItems: 'center', justifyContent: 'center', letterSpacing: 4}}>BARANG KES</div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 86, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 50, lineHeight: 1, color: DARK, letterSpacing: -0.5}}>2,000 biji pil</div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 140, textAlign: 'center', fontFamily: SANS, fontWeight: 700, fontSize: 36, lineHeight: 1, color: '#2B2925', letterSpacing: 0}}>disyaki yaba</div>
          </div>
        </div>
      ) : null}
      {/* the line sits above the bike in the window's top band */}
      <div style={{position: 'absolute', left: X0, top: 50 - 38, ...kick, opacity: line(BIKE_AT.line - 0.2)}}>KATA POLIS GUA MUSANG</div>
      <div style={{position: 'absolute', left: X0, top: 50, width: 800, ...said(48), ...rise(line(BIKE_AT.line))}}>
        Polis jumpa <span style={{color: AMBER}}>beg plastik hitam</span> dalam raga motosikalnya.
      </div>
    </div>
  );
};

// ---------- 2. five past records, then the help line ----------
export const RECORDS = 5; // police: "lima rekod lampau berkaitan kesalahan dadah"
export const REC_AT = {line: 0.25, cards: 1.0, step: 0.22, help: 4.0};
const CARD = {w: 600, h: 108, dy: 38, dx: 14};
const STACK_TOP = 628; // five folders end at y 888, above the help card (y 900); each tab strip is 38 px, the label 26 px

export const Records: React.FC<{s: number}> = ({s}) => {
  const at = (a: number, d = 0.3) => prog(s, a, a + d, ARRIVE);
  return (
    <>
      {/* "saringan awal": a preliminary screen, the police's own words; the records are the police's count (fact-check 15 Nov) */}
      <div style={{position: 'absolute', left: X0, top: 412, width: 800, ...said(44), ...rise(at(REC_AT.line, 0.35))}}>
        Ujian saringan awal air kencingnya positif dadah, dan polis kata dia ada <span style={{color: AMBER, whiteSpace: 'nowrap'}}>lima rekod lampau</span> berkaitan dadah.
      </div>
      {Array.from({length: RECORDS}, (_, i) => {
        const k = at(REC_AT.cards + i * REC_AT.step, 0.26);
        if (k <= 0) return null;
        const front = i === RECORDS - 1;
        return (
          // each folder drops onto the stack from above and lands on the one before it (never through it)
          <div key={i} style={{position: 'absolute', left: X0 + i * CARD.dx, top: STACK_TOP + i * CARD.dy - (1 - k) * 70, width: CARD.w, height: CARD.h, opacity: k, background: front ? '#E2D3A8' : '#C9BA8F', border: `2px solid ${DARK}`, borderRadius: 8, boxShadow: '0 10px 24px rgba(0,0,0,0.55)'}}>
            {/* blank tabs: one folder per record the police counted, no numbers, so they never read as five convictions */}
            {front ? <div style={{position: 'absolute', left: 18, top: 3, lineHeight: '30px', ...mono(26, DARK, 800)}}>REKOD LAMPAU</div> : null}
          </div>
        );
      })}
      <div style={{position: 'absolute', left: X0, top: 900, width: 790, height: 124, boxSizing: 'border-box', border: `2px solid ${INK}`, background: 'rgba(5,5,5,0.92)', padding: '14px 24px', ...rise(at(REC_AT.help, 0.35), 10)}}>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, color: INK, letterSpacing: 0}}>Perlu bantuan?</div>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 18, marginTop: 4}}>
          <div style={mono(26, LBL, 800)}>TALIAN AADK</div>
          <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 48, lineHeight: 1, color: AMBER, letterSpacing: 0}}>1-800-22-2235</div>
        </div>
      </div>
    </>
  );
};
