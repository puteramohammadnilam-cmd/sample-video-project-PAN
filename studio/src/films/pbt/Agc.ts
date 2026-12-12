import React from 'react';
import {continueRender, delayRender, staticFile} from 'remotion';

/** The AGC page for s.15 (public/pbt/akta171_s15.png, supplied by the main thread). ratio null = not on disk, a labelled plate holds the slot. */
export const AGC_FILE = 'pbt/akta171_s15.png';

export const useAgc = (): {ratio: number | null} => {
  const [st, setSt] = React.useState<{ratio: number | null}>({ratio: null});
  const [h] = React.useState(() => delayRender('agc page probe'));
  React.useEffect(() => {
    const img = new Image();
    img.onload = () => {
      setSt({ratio: img.naturalWidth / img.naturalHeight});
      continueRender(h);
    };
    img.onerror = () => {
      setSt({ratio: null});
      continueRender(h);
    };
    img.src = staticFile(AGC_FILE);
  }, [h]);
  return st;
};
