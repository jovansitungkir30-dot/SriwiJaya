import { fact, type Fact } from './types';
import type { PhotoId } from './photos';

export type TopicKey = 'identity' | 'history' | 'architecture' | 'clothing' | 'traditions' | 'crafts' | 'food' | 'stories';

export const TOPICS: Record<TopicKey, string> = {
  identity: 'Identitas budaya',
  history: 'Latar sejarah',
  architecture: 'Arsitektur',
  clothing: 'Busana dan kain',
  traditions: 'Tradisi setempat',
  crafts: 'Seni dan kerajinan',
  food: 'Kuliner',
  stories: 'Cerita budaya',
};

/**
 * Communities and landscapes that cross administrative lines. They are linked to areas in data/atlas.ts;
 * a link means the material is relevant there, never that a community lives only in that area.
 */
export interface Region {
  id: string;
  name: string;
  category: 'Bentang alam' | 'Komunitas budaya' | 'Kota' | 'Kabupaten';
  /** Representative reference point, not a cultural boundary. [latitude, longitude] */
  coords: [number, number];
  anchor: string;
  summary: string;
  /** A missing topic is a deliberate research gap. */
  topics: Partial<Record<TopicKey, Fact[]>>;
  photos: PhotoId[];
  modules: string[];
}

export const REGIONS: Region[] = [
  {
    id: 'sungai-musi', name: 'Sungai Musi dan Batanghari Sembilan', category: 'Bentang alam', coords: [-2.99, 104.77], anchor: 'Muara di Palembang',
    summary: 'Sungai terpanjang di Sumatera Selatan dan delapan sungai besar yang bermuara ke dalamnya, jalur hidup bagi banyak komunitas.',
    topics: {
      identity: [fact('history', 'Sungai Musi bukan milik satu kebudayaan. Ia mengalir melalui wilayah banyak komunitas dan disebut Batanghari Sembilan, yaitu Musi bersama Komering, Rawas, Batanghari Leko, Lakitan, Kelingi, Lematang, Rupit, dan Ogan.', 'wMusi')],
      history: [fact('history', 'Sejak masa Sriwijaya sampai sekarang, Sungai Musi terkenal sebagai sarana transportasi utama masyarakat. Panjangnya 720 km sebelum bermuara ke Selat Bangka.', 'wMusi', 'wSriwijaya')],
    },
    photos: [], modules: ['intro'],
  },
  {
    id: 'palembang', name: 'Melayu Palembang', category: 'Komunitas budaya', coords: [-2.99, 104.76], anchor: 'Kota Palembang',
    summary: 'Masyarakat Melayu di muara Sungai Musi, pewaris tradisi kesultanan dan kuliner sungai.',
    topics: {
      identity: [fact('tradition', 'Melayu Palembang adalah satu komunitas di antara banyak komunitas Sumatera Selatan. Bahasa, kain, kuliner, dan seni pertunjukannya tidak boleh dianggap otomatis berlaku bagi komunitas lain di provinsi ini.', 'wPalembang')],
      history: [
        fact('history', 'Palembang dikenal sebagai pusat Sriwijaya (sekitar abad ke-7 sampai ke-11). Prasasti Kedukan Bukit bertarikh 682, ditulis dalam bahasa Melayu Kuno.', 'wSriwijaya', 'wKedukan'),
        fact('history', 'Kesultanan Palembang Darussalam diproklamasikan pada 1659 dan dihapus pada 1823.', 'wKesultanan'),
      ],
      architecture: [fact('history', 'Rumah Limas, juga disebut Rumah Bari, adalah rumah panggung beratap limas dengan lantai bertingkat.', 'wLimas')],
      clothing: [
        fact('tradition', 'Songket Palembang ditetapkan sebagai Warisan Budaya Takbenda pada 2013; benangnya emas dan perak, dengan motif yang masing-masing bermakna.', 'wSongket'),
        fact('history', 'Tajung adalah kain tenun tanpa benang emas untuk laki-laki, padanan perempuannya blongsong; diperkirakan dikenal sejak masa kesultanan.', 'wTajung'),
      ],
      traditions: [fact('tradition', 'Tari Tanggai menyambut tamu dalam pernikahan adat, dan Lagu Gending Sriwijaya digubah pada 1943 untuk mengenang kejayaan Sriwijaya.', 'wTanggai', 'wGending')],
      crafts: [fact('tradition', 'Dulmuluk, teater tradisional, berawal dari pembacaan syair Abdul Muluk oleh Wan Bakar, pedagang keturunan Arab.', 'wDulmuluk')],
      food: [fact('tradition', 'Pempek, tekwan, model, celimpungan, burgo, lakso, dan laksan dikenal sebagai makanan khas Palembang.', 'wPempek', 'wTekwan', 'wModel', 'wCelimpungan', 'wBurgo', 'wLakso', 'wLaksan')],
      stories: [fact('folklore', 'Legenda Pulau Kemaro menceritakan kisah cinta saudagar Tionghoa Tan Bun An dan putri Siti Fatimah. Ceritanya tertulis di sebuah batu di samping klenteng pulau, dan ini cerita rakyat.', 'wKemaro')],
    },
    photos: [], modules: ['palembang', 'sriwijaya'],
  },
  {
    id: 'besemah', name: 'Besemah (Pasemah)', category: 'Komunitas budaya', coords: [-4.02, 103.25], anchor: 'Kota Pagar Alam',
    summary: 'Masyarakat di sekitar Gunung Dempo dengan warisan megalitik yang termasyhur.',
    topics: {
      identity: [fact('tradition', 'Suku Basemah (juga Besemah, Pasemah, Pesemah) adalah subsuku Melayu yang mendiami Pagar Alam, Empat Lawang, Lahat, OKU Selatan, dan sekitarnya, terutama di sekitar Gunung Dempo. Mereka berkerabat dengan Melayu dan Komering.', 'wBesemah')],
      history: [
        fact('history', 'Megalit Besemah pertama ditulis L. Ullmann pada 1850; Van der Hoop (1932) menilai peninggalan itu lebih tua dari masa Hindu seperti dugaan awal.', 'wMegalit'),
        fact('history', 'Survei 1996 mencatat 19 situs yang tersebar di sekitar 80 km² dataran tinggi.', 'wMegalit'),
      ],
      crafts: [fact('interpretation', 'Peneliti seni rupa menilai patung megalitik Besemah dipahat dari andesit dengan gaya dinamis dan realistik, dan menafsirkannya sebagai representasi arwah leluhur. Ini penafsiran.', 'wMegalit')],
    },
    photos: [], modules: ['besemah'],
  },
  {
    id: 'komering', name: 'Komering', category: 'Komunitas budaya', coords: [-4.3, 104.7], anchor: 'Sepanjang Sungai Komering',
    summary: 'Masyarakat di sepanjang Sungai Komering, dari OKU hingga OKI.',
    topics: {
      identity: [fact('tradition', 'Suku Komering adalah suku asli Sumatera Selatan yang mendiami sepanjang aliran Sungai Komering, meliputi OKU Timur, OKU Selatan, OKU, OKI, dan Ogan Ilir. Banyak pula yang tinggal di Palembang dan berdiaspora ke luar daerah.', 'wKomering')],
      history: [fact('history', 'Di OKU Timur, warga Jawa membuka lahan pertanian lewat transmigrasi sejak masa kolonial, sehingga Komering dan Jawa hidup berdampingan di Belitang.', 'wOkuTimur')],
    },
    photos: [], modules: ['komering'],
  },
  {
    id: 'semende', name: 'Semende (Semendo)', category: 'Komunitas budaya', coords: [-4.05, 103.8], anchor: 'Semende Darat, Muara Enim',
    summary: 'Masyarakat dengan adat tunggu tubang yang menempatkan anak perempuan sulung sebagai penjaga warisan.',
    topics: {
      identity: [fact('tradition', 'Suku Semende memiliki dua subkelompok: Semende Darat (di Muara Enim) dan Semende Lembak (di OKU Selatan). Mereka juga ditemukan di Prabumulih, OKI, dan OKU, serta di Kaur, Bengkulu. Semende bagian dari rumpun Melayu Tengah.', 'wSemende')],
      traditions: [fact('tradition', 'Tunggu tubang memberi anak perempuan sulung kuasa menjaga rumah, kebun, sawah, kolam, dan tebat, serta menentukan waktu tanam dan panen.', 'wTunggu')],
      stories: [fact('folklore', 'Cerita tutur “Asal Mula Berdirinya Semende” menyebut puyang Semende berasal dari enam orang dari Pagaruyung dan satu dari Besemah. Ini cerita rakyat.', 'wMuaraEnim')],
    },
    photos: [], modules: ['semende'],
  },
  {
    id: 'ogan', name: 'Ogan', category: 'Komunitas budaya', coords: [-4.13, 104.17], anchor: 'Baturaja dan sepanjang Sungai Ogan',
    summary: 'Masyarakat yang bermukim di sepanjang Sungai Ogan, dengan banyak kerabat di Lampung.',
    topics: {
      identity: [fact('tradition', 'Suku Ogan (Hang Ugan) tersebar di OKU, OKI, dan Ogan Ilir sepanjang Sungai Ogan, dan banyak pula di Lampung. Populasinya diperkirakan sekitar 720.000 orang pada sensus 2010. Mereka memiliki aksara Ogan (Surat Ulu).', 'wOgan')],
    },
    photos: [], modules: ['ogan'],
  },
  {
    id: 'danau-ranau', name: 'Danau Ranau', category: 'Bentang alam', coords: [-4.87, 103.93], anchor: 'Perbatasan OKU Selatan dan Lampung Barat',
    summary: 'Danau kaldera terbesar kedua di Sumatra, dibagi dua provinsi.',
    topics: {
      identity: [fact('history', 'Danau Ranau bukan satu kebudayaan. Ia dikelilingi permukiman di Sumatera Selatan dan Lampung.', 'wRanau')],
      history: [fact('history', 'Danau terbentuk oleh letusan besar yang melepaskan sedikitnya 150 km³ material vulkanik dan meruntuhkan ruang magma membentuk kaldera. Gunung Seminung tumbuh di tepi selatannya.', 'wRanau')],
    },
    photos: [], modules: ['intro'],
  },
];

export const regionById = (id: string | null) => REGIONS.find((r) => r.id === id);
