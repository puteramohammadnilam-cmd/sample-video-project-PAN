// HOOK LAB v2 (6 Dis 2026, user: "start from the map opening, that one counts as the 6 seconds"): three MAP openings for the
// same recycled story (RADAR gaji tahunan, 5 Dis). The map stays the opening; what changes is how it moves and what it carries.
// Ref check 6 Dis: @netwatchglobal1 (4 Dis Indonesia 244K, 28 Okt Spain trains 403K) opens on a globe already flying in from
// space at frame 0 (motion blur), headline typed by ~1.5 s with the number amber, country lit ~4 s, emblem slam ~6 s.
// Fable review applied: scope in the kicker, judgment date on the chip, whole Malaysia in frame for a nationwide story,
// labels held >=1.2 s on a still or drifting camera and cleared before any dive, the payslip never hides the map's subject.
// Samples: first 8 s of each are rendered; everything after is the posted film unchanged.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {ARRIVE, STAMP, prog} from '../../lib/motion';
import {OverlayProps, Story, makeRadar} from '../radar/Radar';
import {MY_VIEW, MalaysiaLand} from '../radar/malaysiaLand';
import {AMBER, MONO} from '../radar/ui';
import {gajitahunan} from '../radar/stories_gajitahunan';
import {Slip} from './HookLab';

const PJ = {lat: 2.93, lon: 101.69};
const MY_CHIP: [number, number] = [6.6, 108.6]; // in the sea between the peninsula and Borneo, clear of the Putrajaya label
const LBL = '#A9A8A2';
const base: Story = {...gajitahunan, coverCard: undefined, headSize: 70, tag: 'MAHKAMAH RAYUAN · KES PEKERJA HOTEL', date: '06//NOV//2026'};
const lit = (a: number, b: number, v = 0.3) => (t: number) => v * prog(t, a, b, ARRIVE);

type Proj = OverlayProps['proj'];
/** The payslip as a plate in the map stage, tied to Putrajaya by a dashed leader line. */
const SlipPlate = ({t, at, cutAt, stampAt, proj, top, scale, line = true}: {t: number; at: number; cutAt: number; stampAt: number; proj: Proj; top: number; scale: number; line?: boolean}) => {
  const k = prog(t, at, at + 0.5, ARRIVE);
  if (k <= 0) return null;
  const p = proj(PJ.lat, PJ.lon);
  const shake = t > stampAt && t < stampAt + 0.3 ? Math.sin(t * 90) * 9 * (stampAt + 0.3 - t) * 3.3 : 0;
  return (
    <>
      {line && p.visible ? (
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: k}}>
          <polyline points={`${p.x},${p.y + 14} ${p.x},${top - 16} ${150},${top - 16}`} fill="none" stroke={AMBER} strokeWidth={3} strokeDasharray="10 8" />
        </svg>
      ) : null}
      <div style={{position: 'absolute', inset: 0, transformOrigin: `90px ${top}px`, transform: `translate(${shake}px, ${(1 - k) * 50}px) scale(${scale})`, opacity: k}}>
        <Slip top={top} left={90} cut={prog(t, cutAt, cutAt + 0.35, ARRIVE)} st={prog(t, stampAt, stampAt + 0.25, STAMP)} />
      </div>
    </>
  );
};

/** ORBIT-style chip: white name box with a yellow note (user's "Mapped" reference). */
const OrbitChip = ({x, y, k, name, note}: {x: number; y: number; k: number; name?: string; note: string}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: k, transform: `translateY(${(1 - k) * 10}px)`, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 4}}>
    {name ? <div style={{background: '#fff', color: '#050505', fontFamily: MONO, fontWeight: 800, fontSize: 30, letterSpacing: 2, padding: '6px 14px'}}>{name}</div> : null}
    <div style={{background: AMBER, color: '#050505', fontFamily: MONO, fontWeight: 800, fontSize: 24, letterSpacing: 1, padding: '5px 12px'}}>{note}</div>
  </div>
);

// ---------- M1. TERJUN (Netwatch fly-in): the camera is already falling from space at frame 0 with nothing on the land; it
// lands on whole Malaysia at 2.6 s, settles by 5.0 s; pin 2.8 s (held 1.2 s clear), payslip below the land at 4.0 s, stamp 5.4 s.
const M1Over = (p: OverlayProps) => (
  <>
    <MalaysiaLand {...p} out={9} chipAt={MY_CHIP} />
    <SlipPlate t={p.t} at={4.0} cutAt={4.7} stampAt={5.4} proj={p.proj} top={880} scale={0.62} />
  </>
);
export const maphookA: Story = {
  ...base,
  cam: [
    {t: 0, lat: 9, lon: 112, alt: 30000, tilt: 0, head: -30},
    {t: 2.6, ...MY_VIEW},
    {t: 5.0, ...MY_VIEW, lat: 5.8, lon: 107.6, alt: 9800},
    {t: base.dur, lat: 3.6, lon: 102.2, alt: 3000, tilt: 0, head: 0},
  ],
  intro: undefined,
  hl: {'seasia_malaysia.png': lit(1.8, 2.6)},
  pins: [{...PJ, from: 2.8, to: 7.9, label: 'PUTRAJAYA', sub: 'MAHKAMAH RAYUAN', side: 'right'}],
  overlay: M1Over,
  cues: [{at: 0, sfx: 'whoosh', vol: 0.24}, {at: 2.6, sfx: 'ping', vol: 0.26}, {at: 4.0, sfx: 'paper_slide', vol: 0.22}, {at: 4.7, sfx: 'tick', vol: 0.18}, {at: 5.4, sfx: 'gavel', vol: 0.3}],
};

// ---------- M2. PETA + BUKTI: frame 0 is whole Malaysia lit, the Putrajaya pin (fully shown) and the payslip under the land,
// tied to the pin. Strike 1.2 s, stamp 2.2 s, court photo 3.4 s; the camera drifts in the whole time (passes the calm rule). ----------
const PHOTO = {x: 90, y: 300, w: 300};
const M2Over = (p: OverlayProps) => {
  const photo = prog(p.t, 3.4, 3.9, ARRIVE);
  const q = p.proj(PJ.lat, PJ.lon);
  return (
    <>
      <MalaysiaLand {...p} out={9} chipAt={MY_CHIP} />
      <SlipPlate t={p.t} at={-0.5} cutAt={1.2} stampAt={2.2} proj={p.proj} top={880} scale={0.62} />
      {q.visible && photo > 0 ? (
        <>
          <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: photo}}>
            <polyline points={`${q.x - 10},${q.y - 10} ${PHOTO.x + PHOTO.w / 2},${PHOTO.y + 236}`} fill="none" stroke="#fff" strokeWidth={2} />
          </svg>
          <div style={{position: 'absolute', left: PHOTO.x, top: PHOTO.y, width: PHOTO.w, opacity: photo, transform: `translateY(${(1 - photo) * 16}px)`}}>
            <div style={{border: '3px solid #fff', background: '#050505', padding: 4}}>
              <Img src={staticFile('radar/gaji/istana_crop.jpg')} style={{display: 'block', width: '100%', height: 180, objectFit: 'cover'}} />
            </div>
            <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, color: LBL, marginTop: 4}}>FOTO: WOLFIEWHITE, CC0</div>
          </div>
        </>
      ) : null}
    </>
  );
};
export const maphookB: Story = {
  ...base,
  cam: [
    {t: 0, lat: 4.6, lon: 108.6, alt: 10800, tilt: 0, head: 0},
    {t: 8.6, lat: 4.4, lon: 107.4, alt: 8800, tilt: 0, head: 0},
    {t: base.dur, lat: 3.6, lon: 102.2, alt: 3000, tilt: 0, head: 0},
  ],
  hl: {'seasia_malaysia.png': () => 0.3},
  pins: [{...PJ, from: -1, to: 7.9, label: 'PUTRAJAYA', sub: 'MAHKAMAH RAYUAN', side: 'right'}],
  overlay: M2Over,
  cues: [{at: 0, sfx: 'paper_slide', vol: 0.26}, {at: 1.2, sfx: 'tick', vol: 0.2}, {at: 2.2, sfx: 'gavel', vol: 0.32}, {at: 3.4, sfx: 'cut', vol: 0.18}],
};

// ---------- M3. ORBIT (the user's "Mapped" reference): whole Malaysia filled flat amber at frame 0; chips on a still map from
// 0.3 s, held to 2.2 s and cleared before the dive (2.6-4.7 s, nothing on screen during it); payslip 4.8 s, stamp 5.7 s. ----------
const M3Over = (p: OverlayProps) => {
  const q = p.proj(PJ.lat, PJ.lon);
  const my = p.proj(MY_CHIP[0], MY_CHIP[1]);
  const clear = 1 - prog(p.t, 2.2, 2.5);
  return (
    <>
      <MalaysiaLand {...p} out={2.2} chipAt={MY_CHIP} />
      {my.visible ? <OrbitChip x={my.x - 120} y={my.y + 82} k={prog(p.t, 0.3, 0.6, ARRIVE) * clear} note="KES PEKERJA HOTEL" /> : null}
      {q.visible ? <OrbitChip x={q.x + 26} y={q.y + 22} k={prog(p.t, 0.6, 0.9, ARRIVE) * clear} name="PUTRAJAYA" note="MAHKAMAH RAYUAN" /> : null}
      <SlipPlate t={p.t} at={4.8} cutAt={5.2} stampAt={5.7} proj={p.proj} top={880} scale={0.62} line={false} />
    </>
  );
};
export const maphookC: Story = {
  ...base,
  cam: [
    {t: 0, ...MY_VIEW},
    {t: 2.6, ...MY_VIEW, alt: 10400},
    {t: 4.7, lat: 3.6, lon: 102.6, alt: 3000, tilt: 0, head: 0},
    {t: base.dur, lat: 3.6, lon: 102.2, alt: 3000, tilt: 0, head: 0},
  ],
  intro: undefined,
  hl: {'seasia_malaysia.png': (t) => 0.62 - 0.32 * prog(t, 2.6, 4.2)},
  pins: [{...PJ, from: 0.6, to: 7.9, label: '', side: 'right'}],
  overlay: M3Over,
  cues: [{at: 0, sfx: 'impact', vol: 0.24}, {at: 0.6, sfx: 'ping', vol: 0.26}, {at: 2.6, sfx: 'whoosh', vol: 0.2}, {at: 4.8, sfx: 'paper_slide', vol: 0.22}, {at: 5.2, sfx: 'tick', vol: 0.18}, {at: 5.7, sfx: 'gavel', vol: 0.3}],
};

export const RadarMapHookA = makeRadar(maphookA);
export const RadarMapHookB = makeRadar(maphookB);
export const RadarMapHookC = makeRadar(maphookC);
