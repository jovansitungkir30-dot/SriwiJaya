/**
 * Shared catalogues of food and of cultural practices. An area links to an entry with the reason for the
 * link, so the same food or tradition is written once and never silently claimed by a single area.
 * Every statement here comes from the Indonesian Wikipedia article named in `sources` (see sources.ts).
 */
import type { SourceId } from './sources';
import type { Knowledge } from './types';

export interface Food {
  name: string;
  /** Community or place the material associates it with. */
  from: string;
  about: string;
  /** Main ingredients named by the source. Not a complete recipe. */
  ingredients: string[];
  /** Broad preparation steps, only where the source describes them. */
  steps?: string[];
  /** Serving customs, variations or history. */
  context?: string;
  sources: SourceId[];
}

export const FOODS = {
  pempek: {
    name: 'Pempek', from: 'Palembang; kini dijual juga di luar Palembang',
    about: 'Olahan ikan giling dan tepung sagu atau kanji yang disajikan dengan kuah cuko yang asam, manis, dan pedas.',
    ingredients: ['Daging ikan tenggiri atau gabus', 'Tepung kanji atau sagu', 'Telur', 'Bawang putih', 'Garam'],
    context: 'Dimakan dengan mencocol ke cuko dalam mangkuk kecil, lalu cuko diseruput (ngirup). Pelengkapnya dadu mentimun, mi kuning, dan cabai bubuk. Pedagang memikul keranjang berkeliling sejak sekitar 1880-an.',
    sources: ['wPempek'],
  },
  tekwan: {
    name: 'Tekwan', from: 'Palembang',
    about: 'Bola kecil dari daging ikan dan tapioka dalam kuah udang.',
    ingredients: ['Daging ikan', 'Tapioka', 'Kuah udang', 'Sohun', 'Bengkoang', 'Jamur'],
    context: 'Asal nama diterangkan dua cara: dari ungkapan Palembang “berkotek samo kawan” (duduk mengobrol bersama teman), atau dari ucapan Hokkien yang mirip kata Taiwan. Keduanya penafsiran, bukan catatan yang pasti.',
    sources: ['wTekwan'],
  },
  model: {
    name: 'Model', from: 'Palembang',
    about: 'Adonan serupa pempek kapal selam yang diisi tahu dan digoreng, lalu disajikan dalam kuah kaldu udang.',
    ingredients: ['Adonan ikan dan sagu', 'Tahu', 'Kaldu udang', 'Bihun', 'Mentimun', 'Ebi'],
    sources: ['wModel'],
  },
  celimpungan: {
    name: 'Celimpungan', from: 'Sumatera Selatan, banyak dijumpai di Palembang',
    about: 'Adonan sagu dan ikan seperti pempek, tetapi bulat pipih sekitar 10 cm dan dimakan dengan kuah santan serta sambal goreng.',
    ingredients: ['Sagu', 'Ikan', 'Santan', 'Bumbu rempah'],
    sources: ['wCelimpungan'],
  },
  burgo: {
    name: 'Burgo', from: 'Palembang',
    about: 'Kudapan berupa lembaran tepung beras yang dilipat dan dipotong, disajikan dalam kuah santan putih. Dicatat sebagai Warisan Budaya Takbenda dari Sumatera Selatan pada 2021.',
    ingredients: ['Beras', 'Sagu', 'Ikan gabus', 'Santan', 'Lengkuas, ketumbar, kemiri, kencur'],
    context: 'Dimakan hangat, sering sebagai sarapan, dan dijual berdampingan dengan lakso, laksan, dan celimpungan.',
    sources: ['wBurgo', 'wLakso', 'gnfiBurgo', 'detikBurgo'],
  },
  lakso: {
    name: 'Lakso', from: 'Palembang',
    about: 'Mi berkuah santan kekuningan yang gurih, biasanya dengan ikan dan bawang goreng.',
    ingredients: ['Mi', 'Santan', 'Ikan', 'Bawang goreng'],
    context: 'Berbeda dari laksa di Malaysia dan Singapura, dan sangat mirip dengan burgo.',
    sources: ['wLakso'],
  },
  laksan: {
    name: 'Laksan', from: 'Palembang',
    about: 'Olahan sagu dan ikan berbentuk oval dengan rasa mirip pempek, disajikan dalam kuah santan.',
    ingredients: ['Sagu', 'Ikan', 'Santan'],
    sources: ['wLaksan'],
  },
  maksuba: {
    name: 'Kue maksuba', from: 'Sumatera Selatan',
    about: 'Kue lapis basah yang manis dan gurih, berwarna kekuningan dengan garis gelap di lapisan tengahnya.',
    ingredients: [],
    sources: ['wMaksuba'],
  },
  tempoyak: {
    name: 'Tempoyak', from: 'Tradisi kuliner Melayu di Sumatra dan Kalimantan, termasuk Palembang',
    about: 'Daging buah durian yang difermentasi dengan garam, dipakai sebagai bumbu atau pendamping nasi.',
    ingredients: ['Daging durian matang', 'Garam'],
    context: 'Di Palembang dipakai antara lain dalam brengkes tempoyak dan pindang tempoyak. Tempoyak Palembang ditetapkan sebagai karya budaya Sumatera Selatan lewat SK 362/M/2019. Tempoyak juga dikenal di Jambi dan Lampung dengan olahan berbeda.',
    sources: ['wTempoyak'],
  },
} satisfies Record<string, Food>;

export type FoodId = keyof typeof FOODS;

export interface Custom {
  name: string;
  community: string;
  kind: Knowledge;
  about: string;
  /** How it proceeds, only where the source describes it. */
  practice?: string[];
  /** What it is for or what it is said to mean. */
  meaning?: string;
  today?: string;
  /** Instrument or dance entries connected to it. */
  related?: string[];
  sources: SourceId[];
}

export const CUSTOMS = {
  tunggu: {
    name: 'Tunggu tubang', community: 'Semende, terutama Semende Darat', kind: 'tradition',
    about: 'Tatanan adat yang memberi anak perempuan sulung tugas menjaga dan mengelola warisan keluarga: rumah, kebun, sawah, kolam ikan, dan tebat (danau buatan).',
    practice: ['Anak perempuan sulung menentukan waktu tanam dan panen', 'Ia menyimpan dan membagi hasil panen', 'Rumahnya menjadi tempat berkumpul dan menginap keluarga besar saat hajatan adat'],
    meaning: 'Rumah tunggu tubang umumnya besar karena menjadi tempat singgah seluruh keluarga besar.',
    today: 'Disebut masih lestari dalam masyarakat Semende.',
    sources: ['wTunggu'],
  },
  songket: {
    name: 'Menenun songket Palembang', community: 'Masyarakat Palembang', kind: 'tradition',
    about: 'Keterampilan menenun kain songket dengan benang emas dan perak. Ditetapkan sebagai Warisan Budaya Takbenda Indonesia pada 2013.',
    meaning: 'Corak dan ragamnya masing-masing punya makna, antara lain kemakmuran, kejayaan, dan keberanian.',
    today: 'Songket pria disebut rumpak (bumpak), berbeda dari busana perempuan. Songket sering dikaitkan dengan masa Sriwijaya, tetapi hubungan itu adalah anggapan umum, bukan hasil penelusuran yang tuntas.',
    sources: ['wSongket'],
  },
  tajung: {
    name: 'Kain tajung dan blongsong', community: 'Masyarakat Palembang', kind: 'tradition',
    about: 'Tajung (sewet tajung) adalah kain tenun tanpa benang emas yang dipakai laki-laki; padanan untuk perempuan disebut blongsong.',
    today: 'Diperkirakan sudah ada sejak masa Kesultanan Palembang, karena menjadi pakaian para pembesar kesultanan.',
    sources: ['wTajung'],
  },
  dulmuluk: {
    name: 'Dulmuluk', community: 'Palembang', kind: 'tradition',
    about: 'Teater tradisional Palembang yang berangkat dari pembacaan syair kisah petualangan Abdul Muluk Jauhari.',
    meaning: 'Syair Abdul Muluk dikaitkan dengan Raja Ali Haji dari Pulau Penyengat (selesai 1846), dan ada pendapat yang menyebut Saleha, sepupunya, ikut mengarang.',
    today: 'Tradisi pementasannya dimulai di Palembang oleh Wan Bakar, pedagang keturunan Arab, yang membacakan syair itu.',
    sources: ['wDulmuluk'],
  },
  gending: {
    name: 'Gending Sriwijaya', community: 'Palembang', kind: 'tradition',
    about: 'Lagu dan tarian penyambutan yang menggambarkan kejayaan Sriwijaya. Lagunya digubah pada 1943; musiknya dikaitkan dengan A. Dahlan Muhibat dan syairnya dengan Nungcik AR (sumber berbeda soal pembagian perannya).',
    meaning: 'Liriknya menggambarkan kerinduan akan masa ketika Sriwijaya menjadi pusat studi agama Buddha.',
    today: 'Lagunya berusia puluhan tahun (1943), jadi tarian ini mengenang kejayaan Sriwijaya, bukan peninggalan dari zaman Sriwijaya.',
    related: ['Tari Tanggai'],
    sources: ['wGending'],
  },
  tanggai: {
    name: 'Tari Tanggai', community: 'Banyak daerah di Sumatera Selatan', kind: 'tradition',
    about: 'Tarian penyambutan tamu, terutama dalam pernikahan adat, dengan gerak gemulai yang melambangkan kebaikan dan persahabatan.',
    meaning: 'Menjadi tanda bahwa acara akan dimulai.',
    related: ['Gending Sriwijaya'],
    sources: ['wTanggai'],
  },
} satisfies Record<string, Custom>;

export type CustomId = keyof typeof CUSTOMS;
