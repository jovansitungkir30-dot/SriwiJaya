import { ARTIFACTS } from './artifacts';
import { LANDMARKS } from './landmarks';
import { fact, type Fact } from './types';

export interface DioramaSpot {
  id: string;
  title: string;
  /** What part of the subject this explains. */
  topic: 'Struktur' | 'Ornamen' | 'Material' | 'Fungsi ruang' | 'Makna budaya' | 'Tradisi' | 'Lanskap';
  position: [number, number, number];
  info: Fact;
}

export interface DioramaQuestion {
  q: string;
  options: string[];
  answer: number;
  why: string;
}

export interface Diorama {
  /** Same as the administrative area id. */
  id: string;
  title: string;
  summary: string;
  /** What is illustrative in the scene, shown to the visitor. */
  caveat: string;
  spots: DioramaSpot[];
  quiz: DioramaQuestion[];
}

type At = [number, number, number];
type Topic = DioramaSpot['topic'];

/** Re-uses a sourced fact from the landmark of the same area, so the diorama and the landmark page never disagree. */
const lm = (area: string, i: number, position: At, topic: Topic, title?: string): DioramaSpot => {
  const s = LANDMARKS[area].spots[i];
  return { id: `s${i}`, title: title ?? s.title, topic, position, info: s.info };
};
const fromFact = (id: string, title: string, topic: Topic, position: At, info: Fact): DioramaSpot => ({ id, title, topic, position, info });
const art = (id: string) => ARTIFACTS.find((a) => a.id === id)!;
const q = (text: string, options: string[], answer: number, why: string): DioramaQuestion => ({ q: text, options, answer, why });
const facts = (area: string) => LANDMARKS[area].facts;

/**
 * Hand-built scenes. Every other area has a scene built from its landmark (see scenes.ts); an entry here replaces it
 * with a richer one. Shapes are artistic interpretations, never surveys or replicas.
 */
export const DIORAMAS: Record<string, Diorama> = {
  'kota-palembang': {
    id: 'kota-palembang',
    title: 'Palembang di tepi Sungai Musi',
    summary: 'Sungai Musi dengan Jembatan Ampera, prasasti, Rumah Limas, dan kain songket: empat penanda Palembang dalam satu meja.',
    caveat: 'Tata letak, jarak, dan bentuk disederhanakan. Ampera tanpa bandul dan bagian tengah yang dahulu dapat diangkat; prasasti tanpa aksara; Rumah Limas dan songket rancangan sendiri. Perahu dan rumah di seberang hanya ilustrasi suasana.',
    spots: [
      lm('kota-palembang', 0, [0.95, 5.7, 1.1], 'Struktur'),
      lm('kota-palembang', 1, [0, 1.6, 2.6], 'Makna budaya'),
      lm('kota-palembang', 2, [-5.5, 0.3, 2.2], 'Lanskap'),
      fromFact('prasasti', 'Prasasti Kedukan Bukit', 'Makna budaya', [5.3, 1.5, -5], art('prasasti').history),
      fromFact('limas', 'Rumah Limas', 'Fungsi ruang', [-5.2, 2.2, -5.6], art('rumah-limas').significance),
      fromFact('songket', 'Songket', 'Tradisi', [-1.3, 1.0, -5.2], art('songket').significance),
    ],
    quiz: [
      ...LANDMARKS['kota-palembang'].quiz.slice(0, 2),
      q('Di Rumah Limas, tamu biasanya diterima di…', ['Teras atau lantai kedua', 'Dapur', 'Kolong rumah'], 0, 'Tamu biasanya diterima di teras atau lantai kedua; bagian bertingkat dipakai keluarga untuk hajatan.'),
      q('Songket Palembang ditetapkan sebagai Warisan Budaya Takbenda Indonesia pada…', ['2013', '1962', '1943'], 0, 'Penetapannya pada 2013.'),
    ],
  },
  'kota-pagar-alam': {
    id: 'kota-pagar-alam',
    title: 'Kaki Gunung Dempo',
    summary: 'Gunung Dempo menjulang di atas kebun teh, dengan pabrik teh dan arca-arca batu Besemah di padang.',
    caveat: 'Kerucut Dempo, petak teh, pabrik, dan arca batu disederhanakan dan ditata ulang. Kawah, hutan, jalur pendakian, dan letak sebenarnya situs megalit tidak digambarkan akurat.',
    spots: [
      lm('kota-pagar-alam', 0, [0, 6.4, -6.4], 'Lanskap'),
      lm('kota-pagar-alam', 1, [0.4, 1.0, 0.5], 'Lanskap'),
      lm('kota-pagar-alam', 2, [-5.6, 1.6, 3.6], 'Fungsi ruang'),
      fromFact('megalit', 'Arca batu Besemah', 'Makna budaya', [5.2, 1.9, 2.6], facts('lahat').traditions![0]!),
      fromFact('situs', 'Situs di bukit dan lembah', 'Lanskap', [7.0, 1.6, 0.8], facts('lahat').architecture![0]!),
    ],
    quiz: LANDMARKS['kota-pagar-alam'].quiz,
  },
  'oku-selatan': {
    id: 'oku-selatan',
    title: 'Danau Ranau dan Gunung Seminung',
    summary: 'Danau kaldera di perbatasan OKU Selatan dan Lampung Barat, dengan Gunung Seminung dan Pulau Marisa.',
    caveat: 'Bentuk danau, lereng gunung, dan pulau digambar sederhana. Pondok di Pulau Marisa, perahu, dan dermaga hanyalah ilustrasi.',
    spots: [
      lm('oku-selatan', 0, [0, 0.4, 0.8], 'Lanskap'),
      lm('oku-selatan', 1, [-3.8, 5.2, -8.2], 'Lanskap'),
      lm('oku-selatan', 2, [1.6, 1.2, -1.2], 'Lanskap'),
      fromFact('kaldera', 'Letusan dan kaldera', 'Lanskap', [3.8, 0.4, 3.2], facts('oku-selatan').history![1]!),
      fromFact('nelayan', 'Nelayan danau', 'Tradisi', [-2.6, 0.7, 0.6], facts('oku-selatan').traditions![0]!),
    ],
    quiz: LANDMARKS['oku-selatan'].quiz,
  },
  lahat: {
    id: 'lahat',
    title: 'Padang megalit Besemah',
    summary: 'Lima arca batu bergaya Besemah di padang berbukit, dengan penjelasan penelitian dan penafsirannya.',
    caveat: 'Arca-arca ini tafsir artistik bentuk megalit Besemah (sikap condong ke depan, kaki ditekuk), bukan replika arca tertentu. Jumlah, ukuran, dan susunan hanya ilustrasi; situs asli tersebar di bukit dan lembah.',
    spots: [
      lm('lahat', 0, [0.6, 2.7, -0.4], 'Struktur'),
      lm('lahat', 1, [-3.2, 2.2, 1.2], 'Makna budaya'),
      lm('lahat', 2, [0.3, 0.6, 3.6], 'Lanskap'),
      fromFact('ullmann', 'Penelitian pertama', 'Makna budaya', [3.8, 1.8, 1.6], facts('lahat').history![0]!),
      fromFact('survei', 'Sebaran situs', 'Lanskap', [5.4, 1.6, -2.6], facts('lahat').history![1]!),
    ],
    quiz: LANDMARKS['lahat'].quiz,
  },
};
