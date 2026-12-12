// Check frames of a film without a full render: one bundle, many stills (WebGL via ANGLE so @remotion/three scenes work).
// usage: node tools/stills.mjs <compositionId[,compositionId...]> <outDir> <seconds,seconds,...>
import fs from 'node:fs';
import {createRequire} from 'node:module';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'studio');
const require = createRequire(path.join(root, 'package.json'));
const {bundle} = require('@remotion/bundler');
const {selectComposition, renderStill} = require('@remotion/renderer');

const [ids, outDir, secs] = process.argv.slice(2);
if (!ids || !outDir || !secs) {
  console.error('usage: node tools/stills.mjs <compositionId[,compositionId...]> <outDir> <seconds,seconds,...>');
  process.exit(1);
}
const chromiumOptions = {gl: 'angle'};
const serveUrl = await bundle({entryPoint: path.join(root, process.env.ENTRY ?? 'src/index.ts'), publicDir: process.env.PUBLIC_DIR ?? path.join(root, 'public')}) // PUBLIC_DIR: slim hard-linked copy when the disk is near full;
try {
  // several comps share one bundle (bundling copies ~1 GB of public/)
  for (const id of ids.split(',')) {
    const composition = await selectComposition({serveUrl, id, chromiumOptions});
    for (const s of secs.split(',').map(Number)) {
      const frame = Math.min(composition.durationInFrames - 1, Math.round(s * composition.fps));
      const output = path.join(outDir, `${id}_${String(s).replace('.', '_')}.png`);
      await renderStill({serveUrl, composition, frame, output, chromiumOptions});
      console.log(output);
    }
  }
} finally {
  // the bundle copies all of public/ (~1 GB) into $TMPDIR; it piled up to 40 GB before this
  fs.rmSync(serveUrl, {recursive: true, force: true});
}
