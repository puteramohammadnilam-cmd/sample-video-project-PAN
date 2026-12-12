// One bundle for many stills or renders, then the bundle is deleted (each bundle copies ~3.3 GB of public; ENOSPC 7 Dis 2026). Run from studio/
// node bundle_once.mjs <entry> <outDir> <still|render> Comp:sec,sec ...   (render: Comp only, writes <outDir>/<Comp>.mp4)
import fs from 'node:fs';
import {bundle} from '@remotion/bundler';
import {renderMedia, renderStill, selectComposition} from '@remotion/renderer';
const [entry, out, mode, ...jobs] = process.argv.slice(2);
const serveUrl = await bundle({entryPoint: entry});
const inputProps = {noMusic: true};
const chromiumOptions = {gl: 'angle'};
try {
  for (const job of jobs) {
    const [id, secs] = job.split(':');
    const comp = await selectComposition({serveUrl, id, inputProps});
    if (mode === 'render') {
      await renderMedia({composition: comp, serveUrl, codec: 'h264', crf: Number(process.env.CRF ?? 18), outputLocation: `${out}/${id}.mp4`, inputProps, chromiumOptions, concurrency: Number(process.env.CONC ?? 3), timeoutInMilliseconds: 120000, ...(process.env.FRAMES ? {frameRange: process.env.FRAMES.split('-').map(Number)} : {})});
    } else {
      for (const s of secs.split(',')) {
        const frame = Math.min(comp.durationInFrames - 1, Math.round(Number(s) * comp.fps));
        await renderStill({composition: comp, serveUrl, frame, output: `${out}/${id}_${s}.jpg`, imageFormat: 'jpeg', inputProps, chromiumOptions, timeoutInMilliseconds: 120000});
      }
    }
    console.log(id, 'dur', comp.durationInFrames / comp.fps);
  }
} finally {
  fs.rmSync(serveUrl, {recursive: true, force: true});
}
