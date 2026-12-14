/** How much of everything that can be completed in learning mode the visitor has finished. One source for the header and the achievements page. */
import { ARTIFACTS } from '../data/artifacts';
import { ADMIN, visitedDistricts } from '../data/atlas';
import { TOPICS } from '../data/arena';
import { MODULES } from '../data/modules';
import { STORIES } from '../data/stories';
import { topicStatus } from './arenaProgress';
import { passedModules, type ProgressState } from './progress';

export interface Meter {
  label: string;
  done: number;
  total: number;
}

export function learningMeters(state: ProgressState): Meter[] {
  const rooms = TOPICS.map((t) => ({ t, s: topicStatus(state, t) }));
  const sum = (pick: (x: (typeof rooms)[number]) => number) => rooms.reduce((n, r) => n + pick(r), 0);
  return [
    { label: 'Objek ditemukan di Arena 3D', done: sum((r) => r.s.found), total: sum((r) => r.t.exhibits.length) },
    { label: 'Permainan Arena 3D selesai', done: sum((r) => r.s.done.length), total: sum((r) => r.s.games.length) },
    { label: 'Modul lulus', done: passedModules(state).length, total: MODULES.length },
    { label: 'Wilayah dijelajahi', done: visitedDistricts(state).length, total: ADMIN.length },
    { label: 'Artefak dijelajahi', done: state.visited.artifact.length, total: ARTIFACTS.length },
    { label: 'Cerita selesai', done: state.visited.story.length, total: STORIES.length },
  ];
}

export function overall(meters: Meter[]) {
  const done = meters.reduce((n, m) => n + m.done, 0);
  const total = meters.reduce((n, m) => n + m.total, 0);
  return { done, total, percent: total ? Math.round((done / total) * 100) : 0 };
}
