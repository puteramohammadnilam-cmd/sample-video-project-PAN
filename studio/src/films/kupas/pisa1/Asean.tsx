import React from 'react';
import {C} from '../../../lib/theme';
import {MONO, SANS} from '../../../lib/fonts';
import {useBeat} from '../../../lib/timeline';
import {ACCENT, ease} from '../../../components/lab/hud';
import {Globe, camAt, projector} from '../../radar/globe';
import {ASIA, SEASIA, WORLD} from '../../radar/card';
import {LogoTile} from '../../radar/fx3d';
import {Stamp} from '../../radar/fxBold';

// L05: PISA 2025 maths, neighbours. Thailand 407 (+13; Khaosod English 18 Sep), Viet Nam 443 (first
// computer-based test, OECD excludes it from trends; Viet Nam News 14 Sep), Singapore 563 (2nd in the world; seasia.co 13 Sep).
// Map pins for place, a bar chart from zero for the comparison (3D columns foreshortened by perspective misread the values).
const CAP = [
  {key: 'sg', lat: 1.29, lon: 103.85, v: 563, value: '563', label: 'SINGAPURA', note: 'No. 2 dunia', icon: 'flag_singapore_pd.svg', at: 3.1},
  {key: 'vn', lat: 21.03, lon: 105.85, v: 443, value: '443*', label: 'VIETNAM', note: '', icon: 'flag_vietnam_pd.svg', at: 2.3},
  {key: 'th', lat: 13.75, lon: 100.5, v: 407, value: '407', label: 'THAILAND', note: 'naik 13', icon: 'flag_thailand_pd.svg', at: 1.4},
  {key: 'my', lat: 3.14, lon: 101.69, v: 397, value: '397', label: 'MALAYSIA', note: '', icon: 'flag_malaysia_pd.svg', at: 0.4, hot: true},
] as const;
export const ASEAN = {th: 1.4, stamp: 2.3} as const;
const BAR_X = 330;
const BAR_W = 520;

const CAM = [
  {t: 0, lat: 22.5, lon: 103.0, alt: 17000, tilt: 0, head: -3},
  {t: 8.5, lat: 22.6, lon: 103.2, alt: 16000, tilt: 0, head: 2},
];

export const Asean: React.FC<{id: string}> = ({id}) => {
  const {frame, fps, at} = useBeat();
  const t = (frame - at(id)) / fps;
  const pose = camAt(CAM, t);
  const proj = projector(pose);
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <Globe
        patches={[WORLD, {tex: 'asia.jpg', box: ASIA, maskA: 'asia_malaysia.png'}, {tex: 'seasia.jpg', box: SEASIA, maskA: 'seasia_malaysia.png'}]}
        pose={pose}
        hl={{'asia_malaysia.png': ease(t, 0.3, 0.8), 'seasia_malaysia.png': ease(t, 0.3, 0.8)}}
        dim={0.75}
        fillAlt={[3000, 9000]}
      />
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(5,5,5,0.95) 0px, rgba(5,5,5,0.88) 640px, rgba(5,5,5,0.15) 760px, rgba(5,5,5,0.2) 1060px, rgba(5,5,5,0.92) 1160px)'}} />
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {CAP.map((c) => {
          const p = proj(c.lat, c.lon);
          const k = ease(t, c.at, c.at + 0.4);
          const ring = ((t - c.at) * 0.8) % 1;
          if (k <= 0 || !p.visible) return null;
          return (
            <g key={c.key} opacity={k}>
              <circle cx={p.x} cy={p.y} r={14 + 60 * ring} fill="none" stroke={ACCENT} strokeWidth={3} opacity={1 - ring} />
              <circle cx={p.x} cy={p.y} r={12} fill={ACCENT} />
            </g>
          );
        })}
      </svg>
      {CAP.map((c) => {
        const p = proj(c.lat, c.lon);
        const k = ease(t, c.at, c.at + 0.4);
        return k > 0 && p.visible ? (
          <div key={c.key} style={{position: 'absolute', left: p.x + 22, top: p.y - 20, opacity: k, fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.ink, background: 'rgba(5,5,5,0.78)', padding: '2px 8px'}}>{c.label}</div>
        ) : null;
      })}
      <div style={{position: 'absolute', left: 72, right: 72, top: 1150, fontFamily: MONO}}>
        <div style={{fontSize: 19, letterSpacing: 2, color: C.mid, marginBottom: 14, opacity: ease(t, 0.2, 0.5)}}>MARKAH MATEMATIK PISA 2025</div>
        {CAP.map((c, i) => {
          const k = ease(t, c.at, c.at + 0.9);
          const hot = 'hot' in c && c.hot;
          return (
            <div key={c.key} style={{position: 'relative', height: 62, marginTop: i ? 10 : 0, opacity: Math.min(1, k * 3)}}>
              <div style={{position: 'absolute', left: 0, top: 6, display: 'flex', alignItems: 'center', gap: 12}}>
                <LogoTile src={c.icon} size={48} />
                <div style={{fontSize: 22, fontWeight: 700, color: hot ? ACCENT : C.ink, width: 180}}>{c.label}</div>
              </div>
              <div style={{position: 'absolute', left: BAR_X - 72, top: 10, height: 42, width: (BAR_W * c.v * k) / 600, background: hot ? ACCENT : C.ink, opacity: hot ? 1 : 0.85}} />
              <div style={{position: 'absolute', left: BAR_X - 72 + (BAR_W * c.v * k) / 600 + 14, top: 6, fontFamily: SANS, fontWeight: 800, fontSize: 40, color: hot ? ACCENT : C.ink, whiteSpace: 'nowrap'}}>
                {c.value}
                {c.note ? <span style={{fontFamily: MONO, fontWeight: 400, fontSize: 18, color: C.mid, marginLeft: 10}}>{c.note}</span> : null}
              </div>
            </div>
          );
        })}
        <div style={{fontSize: 16, lineHeight: 1.4, color: C.mid, marginTop: 14, opacity: ease(t, 3.6, 4.0)}}>*VIETNAM: KALI PERTAMA DIUJI ATAS KOMPUTER, OECD TIDAK BANDINGKAN DENGAN TAHUN LEPAS. SKALA BAR BERMULA DARI 0.</div>
      </div>
      <div style={{position: 'absolute', left: 955, top: 1150 + 34 + 2 * 72 - 18}}>
        <Stamp text="ATASI KITA" k={ease(t, ASEAN.stamp, ASEAN.stamp + 0.25)} size={24} rot={-7} />
      </div>
    </div>
  );
};
