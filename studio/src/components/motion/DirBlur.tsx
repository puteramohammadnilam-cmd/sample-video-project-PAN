import React, {useId} from 'react';

/**
 * Directional motion blur by velocity (SVG Gaussian with separate x/y radius). Unlike CameraMotionBlur it does
 * not re-render children, so audio inside (official clips) is never duplicated and render time stays flat.
 * x/y are blur radii in px; below 0.5 px it renders the children unfiltered. Position it with `style`.
 */
export const DirBlur: React.FC<{x?: number; y?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({x = 0, y = 0, children, style}) => {
  const id = `db${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const on = x > 0.5 || y > 0.5;
  return (
    <>
      {on ? (
        <svg width={0} height={0} style={{position: 'absolute'}} aria-hidden>
          <filter id={id} x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation={`${x.toFixed(1)} ${y.toFixed(1)}`} />
          </filter>
        </svg>
      ) : null}
      <div style={{...style, filter: on ? `url(#${id})` : style?.filter}}>{children}</div>
    </>
  );
};
