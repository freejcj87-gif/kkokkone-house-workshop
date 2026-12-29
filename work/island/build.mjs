// Bundle the island into one classic script the Python build can embed. Usage: node build.mjs [--dev]
import { build } from 'esbuild';
import { readFileSync } from 'node:fs';
const dev = process.argv.includes('--dev');
const three = JSON.parse(readFileSync(new URL('./node_modules/three/package.json', import.meta.url))).version;
await build({
  entryPoints: [new URL('./src/main.js', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1').replaceAll('%20', ' ')].map(decodeURIComponent),
  bundle: true, minify: !dev, format: 'iife', target: 'es2022', charset: 'utf8', legalComments: 'none', loader: { '.css': 'text' },
  banner: { js: `/* kkokko island. Includes three.js r${three.split('.')[1]} (c) 2010-2025 three.js authors, MIT License. */` },
  outfile: decodeURIComponent(new URL('../storyboard/island.bundle.js', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), logLevel: 'info'
});
