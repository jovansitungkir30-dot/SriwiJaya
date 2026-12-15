/** Checks the data of the 17 areas: every area has content, every source id resolves, every picture file exists.  node scripts/audit-content.mjs */
import { existsSync } from 'node:fs';
import { createServer } from 'vite';

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
const load = (p) => server.ssrLoadModule(p);
const { ADMIN } = await load('/src/data/atlas.ts');
const { AREAS } = await load('/src/data/area-content.ts');
const { LANDMARKS } = await load('/src/data/landmarks.ts');
const { SOURCES } = await load('/src/data/sources.ts');
const { AREA_PHOTOS, HERITAGE_PHOTOS } = await load('/src/data/media.ts');

const problems = [];
const ids = ADMIN.map((d) => d.id);
if (ids.length !== 17) problems.push(`expected 17 areas, found ${ids.length}`);
console.log('area'.padEnd(20), 'evid.', 'places', 'timeline', 'facts', 'photos');
for (const id of ids) {
  const a = AREAS[id];
  const l = LANDMARKS[id];
  if (!a) { problems.push(`${id}: no AREAS entry`); continue; }
  if (!l) { problems.push(`${id}: no LANDMARKS entry`); continue; }
  const cited = [...a.people.sources, ...a.timeline.flatMap((m) => m.sources), ...a.places.flatMap((p) => p.sources), ...a.life.flatMap((x) => x.sources), ...Object.values(l.facts).flat().flatMap((f) => f.sources)];
  for (const s of cited) if (!SOURCES[s]) problems.push(`${id}: unknown source ${s}`);
  const pics = AREA_PHOTOS[id] ?? [];
  for (const p of pics) if (!existsSync(`public/${p.file}`)) problems.push(`${id}: missing file ${p.file}`);
  console.log(id.padEnd(20), l.evidence.padEnd(8), String(a.places.length).padEnd(6), String(a.timeline.length).padEnd(8), String(Object.values(l.facts).flat().length).padEnd(5), pics.length);
}
for (const [k, p] of Object.entries(HERITAGE_PHOTOS)) if (!existsSync(`public/${p.file}`)) problems.push(`heritage ${k}: missing file ${p.file}`);
console.log(problems.length ? `\n${problems.length} problem(s):\n${problems.join('\n')}` : '\nNo problems found.');
await server.close();
process.exitCode = problems.length ? 1 : 0;
