// After a deploy the edge has nothing cached and the first visitor waits for every file: fetch them all once.
// node tools/warm.mjs [site]
import fs from 'node:fs';
import path from 'node:path';
const site = process.argv[2] ?? 'https://portfolio.gduck.workers.dev';
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const files = ['', ...walk('dist').map((f) => path.relative('dist', f).replaceAll('\\', '/'))];
let slow = 0;
await Promise.all(files.map(async (f) => {
  const t = performance.now(), r = await fetch(`${site}/${f}`, { headers: { 'Accept-Encoding': 'gzip, br' } });
  await r.arrayBuffer();
  const ms = performance.now() - t;
  if (!r.ok) console.log(`${r.status} ${f}`);
  if (ms > 1000) { slow++; console.log(`${Math.round(ms)} ms ${f}`); }
}));
console.log(`warmed ${files.length} files, ${slow} were slow`);
