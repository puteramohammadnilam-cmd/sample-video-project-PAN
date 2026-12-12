import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FPS, H, W} from './lib/theme';
import {HookA, HookB, HookC} from './films/hooklab/HookLab';

// HOOK LAB samples (6 Dis 2026): three 8 s openings on the recycled gaji tahunan story.
const D = 8 * FPS;
const Root: React.FC = () => (
  <>
    <Composition id="HookA" component={HookA} durationInFrames={D} fps={FPS} width={W} height={H} />
    <Composition id="HookB" component={HookB} durationInFrames={D} fps={FPS} width={W} height={H} />
    <Composition id="HookC" component={HookC} durationInFrames={D} fps={FPS} width={W} height={H} />
  </>
);
registerRoot(Root);
