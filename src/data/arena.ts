/**
 * Content of the 3D learning rooms. Every statement restates material already researched elsewhere in the site
 * (artefacts, instruments, dishes, landmarks, modules); the sources come from those records.
 */
import { ARTIFACTS, type ModelId } from './artifacts';
import { FOODS, type FoodId } from './heritage';
import { LANDMARKS } from './landmarks';
import { AREA_PHOTOS, HERITAGE_PHOTOS, type MediaItem } from './media';
import type { SourceId } from './sources';

export type ExhibitModel =
  | { kind: 'artifact'; id: ModelId }
  | { kind: 'mini'; area: string }
  | { kind: 'dish'; food: FoodId };

export interface MiniQuestion {
  q: string;
  options: string[];
  answer: number;
  why: string;
  hint: string;
}

export interface Exhibit {
  id: string;
  name: string;
  model: ExhibitModel;
  /** What it looks like, without naming it. Used as the 2D picture and for people who cannot see the scene. */
  look: string;
  info: string;
  sources: SourceId[];
  photo?: MediaItem;
  /** Mission text in the hunting game. */
  clue: string;
  /** Question of the room quiz, answered by choosing an object. */
  ask: string;
  /** Shown after a miss: where to look, without giving the answer away. */
  hint: string;
  /** Shown after a hit. */
  praise: string;
  /** The tag dragged onto this object in the matching game. */
  tag: string;
  mini: MiniQuestion;
  /** A statement to judge in the room quiz. */
  claim: { text: string; truth: boolean; why: string };
}

export type Theme = 'halaman' | 'panggung' | 'pamer' | 'pasar' | 'miniatur';

export interface Topic {
  id: string;
  title: string;
  room: string;
  intro: string;
  goals: string[];
  badge: string;
  theme: Theme;
  /** Instruction of the matching game. */
  matching: string;
  /** True when the matching tags are not the names, so names stay visible while matching. */
  namesWhileMatching: boolean;
  /** Honest limits of the models or pictures in this room. */
  note: string;
  exhibits: Exhibit[];
}

/** Rotates the options by a stable amount so the right answer is not always first. */
const mini = (q: string, options: string[], why: string, hint: string): MiniQuestion => {
  const k = q.length % options.length;
  return { q, options: options.map((_, i) => options[(i + k) % options.length]), answer: (options.length - k) % options.length, why, hint };
};

const artefact = (id: ModelId, rest: Omit<Exhibit, 'id' | 'name' | 'model' | 'info' | 'sources'> & { name?: string }): Exhibit => {
  const a = ARTIFACTS.find((x) => x.id === id)!;
  return {
    id, model: { kind: 'artifact', id }, info: `${a.history.text} ${a.significance.text}`,
    sources: [...new Set([...a.history.sources, ...a.significance.sources])], ...rest, name: rest.name ?? a.name,
  };
};

const dish = (food: FoodId, rest: Omit<Exhibit, 'id' | 'name' | 'model' | 'info' | 'sources' | 'photo'>): Exhibit => ({
  id: food, name: FOODS[food].name, model: { kind: 'dish', food }, info: FOODS[food].about, sources: FOODS[food].sources, photo: HERITAGE_PHOTOS[food], ...rest,
});

const landmarkSources = (area: string): SourceId[] => [...new Set(Object.values(LANDMARKS[area].facts).flatMap((list) => list.flatMap((f) => f.sources)))].slice(0, 4);

const miniature = (area: string, rest: Omit<Exhibit, 'id' | 'name' | 'model' | 'sources' | 'photo'> & { name?: string; sources?: SourceId[] }): Exhibit => ({
  id: area, model: { kind: 'mini', area }, sources: landmarkSources(area), photo: AREA_PHOTOS[area]?.find((p) => p.relation === 'objek'), ...rest, name: rest.name ?? LANDMARKS[area].name,
});

export const TOPICS: Topic[] = [
  {
    id: 'arsitektur', title: 'Rumah dan Benda Budaya', room: 'Ruang Pamer Palembang dan Besemah', theme: 'pamer', badge: 'Detektif Warisan',
    intro: 'Empat benda dari Palembang dan dataran tinggi Besemah, beserta konteksnya.',
    goals: ['Mengenali benda dari bentuknya', 'Memahami konteks pemakaiannya', 'Membedakan fakta dari penafsiran dan dari rancangan model'],
    matching: 'Seret nama ke bendanya.', namesWhileMatching: false,
    note: 'Semua model disederhanakan dan bukan replika. Pola kain dan garis pada prasasti adalah rancangan sendiri, bukan motif atau aksara asli.',
    exhibits: [
      artefact('rumah-limas', {
        name: 'Rumah Limas', tag: 'Rumah Limas',
        look: 'Rumah panggung dengan atap berbentuk limas dan lantai yang bertingkat.',
        clue: 'Cari rumah panggung beratap limas.', ask: 'Rumah mana yang dikenal sebagai Rumah Limas atau Rumah Bari?',
        hint: 'Lihat atapnya: bentuknya seperti piramida bersegi, bukan pelana.',
        praise: 'Rumah Limas adalah rumah panggung beratap limas dengan lantai bertingkat.',
        mini: mini('Di mana tamu biasanya diterima di Rumah Limas?', ['Di teras atau lantai kedua', 'Di lantai tertinggi', 'Di bawah rumah'], 'Tamu biasanya diterima di teras atau lantai kedua.', 'Bagian bertingkat dipakai untuk keluarga.'),
        claim: { text: 'Atap Rumah Limas berbentuk pelana yang melengkung.', truth: false, why: 'Atapnya berbentuk limas, yaitu piramida bersegi.' },
      }),
      artefact('arca-megalit', {
        name: 'Arca megalit Besemah', tag: 'Arca megalit Besemah',
        look: 'Sosok batu besar yang membulat dengan kepala dan lengan yang disederhanakan.',
        clue: 'Cari sosok batu dari dataran tinggi.', ask: 'Benda mana yang dipahat dari batuan andesit di dataran tinggi Besemah?',
        hint: 'Cari yang berupa sosok batu berkepala bulat.', praise: 'Patung megalitik Besemah dipahat dari batuan andesit.',
        mini: mini('Bagaimana tafsir “arwah leluhur” sebaiknya dipahami?', ['Sebagai penafsiran peneliti', 'Sebagai fakta pasti', 'Sebagai tulisan pada arca'], 'Peneliti menafsirkannya demikian; itu bukan fakta pasti.', 'Pikirkan siapa yang mengusulkannya.'),
        claim: { text: 'Sedikitnya 19 situs megalitik Besemah tercatat pada 1996.', truth: true, why: 'Survei 1996 mencatat sedikitnya 19 situs pada sekitar 80 km².' },
      }),
      artefact('prasasti', {
        name: 'Batu prasasti', tag: 'Batu prasasti',
        look: 'Lempeng batu tegak berpuncak melengkung dengan garis-garis mendatar di permukaannya.',
        clue: 'Cari lempeng batu bergaris.', ask: 'Benda mana yang mengingatkan pada Prasasti Kedukan Bukit dari masa Sriwijaya?',
        hint: 'Cari batu tegak yang permukaannya bergaris.', praise: 'Prasasti Kedukan Bukit ditulis dalam bahasa Melayu Kuno dan ditemukan pada 1920.',
        mini: mini('Dalam bahasa apa Prasasti Kedukan Bukit ditulis?', ['Melayu Kuno', 'Jawa Kuno', 'Belanda'], 'Prasasti ini ditulis dalam bahasa Melayu Kuno.', 'Bahasa ini leluhur bahasa Melayu.'),
        claim: { text: 'Garis pada model ini adalah salinan tulisan prasasti asli.', truth: false, why: 'Garisnya hanya hiasan dan bukan aksara.' },
      }),
      artefact('songket', {
        name: 'Kain songket', tag: 'Kain songket',
        look: 'Kain merah dengan garis dan belah ketupat emas.',
        clue: 'Cari kain berhias emas.', ask: 'Benda mana yang ditetapkan sebagai Warisan Budaya Takbenda pada 2013?',
        hint: 'Cari benda yang lentur dan berkilau emas.', praise: 'Songket Palembang ditetapkan sebagai Warisan Budaya Takbenda pada 2013.',
        mini: mini('Benang apa yang dipakai pada songket Palembang?', ['Emas dan perak', 'Hanya kapas putih', 'Hanya sutra hitam'], 'Songket memakai benang emas dan perak.', 'Pikirkan mengapa harganya tinggi.'),
        claim: { text: 'Pola belah ketupat pada model ini adalah motif songket yang bermakna tertentu.', truth: false, why: 'Pola itu rancangan sendiri; motif asli punya nama dan makna yang perlu dipelajari dari perajinnya.' },
      }),
    ],
  },
  {
    id: 'kuliner', title: 'Kuliner', room: 'Pasar Rasa Palembang', theme: 'pasar', badge: 'Penjelajah Kuliner',
    intro: 'Empat sajian khas Palembang dari olahan ikan dan beras.',
    goals: ['Mengenali sajian dari tampilannya', 'Mengetahui bahan khasnya', 'Menghubungkan sajian dengan konteks yang disebut sumber'],
    matching: 'Seret ciri ke sajiannya.', namesWhileMatching: true,
    note: 'Foto adalah dokumentasi sajian dari Wikimedia Commons. Banyak sajian ini juga dibuat dan dijual di luar Palembang.',
    exhibits: [
      dish('tekwan', {
        look: 'Mangkuk berisi bola-bola putih kecil dalam kuah bening.', clue: 'Cari bola-bola ikan dalam kuah.', ask: 'Sajian mana yang berupa bola kecil daging ikan dan tapioka dalam kuah udang?',
        hint: 'Cari mangkuk dengan bola-bola kecil.', praise: 'Tekwan: bola kecil dari daging ikan dan tapioka dalam kuah udang.', tag: 'Bola ikan dalam kuah udang',
        mini: mini('Kuah tekwan dibuat dari…', ['Udang', 'Santan kuning', 'Cuka'], 'Tekwan disajikan dalam kuah udang.', 'Salah satu hasil laut.'),
        claim: { text: 'Asal nama tekwan sudah pasti dari bahasa Hokkien.', truth: false, why: 'Ada dua penjelasan asal nama, dan keduanya penafsiran.' },
      }),
      dish('burgo', {
        look: 'Lembaran tipis putih terlipat dalam kuah santan putih.', clue: 'Cari lembaran tipis dalam kuah santan putih.', ask: 'Sajian mana yang berupa lembaran tepung beras terlipat dalam kuah santan putih?',
        hint: 'Cari yang tampak seperti lipatan tipis.', praise: 'Burgo dicatat sebagai Warisan Budaya Takbenda dari Sumatera Selatan pada 2021.', tag: 'Warisan Budaya Takbenda 2021',
        mini: mini('Burgo dicatat sebagai Warisan Budaya Takbenda pada tahun…', ['2021', '2013', '1943'], 'Pencatatannya pada 2021.', 'Lebih baru daripada songket.'),
        claim: { text: 'Burgo berkuah santan putih.', truth: true, why: 'Burgo disajikan dalam kuah santan putih.' },
      }),
      dish('lakso', {
        look: 'Mi putih tebal dalam kuah kuning, dengan sambal di mangkuk kecil.', clue: 'Cari mi dalam kuah santan kuning.', ask: 'Sajian mana yang berupa mi berkuah santan kekuningan?',
        hint: 'Cari yang isinya mi, bukan potongan adonan atau bola-bola.', praise: 'Lakso adalah mi berkuah santan kekuningan yang gurih.', tag: 'Mi berkuah santan kuning',
        mini: mini('Lakso paling sering disebut sebagai…', ['Mi berkuah santan', 'Nasi goreng', 'Kue kering'], 'Lakso adalah mi berkuah santan kekuningan.', 'Namanya mirip laksa.'),
        claim: { text: 'Lakso sama persis dengan laksa di Malaysia dan Singapura.', truth: false, why: 'Lakso berbeda dari laksa di sana, meski serupa namanya.' },
      }),
      dish('laksan', {
        look: 'Potongan oval kenyal dalam kuah santan.', clue: 'Cari potongan oval dalam kuah santan.', ask: 'Sajian mana yang rasanya mirip pempek tetapi disajikan dalam kuah santan?',
        hint: 'Cari yang bentuknya oval.', praise: 'Laksan adalah olahan sagu dan ikan berbentuk oval dalam kuah santan.', tag: 'Mirip pempek dalam santan',
        mini: mini('Laksan dibuat dari sagu dan…', ['Ikan', 'Tahu saja', 'Kentang'], 'Laksan dibuat dari sagu dan ikan.', 'Seperti pempek.'),
        claim: { text: 'Laksan disajikan dalam kuah cuko yang pedas.', truth: false, why: 'Laksan disajikan dalam kuah santan.' },
      }),
    ],
  },
  {
    id: 'lanskap', title: 'Landmark dan Wilayah', room: 'Meja Miniatur Wilayah', theme: 'miniatur', badge: 'Penjelajah Lanskap Budaya',
    intro: 'Enam miniatur landmark dari wilayah yang berbeda di Sumatera Selatan.',
    goals: ['Mengenali landmark dari bentuknya', 'Menempatkannya di wilayah yang tepat', 'Memahami bahwa miniatur adalah interpretasi artistik'],
    matching: 'Seret nama wilayah ke miniaturnya.', namesWhileMatching: true,
    note: 'Miniatur adalah interpretasi artistik yang disederhanakan, bukan model berskala dari bangunan atau tempat aslinya.',
    exhibits: [
      miniature('kota-palembang', {
        info: 'Jembatan Ampera sepanjang sekitar 1,1 km dengan menara 63 m membentang di atas Sungai Musi.', tag: 'Palembang',
        look: 'Jembatan dengan dua menara tinggi di atas sungai.', clue: 'Cari jembatan bermenara di atas sungai.', ask: 'Miniatur mana yang menunjukkan ikon Kota Palembang?',
        hint: 'Cari dua menara yang menjulang di atas air.', praise: 'Jembatan Ampera adalah ikon Palembang di tepi Sungai Musi.',
        mini: mini('Sungai apa yang dilintasi Jembatan Ampera?', ['Musi', 'Ogan', 'Komering'], 'Jembatan Ampera melintasi Sungai Musi.', 'Sungai terpanjang di provinsi ini.'),
        claim: { text: 'Bagian tengah Jembatan Ampera masih diangkat setiap hari.', truth: false, why: 'Sejak 1970 bagian tengahnya tidak lagi diangkat.' },
      }),
      miniature('kota-pagar-alam', {
        info: 'Gunung Dempo dengan kebun teh di lerengnya menaungi Pagar Alam.', tag: 'Pagar Alam',
        look: 'Gunung berbentuk kerucut dengan petak kebun di lerengnya.', clue: 'Cari gunung dengan kebun teh.', ask: 'Miniatur mana yang menunjukkan gunung di kaki kota Pagar Alam?',
        hint: 'Cari kerucut yang tinggi.', praise: 'Gunung Dempo menjulang di dekat Pagar Alam.',
        mini: mini('Gunung apa yang berada di dekat Pagar Alam?', ['Dempo', 'Kerinci', 'Merapi'], 'Pagar Alam berada di kaki Gunung Dempo.', 'Namanya dimulai dengan huruf D.'),
        claim: { text: 'Tinggi Gunung Dempo disebut sama persis di semua sumber.', truth: false, why: 'Sumber menyebut 3.159 atau 3.178 mdpl.' },
      }),
      miniature('oku-selatan', {
        info: 'Danau Ranau mengisi kaldera, dengan Gunung Seminung di tepinya.', tag: 'OKU Selatan',
        look: 'Danau luas dengan gunung dan pulau kecil.', clue: 'Cari danau dengan gunung di tepinya.', ask: 'Miniatur mana yang menunjukkan danau kaldera di OKU Selatan?',
        hint: 'Cari permukaan air yang luas.', praise: 'Danau Ranau mengisi kaldera hasil letusan besar.',
        mini: mini('Danau Ranau terbentuk di…', ['Kaldera', 'Bekas tambang', 'Bendungan'], 'Danau ini mengisi kaldera.', 'Hasil letusan gunung api.'),
        claim: { text: 'Danau Ranau seluruhnya berada di Sumatera Selatan.', truth: false, why: 'Danau ini dibagi dengan Lampung Barat.' },
      }),
      miniature('lahat', {
        info: 'Arca dan batu megalitik di dataran tinggi Besemah.', tag: 'Lahat',
        look: 'Sosok-sosok batu berdiri di padang.', clue: 'Cari sosok batu di padang.', ask: 'Miniatur mana yang menunjukkan peninggalan megalitik Besemah?',
        hint: 'Cari batu-batu yang berdiri.', praise: 'Megalit Besemah tersebar di dataran tinggi sekitar Lahat dan Pagar Alam.',
        mini: mini('Batuan apa yang dipakai untuk patung megalit Besemah?', ['Andesit', 'Marmer', 'Pualam'], 'Patungnya dipahat dari batu andesit.', 'Batuan beku gunung api.'),
        claim: { text: 'Semua situs megalit Besemah berada di Lahat.', truth: false, why: 'Sebagian situs berada di Pagar Alam.' },
      }),
      miniature('banyuasin', {
        info: 'Hutan bakau dan burung migran di Taman Nasional Sembilang.', tag: 'Banyuasin',
        look: 'Akar bakau di air dangkal dengan burung.', clue: 'Cari hutan bakau dengan burung.', ask: 'Miniatur mana yang menunjukkan lahan basah pesisir Banyuasin?',
        hint: 'Cari pohon yang berakar di air.', praise: 'Sembilang adalah lahan basah Ramsar dengan banyak burung pantai.',
        mini: mini('Taman Nasional Sembilang terutama berupa…', ['Rawa dan hutan gambut', 'Gurun', 'Pegunungan'], 'Taman nasional ini berupa rawa dan hutan gambut.', 'Berada di pesisir.'),
        claim: { text: 'Sembilang adalah lahan basah Ramsar.', truth: true, why: 'Sembilang tercatat sebagai lahan basah Ramsar.' },
      }),
      miniature('oki', {
        info: 'Danau Teluk Gelam dengan pohon gelam di daratannya.', tag: 'Ogan Komering Ilir',
        look: 'Danau dengan dermaga kayu dan pohon-pohon.', clue: 'Cari danau dengan dermaga.', ask: 'Miniatur mana yang menunjukkan danau di Ogan Komering Ilir?',
        hint: 'Cari dermaga yang menjorok ke air.', praise: 'Danau Teluk Gelam berada di Kabupaten Ogan Komering Ilir.',
        mini: mini('Pohon apa yang tumbuh di daratan tengah Danau Teluk Gelam?', ['Gelam', 'Pinus', 'Kelapa sawit'], 'Daratan di tengah danau berpohon gelam.', 'Nama pohonnya sama dengan nama danau.'),
        claim: { text: 'Danau Teluk Gelam berada di Pagar Alam.', truth: false, why: 'Danau ini berada di Kabupaten Ogan Komering Ilir.' },
      }),
    ],
  },
];

export const topicById = (id: string | null) => TOPICS.find((t) => t.id === id);

/** One extra question per room that works differently from picking or judging. */
export const SPECIAL: Record<string, { kind: 'order'; q: string; steps: string[]; why: string }> = {
  arsitektur: {
    kind: 'order', q: 'Urutkan dari yang paling awal.',
    steps: ['Sriwijaya berpusat di Palembang (abad ke-7)', 'Kesultanan Palembang diproklamasikan (1659)', 'Benteng Kuto Besak mulai dibangun (1780)', 'Pembangunan Jembatan Ampera dimulai (1962)'],
    why: 'Urutannya: Sriwijaya, kesultanan 1659, benteng 1780, lalu Ampera 1962.',
  },
};
