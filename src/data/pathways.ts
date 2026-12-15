/**
 * Ways to move through the atlas. A pathway shows where THIS ATLAS has material. It never means that a
 * culture stops at an administrative boundary or exists only in the areas listed.
 */
import { ADMIN, CONTENT_LINKS } from './atlas';
import { LANDMARKS, type LandmarkCategory } from './landmarks';
import { regionById, type TopicKey } from './regions';
import type { Section } from './landmarks';

export const ZONES: { id: string; name: string; areas: string[] }[] = [
  { id: 'pesisir', name: 'Pesisir timur, rawa, dan Palembang', areas: ['kota-palembang', 'banyuasin', 'oki', 'ogan-ilir', 'musi-banyuasin'] },
  { id: 'tengah', name: 'Lembah Ogan, Komering, dan Lematang', areas: ['oku', 'oku-timur', 'muara-enim', 'pali', 'kota-prabumulih'] },
  { id: 'barat', name: 'Bukit Barisan, Besemah, dan Ranau', areas: ['lahat', 'kota-pagar-alam', 'empat-lawang', 'oku-selatan'] },
  { id: 'utara', name: 'Musi Rawas dan jalur utara', areas: ['musi-rawas', 'muratara', 'kota-lubuklinggau'] },
];

export const zoneOf = (id: string) => ZONES.find((z) => z.areas.includes(id))!;

const hasMaterial = (id: string, own: Section[], topics: TopicKey[]) =>
  own.some((k) => LANDMARKS[id].facts[k]?.length) || (CONTENT_LINKS[id] ?? []).some((c) => topics.some((k) => regionById(c)?.topics[k]?.length));

const inCategory = (...list: LandmarkCategory[]) => (id: string) => list.includes(LANDMARKS[id].category);

const theme = (id: string, name: string, about: string, test: (area: string) => boolean) => ({ id, name, about, areas: ADMIN.map((d) => d.id).filter(test) });

export const THEMES = [
  theme('arsitektur', 'Bangunan dan arsitektur', 'Rumah adat, rumah ibadah, istana, dan bangunan bersejarah yang dipilih sebagai landmark.', inCategory('Arsitektur adat', 'Bangunan bersejarah', 'Tempat ibadah')),
  theme('situs', 'Situs dan koleksi', 'Candi, megalit, patung batu, benteng, makam tua, dan museum.', inCategory('Situs arkeologi', 'Museum')),
  theme('kuliner', 'Kuliner dan hasil bumi', 'Wilayah yang sudah punya materi makanan atau hasil bumi di atlas ini.', (id) => hasMaterial(id, ['culinary'], ['food'])),
  theme('seni', 'Seni, musik, dan kerajinan', 'Wilayah yang sudah punya materi kesenian atau kerajinan, termasuk dari materi komunitas terkait.', (id) => hasMaterial(id, ['arts'], ['crafts']) || inCategory('Seni pertunjukan', 'Kerajinan')(id)),
  theme('cerita', 'Cerita dan penuturan', 'Wilayah dengan cerita rakyat atau penuturan tradisi yang diberi label terpisah dari sejarah.', (id) =>
    [...Object.values(LANDMARKS[id].facts).flat(), ...(CONTENT_LINKS[id] ?? []).flatMap((c) => regionById(c)?.topics.stories ?? [])].some((f) => f.kind === 'folklore' || f.kind === 'tradition') ),
  theme('alam', 'Bentang alam dan transportasi', 'Landmark berupa air terjun dan sungai, atau kendaraan warisan.', inCategory('Warisan alam', 'Warisan transportasi', 'Kehidupan pesisir')),
];

export const themeById = (id: string | null) => THEMES.find((t) => t.id === id);
