import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile} from 'remotion';
import {BRAND, C, H, W} from '../../lib/theme';
import {MONO, SANS} from '../../lib/fonts';
import {useBeat} from '../../lib/timeline';
import {LogoBadge, PhotoCard, ScreenshotCard} from '../../components/Cards';
import licenses from '../../../public/shared/assets/licenses.json';
import {Dot, Label, PeninsulaMap, STATIONS, Station} from './PeninsulaMap';

type VizProps = {id: string};
const ACCENT = BRAND.accent;
const VIZ = {top: 860, left: 72, right: 880} as const;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = (f: number, a: number, b: number) => interpolate(f, [a, Math.max(b, a + 1)], [0, 1], {...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1)});
const pop = (f: number, a: number, b: number) => interpolate(f, [a, Math.max(b, a + 1)], [0, 1], {...clamp, easing: Easing.bezier(0.34, 1.56, 0.64, 1)});
const lic = licenses as unknown as Record<string, {credit: string}>; // '_rules' entry is a string; only asset keys are read
const byName = (n: string) => STATIONS.find((s) => s.name === n) as Station;

// Official marks (cleared by the user): KPM on the rules chapter, JAS on the data chapter.
const KPM = {src: 'shared/assets/logo_kpm_trim.png', ratio: 203 / 126};
const JAS = {src: 'shared/assets/logo_jas_trim.png', ratio: 309 / 324};
const KpmBadge: React.FC<{k: number; x?: number; y?: number}> = ({k, x = 590, y = 690}) => <LogoBadge src={KPM.src} ratio={KPM.ratio} h={140} k={k} x={x} y={y} />;
const JasBadge: React.FC<{k: number; x?: number; y?: number; label?: string}> = ({k, x = 600, y = 660, label = 'Data rasmi'}) => <LogoBadge src={JAS.src} ratio={JAS.ratio} h={120} k={k} x={x} y={y} label={label} />;

const Tag: React.FC<{children: React.ReactNode; color?: string; size?: number}> = ({children, color = C.mid, size = 22}) => (
  <div style={{fontFamily: MONO, fontSize: size, letterSpacing: 1.5, color, textTransform: 'uppercase'}}>{children}</div>
);

const Stamp: React.FC<{k: number; text: string; x: number; y: number; size?: number}> = ({k, text, x, y, size = 50}) =>
  k > 0 ? (
    <div style={{position: 'absolute', left: x, top: y, transform: `rotate(-5deg) scale(${1.6 - 0.6 * k})`, opacity: Math.min(1, k * 2), border: `6px solid ${ACCENT}`, padding: '10px 24px', background: C.bg, fontFamily: MONO, fontWeight: 500, fontSize: size, letterSpacing: 5, color: ACCENT, whiteSpace: 'nowrap'}}>{text}</div>
  ) : null;

/** Real haze photo (KL, Sept 2026, CC0) behind the hook and the closing question. */
export const HazeBackdrop: React.FC = () => {
  const {frame, fps, at, end, window} = useBeat();
  const o = Math.max(window(-10, end('L02', 0.2), 0.4), window(at('L11', -0.3), end('L11'), 0.4));
  if (o <= 0) return null;
  const s = 1.05 + 0.07 * (frame / fps / 12);
  return (
    <AbsoluteFill style={{opacity: o}}>
      <Img src={staticFile('shared/assets/haze_kl_2026-09_cc0.jpg')} style={{width: W, height: H, objectFit: 'cover', filter: 'grayscale(0.7) brightness(0.5) contrast(1.1)', transform: `scale(${s})`}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(5,5,5,0.85) 0%, rgba(5,5,5,0.3) 40%, rgba(5,5,5,0.4) 70%, rgba(5,5,5,0.9) 100%)'}} />
      <div style={{position: 'absolute', left: 72, top: 1510, fontFamily: MONO, fontSize: 15, color: C.mid, textTransform: 'uppercase'}}>{lic['haze_kl_2026-09_cc0.jpg'].credit}</div>
    </AbsoluteFill>
  );
};

/** L02: the two rules as cards. */
export const Rules: React.FC<VizProps> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const cards = [
    {big: '180', a: 'IPU melebihi', b: 'Tutup keesokan hari', t: 1.0},
    {big: '150', a: 'IPU melebihi · 3 hari', b: 'Tutup mulai Isnin', t: 1.6},
  ];
  return (
    <AbsoluteFill>
      {cards.map((c, i) => {
        const k = pop(frame, at(id, c.t), at(id, c.t) + 0.3 * fps);
        if (k <= 0) return null;
        return (
          <div key={c.big} style={{position: 'absolute', left: VIZ.left + i * 400, top: 1000, width: 370, padding: 26, boxSizing: 'border-box', background: 'rgba(5,5,5,0.85)', border: `3px solid ${ACCENT}`, transform: `scale(${0.6 + 0.4 * k})`, opacity: Math.min(1, k * 2)}}>
            <Tag color={C.ink} size={20}>{c.a}</Tag>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 150, lineHeight: 1, color: ACCENT, letterSpacing: -4, margin: '8px 0'}}>{c.big}</div>
            <Tag color={C.ink} size={22}>{c.b}</Tag>
          </div>
        );
      })}
      <KpmBadge k={ease(frame, at(id, 2.2), at(id, 2.6))} x={VIZ.left} y={1320} />
    </AbsoluteFill>
  );
};

const BANDS = [
  {to: 50, label: 'Baik', color: '#2A2A28'},
  {to: 100, label: 'Sederhana', color: '#3A3A37'},
  {to: 200, label: 'Tidak sihat', color: '#5A5A55'},
  {to: 300, label: 'Sangat tidak sihat', color: '#8C8C88'},
];

/** L03: IPU scale 0–300 with the 180 line, then the RTM headline. */
export const Gauge: React.FC<VizProps> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const x0 = VIZ.left;
  const wpx = VIZ.right - VIZ.left;
  const xAt = (v: number) => x0 + (wpx * v) / 300;
  const grow = ease(frame, at(id, 0.3), at(id, 1.0));
  const mark = pop(frame, at(id, 1.2), at(id, 1.2) + 0.3 * fps);
  const y = 900;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: x0, top: y - 40}}>
        <Tag>Indeks Pencemar Udara (IPU), skala JAS</Tag>
      </div>
      {BANDS.map((b, i) => {
        const from = i === 0 ? 0 : BANDS[i - 1].to;
        return (
          <div key={b.label}>
            <div style={{position: 'absolute', left: xAt(from), top: y, width: (xAt(b.to) - xAt(from)) * grow, height: 64, background: b.color, borderRight: `2px solid ${C.bg}`}} />
            <div style={{position: 'absolute', left: xAt(from) + 6, top: y + 74, width: xAt(b.to) - xAt(from) - 8, opacity: grow}}>
              <Tag size={17} color={C.ink}>{b.label}</Tag>
            </div>
          </div>
        );
      })}
      {mark > 0 ? (
        <>
          <div style={{position: 'absolute', left: xAt(180) - 3, top: y - 30, width: 6, height: 124 * mark, background: ACCENT}} />
          <div style={{position: 'absolute', left: xAt(180) - 150, top: y - 100, width: 300, textAlign: 'center', transform: `scale(${mark})`}}>
            <span style={{background: ACCENT, color: C.bg, fontFamily: SANS, fontWeight: 800, fontSize: 40, padding: '2px 14px', whiteSpace: 'nowrap'}}>180 · TUTUP</span>
          </div>
        </>
      ) : null}
      <KpmBadge k={ease(frame, at(id, 0.5), at(id, 0.9))} x={VIZ.left} y={1040} />
      <ScreenshotCard src="shared/assets/rtm_kpm180_2026-10-08.jpg" credit={lic['rtm_kpm180_2026-10-08.jpg'].credit} k={ease(frame, at(id, 2.2), at(id, 2.8))} x={VIZ.left + 10} y={1250} w={760} ratio={112 / 510} />
    </AbsoluteFill>
  );
};

/** L04: three example days above 150, then the Monday stamp. Bars are illustrative (labelled CONTOH). */
export const ThreeDays: React.FC<VizProps> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const base = 1360;
  const PX = 3; // px per IPU point, axis starts at IPU 50
  const yAt = (v: number) => base - (v - 50) * PX;
  const EXAMPLE_IPU = 165;
  const lineO = ease(frame, at(id, 0.4), at(id, 0.8));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: VIZ.left, top: VIZ.top}}>
        <Tag>Contoh · IPU harian di satu kawasan</Tag>
      </div>
      {[0, 1, 2].map((i) => {
        const k = pop(frame, at(id, 0.8 + i * 0.5), at(id, 0.8 + i * 0.5) + 0.3 * fps);
        const h = (base - yAt(EXAMPLE_IPU)) * k;
        const x = VIZ.left + 20 + i * 250;
        return (
          <div key={i}>
            <div style={{position: 'absolute', left: x, top: base - h, width: 200, height: h, background: i === 2 ? ACCENT : '#5A5A55'}} />
            <div style={{position: 'absolute', left: x, top: base + 14, width: 200, textAlign: 'center'}}>
              <Tag color={C.ink}>Hari {i + 1}</Tag>
            </div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: VIZ.left, top: yAt(150), width: VIZ.right - VIZ.left, borderTop: `4px dashed ${C.ink}`, opacity: lineO}} />
      <div style={{position: 'absolute', left: VIZ.left, top: yAt(150) - 40, opacity: lineO}}>
        <Tag color={C.ink} size={24}>IPU 150</Tag>
      </div>
      <Stamp k={pop(frame, at(id, 3.0), at(id, 3.0) + 0.22 * fps)} text="ISNIN 12 OKT" x={VIZ.left + 120} y={1170} />
      <KpmBadge k={ease(frame, at(id, 0.5), at(id, 0.9))} x={560} y={840} />
    </AbsoluteFill>
  );
};

const CLOSED = ['Johor', 'Malacca', 'Negeri Sembilan', 'Selangor', 'Kuala Lumpur', 'Putrajaya'];
export const CLOSED_FILL_S = 3.0;
export const CLOSED_STEP_S = 0.3;
const ROMPIN_S = CLOSED_FILL_S + CLOSED.length * CLOSED_STEP_S + 0.2;

/** L05: the Minister + Media Selangor headline, then states turning amber on the map. */
export const ClosedMap: React.FC<VizProps> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const card = Math.min(ease(frame, at(id, 0.2), at(id, 0.8)), 1 - ease(frame, at(id, 2.5), at(id, 2.9)));
  const mapO = ease(frame, at(id, 2.7), at(id, 3.0));
  const fill = Object.fromEntries(CLOSED.map((n, i) => [n, ease(frame, at(id, CLOSED_FILL_S + i * CLOSED_STEP_S), at(id, CLOSED_FILL_S + i * CLOSED_STEP_S + 0.3))]));
  const rompin = byName('Rompin');
  const rk = pop(frame, at(id, ROMPIN_S), at(id, ROMPIN_S) + 0.3 * fps);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: card, transform: `translateX(${(1 - card) * -50}px)`}}>
        <PhotoCard src="shared/assets/fadhlina_2023-06_usembassy.jpg" credit={lic['fadhlina_2023-06_usembassy.jpg'].credit} name="Fadhlina Sidek" role="Menteri Pendidikan" tag="Umum penutupan · 8 Okt" k={card} x={VIZ.left} y={720} w={260} ratio={605 / 454} />
        <ScreenshotCard src="shared/assets/mediaselangor_tutup_2026-10-08.jpg" credit={lic['mediaselangor_tutup_2026-10-08.jpg'].credit} k={ease(frame, at(id, 1.0), at(id, 1.5))} x={VIZ.left + 10} y={1170} w={700} ratio={92 / 450} rotate={1.2} />
      </div>
      {mapO > 0 ? (
        <>
          <PeninsulaMap o={mapO} fill={fill} dots={rk > 0 ? [{s: rompin, color: ACCENT, r: 11, o: 1, ring: 1 - Math.min(1, rk)}] : []} labels={rk > 0 ? [{s: rompin, text: 'ROMPIN', dx: 50, dy: 30, o: Math.min(1, rk)}] : []} />
          <div style={{position: 'absolute', left: 560, top: 720, opacity: mapO}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
              <div style={{width: 22, height: 22, background: ACCENT}} />
              <Tag color={C.ink} size={20}>Sekolah ditutup, 9 Okt</Tag>
            </div>
          </div>
        </>
      ) : null}
    </AbsoluteFill>
  );
};

/** L06: The Star headline, then the three Perak districts. */
export const Perak: React.FC<VizProps> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const districts = ['Kinta Utara', 'Kinta Selatan', 'Kuala Kangsar'];
  return (
    <AbsoluteFill>
      <ScreenshotCard src="shared/assets/thestar_perak_2026-10-09.jpg" credit={lic['thestar_perak_2026-10-09.jpg'].credit} k={ease(frame, at(id, 0.3), at(id, 0.8))} x={VIZ.left + 10} y={720} w={720} ratio={235 / 530} rotate={-1} />
      <div style={{position: 'absolute', left: VIZ.left, top: 1110, display: 'flex', flexWrap: 'wrap', gap: 14, width: 800}}>
        {districts.map((d, i) => {
          const k = pop(frame, at(id, 1.2 + i * 0.3), at(id, 1.2 + i * 0.3) + 0.25 * fps);
          return (
            <div key={d} style={{background: ACCENT, color: C.bg, fontFamily: SANS, fontWeight: 800, fontSize: 40, padding: '8px 18px', transform: `scale(${k})`, opacity: Math.min(1, k * 2)}}>{d}</div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: VIZ.left, top: 1260, opacity: ease(frame, at(id, 2.4), at(id, 2.9))}}>
        <Tag color={C.ink} size={24}>Stesen Tasek, Ipoh: IPU 180 · 11 pagi, 9 Okt</Tag>
      </div>
    </AbsoluteFill>
  );
};

const TOP9 = STATIONS.filter((s) => s.api > 180).slice(0, 9);
export const TOP9_BARS_S = 2.9;

/** L07: the official APIMS map screenshot, then the nine stations above 180. */
export const Top9: React.FC<VizProps> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const shot = Math.min(ease(frame, at(id, 0.3), at(id, 0.8)), 1 - ease(frame, at(id, 2.5), at(id, 2.9)));
  const ROW = 62;
  const barX = VIZ.left + 250;
  const maxW = 470;
  const xFor = (v: number) => barX + (maxW * (v - 100)) / 100; // axis 100–200
  const y0 = 720;
  return (
    <AbsoluteFill>
      <JasBadge k={ease(frame, at(id, 0.6), at(id, 1.0))} x={VIZ.left} y={1350} />
      <div style={{opacity: shot}}>
        <ScreenshotCard src="shared/assets/apims_portal_2026-10-09_2000.jpg" credit={lic['apims_portal_2026-10-09_2000.jpg'].credit} k={shot} x={VIZ.left + 10} y={y0} w={760} ratio={470 / 740} />
      </div>
      {frame >= at(id, TOP9_BARS_S - 0.1) ? (
        <>
          {TOP9.map((s, i) => {
            const k = ease(frame, at(id, TOP9_BARS_S + i * 0.08), at(id, TOP9_BARS_S + i * 0.08 + 0.5));
            const y = y0 + i * ROW;
            const top = i === 0;
            return (
              <div key={s.id}>
                <div style={{position: 'absolute', left: VIZ.left, top: y + 10, width: 240, fontFamily: MONO, fontSize: 24, color: top ? ACCENT : C.ink, whiteSpace: 'nowrap', overflow: 'hidden'}}>{s.name}</div>
                <div style={{position: 'absolute', left: barX, top: y, width: (xFor(s.api) - barX) * k, height: 46, background: top ? ACCENT : '#5A5A55'}} />
                <div style={{position: 'absolute', left: barX + (xFor(s.api) - barX) * k + 10, top: y + 8, fontFamily: MONO, fontSize: 26, color: top ? ACCENT : C.ink, opacity: k}}>{s.api}</div>
              </div>
            );
          })}
          <div style={{position: 'absolute', left: xFor(180) - 2, top: y0 - 30, height: TOP9.length * ROW + 30, borderLeft: `4px dashed ${C.ink}`}} />
          <div style={{position: 'absolute', left: xFor(180) - 30, top: y0 - 66}}>
            <Tag color={C.ink} size={22}>180</Tag>
          </div>
          <div style={{position: 'absolute', left: VIZ.left, top: y0 + TOP9.length * ROW + 20}}>
            <Tag size={18}>JAS · 9 Okt 2026, 8 malam · paksi mendatar bermula pada IPU 100</Tag>
          </div>
        </>
      ) : null}
    </AbsoluteFill>
  );
};

export const FLAGGED = STATIONS.filter((s) => s.above150_3d);
export const MAP26_START_S = 0.8;
export const MAP26_STEP_S = 0.06;
const COUNTER_S = MAP26_START_S + FLAGGED.length * MAP26_STEP_S;

/** L08: all stations grey, the 26 light up amber one by one; counter to 26. */
export const Map26: React.FC<VizProps> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const dots: Dot[] = STATIONS.map((s) => {
    const idx = FLAGGED.indexOf(s);
    if (idx < 0) return {s, color: '#5A5A55', r: 7, o: ease(frame, at(id, 0.2), at(id, 0.6))};
    const k = ease(frame, at(id, MAP26_START_S + idx * MAP26_STEP_S), at(id, MAP26_START_S + idx * MAP26_STEP_S + 0.3));
    return {s, color: k > 0.5 ? ACCENT : '#5A5A55', r: 7 + 3 * k, o: 1, ring: k > 0 && k < 1 ? k : undefined};
  });
  const shown = Math.round(FLAGGED.length * ease(frame, at(id, MAP26_START_S), at(id, COUNTER_S)));
  const lock = pop(frame, at(id, COUNTER_S), at(id, COUNTER_S) + 0.3 * fps);
  return (
    <AbsoluteFill>
      <PeninsulaMap dots={dots} o={ease(frame, at(id, 0.1), at(id, 0.4))} />
      <JasBadge k={ease(frame, at(id, 0.4), at(id, 0.8))} x={560} y={700} label="Data JAS, 7–9 Okt" />
      <div style={{position: 'absolute', left: 590, top: 1130, transform: `scale(${1 + 0.15 * (1 - lock) * (lock > 0 ? 1 : 0)})`, transformOrigin: '0 50%'}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 150, lineHeight: 1, color: ACCENT, letterSpacing: -4}}>{shown}</div>
        <Tag color={C.ink} size={20}>stesen · IPU &gt; 150</Tag>
        <Tag size={18}>setiap jam, 7–9 Okt</Tag>
      </div>
    </AbsoluteFill>
  );
};

const THREE: {name: string; text: string; dx: number; dy: number}[] = [
  {name: 'Tanjung Malim', text: 'TANJUNG MALIM', dx: -40, dy: -60},
  {name: 'Indera Mahkota Kuantan', text: 'KUANTAN', dx: 40, dy: -50},
  {name: 'Temerloh', text: 'TEMERLOH', dx: 30, dy: 70},
];
export const THREE_S = [0.8, 1.2, 1.6];

/** L09: only the three flagged stations in areas with schools still open stay lit. */
export const Three: React.FC<VizProps> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const dim = ease(frame, at(id, 0.2), at(id, 0.7));
  const three = THREE.map((t) => byName(t.name));
  const dots: Dot[] = STATIONS.map((s) => {
    const ti = three.indexOf(s);
    if (ti >= 0) {
      const k = pop(frame, at(id, THREE_S[ti]), at(id, THREE_S[ti]) + 0.3 * fps);
      const pulse = (((frame - at(id, THREE_S[ti])) / fps) % 1.2) / 1.2;
      return {s, color: ACCENT, r: 10 + 4 * Math.min(1, k), o: 1, ring: k > 0 ? pulse : undefined};
    }
    return {s, color: FLAGGED.includes(s) ? ACCENT : '#5A5A55', r: FLAGGED.includes(s) ? 9 : 7, o: 1 - 0.75 * dim};
  });
  const labels: Label[] = THREE.map((t, i) => ({s: three[i], text: t.text, dx: t.dx, dy: t.dy, o: ease(frame, at(id, THREE_S[i] + 0.1), at(id, THREE_S[i] + 0.4))}));
  return (
    <AbsoluteFill>
      <PeninsulaMap dots={dots} labels={labels} />
      <div style={{position: 'absolute', left: 600, top: 1360, opacity: ease(frame, at(id, 2.2), at(id, 2.7))}}>
        <Tag color={C.ink} size={20}>Sekolah masih dibuka</Tag>
        <Tag size={18}>setakat 9 Okt</Tag>
      </div>
    </AbsoluteFill>
  );
};

/** L10: who decides — KPM → JPN → PPD → your child's school. */
export const Who: React.FC<VizProps> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const steps = [
    {a: 'KPM', b: 'Tetapkan peraturan IPU'},
    {a: 'JPN', b: 'Jabatan Pendidikan Negeri'},
    {a: 'PPD', b: 'Pejabat Pendidikan Daerah'},
    {a: 'Sekolah', b: 'Makluman rasmi kepada ibu bapa'},
  ];
  return (
    <AbsoluteFill>
      {steps.map((s, i) => {
        const k = pop(frame, at(id, 0.6 + i * 0.5), at(id, 0.6 + i * 0.5) + 0.25 * fps);
        if (k <= 0) return null;
        const last = i === steps.length - 1;
        const y = VIZ.top - 40 + i * 140;
        return (
          <div key={s.a}>
            <div style={{position: 'absolute', left: VIZ.left, top: y, width: 760, height: 100, display: 'flex', alignItems: 'center', gap: 24, padding: '0 26px', boxSizing: 'border-box', background: last ? ACCENT : 'rgba(255,255,255,0.04)', border: `2px solid ${last ? ACCENT : '#3A3A37'}`, transform: `translateX(${(1 - k) * -60}px)`, opacity: Math.min(1, k * 2)}}>
              {s.a === 'KPM' ? <Img src={staticFile(KPM.src)} style={{height: 80, width: 80 * KPM.ratio, objectFit: 'contain'}} /> : <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 48, color: last ? C.bg : ACCENT, width: 200}}>{s.a}</div>}
              <div style={{fontFamily: MONO, fontSize: 21, color: last ? C.bg : C.ink, textTransform: 'uppercase'}}>{s.b}</div>
            </div>
            {!last ? <div style={{position: 'absolute', left: VIZ.left + 60, top: y + 104, fontFamily: SANS, fontSize: 34, color: C.mid, opacity: k}}>↓</div> : null}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
