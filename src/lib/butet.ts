/**
 * Butet answers from the material already on the site: area summaries, landmarks, local terms, instruments and stories.
 * It is a search, not a language model, so it only says what those pages say and admits when it finds nothing.
 */
import { AREAS } from '../data/area-content';
import { ADMIN, fullName } from '../data/atlas';
import { GLOSSARY } from '../data/glossary';
import { INSTRUMENTS } from '../data/instruments';
import { LANDMARKS } from '../data/landmarks';
import { STORIES } from '../data/stories';

export interface Reply {
  text: string;
  links: { label: string; to: string; params?: Record<string, string> }[];
}

interface Doc {
  title: string;
  /** Extra words that should also find this entry. */
  keys: string;
  text: string;
  link: Reply['links'][number];
}

const plain = (s: string) => s.toLocaleLowerCase('id').normalize('NFD').replace(/[̀-ͯ]/g, '');
const STOP = new Set(['apa', 'itu', 'yang', 'di', 'dan', 'ke', 'dari', 'untuk', 'tentang', 'siapa', 'bagaimana', 'gimana', 'kenapa', 'mengapa', 'ceritakan', 'jelaskan', 'tolong', 'dong', 'ada', 'adalah', 'khas', 'sih', 'kah', 'saya', 'aku', 'mau', 'tau', 'tahu', 'cara', 'butet', 'kabupaten', 'kota', 'dimainkan', 'arti', 'maksud']);
const words = (s: string) => plain(s).split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !STOP.has(w));

const first = (s: string) => (s.match(/^.*?[.!?](\s|$)/)?.[0] ?? s).trim();

const DOCS: Doc[] = [
  ...ADMIN.map((d): Doc => {
    const a = AREAS[d.id];
    const l = LANDMARKS[d.id];
    const terms = (GLOSSARY[d.id] ?? []).map((t) => t.term).join(' ');
    return {
      title: fullName(d),
      keys: `${l.name} ${l.category} ${terms}`,
      text: `${a.identity} Penanda yang dipilih untuk wilayah ini: ${l.name}. ${first(l.preview)}`,
      link: { label: `Buka ${d.name}`, to: '/wilayah', params: { id: d.id } },
    };
  }),
  ...INSTRUMENTS.map((i): Doc => ({
    title: i.name,
    keys: `${i.community} ${i.family} alat musik`,
    text: `${i.name} dari komunitas ${i.community}. ${i.how} ${first(i.context)}`,
    link: { label: `Mainkan ${i.name}`, to: '/alat-musik', params: { id: i.id } },
  })),
  ...STORIES.map((s): Doc => ({
    title: s.title,
    keys: `${s.kicker} cerita`,
    text: `${s.title}. ${s.intro}`,
    link: { label: 'Baca ceritanya', to: '/cultures', params: { story: s.id } },
  })),
  ...ADMIN.flatMap((d) =>
    (GLOSSARY[d.id] ?? []).map((t): Doc => ({
      title: t.term,
      keys: '',
      text: `${t.term}: ${t.meaning} Istilah ini muncul di materi ${d.name}.`,
      link: { label: `Lihat ${d.name}`, to: '/wilayah', params: { id: d.id } },
    })),
  ),
];

const INDEX = DOCS.map((d) => ({ d, title: words(d.title), keys: words(d.keys), all: plain(`${d.title} ${d.keys} ${d.text}`) }));

const score = (q: string[], x: (typeof INDEX)[number]) => {
  let s = 0;
  for (const w of q) {
    if (x.title.includes(w)) s += 10;
    else if (x.title.some((t) => t.startsWith(w) || w.startsWith(t))) s += 6;
    else if (x.keys.some((t) => t === w)) s += 5;
    else if (x.keys.some((t) => t.startsWith(w))) s += 3;
    else if (x.all.includes(w)) s += 1;
  }
  return s;
};

export const SUGGESTIONS = ['Apa itu ulos?', 'Ceritakan legenda Danau Toba', 'Apa yang khas dari Karo?', 'Bagaimana Gordang Sambilan dimainkan?'];

export const GREETING = 'Horas! Aku Butet. Tanya apa saja tentang wilayah, istilah lokal, alat musik, atau cerita di situs ini.';

export function ask(question: string): Reply {
  const q = words(question);
  if (!q.length) return { text: 'Coba tulis nama wilayah, alat musik, atau istilah yang ingin kamu ketahui.', links: [] };
  const ranked = INDEX.map((x) => ({ x, s: score(q, x) })).filter((r) => r.s >= 6).sort((a, b) => b.s - a.s);
  if (!ranked.length) {
    return { text: 'Maaf, aku belum menemukan itu di materi situs ini. Coba nama kabupaten atau kota, atau salah satu alat musik.', links: [{ label: 'Lihat semua wilayah', to: '/wilayah' }] };
  }
  const best = ranked[0];
  const more = ranked.slice(1).filter((r) => r.s >= best.s * 0.6 && r.x.d.title !== best.x.d.title).slice(0, 2);
  return { text: best.x.d.text, links: [best.x.d.link, ...more.map((r) => ({ ...r.x.d.link, label: `${r.x.d.title}: ${r.x.d.link.label.toLowerCase()}` }))] };
}
