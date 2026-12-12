import React from 'react';
import {SANS} from '../../../lib/fonts';
import {ARRIVE, LEAVE, prog} from '../../../lib/motion';
import {CamKey, CamPose, camGround, screenMetres} from '../globe';
import {AMBER, MONO} from '../ui';
import type {Mission, Proj, Relief} from '../Radar';

// MISSION BRIEFING (Story.mission, Nov 2026): a satellite-briefing layer on a RADAR dive, PAKSI's own design (no game UI,
// fonts or words). It rides the dive and the hold after it, no added seconds:
// - readouts (the hud window): a compact mono panel bottom-left, above the text block, with live values from the camera pose:
//   camera height above sea level, a true map scale bar with a round distance, and the centre coordinates counting in to the
//   target; plus a faint crosshair on the target itself;
// - title card (at `land`): an amber rule draws across, the place name types in big, one mono data line (ground height when the
//   story has relief, coordinates, local time) types in where the panel was; it holds, then leaves;
// - lock-on (at `land`, tone 'full'): brackets snap tight over the target in two steps.
// tone 'calm' (deaths, disasters, victims): readouts and title card only, no crosshair, no lock-on.
// Layout: everything lines up on TEXT_X with the text block and the date stamp. The panel's bottom sits GAP above the text
// block; the title card sits right above the panel, so the two never overlap while they hand off. Labels are plain Malay.

const PAPER = '#F2F0E8';
const LABEL = '#BDBCB6'; // KUPAS intel grey, as in Dossier
const DATA = '#D9D8D2';
const HALO = 'rgba(5,5,5,0.85)';
const EDGE = '#3A3A37';

const X = 112; // TEXT_X
const GAP = 26; // panel bottom to text block top
const ROW_H = 34;
const PAD_Y = 10;
const PANEL_H = 3 * ROW_H + 2 * PAD_Y;
const LABEL_W = 176;
const NAME_W = 830; // the text block's width: clear of TikTok's right rail (x > 960)
const NAME_MAX = 72;
const NAME_MIN = 44;
const DATA_PX = 24;
const DATA_LS = 0.5;
const DATA_SEP = '  ·  ';
const RULE_GAP = 12; // rule to name, name to data line
const DIST_W = 128; // scale distance label, left of the bar

// Readouts: values are averaged over ±2 frames so nothing jitters; the bar is a true scale at the target.
const TAPS = [-2, -1, 0, 1, 2];
const STEPS_KM = [5000, 2000, 1000, 500, 200, 100, 50, 20, 10, 5, 2, 1, 0.5, 0.2, 0.1, 0.05, 0.02, 0.01];
const BAR_MAX = 260; // px; 1-2-5 steps need max/min ≥ 2.5, so one round distance always fits in 104-260 px
const BAR_BLEND = 0.82; // past this share of BAR_MAX the bar glides to the next distance and its label rolls over
const HUD_IN = 0.4;
const HUD_OUT = 0.3;
const LAND_HUD_S = 0.6; // default readout window ends this long after `land`

// Title card and lock-on, seconds after `land`.
const RULE_S = 0.45;
const NAME_AT = 0.15;
const NAME_CPS = 40;
const DATA_CPS = 110;
const DATA_STEP = 0.15;
const TITLE_OUT = 2.0; // starts leaving: on screen land → land + 2.3 s
const TITLE_OUT_S = 0.3;
const LOCK_SIZES = [180, 120, 92];
const SNAPS = [0.22, 0.44];
const SNAP_S = 0.09;
const LOCK_OUT = 1.5; // released before the story's next beat over the target
const LOCK_OUT_S = 0.3;

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const smooth = (x: number) => {
  const k = clamp(x, 0, 1);
  return k * k * (3 - 2 * k);
};
const thousands = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const kmText = (km: number) => (km >= 100 ? `${thousands(Math.round(km))} KM` : `${km.toFixed(1)} KM`);
const distText = (km: number) => (km >= 1 ? `${thousands(km)} KM` : `${Math.round(km * 1000)} M`);
/** 6.0657° U, 116.5655° T (U/S utara/selatan, T/B timur/barat). */
export const llText = (lat: number, lon: number) => `${Math.abs(lat).toFixed(4)}° ${lat >= 0 ? 'U' : 'S'}, ${Math.abs(lon).toFixed(4)}° ${lon >= 0 ? 'T' : 'B'}`;

/** Readout window: Mission.hud, else from the key the dive into `land` starts at to land + 0.6 s. */
export const missionHud = (m: Mission, cam: CamKey[]): [number, number] => {
  if (m.hud) return m.hud;
  let i = cam.reduce((j, k, n) => (k.t < m.land - 1e-6 ? n : j), -1);
  while (i > 0 && cam[i - 1].alt > cam[i].alt * 1.05) i--; // a dive split over several keys starts at its first
  return [i >= 0 ? cam[i].t : 0, m.land + LAND_HUD_S];
};

/** SFX from the spec: type on the title, scan on the lock, ping when it closes (tone 'full'). */
export const missionCues = (m: Mission) => [
  {at: m.land + NAME_AT, sfx: 'type', vol: 0.3},
  ...(m.tone === 'full' ? [{at: m.land, sfx: 'scan', vol: 0.22}, {at: m.land + SNAPS[1], sfx: 'ping', vol: 0.3}] : []),
];

/** Spec errors (the engine throws them like its other rules). */
export const missionRule = (m: Mission, dur: number, cam: CamKey[]): string[] => {
  const [a, b] = missionHud(m, cam);
  const [lat, lon] = m.target;
  return [
    ...(m.land <= 0 || m.land + TITLE_OUT + TITLE_OUT_S > dur ? [`land ${m.land} s leaves no room for the title card (needs ${(TITLE_OUT + TITLE_OUT_S).toFixed(1)} s before the end at ${dur} s)`] : []),
    ...(!(b > a) ? [`hud window ${a}–${b} s is empty`] : []),
    ...(Math.abs(lat) > 90 || Math.abs(lon) > 180 ? [`target ${lat}, ${lon} is not a lat, lon`] : []),
    ...(!m.place.trim() ? ['place is empty'] : []),
  ];
};

/** Inter Tight 800 caps at 1 px (rough advances), for fitting the name into NAME_W. */
const emOf = (s: string) => s.split('').reduce((w, ch) => w + (/[\s·.,'’-]/.test(ch) ? 0.3 : /[IJ1]/.test(ch) ? 0.36 : /[MW]/.test(ch) ? 0.92 : 0.7), 0);
const fitPx = (s: string) => Math.floor(NAME_W / (emOf(s) - s.length * 0.012));
const nameSize = (s: string) => clamp(fitPx(s), NAME_MIN, NAME_MAX);
/** Mono items packed greedily into lines of NAME_W (JetBrains Mono advances 0.6 em). */
const packLines = (items: string[]) => {
  const fits = (s: string) => s.length * (DATA_PX * 0.6 + DATA_LS) <= NAME_W;
  return items.reduce<string[][]>((lines, it) => {
    const last = lines[lines.length - 1];
    return last && fits([...last, it].join(DATA_SEP)) ? [...lines.slice(0, -1), [...last, it]] : [...lines, [it]];
  }, []);
};

const scaleOf = (mpp: number) => {
  const px = (km: number) => (km * 1000) / mpp;
  const found = STEPS_KM.findIndex((d) => px(d) <= BAR_MAX);
  const i = found < 0 ? STEPS_KM.length - 1 : found;
  const cur = STEPS_KM[i];
  const next = STEPS_KM[i + 1] ?? cur;
  const k = next === cur ? 0 : smooth((px(cur) / BAR_MAX - BAR_BLEND) / (1 - BAR_BLEND));
  return {len: px(cur) * (1 - k) + px(next) * k, cur, next, k};
};

type TopProps = {t: number; m: Mission; hud: [number, number]; poseAt: (t: number) => CamPose; fps: number; relief?: Relief; textTop: number; hide: number};

const Row: React.FC<{label: string; children: React.ReactNode}> = ({label, children}) => (
  <div style={{height: ROW_H, display: 'flex', alignItems: 'center'}}>
    <div style={{width: LABEL_W, fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: LABEL}}>{label}</div>
    {children}
  </div>
);

/** Live readouts: KETINGGIAN (camera above sea level), SKALA (true bar), LOKASI (centre, counting in to the target). */
const Readouts: React.FC<TopProps> = ({t, m, hud, poseAt, fps, textTop, hide}) => {
  const k = prog(t, hud[0], hud[0] + HUD_IN, ARRIVE) * (1 - prog(t, hud[1] - HUD_OUT, hud[1], LEAVE)) * (1 - hide);
  if (k <= 0.001) return null;
  const avg = (f: (tt: number) => number) => TAPS.reduce((sum, d) => sum + f(t + d / fps), 0) / TAPS.length;
  const height = avg((tt) => camGround(poseAt(tt)).km);
  const sc = scaleOf(avg((tt) => screenMetres(poseAt(tt).alt)));
  // the centre point, shifted so it reads the target exactly when the dive lands
  const pose = poseAt(t);
  const end = poseAt(m.land);
  const w = prog(t, hud[0], m.land);
  const lat = pose.lat + (m.target[0] - end.lat) * w;
  const lon = pose.lon + (m.target[1] - end.lon) * w;
  const value: React.CSSProperties = {fontFamily: MONO, fontSize: 28, color: PAPER, fontVariantNumeric: 'tabular-nums', whiteSpace: 'pre'};
  const dist = (text: string, o: number, dy: number) => (
    <div style={{position: 'absolute', left: 0, top: 0, lineHeight: `${ROW_H}px`, opacity: o, transform: `translateY(${dy}px)`}}>{text}</div>
  );
  return (
    <div style={{position: 'absolute', left: X, top: textTop - GAP - PANEL_H, height: PANEL_H, boxSizing: 'border-box', padding: `${PAD_Y}px 20px`, background: HALO, border: `2px solid ${EDGE}`, opacity: k, transform: `translateY(${(1 - k) * 12}px)`}}>
      <Row label="KETINGGIAN">
        <div style={{...value, fontWeight: 700}}>{kmText(height)}</div>
      </Row>
      <Row label="SKALA">
        <div style={{...value, position: 'relative', width: DIST_W, height: ROW_H, overflow: 'hidden', maskImage: 'linear-gradient(transparent, black 22%, black 78%, transparent)'}}>
          {dist(distText(sc.cur), (1 - sc.k) ** 2, -sc.k * 18)}
          {sc.k > 0 ? dist(distText(sc.next), sc.k ** 2, (1 - sc.k) * 18) : null}
        </div>
        <div style={{position: 'relative', width: BAR_MAX, height: 20}}>
          <div style={{position: 'absolute', left: 0, top: 7, width: sc.len, height: 6, background: AMBER}} />
          <div style={{position: 'absolute', left: 0, top: 0, width: 2, height: 20, background: PAPER}} />
          <div style={{position: 'absolute', left: sc.len - 2, top: 0, width: 2, height: 20, background: PAPER}} />
        </div>
      </Row>
      <Row label="LOKASI">
        <div style={value}>{m.area ?? llText(lat, lon)}</div>
      </Row>
    </div>
  );
};

/** Soft dark backing so the title reads over bright terrain (edges fade, no box). */
const SHADE: React.CSSProperties = {
  position: 'absolute',
  left: -28,
  width: NAME_W + 150,
  background: 'linear-gradient(90deg, rgba(5,5,5,0.82) 0%, rgba(5,5,5,0.62) 62%, rgba(5,5,5,0) 100%)',
  maskImage: 'linear-gradient(180deg, transparent, black 14px, black calc(100% - 14px), transparent)',
};

/** Landing title card: rule, place name, data line (where the readouts were), then it leaves. */
const TitleCard: React.FC<TopProps> = ({t, m, hud, relief, textTop, hide}) => {
  const u = t - m.land;
  const out = 1 - prog(u, TITLE_OUT, TITLE_OUT + TITLE_OUT_S, LEAVE);
  const k = (u >= 0 ? 1 : 0) * out * (1 - hide);
  if (k <= 0.001) return null;
  // a long place + region would overflow even at NAME_MIN ("KAWASAN PERINDUSTRIAN · SHAH ALAM, SELANGOR"): the region moves to the data line
  const split = fitPx(`${m.place} · ${m.region}`) < NAME_MIN;
  const name = split ? m.place : `${m.place} · ${m.region}`;
  const size = nameSize(name);
  const nameN = Math.floor(clamp((u - NAME_AT) * NAME_CPS, 0, name.length));
  const groundM = relief ? relief.ground(m.target[0], m.target[1]) * 1000 : 0;
  const items = m.plain ? (split ? [m.region] : []) : [...(split ? [m.region] : []), ...(groundM >= 0.5 ? [`~${thousands(Math.round(groundM / 10) * 10)} M DARI ARAS LAUT`] : []), ...(m.area ? [] : [llText(m.target[0], m.target[1])]), m.time]; // area set (crime stories): no coordinates that could read as the scene
  const lines = packLines(items);
  const dataAt = Math.max(NAME_AT + name.length / NAME_CPS, hud[1] - m.land); // waits until the readouts have gone
  const panelTop = textTop - GAP - PANEL_H;
  const top = panelTop - (3 + RULE_GAP + size + RULE_GAP);
  const rule = prog(u, 0, RULE_S, ARRIVE);
  const typing = nameN < name.length && nameN > 0;
  const placeN = Math.min(nameN, m.place.length);
  return (
    <div style={{position: 'absolute', left: X, top, opacity: k, transform: `translateY(${(1 - out) * 14}px)`}}>
      <div style={{...SHADE, top: -16, height: 3 + RULE_GAP + size + 28, opacity: rule}} />
      <div style={{...SHADE, top: 3 + RULE_GAP + size, height: RULE_GAP + lines.length * 32 + 24, opacity: prog(u, dataAt - 0.1, dataAt + 0.15)}} />
      <div style={{position: 'relative', width: NAME_W * rule, height: 3, background: AMBER}} />
      <div style={{position: 'relative', marginTop: RULE_GAP, height: size, fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1, letterSpacing: -1, color: PAPER, whiteSpace: 'pre'}}>
        {m.place.slice(0, placeN)}
        {nameN > m.place.length ? <span style={{color: AMBER}}>{name.slice(m.place.length, m.place.length + 3).slice(0, nameN - m.place.length)}</span> : null}
        {nameN > m.place.length + 3 ? <span style={{fontWeight: 600, color: '#C9C7C0'}}>{name.slice(m.place.length + 3, nameN)}</span> : null}
        {typing ? <span style={{display: 'inline-block', width: size * 0.36, height: size * 0.82, marginLeft: 6, background: AMBER, verticalAlign: -size * 0.04}} /> : null}
      </div>
      <div style={{position: 'relative', marginTop: RULE_GAP}}>
        {lines.map((line, i) => {
          const text = line.join(DATA_SEP);
          const n = Math.floor(clamp((u - dataAt - i * DATA_STEP) * DATA_CPS, 0, text.length));
          return (
            <div key={i} style={{height: 32, fontFamily: MONO, fontSize: DATA_PX, letterSpacing: DATA_LS, lineHeight: '32px', color: DATA, whiteSpace: 'pre', fontVariantNumeric: 'tabular-nums'}}>
              {text
                .slice(0, n)
                .split(DATA_SEP)
                .map((part, j) => (
                  <React.Fragment key={j}>
                    {j > 0 ? <span style={{color: AMBER}}>{DATA_SEP}</span> : null}
                    {part}
                  </React.Fragment>
                ))}
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** Screen layer: readouts and title card (sharp, above the scrim, under the photo/card). */
export const MissionTop: React.FC<TopProps> = (p) => (
  <>
    <Readouts {...p} />
    <TitleCard {...p} />
  </>
);

const halo = (d: string, w: number, color: string, o = 1) => (
  <>
    <path d={d} fill="none" stroke="rgba(5,5,5,0.7)" strokeWidth={w + 4} opacity={o} strokeLinecap="square" />
    <path d={d} fill="none" stroke={color} strokeWidth={w} opacity={o} strokeLinecap="square" />
  </>
);

/** Map-attached marks (tone 'full'): the faint crosshair on the target during the dive, then the lock-on brackets. Drawn
 * sharp (no speed blur) at the ground-aware projection of the target. */
export const MissionMap: React.FC<{t: number; m: Mission; hud: [number, number]; proj: Proj; hide: number}> = ({t, m, hud, proj, hide}) => {
  if (m.tone !== 'full' || hide >= 1) return null;
  const p = proj(m.target[0], m.target[1]);
  if (!p.visible) return null;
  const cross = prog(t, hud[0], hud[0] + HUD_IN, ARRIVE) * (1 - prog(t, m.land - 0.2, m.land + 0.1, LEAVE));
  const u = t - m.land;
  const lock = prog(u, 0, 0.12, ARRIVE) * (1 - prog(u, LOCK_OUT, LOCK_OUT + LOCK_OUT_S, LEAVE));
  const s = LOCK_SIZES.slice(1).reduce((size, to, i) => size + (to - LOCK_SIZES[i]) * prog(u, SNAPS[i], SNAPS[i] + SNAP_S, ARRIVE), LOCK_SIZES[0]);
  const h = s / 2;
  const arm = Math.max(18, s * 0.24);
  const brackets = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy]) => `M${p.x + sx * h} ${p.y + sy * (h - arm)}L${p.x + sx * h} ${p.y + sy * h}L${p.x + sx * (h - arm)} ${p.y + sy * h}`).join('');
  const ticks = [[0, -1], [1, 0], [0, 1], [-1, 0]].map(([dx, dy]) => `M${p.x + dx * 14} ${p.y + dy * 14}L${p.x + dx * 48} ${p.y + dy * 48}`).join('');
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: 1 - hide}}>
      {cross > 0 ? halo(ticks, 2, PAPER, 0.55 * cross) : null}
      {lock > 0 && u >= 0 ? halo(brackets, 5, AMBER, lock) : null}
    </svg>
  );
};
