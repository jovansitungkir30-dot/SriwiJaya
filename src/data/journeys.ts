/**
 * Guided learning journeys. Each station shows researched material, then asks the visitor to do something
 * with it. A journey connects related topics; it never claims the cultures in it are one and the same.
 */
import type { Ask } from '../components/learn/questions';
import { mapAsk } from '../lib/quizBuilder';
import { AREAS } from './area-content';
import { CUSTOMS, FOODS, type Custom, type CustomId, type FoodId } from './heritage';
import { HERITAGE_PHOTOS, type MediaItem } from './media';
import { photo, type PhotoId } from './photos';

export interface Side {
  title: string;
  points: string[];
  photo?: MediaItem;
}

export interface Station {
  title: string;
  /** Why this stop matters in the journey. */
  why: string;
  text: string[];
  photo?: MediaItem;
  compare?: [Side, Side];
  ask: Ask;
  more: { label: string; path: string; params?: Record<string, string> };
}

export interface Journey {
  id: string;
  title: string;
  promise: string;
  cover: MediaItem;
  stations: Station[];
}

const heritage = (id: string) => HERITAGE_PHOTOS[id];
const community = (id: PhotoId): MediaItem => ({ ...photo(id), relation: 'komunitas', verification: 'keterangan' });
const choice = (q: string, options: string[], answer: number, why: string): Ask => {
  const k = q.length % options.length;
  return { type: 'choice', q, options: options.map((_, i) => options[(i + k) % options.length]), answer: (answer - k + options.length) % options.length, why };
};
const steps = (q: string, id: CustomId, why: string): Ask => ({ type: 'order', q, items: (CUSTOMS[id] as Custom).practice!.map((label, i) => ({ label, when: `Tahap ${i + 1}` })), why });
const page = (id: string, label: string) => ({ label, path: '/wilayah', params: { id } });
const foodText = (id: FoodId) => [FOODS[id].about, ('context' in FOODS[id] ? (FOODS[id] as { context: string }).context : '')].filter(Boolean);
const customText = (id: CustomId) => {
  const c = CUSTOMS[id] as Custom;
  return [c.about, c.meaning ?? ''].filter(Boolean);
};
const moment = (areaId: string, title: string) => AREAS[areaId].timeline.find((m) => m.title === title)!;

export const JOURNEYS: Journey[] = [
  {
    id: 'sejarah', title: 'Perjalanan sejarah', promise: 'Dari kedatuan di muara Musi sampai jembatan yang menjadi ikon kota.', cover: community('ampera'),
    stations: [
      { title: 'Kedatuan di muara Musi', why: 'Sejarah Sumatera Selatan dimulai jauh sebelum batas kabupaten ada.', text: [moment('kota-palembang', 'Sriwijaya').text], photo: community('taman-sriwijaya'), ask: choice('Dalam bahasa apa Prasasti Kedukan Bukit ditulis?', ['Melayu Kuno', 'Jawa Kuno', 'Belanda'], 0, 'Prasasti ini ditulis dalam bahasa Melayu Kuno.'), more: page('kota-palembang', 'Buka Palembang') },
      { title: 'Kesultanan dan benteng', why: 'Penguasa setempat membangun kotanya sendiri sebelum masa kolonial.', text: [moment('kota-palembang', 'Kesultanan Palembang Darussalam').text, moment('kota-palembang', 'Benteng Kuto Besak').text], photo: community('bkb'), ask: { type: 'order', q: 'Urutkan peristiwa ini.', items: [{ label: 'Kesultanan Palembang diproklamasikan', when: '1659' }, { label: 'Benteng Kuto Besak mulai dibangun', when: '1780' }, { label: 'Kesultanan dihapus', when: '1823' }], why: 'Kesultanan berdiri 1659, benteng dibangun 1780, dan kesultanan dihapus 1823.' }, more: page('kota-palembang', 'Buka Palembang') },
      { title: 'Jembatan sebuah kota', why: 'Bangunan modern pun menjadi bagian sejarah kota.', text: [moment('kota-palembang', 'Jembatan Ampera').text], photo: community('ampera'), ask: mapAsk('kota-palembang'), more: page('kota-palembang', 'Buka Palembang') },
      { title: 'Batu yang dipahat di dataran tinggi', why: 'Peninggalan di pedalaman menunjukkan sejarah yang tidak berpusat di muara.', text: [moment('lahat', 'Penulisan awal').text, 'Peneliti menafsirkan patung-patung itu sebagai wujud arwah leluhur. Itu penafsiran.'], photo: community('arca-macan'), ask: choice('Tafsir “arwah leluhur” untuk arca megalit Besemah sebaiknya dipahami sebagai…', ['Penafsiran peneliti', 'Fakta pasti', 'Dongeng turun-temurun'], 0, 'Itu penafsiran peneliti berdasarkan bentuk arca.'), more: page('lahat', 'Buka Lahat') },
    ],
  },
  {
    id: 'kain-rasa', title: 'Kain, rumah, dan rasa', promise: 'Songket, Rumah Limas, dan makanan sungai khas Palembang.', cover: community('songket'),
    stations: [
      { title: 'Kain berbenang emas', why: 'Pakaian adat menyimpan sejarah perdagangan.', text: customText('songket'), photo: community('songket'), ask: choice('Tahun berapa songket Palembang ditetapkan sebagai Warisan Budaya Takbenda?', ['2013', '1943', '2021'], 0, 'Penetapannya terjadi pada 2013.'), more: page('kota-palembang', 'Buka Palembang') },
      { title: 'Rumah bertingkat', why: 'Susunan lantai mengatur siapa duduk di mana.', text: ['Rumah Limas adalah rumah panggung beratap limas dengan lantai bertingkat. Tamu biasanya diterima di teras atau lantai kedua, sedangkan bagian bertingkat (bengkilas) dipakai untuk kepentingan keluarga seperti hajatan.'], photo: community('museum-smb2'), ask: choice('Di mana tamu biasanya diterima di Rumah Limas?', ['Di teras atau lantai kedua', 'Di dapur', 'Di bawah rumah'], 0, 'Tamu biasanya diterima di teras atau lantai kedua.'), more: page('kota-palembang', 'Buka Palembang') },
      { title: 'Dua mi, dua rasa', why: 'Makanan serupa bisa disajikan berbeda.', text: foodText('lakso'), compare: [{ title: 'Lakso', points: ['Mi beras tebal', 'Kuah santan kuning'], photo: heritage('lakso') }, { title: 'Burgo', points: ['Lembaran tipis tepung beras terlipat', 'Kuah santan putih', 'Warisan Budaya Takbenda 2021'], photo: heritage('burgo') }], ask: choice('Burgo ditetapkan sebagai Warisan Budaya Takbenda pada tahun…', ['2021', '2013', '1990'], 0, 'Penetapannya terjadi pada 2021.'), more: page('kota-palembang', 'Buka Palembang') },
      { title: 'Bola-bola ikan', why: 'Olahan ikan menjadi ciri dapur Palembang.', text: foodText('tekwan'), photo: heritage('tekwan'), ask: choice('Tekwan dikenal sebagai makanan khas…', ['Palembang', 'Medan', 'Makassar'], 0, 'Tekwan adalah makanan khas Palembang.'), more: page('kota-palembang', 'Buka Palembang') },
    ],
  },
  {
    id: 'alam', title: 'Sungai, gunung, dan danau', promise: 'Bentang alam yang membentuk kehidupan di Sumatera Selatan.', cover: community('dempo'),
    stations: [
      { title: 'Gunung di atas kota', why: 'Gunung menghidupi daerah di sekitarnya.', text: ['Gunung Dempo disebut setinggi 3.159 atau 3.178 mdpl, tergantung sumber. Air jernih mengalir dari lerengnya, sebagian lewat Tebing Tinggi dan sebagian lewat Lahat.'], photo: community('dempo'), ask: mapAsk('kota-pagar-alam'), more: page('kota-pagar-alam', 'Buka Pagar Alam') },
      { title: 'Danau dalam kaldera', why: 'Letusan besar bisa meninggalkan danau.', text: ['Danau Ranau berada di kaldera yang terbentuk oleh letusan besar. Ketinggiannya sekitar 540 mdpl dan kedalaman maksimumnya sekitar 229 m; sumber lain menyebut angka berbeda.'], photo: community('ranau'), ask: mapAsk('oku-selatan'), more: page('oku-selatan', 'Buka OKU Selatan') },
      { title: 'Air terjun di tengah kota', why: 'Kota pun punya wisata alam di pinggirnya.', text: ['Air Terjun Temam setinggi sekitar 12 m dan selebar 25 m. Belanda memperkenalkannya pada 1920-an.'], photo: community('temam'), ask: mapAsk('kota-lubuklinggau'), more: page('kota-lubuklinggau', 'Buka Lubuklinggau') },
      { title: 'Rawa dan burung migran', why: 'Pesisir timur menjadi persinggahan burung.', text: ['Taman Nasional Sembilang berupa rawa dan hutan gambut di pesisir timur. Kawasan ini lahan basah Ramsar dengan komunitas burung pantai yang sangat beragam.'], photo: community('sembilang'), ask: mapAsk('banyuasin'), more: page('banyuasin', 'Buka Banyuasin') },
    ],
  },
  {
    id: 'cerita', title: 'Cerita dan sejarah, jangan tertukar', promise: 'Latih membedakan cerita tutur, adat, dan catatan.', cover: community('ampera'),
    stations: [
      { title: 'Si Pahit Lidah di Bukit Batu', why: 'Tempat sering membawa cerita.', text: ['Situs Bukit Batu atau Batu Gajah di Pangkalan Lampam dikaitkan dengan legenda Serunting Sakti, atau Si Pahit Lidah.'], ask: choice('Kisah Si Pahit Lidah sebaiknya dipahami sebagai…', ['Legenda lisan', 'Catatan sejarah resmi', 'Laporan geologi'], 0, 'Itu legenda yang dituturkan.'), more: page('oki', 'Buka OKI') },
      { title: 'Asal mula Semende', why: 'Cerita asal-usul adalah cara komunitas mengingat dirinya.', text: ['Cerita tutur Semende menyebut leluhur berasal dari enam orang dari Pagaruyung dan satu dari Besemah.'], ask: choice('Cerita asal mula Semende diberi label…', ['Cerita tutur', 'Hasil sensus', 'Peraturan daerah'], 0, 'Itu cerita tutur yang diwariskan.'), more: page('muara-enim', 'Buka Muara Enim') },
      { title: 'Penjaga harta keluarga', why: 'Adat mengatur siapa mewarisi dan menjaga.', text: customText('tunggu'), ask: choice('Siapa yang menjadi penjaga dalam adat tunggu tubang?', ['Anak perempuan sulung', 'Anak laki-laki bungsu', 'Paman'], 0, 'Anak perempuan sulung menjaga rumah, kebun, sawah, dan kolam keluarga.'), more: page('muara-enim', 'Buka Muara Enim') },
      { title: 'Arak-arakan pengantin', why: 'Adat pernikahan punya tahapan yang jelas.', text: [moment('oki', 'Awal Midang').text], ask: choice('Midang disebut telah ada sejak abad…', ['Ke-17', 'Ke-21', 'Ke-3'], 0, 'Sumber menyebut tradisi Midang telah ada sejak abad ke-17.'), more: page('oki', 'Buka OKI') },
    ],
  },
];

export const journeyById = (id: string | null) => JOURNEYS.find((j) => j.id === id);
