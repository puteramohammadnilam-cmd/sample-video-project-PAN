import React from 'react';
import {C, W} from '../lib/theme';
import {MONO} from '../lib/fonts';

type Props = {
  pxPerUm: number; // camera zoom: screen pixels per micrometre
  cy: number; // screen y of the particle centre
  spin: number; // radians, slow rotation of the wire sphere
  hairUm: number; // hair diameter in micrometres
  particleUm: number;
  labels: number; // 0..1
  swarm: number; // 0..1, extra particles appearing around the first one
  accent: string;
  hairLabel: string;
  particleLabel: string;
};

const HAIR_OFFSET_UM = 46; // hair axis distance from the particle
const HAIR_ANGLE = -0.42; // radians

/** Wire sphere (PM2.5) next to a wireframe hair strand, drawn at true relative scale. */
export const Microscope: React.FC<Props> = ({pxPerUm, cy, spin, hairUm, particleUm, labels, swarm, accent, hairLabel, particleLabel}) => {
  const cx = W / 2;
  const pr = (particleUm / 2) * pxPerUm;
  const hr = (hairUm / 2) * pxPerUm;
  // hair axis: a line at HAIR_ANGLE passing HAIR_OFFSET_UM above-right of the particle
  const nx = Math.sin(HAIR_ANGLE);
  const ny = -Math.cos(HAIR_ANGLE);
  const ax = cx + nx * HAIR_OFFSET_UM * pxPerUm * -1;
  const ay = cy + ny * HAIR_OFFSET_UM * pxPerUm;
  const dx = Math.cos(HAIR_ANGLE);
  const dy = Math.sin(HAIR_ANGLE);
  const len = 6000;
  const ringStep = Math.max(hr * 0.9, 18);
  const rings = Math.min(140, Math.ceil((2 * len) / ringStep));
  const hairO = Math.max(0, Math.min(1, (70 - pxPerUm) / 35));
  const hairVisible = hairO > 0;

  // scale bar picks a round length that is 120..320 px on screen
  const bars = [0.5, 1, 2, 5, 10, 20, 50, 100];
  const barUm = bars.find((b) => b * pxPerUm >= 120) ?? 100;
  const barPx = barUm * pxPerUm;

  const swarmPts = Array.from({length: 46}, (_, i) => {
    const a = i * 2.39996;
    const d = 14 + Math.sqrt(i + 1) * 9; // micrometres
    return {x: cx + Math.cos(a + spin * 0.2) * d * pxPerUm, y: cy + Math.sin(a + spin * 0.2) * d * pxPerUm * 0.9, s: 0.6 + ((i * 37) % 10) / 10};
  });

  const meridians = [0, 1, 2, 3, 4, 5].map((i) => Math.abs(Math.cos(spin + (i * Math.PI) / 6)));

  return (
    <svg width={W} height={1920} style={{position: 'absolute', inset: 0}}>
      {hairVisible ? (
        <g stroke={C.mid} fill="none" opacity={hairO}>
          <path d={`M${ax - dx * len + nx * hr},${ay - dy * len + ny * hr}L${ax + dx * len + nx * hr},${ay + dy * len + ny * hr}`} strokeWidth={1.4} />
          <path d={`M${ax - dx * len - nx * hr},${ay - dy * len - ny * hr}L${ax + dx * len - nx * hr},${ay + dy * len - ny * hr}`} strokeWidth={1.4} />
          {Array.from({length: rings}, (_, i) => {
            const t = -len + i * ringStep + ((spin * 40) % ringStep);
            const px = ax + dx * t;
            const py = ay + dy * t;
            return <ellipse key={i} cx={px} cy={py} rx={hr * 0.28} ry={hr} transform={`rotate(${(HAIR_ANGLE * 180) / Math.PI} ${px} ${py})`} strokeWidth={0.8} opacity={0.45} />;
          })}
        </g>
      ) : null}
      {swarm > 0
        ? swarmPts.map((p, i) => {
            const o = Math.max(0, Math.min(1, swarm * 46 - i));
            return <circle key={i} cx={p.x} cy={p.y} r={pr * p.s} fill="none" stroke={accent} strokeWidth={1.2} opacity={o * 0.8} />;
          })
        : null}
      <g fill="none" stroke={accent}>
        <circle cx={cx} cy={cy} r={pr} strokeWidth={1.6} />
        {pr > 30
          ? meridians.map((m, i) => <ellipse key={i} cx={cx} cy={cy} rx={pr * m} ry={pr} strokeWidth={0.8} opacity={0.6} />)
          : null}
        {pr > 30 ? [-0.6, -0.3, 0, 0.3, 0.6].map((k) => <ellipse key={k} cx={cx} cy={cy + pr * k} rx={pr * Math.sqrt(1 - k * k)} ry={pr * 0.18 * Math.sqrt(1 - k * k)} strokeWidth={0.8} opacity={0.45} />) : null}
      </g>
      <g opacity={labels} fontFamily={MONO} fill={C.ink}>
        <line x1={cx + pr + 10} y1={cy} x2={cx + pr + 70} y2={cy} stroke={C.mid} strokeWidth={1} />
        <text x={cx + pr + 80} y={cy + 7} fontSize={22}>{particleLabel}</text>
        {hairVisible && hr > 60 ? (
          <text x={ax + dx * -150} y={ay + dy * -150} fontSize={24} fill={C.ink} opacity={hairO} textAnchor="middle" transform={`rotate(${(HAIR_ANGLE * 180) / Math.PI} ${ax + dx * -150} ${ay + dy * -150})`}>
            {hairLabel}
          </text>
        ) : null}
        <line x1={W / 2 - barPx / 2} y1={1300} x2={W / 2 + barPx / 2} y2={1300} stroke={C.ink} strokeWidth={2} />
        <line x1={W / 2 - barPx / 2} y1={1292} x2={W / 2 - barPx / 2} y2={1308} stroke={C.ink} strokeWidth={2} />
        <line x1={W / 2 + barPx / 2} y1={1292} x2={W / 2 + barPx / 2} y2={1308} stroke={C.ink} strokeWidth={2} />
        <text x={W / 2} y={1340} fontSize={20} textAnchor="middle" fill={C.mid}>{`${barUm} µm`}</text>
      </g>
    </svg>
  );
};
