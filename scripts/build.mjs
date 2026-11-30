import { cp, mkdir, rm } from 'node:fs/promises';
import { build } from 'esbuild';

await rm('dist', { recursive: true, force: true });
await mkdir('dist/manchita', { recursive: true });
await cp('web', 'dist', { recursive: true });
await cp('manchita/index.html', 'dist/manchita/index.html');
await build({
  entryPoints: ['manchita/scene.js'],
  bundle: true,
  format: 'iife',
  minify: true,
  outfile: 'dist/manchita/scene.bundle.js'
});
