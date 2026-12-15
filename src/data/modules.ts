import type { PhotoId } from './photos';
import type { SourceId } from './sources';
import type { Knowledge } from './types';

export interface Lesson {
  title: string;
  body: string;
  photo: PhotoId;
}

export type Activity =
  | { type: 'reveal'; title: string; cards: { front: string; back: string }[] }
  | { type: 'match'; title: string; pairs: { left: string; right: string }[] }
  | { type: 'classify'; title: string; items: { text: string; answer: Knowledge }[] };

export interface Question {
  q: string;
  options: string[];
  answer: number;
  why: string;
}

export interface Module {
  id: string;
  title: string;
  badge: string;
  /** Number of passed modules needed to open this one. */
  requires: number;
  objectives: string[];
  lessons: Lesson[];
  activity: Activity;
  quiz: Question[];
  sources: SourceId[];
}

/** Rotates the options by a stable amount so the correct answer does not cluster in one position. */
const q = (text: string, options: string[], answer: number, why: string): Question => {
  const shift = text.length % options.length;
  return {
    q: text,
    options: options.map((_, i) => options[(i + shift) % options.length]),
    answer: (answer - shift + options.length) % options.length,
    why,
  };
};

export const MODULES: Module[] = [
  {
    id: 'intro', title: 'Pengantar Sumatera Selatan', badge: 'Penjelajah Bumi Sriwijaya', requires: 0,
    objectives: ['Menyebut pembagian 13 kabupaten dan 4 kota', 'Memahami peran Sungai Musi dan sungai-sungai besarnya', 'Membedakan sejarah, tradisi, cerita rakyat, dan penafsiran'],
    lessons: [
      { title: 'Tujuh belas wilayah', photo: 'ampera', body: 'Sumatera Selatan terdiri atas 13 kabupaten dan 4 kota. Kota-kotanya adalah Palembang, Prabumulih, Pagar Alam, dan Lubuklinggau. Setiap wilayah punya sejarah, komunitas, dan lanskap sendiri, sehingga satu cerita tidak bisa mewakili semuanya.' },
      { title: 'Sungai yang menyatukan', photo: 'temam', body: 'Sungai Musi sepanjang sekitar 720 km dijuluki Batanghari Sembilan bersama delapan sungai besar yang bermuara ke dalamnya: Komering, Rawas, Batanghari Leko, Lakitan, Kelingi, Lematang, Rupit, dan Ogan. Sejak masa Sriwijaya sungai ini menjadi sarana transportasi utama.' },
    ],
    activity: { type: 'classify', title: 'Pernyataan jenis apa ini?', items: [
      { text: 'Prasasti Kedukan Bukit ditemukan pada 1920.', answer: 'history' },
      { text: 'Peneliti menafsirkan arca megalit Besemah sebagai wujud arwah leluhur.', answer: 'interpretation' },
      { text: 'Songket Palembang ditetapkan sebagai Warisan Budaya Takbenda pada 2013.', answer: 'contemporary' },
    ] },
    quiz: [
      q('Berapa jumlah kabupaten dan kota di Sumatera Selatan?', ['13 kabupaten dan 4 kota', '10 kabupaten dan 7 kota', '17 kabupaten'], 0, 'Sumatera Selatan terdiri atas 13 kabupaten dan 4 kota.'),
      q('Julukan Sungai Musi bersama delapan sungai besar yang bermuara ke dalamnya adalah…', ['Batanghari Sembilan', 'Sungai Tujuh', 'Lima Muara'], 0, 'Musi dan delapan anak sungai besarnya dijuluki Batanghari Sembilan.'),
      q('Manakah yang termasuk kota di Sumatera Selatan?', ['Pagar Alam', 'Muara Enim', 'Lahat'], 0, 'Pagar Alam adalah kota; Muara Enim dan Lahat adalah kabupaten.'),
    ],
    sources: ['wMusi', 'wPalembang', 'wPagarAlam'],
  },
  {
    id: 'sriwijaya', title: 'Sriwijaya dan Palembang', badge: 'Penjaga Warisan Sriwijaya', requires: 0,
    objectives: ['Menempatkan Sriwijaya dan Kesultanan Palembang dalam urutan waktu', 'Menyebut dua bukti tertulis dan bangunan penting', 'Membedakan bukti dari penafsiran'],
    lessons: [
      { title: 'Kedatuan di muara Musi', photo: 'taman-sriwijaya', body: 'Sriwijaya adalah kedatuan bahari yang berpusat di Palembang dari sekitar abad ke-7 sampai ke-11. Prasasti Kedukan Bukit, ditemukan pada akhir 1920, ditulis dalam bahasa Melayu Kuno dan menjadi salah satu bukti tertulis tertuanya.' },
      { title: 'Kesultanan dan benteng', photo: 'bkb', body: 'Kesultanan Palembang Darussalam diproklamasikan pada 1659 dan dihapus pemerintah kolonial pada 7 Oktober 1823. Benteng Kuto Besak mulai dibangun pada 1780 di masa Sultan Muhammad Bahauddin, oleh penguasa setempat.' },
      { title: 'Jembatan sebuah kota', photo: 'ampera', body: 'Pembangunan Jembatan Ampera dimulai pada April 1962. Panjangnya sekitar 1,1 km (sumber menyebut 1.117 atau 1.177 m) dengan menara setinggi 63 m. Sejak 1970 bagian tengahnya tidak lagi diangkat.' },
    ],
    activity: { type: 'match', title: 'Pasangkan peristiwa dan tahunnya', pairs: [
      { left: 'Kesultanan Palembang diproklamasikan', right: '1659' },
      { left: 'Benteng Kuto Besak mulai dibangun', right: '1780' },
      { left: 'Pembangunan Jembatan Ampera dimulai', right: '1962' },
    ] },
    quiz: [
      q('Dalam bahasa apa Prasasti Kedukan Bukit ditulis?', ['Melayu Kuno', 'Jawa Kuno', 'Sanskerta murni'], 0, 'Prasasti ini ditulis dalam bahasa Melayu Kuno.'),
      q('Siapa yang membangun Benteng Kuto Besak?', ['Penguasa setempat pada masa kesultanan', 'Pemerintah kolonial Belanda', 'Raja Sriwijaya'], 0, 'Benteng dibangun pada masa Sultan Muhammad Bahauddin.'),
      q('Berapa panjang Jembatan Ampera?', ['Sekitar 1,1 km', 'Sekitar 300 m', 'Sekitar 5 km'], 0, 'Panjangnya sekitar 1,1 km; sumber menyebut 1.117 atau 1.177 m.'),
    ],
    sources: ['wSriwijaya', 'wKedukan', 'wKesultanan', 'wBKB', 'wAmpera'],
  },
  {
    id: 'besemah', title: 'Besemah dan megalit', badge: 'Penjelajah Budaya Besemah', requires: 0,
    objectives: ['Menunjukkan letak dataran tinggi Besemah', 'Menjelaskan apa yang tercatat tentang megalit Besemah', 'Membedakan data dari penafsiran peneliti'],
    lessons: [
      { title: 'Gunung dan batu', photo: 'dempo', body: 'Suku Besemah mendiami sekitar Gunung Dempo, di Pagar Alam dan kabupaten sekitarnya. Tinggi Dempo disebut 3.159 atau 3.178 mdpl, tergantung sumber.' },
      { title: 'Arca-arca andesit', photo: 'arca-macan', body: 'Survei 1996 mencatat sedikitnya 19 situs megalitik pada sekitar 80 km². Patungnya dipahat dari batu andesit. Peneliti menafsirkan sebagian sebagai wujud arwah leluhur, dan itu penafsiran, bukan fakta pasti.' },
      { title: 'Arca dari Gunung Megang', photo: 'lh-kerbau', body: 'Arca ini berasal dari Desa Gunung Megang, Lahat, dan menggambarkan sosok laki-laki yang menunggang hewan mirip kerbau. Sebaran megalit Pasemah mencakup Lahat, Pagar Alam, Empat Lawang, dan Muara Enim. Menurut arkeolog Balai Arkeologi Sumsel, tradisinya berlangsung dari masa prasejarah sampai masa sejarah.' },
      { title: 'Dua cara menghitung situs', photo: 'pa-ular', body: 'Survei 1996 mencatat 19 lingkungan situs, sedangkan Van der Hoop pada 1930–31 mencatat 22. Beda hitungan seperti ini wajar: batas dan cara menghitung situs tidak selalu sama.' },
    ],
    activity: { type: 'reveal', title: 'Balik kartu', cards: [
      { front: 'Bahan patung megalit Besemah', back: 'Batu andesit.' },
      { front: 'Jumlah situs yang tercatat pada 1996', back: 'Sedikitnya 19 situs.' },
      { front: 'Tafsir peneliti atas patungnya', back: 'Wujud arwah leluhur. Ini penafsiran.' },
    ] },
    quiz: [
      q('Dari batuan apa patung megalitik Besemah dipahat?', ['Andesit', 'Marmer', 'Batu kapur putih'], 0, 'Patungnya dipahat dari batuan andesit.'),
      q('Gunung yang menjulang di dekat Pagar Alam adalah…', ['Gunung Dempo', 'Gunung Kerinci', 'Gunung Merapi'], 0, 'Pagar Alam berada di kaki Gunung Dempo.'),
      q('Bagaimana sebaiknya kita memandang tafsir “arwah leluhur”?', ['Sebagai penafsiran peneliti', 'Sebagai fakta pasti', 'Sebagai dongeng belaka'], 0, 'Itu penafsiran peneliti berdasarkan bentuk arca.'),
    ],
    sources: ['wMegalit', 'wDempo', 'wBesemah'],
  },
  {
    id: 'kain-rasa', title: 'Songket, rumah, dan rasa', badge: 'Maestro Songket', requires: 0,
    objectives: ['Mengenali Rumah Limas dan fungsi lantainya', 'Menyebut status songket Palembang', 'Mengaitkan beberapa makanan khas dengan Palembang'],
    lessons: [
      { title: 'Rumah Limas', photo: 'museum-smb2', body: 'Rumah Limas adalah rumah panggung beratap limas dengan lantai bertingkat. Tamu biasanya diterima di teras atau lantai kedua, sedangkan bagian bertingkat dipakai untuk kepentingan keluarga seperti hajatan.' },
      { title: 'Kain emas dari Palembang', photo: 'songket', body: 'Songket Palembang ditetapkan sebagai Warisan Budaya Takbenda pada 2013. Benangnya emas dan perak, dengan motif yang masing-masing bermakna. Kain ini dipakai pada upacara perkawinan dan cukur rambut bayi, serta oleh penari Gending Sriwijaya.' },
      { title: 'Songket dari Muara Enim', photo: 'craft-songket-semende', body: 'Songket tidak hanya dari Palembang. Foto ini memperlihatkan songket khas Muara Enim motif Mak Raje, berdasar putih keperakan dengan motif merah geometris. Menurut keterangan pengunggah foto, motifnya terinspirasi ornamen rumah dan budaya masyarakat Semende.' },
      { title: 'Makanan sungai', photo: 'tekwan', body: 'Pempek, tekwan, model, celimpungan, burgo, lakso, dan laksan dikenal sebagai makanan khas Palembang. Burgo ditetapkan sebagai Warisan Budaya Takbenda pada 2021.' },
    ],
    activity: { type: 'match', title: 'Pasangkan benda dan keterangannya', pairs: [
      { left: 'Rumah Limas', right: 'Rumah panggung beratap limas' },
      { left: 'Songket', right: 'Kain bertenun benang emas dan perak' },
      { left: 'Burgo', right: 'Warisan Budaya Takbenda 2021' },
    ] },
    quiz: [
      q('Tahun berapa songket Palembang ditetapkan sebagai Warisan Budaya Takbenda?', ['2013', '1990', '2021'], 0, 'Penetapannya terjadi pada 2013.'),
      q('Di mana tamu biasanya diterima di Rumah Limas?', ['Di teras atau lantai kedua', 'Di lantai tertinggi', 'Di bawah rumah'], 0, 'Tamu biasanya diterima di teras atau lantai kedua.'),
      q('Apa nama lain Rumah Limas?', ['Rumah Bari', 'Rumah Gadang', 'Rumah Bolon'], 0, 'Rumah Limas juga disebut Rumah Bari.'),
    ],
    sources: ['wLimas', 'unsriLimas', 'wSongket', 'artsSongket', 'wBurgo', 'gnfiBurgo', 'wPempek', 'wTekwan'],
  },
];
