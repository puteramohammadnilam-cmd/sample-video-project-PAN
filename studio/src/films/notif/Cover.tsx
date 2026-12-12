import React from 'react';
import {AbsoluteFill} from 'remotion';
import {HOOK, STORIES} from './data';
import {Pile} from './Cards';
import {Clock, HookWords, Wallpaper} from './LockScreen';

/** 0.5 s cover: the lock screen at 10:00 with the pile and the headline. Headline sits inside the central 3:4 crop (y 420 to 1500). */
export const NotifCover: React.FC = () => {
  const [h, m] = HOOK.clock.split(':').map(Number);
  return (
    <AbsoluteFill>
      <Wallpaper t={2} />
      <Clock date={HOOK.date} h={h} m={m} />
      <HookWords />
      <Pile stories={STORIES} top={944} row={60} pitch={68} />
    </AbsoluteFill>
  );
};
