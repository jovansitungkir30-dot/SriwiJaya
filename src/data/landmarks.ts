/**
 * One curated landmark for each of the 13 regencies and 4 cities of South Sumatra.
 * A landmark is one representative element, never a claim that an area has a single culture.
 */
import { fact, type Fact } from './types';

export type LandmarkCategory =
  | 'Arsitektur adat' | 'Bangunan bersejarah' | 'Tempat ibadah' | 'Situs arkeologi' | 'Warisan alam'
  | 'Seni pertunjukan' | 'Kerajinan' | 'Kuliner dan hasil bumi' | 'Warisan transportasi' | 'Kehidupan pesisir' | 'Museum';

/** How firm the basis for choosing this landmark is. */
export type Evidence = 'cukup' | 'terbatas';

export type Section = 'history' | 'architecture' | 'traditions' | 'arts' | 'culinary' | 'stories';

export const SECTIONS: Record<Section, string> = {
  history: 'Latar sejarah',
  architecture: 'Arsitektur dan peninggalan',
  traditions: 'Tradisi dan kebiasaan',
  arts: 'Musik, tari, dan kerajinan',
  culinary: 'Kuliner',
  stories: 'Cerita budaya',
};

export interface Spot {
  title: string;
  topic: string;
  /** Position on the model. */
  at: [number, number, number];
  info: Fact;
}

export interface Question {
  q: string;
  options: string[];
  answer: number;
  why: string;
}

export interface Landmark {
  id: string;
  name: string;
  category: LandmarkCategory;
  /** One line shown on the map. */
  preview: string;
  /** Geographic context. */
  place: string;
  communities: string;
  why: string;
  evidence: Evidence;
  /** What the miniature simplifies or invents. */
  modelNote: string;
  facts: Partial<Record<Section, Fact[]>>;
  spots: Spot[];
  quiz: Question[];
}

const spot = (title: string, topic: string, at: [number, number, number], info: Fact): Spot => ({ title, topic, at, info });
const q = (text: string, options: string[], answer: number, why: string): Question => {
  // Rotate by a stable amount so the right answer does not always sit in one place.
  const k = text.length % options.length;
  return { q: text, options: options.map((_, i) => options[(i + k) % options.length]), answer: (answer - k + options.length) % options.length, why };
};

const MIXED = 'Wilayah ini dihuni beragam komunitas. Susunan komunitasnya belum kami riset dengan sumber yang cukup.';

export const LANDMARKS: Record<string, Landmark> = {
  'kota-palembang': {
    id: 'kota-palembang', name: 'Jembatan Ampera dan Sungai Musi', category: 'Bangunan bersejarah', evidence: 'cukup',
    preview: 'Jembatan di atas Sungai Musi yang menghubungkan Seberang Ulu dan Seberang Ilir.', place: 'Ibu kota provinsi, dibelah Sungai Musi menjadi bagian Ilir dan Ulu.',
    communities: 'Masyarakat Palembang dan banyak komunitas pendatang. Kota ini juga dihuni komunitas Tionghoa, Arab, Jawa, dan lainnya.',
    why: 'Ampera adalah ikon kota yang paling dikenal, dan berdiri di sungai yang menjadi jalan hidup Palembang sejak masa Sriwijaya. Ia mewakili kota modern; warisan Sriwijaya, kesultanan, dan budaya Melayu Palembang punya penanda sendiri di halaman ini.',
    modelNote: 'Menara, geladak, dan kabel disederhanakan. Bandul pemberat dan bagian tengah yang dahulu dapat diangkat tidak digambarkan. Perahu dan tepi sungai hanyalah ilustrasi suasana.',
    facts: {
      history: [
        fact('contemporary', 'Sensus Penduduk 2020 (BPS) mencatat 1.668.848 jiwa di kota ini: 837.031 laki-laki dan 831.817 perempuan.', 'bpsSp2020'),
        
        fact('history', 'Jembatan Ampera menghubungkan Seberang Ulu dan Seberang Ilir yang dipisahkan Sungai Musi. Pembangunannya dimulai pada April 1962 setelah Presiden Soekarno menyetujuinya.', 'wAmpera'),
        fact('history', 'Sejak 1970 bagian tengahnya tidak lagi diangkat untuk memberi jalan kapal besar, dan bandul pemberatnya dibongkar pada 1990 karena dikhawatirkan membahayakan.', 'wAmpera'),
        fact('history', 'Sriwijaya adalah kedatuan bahari yang berpusat di Palembang pada sekitar abad ke-7 sampai ke-11. Bukti tertulis tertua mengenainya adalah Prasasti Kedukan Bukit, yang bertarikh 682.', 'wSriwijaya', 'wKedukan'),
        fact('history', 'Kesultanan Palembang Darussalam diproklamasikan pada 1659 dan dihapus oleh pemerintah kolonial Belanda pada 7 Oktober 1823.', 'wKesultanan'),
      ],
      architecture: [
        fact('contemporary', 'Panjang jembatan disebut 1.117 m, tetapi Setkab (merujuk Kementerian PUPR) menyebut 1.177 m, jadi angka pastinya berbeda antarsumber. Lebarnya 22 m, tinggi menaranya 63 m, dan jarak antarmenara 75 m.', 'wAmpera', 'setkabAmpera'),
        fact('history', 'Benteng Kuto Besak di tepi Sungai Musi dibangun oleh penguasa setempat, bukan oleh Belanda; pembangunan benteng baru dimulai pada 1780 di masa Sultan Muhammad Bahauddin. Temboknya setebal 1,99 m dan setinggi 9,99 m.', 'wBKB'),
        fact('history', 'Rumah Limas adalah rumah tradisional Sumatera Selatan berlantai bertingkat (bengkilas atau kijing), dengan atap limas. Tamu biasanya diterima di teras atau lantai kedua.', 'wLimas', 'unsriLimas'),
      ],
      traditions: [
        fact('tradition', 'Pulau Kemaro, delta kecil di Sungai Musi sekitar 6 km dari Ampera, memiliki pagoda berlantai sembilan, klenteng, dan makam yang dikaitkan dengan legenda Siti Fatimah.', 'wKemaro'),
      ],
      arts: [
        fact('tradition', 'Songket Palembang ditetapkan sebagai Warisan Budaya Takbenda Indonesia pada 2013. Songket dikaitkan dengan masa Sriwijaya, tetapi kaitan itu adalah anggapan umum.', 'wSongket'),
        fact('tradition', 'Lagu Gending Sriwijaya digubah pada 1943; musiknya dikaitkan dengan A. Dahlan Muhibat dan syairnya dengan Nungcik AR, meski pembagian peran itu dilaporkan berbeda-beda. Dulmuluk, teater tradisional Palembang, berawal dari pembacaan syair Abdul Muluk.', 'wGending', 'wDulmuluk'),
      ],
      culinary: [
        fact('tradition', 'Pempek, tekwan, model, celimpungan, burgo, lakso, dan laksan semuanya dicatat sebagai makanan khas Palembang.', 'wPempek', 'wTekwan', 'wModel', 'wCelimpungan', 'wBurgo', 'wLakso', 'wLaksan'),
      ],
      stories: [
        fact('folklore', 'Legenda Pulau Kemaro menceritakan saudagar Tionghoa Tan Bun An dan putri raja Palembang Siti Fatimah. Kisah ini tertulis pada batu di samping klenteng pulau dan diceritakan dengan versi berbeda.', 'wKemaro'),
      ],
    },
    spots: [
      spot('Menara', 'Struktur', [-1.4, 3.7, 0], fact('contemporary', 'Menara Ampera setinggi 63 m dengan jarak antarmenara 75 m.', 'wAmpera')),
      spot('Bagian tengah', 'Sejarah', [0, 1.2, 0], fact('history', 'Bagian tengah jembatan semula dapat diangkat agar kapal besar lewat, tetapi sejak 1970 tidak diangkat lagi.', 'wAmpera')),
      spot('Sungai Musi', 'Lanskap', [0, 0.35, 1.3], fact('history', 'Sungai Musi sepanjang 720 km membelah Palembang menjadi Ilir dan Ulu, dan menjadi sarana transportasi utama sejak masa Sriwijaya.', 'wMusi')),
      spot('Seberang Ulu dan Ilir', 'Makna', [3.9, 1.0, 0], fact('history', 'Ampera dibangun dengan kaki di kawasan 7 Ulu dan 16 Ilir, di pusat kota.', 'wAmpera')),
    ],
    quiz: [
      q('Sungai apa yang dilintasi Jembatan Ampera?', ['Sungai Musi', 'Sungai Ogan', 'Sungai Komering'], 0, 'Ampera menghubungkan Seberang Ulu dan Seberang Ilir di Sungai Musi.'),
      q('Sejak kapan bagian tengah Ampera tidak lagi diangkat?', ['Sejak 1970', 'Sejak 1962', 'Tidak pernah dapat diangkat'], 0, 'Bagian tengahnya semula dapat diangkat, tetapi tidak lagi sejak 1970.'),
      q('Bukti tertulis tertua tentang Sriwijaya yang ditemukan di Palembang adalah…', ['Prasasti Kedukan Bukit', 'Prasasti Kota Kapur', 'Prasasti Telaga Batu'], 0, 'Prasasti Kedukan Bukit bertarikh 682 dan ditemukan di Palembang.'),
    ],
  },

  banyuasin: {
    id: 'banyuasin', name: 'Taman Nasional Sembilang', category: 'Warisan alam', evidence: 'cukup',
    preview: 'Hutan mangrove dan rawa pesisir tempat burung pantai berkumpul.', place: 'Pesisir timur provinsi di tepi Selat Bangka, di antara Sungai Musi dan perbatasan Jambi.',
    communities: 'Penduduk kabupaten ini terdiri atas Melayu Banyuasin (Melayu Pesisir), Jawa, Madura, Bugis, dan Bali. Taman nasional ini penanda alam, bukan simbol satu komunitas.',
    why: 'Banyuasin adalah kabupaten pesisir yang wilayahnya dialiri Sungai Banyuasin dan mengelilingi dua pertiga Kota Palembang. Sembilang adalah penanda alam yang paling jelas terdokumentasi di sana.',
    modelNote: 'Lumpur, alur air, pohon bakau, dan burung disederhanakan. Jumlah akar dan bentuk burung tidak mengikuti spesies tertentu.',
    facts: {
      history: [
        fact('contemporary', 'Sensus Penduduk 2020 (BPS) mencatat 836.914 jiwa di kabupaten ini: 429.859 laki-laki dan 407.055 perempuan.', 'bpsSp2020'),
        
        fact('history', 'Kabupaten Banyuasin dibentuk lewat UU No. 6 Tahun 2002, dimekarkan dari Musi Banyuasin. Namanya berasal dari Sungai Banyuasin: banyu (air) dan asin, merujuk pada air sungai yang terasa asin terutama ke arah pantai.', 'wBanyuasin'),
        fact('history', 'Wilayah Banyuasin mengelilingi sekitar dua pertiga Kota Palembang, sehingga menjadi penyangga ibu kota provinsi.', 'wBanyuasin'),
      ],
      architecture: [],
      traditions: [fact('contemporary', 'Penduduk asli disebut Melayu Banyuasin (Melayu Pesisir), hidup berdampingan dengan penduduk Jawa, Madura, Bugis, dan Bali.', 'wBanyuasin')],
    },
    spots: [
      spot('Hutan bakau', 'Lanskap', [-2.5, 2.0, -1.2], fact('history', 'Taman Nasional Sembilang seluas 2.051 km² di pesisir timur Sumatra, didominasi rawa dan hutan gambut, dan menjadi lahan basah Ramsar bersama Taman Nasional Berbak.', 'wSembilang')),
      spot('Burung pantai', 'Lanskap', [0.3, 1.0, 1.0], fact('history', 'Taman ini dianggap memiliki komunitas burung pantai yang paling kompleks di dunia, dengan 213 spesies yang tercatat.', 'wSembilang')),
      spot('Satwa lain', 'Lanskap', [0.5, 0.4, -1.0], fact('history', 'Taman ini menjadi habitat harimau Sumatra, gajah Asia, tapir, siamang, buaya muara, dan lumba-lumba air tawar.', 'wSembilang')),
    ],
    quiz: [
      q('Nama Banyuasin berasal dari…', ['Sungai Banyuasin yang airnya terasa asin', 'Tambang garam', 'Pantai berpasir putih'], 0, 'Banyu berarti air; air sungainya asin terutama ke arah pantai.'),
      q('Taman Nasional Sembilang dikenal karena…', ['Burung pantai dan lahan basah Ramsar', 'Gunung berapi aktif', 'Candi kuno'], 0, 'Ini lahan basah internasional dengan komunitas burung pantai yang kompleks.'),
      q('Berapa luas wilayah Palembang yang dikelilingi Banyuasin?', ['Sekitar dua pertiga', 'Seluruhnya', 'Sepersepuluh'], 0, 'Batas Banyuasin mengelilingi sekitar dua pertiga wilayah Palembang.'),
    ],
  },

  oki: {
    id: 'oki', name: 'Danau Teluk Gelam dan tradisi Kayuagung', category: 'Warisan alam', evidence: 'cukup',
    preview: 'Danau alami berpohon gelam di tepi jalan lintas timur, di kawasan dengan tradisi arak-arakan Midang.', place: 'Kabupaten terluas di provinsi, dari dataran rawa dekat Palembang sampai pesisir timur.',
    communities: 'Penduduk asli terdiri atas beberapa kelompok, antara lain Melayu dan Melayu Penesak, selain pendatang. Midang disebut sebagai tradisi milik kabupaten ini.',
    why: 'Danau Teluk Gelam adalah penanda alam yang mudah dikenali di jalur lintas timur. Di kabupaten ini, tradisi Midang, Mulah, dan Kungayan memperlihatkan budaya pernikahan setempat.',
    modelNote: 'Danau, dermaga, dan pohon gelam disederhanakan. Pavilion dan perahu hanya ilustrasi; bentuk dermaga aslinya tidak diukur.',
    facts: {
      history: [
        fact('contemporary', 'Sensus Penduduk 2020 (BPS) mencatat 769.348 jiwa di kabupaten ini: 396.310 laki-laki dan 373.038 perempuan.', 'bpsSp2020'),
        
        fact('history', 'Pada masa kolonial wilayah ini termasuk onder afdeeling Komering Ilir dan Ogan Ilir di Keresidenan Palembang; di era kemerdekaan Keresidenan Palembang meliputi 26 marga. Setelah marga dibubarkan, wilayah dibagi menjadi kecamatan.', 'wOki'),
        fact('contemporary', 'OKI adalah kabupaten terluas di Sumatera Selatan dengan luas 17.075,71 km², didominasi dataran rendah dan rawa.', 'wOki'),
      ],
      architecture: [
        fact('history', 'Rumah Seratus Tiang di Desa Sugi Waras, Teluk Gelam, disebut demikian karena benar-benar memiliki seratus tiang penyangga. Rumah ini berawal dari pernikahan putra Pangeran Rejed (suku Rambang) dengan putri suku Kayuagung; penghuninya keturunan ketujuh.', 'wOki'),
      ],
      traditions: [
        fact('tradition', 'Midang adalah arak-arakan yang diiringi musik tradisional seperti tanjidor. Disebut telah ada sejak abad ke-17. Midang Begorok menjadi bagian prosesi pernikahan, sedangkan Midang Bebuke dilakukan pada hari ketiga dan keempat Idulfitri.', 'wOki'),
        fact('tradition', 'Malam mulah adalah malam sebelum akad nikah, ketika keluarga dan tetangga memasak bersama untuk hari persedekahan. Kungayan adalah rombongan bapak-bapak dari pihak calon mempelai perempuan yang menyaksikan ijab kabul.', 'wOki'),
      ],
      arts: [fact('history', 'Tari Penguton disebut lahir pada 1889 dan disempurnakan pada 1920 oleh keluarga Pangeran Bakri untuk menyambut kedatangan seorang gubernur jenderal.', 'wOki')],
      stories: [
        fact('folklore', 'Bukit Batu (Batu Gajah) di Pangkalan Lampam dikaitkan dengan legenda Serunting Sakti atau Si Pahit Lidah. Menurut kepercayaan setempat, ia meninggalkan jejak berupa situs di banyak tempat. Ini cerita rakyat, bukan catatan sejarah.', 'wOki'),
      ],
    },
    spots: [
      spot('Danau', 'Lanskap', [0, 0.5, 0.3], fact('contemporary', 'Danau Teluk Gelam seluas sekitar 250 hektare, berada di tepi Jalan Lintas Timur Sumatra, sekitar 92 km dari Palembang.', 'wTelukGelam', 'wOki')),
      spot('Dermaga', 'Fungsi', [-0.4, 0.7, 3.3], fact('contemporary', 'Pengunjung dapat berolahraga air, memancing, berenang, atau berkeliling danau.', 'wOki')),
      spot('Pohon gelam', 'Lanskap', [-3, 2.3, -1.9], fact('contemporary', 'Di tengah danau terdapat daratan yang ditumbuhi pohon gelam (Melaleuca leucadendron).', 'wOki')),
    ],
    quiz: [
      q('Midang adalah…', ['Arak-arakan diiringi musik tradisional', 'Jenis kain tenun', 'Nama danau'], 0, 'Midang adalah tradisi arak-arakan, antara lain dalam pernikahan.'),
      q('Pohon apa yang tumbuh di daratan tengah Danau Teluk Gelam?', ['Gelam', 'Durian', 'Kelapa sawit'], 0, 'Sumber menyebut pohon gelam (Melaleuca leucadendron).'),
      q('Mengapa Rumah Seratus Tiang diberi nama itu?', ['Karena memiliki seratus tiang penyangga', 'Karena dibangun seratus hari', 'Karena dihuni seratus orang'], 0, 'Sumber menyebut rumah ini benar-benar memiliki seratus tiang.'),
    ],
  },

  'muara-enim': {
    id: 'muara-enim', name: 'Tunggu tubang di Semende', category: 'Arsitektur adat', evidence: 'terbatas',
    preview: 'Rumah, sawah, dan tebat yang dijaga anak perempuan sulung menurut adat Semende.', place: 'Kabupaten di tengah provinsi; Semende Darat di bagian pegunungan selatan.',
    communities: 'Semende adalah salah satu komunitas di wilayah ini. Penduduk kabupaten lebih beragam; sumber menyebut sebagian leluhurnya berasal dari Jawa dan Banten.',
    why: 'Tunggu tubang adalah adat yang paling khas dan terdokumentasi dari Semende di Muara Enim. Pilihan ini terbatas: kami belum menemukan sumber arsitektur Semende yang lebih rinci.',
    modelNote: 'Rumah panggung ini hanya sketsa suasana, bukan replika rumah Semende tertentu. Sumber kami belum memerinci bentuk rumahnya, jadi atap dan dinding adalah ilustrasi.',
    facts: {
      history: [
        fact('contemporary', 'Sensus Penduduk 2020 (BPS) mencatat 612.900 jiwa di kabupaten ini: 312.953 laki-laki dan 299.947 perempuan.', 'bpsSp2020'),
        
        fact('history', 'Nama Muara Enim berasal dari “muara” (pertemuan sungai) dan Sungai Enim yang membelah wilayah ini. Kabupaten ini dahulu bernama Lematang Ilir Ogan Tengah (LIOT).', 'wMuaraEnim'),
        fact('folklore', 'Menurut cerita rakyat “Asal Mula Berdirinya Semende”, para puyang masyarakat Semende adalah enam orang dari Pagaruyung dan satu dari Besemah. Ini cerita tutur, bukan catatan sejarah.', 'wMuaraEnim'),
        fact('history', 'Pada abad ke-13 disebutkan Islam diperkenalkan di Muara Enim, dan wilayah ini pernah berada di bawah Kesultanan Palembang.', 'wMuaraEnim'),
        fact('contemporary', 'Kantor pusat pertambangan batu bara PT Bukit Asam berada di Tanjung Enim, sekitar 15 km dari ibu kota kabupaten.', 'wMuaraEnim'),
      ],
      traditions: [
        fact('tradition', 'Tunggu tubang memberi anak perempuan sulung kuasa menjaga dan mengelola warisan keluarga: rumah, kebun, sawah, kolam ikan, dan tebat. Ia menentukan waktu tanam dan panen serta penyimpanan dan pembagian hasilnya.', 'wTunggu'),
        fact('tradition', 'Rumah tunggu tubang umumnya besar karena menjadi tempat singgah keluarga besar, terutama saat hajatan adat.', 'wTunggu'),
      ],
    },
    spots: [
      spot('Rumah', 'Fungsi ruang', [0, 3.0, 0], fact('tradition', 'Rumah tunggu tubang umumnya besar karena menjadi tempat berkumpul dan menginap keluarga besar.', 'wTunggu')),
      spot('Tebat', 'Fungsi', [2.7, 0.5, 2.2], fact('tradition', 'Tebat (danau buatan) termasuk warisan yang dikelola tunggu tubang, bersama kolam ikan, kebun, dan sawah.', 'wTunggu')),
      spot('Sawah', 'Fungsi', [-0.5, 1.7, -3.2], fact('tradition', 'Anak perempuan sulung menentukan waktu tanam dan panen serta pembagian hasilnya.', 'wTunggu')),
    ],
    quiz: [
      q('Siapa yang menjaga warisan keluarga dalam tunggu tubang?', ['Anak perempuan sulung', 'Anak laki-laki bungsu', 'Kepala desa'], 0, 'Adat ini memberi tugas itu kepada anak perempuan sulung.'),
      q('Tunggu tubang dikenal dalam masyarakat…', ['Semende', 'Komering', 'Bugis'], 0, 'Ia dikenal terutama di kawasan budaya Semende Darat.'),
      q('Apa itu tebat?', ['Danau buatan', 'Alat tenun', 'Jenis kue'], 0, 'Tebat adalah danau buatan yang menjadi bagian warisan keluarga.'),
    ],
  },

  lahat: {
    id: 'lahat', name: 'Megalit Besemah', category: 'Situs arkeologi', evidence: 'cukup',
    preview: 'Arca batu andesit di dataran tinggi Besemah, salah satu kumpulan megalit terbaik di Sumatra bagian selatan.', place: 'Dataran tinggi di kaki Bukit Barisan, bersebelahan dengan Pagar Alam.',
    communities: 'Wilayah budaya Besemah (Pasemah) membentang melintasi Lahat, Pagar Alam, Empat Lawang, dan OKU Selatan, tidak terbatas pada kabupaten ini.',
    why: 'Megalit Besemah adalah penanda yang paling terdokumentasi di Lahat. Sebagian situsnya berada di kota sebelahnya, Pagar Alam, jadi objek ini tidak dimiliki satu daerah saja.',
    modelNote: 'Tiga arca di model ini adalah tafsir artistik bentuk-bentuk megalit Besemah (sikap condong ke depan, kaki ditekuk), bukan replika arca tertentu. Susunan dan ukurannya ilustratif.',
    facts: {
      history: [
        fact('contemporary', 'Sensus Penduduk 2020 (BPS) mencatat 430.071 jiwa di kabupaten ini: 220.015 laki-laki dan 210.056 perempuan.', 'bpsSp2020'),
        
        fact('history', 'Megalit Besemah pertama kali ditulis oleh L. Ullmann (Ulmann), dalam artikel tahun 1850 berjudul "Hindoebelden in de binnenlanden van Palembang". Ia dan peneliti lain menduganya peninggalan masa Hindu, tetapi Van der Hoop pada 1932 menyatakan usianya lebih tua. Penelitian dilanjutkan para arkeolog nasional dan Balai Arkeologi Palembang.', 'wMegalit', 'jbaSukendar'),
        fact('history', 'Survei Balai Arkeologi Palembang (1996) mencatat 19 lingkungan situs, sedangkan Van der Hoop (1930–1931) mencatat 22. Kawasan megalit Pasemah disebut seluas sekitar 80 km² (8.000 ha) dan membentang di Lahat, Pagar Alam, dan Empat Lawang.', 'wMegalit', 'jvadPasemah', 'mongabayPasemah'),
        fact('history', 'Kabupaten Lahat mengalami pemekaran: Kota Pagar Alam pada 2001 dan Kabupaten Empat Lawang pada 2007.', 'wLahat'),
      ],
      architecture: [
        fact('history', 'Situs Tinggihari, Tanjungsirih, dan Gunungkaya berada di atas bukit, sedangkan Belumai, Tanjung Ara, dan Tegurwangi berada di lembah.', 'wMegalit'),
      ],
      traditions: [
        fact('interpretation', 'Penelitian seni rupa menafsirkan patung-patung itu sebagai representasi arwah leluhur dalam kosmologi masyarakat Besemah masa itu, bagian dari pemujaan leluhur. Ini penafsiran peneliti, bukan fakta yang pasti.', 'wMegalit'),
        fact('history', 'Sekitar tahun 1830, pada masa Kesultanan Palembang, di Lahat telah ada marga yang terbentuk dari sumbai dan suku seperti Lematang, Besemah, Lintang, Gumai, Col, dan Kikim.', 'wLahat'),
      ],
    },
    spots: [
      spot('Arca batu', 'Struktur', [-1.4, 2.7, 0.2], fact('history', 'Patung megalitik Besemah dipahat dari batu andesit, sikapnya condong ke depan dengan wajah sedikit menengadah dan kaki ditekuk.', 'wMegalit', 'jvadPasemah')),
      spot('Gaya pahatan', 'Makna', [1.5, 2.1, -0.6], fact('interpretation', 'Para peneliti menilai patungnya bergaya realistis dan dinamis, menampilkan kepala, badan, kaki, dan tangan secara lengkap.', 'wMegalit')),
      spot('Situs di bukit dan lembah', 'Lanskap', [0.2, 1.6, 1.9], fact('history', 'Sebagian situs berada di atas bukit (Tinggihari), sebagian di lembah (Tanjung Ara).', 'wMegalit')),
    ],
    quiz: [
      q('Dari batu apa patung megalitik Besemah dipahat?', ['Andesit', 'Kapur', 'Marmer'], 0, 'Sumber kami menyebut batu andesit.'),
      q('Bagaimana para peneliti menafsirkan patung-patung itu?', ['Sebagai representasi arwah leluhur', 'Sebagai penanda jalan dagang', 'Sebagai hiasan istana'], 0, 'Ini penafsiran, bukan fakta yang pasti.'),
      q('Mengapa megalit ini tidak dimiliki satu daerah saja?', ['Situsnya tersebar di beberapa kabupaten dan kota', 'Semua dibawa dari luar negeri', 'Sudah dipindahkan ke museum'], 0, 'Situsnya mencakup area sekitar 80 km² di dataran tinggi Besemah.'),
    ],
  },

  'musi-rawas': {
    id: 'musi-rawas', name: 'Kebun karet dan lembah Rawas', category: 'Kehidupan pesisir', evidence: 'terbatas',
    preview: 'Perkebunan karet di dataran rendah sampai perbukitan, dialiri sungai-sungai Musi bagian utara.', place: 'Kabupaten di utara provinsi dengan ketinggian 25–1.000 m di atas permukaan laut.',
    communities: MIXED,
    why: 'Sumber awal kami untuk kabupaten ini terbatas pada sejarah administratif dan keadaan alam; belakangan kami menambahkan Candi Bingin Jungut di Muara Kelingi, yang belum dimodelkan. Karet adalah mata pencaharian yang tegas disebutkan, jadi kami memilih kebun karet. Ini pilihan sementara menunggu riset budaya setempat.',
    modelNote: 'Deretan pohon karet, sungai, dan jembatan ini ilustrasi lanskap, bukan lokasi tertentu. Kami belum menemukan landmark budaya Musi Rawas yang terdokumentasi dengan baik.',
    facts: {
      history: [
        fact('contemporary', 'Sensus Penduduk 2020 (BPS) mencatat 395.570 jiwa di kabupaten ini: 202.703 laki-laki dan 192.867 perempuan.', 'bpsSp2020'),
        
        fact('history', 'Musi Rawas termasuk wilayah Keresidenan Palembang (1825–1966), yang dibentuk Belanda setelah Kesultanan Palembang jatuh.', 'wMusiRawas'),
        fact('history', 'Ibu kota kabupaten semula di Lubuklinggau, yang menjadi kota otonom pada 2001, lalu pindah ke Muara Beliti sejak 2005. Pada 2013 Musi Rawas Utara memisahkan diri.', 'wMusiRawas', 'wMuratara'),
        fact('history', 'Candi Bingin Jungut berada di Desa Bingin Jungut, Kecamatan Muara Kelingi, di tepi Sungai Musi pada ketinggian sekitar 47 m dpl. Situsnya terdiri atas dua lokasi (Bingin Jungut 1 dan 2) dan, bersama candi Tingkip dan Lesung Batu di hulu Sungai Musi, termasuk situs keagamaan masa lalu di kawasan ini.', 'nwTingkip'),
      ],
      traditions: [fact('contemporary', 'Tanah di kabupaten ini umumnya cocok untuk perkebunan, khususnya karet, yang menopang ekonomi banyak masyarakatnya.', 'wMusiRawas')],
    },
    spots: [
      spot('Kebun karet', 'Lanskap', [-2.2, 2.0, -1.2], fact('contemporary', 'Perkebunan, khususnya karet, menjadi tumpuan ekonomi banyak warga.', 'wMusiRawas')),
      spot('Sungai', 'Lanskap', [2.8, 0.5, 0], fact('history', 'Sungai Rawas adalah satu dari delapan sungai besar yang bermuara ke Sungai Musi (Batanghari Sembilan).', 'wMusi')),
      spot('Perbukitan', 'Lanskap', [-2.2, 1.8, -3.4], fact('contemporary', 'Ketinggian wilayah berkisar antara 25 dan 1.000 m di atas permukaan laut.', 'wMusiRawas')),
    ],
    quiz: [
      q('Komoditas yang menopang ekonomi banyak warga Musi Rawas adalah…', ['Karet', 'Garam', 'Rempah laut'], 0, 'Tanahnya cocok untuk perkebunan, khususnya karet.'),
      q('Sungai Rawas termasuk dalam…', ['Batanghari Sembilan', 'Daerah aliran Batanghari Jambi', 'Sungai Selat Bangka'], 0, 'Rawas adalah satu dari sembilan sungai besar kawasan Musi.'),
      q('Mengapa landmark Musi Rawas diberi label “terbatas”?', ['Sumber budaya yang kami baca masih sedikit', 'Karena tidak ada sungai', 'Karena sudah ditutup'], 0, 'Kami menandai keterbatasan sumber, bukan mengisinya dengan klaim yang belum terbukti.'),
    ],
  },

  'musi-banyuasin': {
    id: 'musi-banyuasin', name: 'Sungai Musi di Sekayu', category: 'Warisan alam', evidence: 'terbatas',
    preview: 'Sungai Musi yang menghidupi permukiman tepi sungai di ibu kota kabupaten.', place: 'Kabupaten di bagian utara provinsi, beribu kota di Sekayu.',
    communities: MIXED,
    why: 'Musi Banyuasin menyandang nama sungai yang menyatukan sebagian besar provinsi. Sumber budaya spesifik masih sedikit, jadi landmark ini adalah penanda bentang alam dan sungai.',
    modelNote: 'Rumah panggung dan perahu adalah ilustrasi suasana tepi sungai, bukan rekaman Sekayu. Bentuk atap, warna, dan jumlah rumah dikarang untuk komposisi.',
    facts: {
      history: [
        fact('contemporary', 'Sensus Penduduk 2020 (BPS) mencatat 622.206 jiwa di kabupaten ini: 320.561 laki-laki dan 301.645 perempuan.', 'bpsSp2020'),
        
        fact('history', 'Pada awal kemerdekaan Musi Banyuasin terdiri atas dua kewedanaan di Keresidenan Palembang: Musi Ilir yang berkedudukan di Sekayu, dan Banyuasin.', 'wMuba'),
        fact('history', 'Kabupaten ini berluas ±14.265,96 km², bermotto “Serasan Sekate”, dan beribu kota di Sekayu.', 'wMuba'),
      ],
      traditions: [fact('history', 'Sungai Musi (720 km) dijuluki “Batanghari Sembilan”: Musi bersama delapan sungai besar yang bermuara ke dalamnya, yaitu Komering, Rawas, Batanghari Leko, Lakitan, Kelingi, Lematang, Rupit, dan Ogan.', 'wMusi')],
    },
    spots: [
      spot('Sungai', 'Lanskap', [0, 0.35, 0.8], fact('history', 'Sejak masa Sriwijaya sampai sekarang, Sungai Musi dikenal sebagai sarana transportasi utama.', 'wMusi')),
      spot('Rumah panggung', 'Fungsi ruang', [-0.8, 2.1, -2.5], fact('contemporary', 'Ini ilustrasi permukiman tepi sungai. Kami belum memiliki sumber tentang bentuk rumah di Sekayu.', 'wMuba')),
      spot('Perahu', 'Fungsi', [-1.2, 0.9, 0.6], fact('history', 'Sungai Musi menjadi jalur transportasi utama masyarakat.', 'wMusi')),
    ],
    quiz: [
      q('Apa julukan sistem Sungai Musi dan delapan anak sungai besarnya?', ['Batanghari Sembilan', 'Sungai Tujuh', 'Lima Marga'], 0, 'Sembilan sungai besar termasuk Musi sendiri.'),
      q('Ibu kota Musi Banyuasin adalah…', ['Sekayu', 'Baturaja', 'Lahat'], 0, 'Kabupaten ini beribu kota di Sekayu.'),
      q('Panjang Sungai Musi sekitar…', ['720 km', '72 km', '7.200 km'], 0, 'Sumber kami menyebut panjangnya 720 km.'),
    ],
  },

  oku: {
    id: 'oku', name: 'Karst Padang Bindu: Gua Harimau dan Gua Putri', category: 'Warisan alam', evidence: 'cukup',
    preview: 'Perbukitan karst dengan gua hunian prasejarah, termasuk Gua Harimau yang lapisan budayanya berusia sekitar 22.000 tahun.', place: 'Kabupaten di bagian barat daya provinsi; ibu kotanya Baturaja.',
    communities: 'Suku Ogan paling banyak, bersama Komering, Daya, Tionghoa, Jawa, Minang, Batak, dan lainnya.',
    why: 'Nama kabupaten ini diambil dari Sungai Ogan dan Sungai Komering. Baturaja terbelah Sungai Ogan dan Lengkayap. Awalnya kami hanya menemukan daftar wisata Baturaja; setelah menelusuri artikel BRIN dan BPK Wilayah VI kami beralih ke karst Padang Bindu, tempat Gua Harimau (cagar budaya peringkat nasional) dan Gua Putri berada.',
    modelNote: 'Bukit karst, mulut gua, dan jembatan disederhanakan. Ini ilustrasi, bukan replika Gua Harimau, Gua Putri, atau gua tertentu.',
    facts: {
      history: [
        fact('contemporary', 'Sensus Penduduk 2020 (BPS) mencatat 367.603 jiwa di kabupaten ini: 188.494 laki-laki dan 179.109 perempuan.', 'bpsSp2020'),
        
        fact('history', 'Gua Harimau berada di Desa Padang Bindu, Kecamatan Semidang Aji, di perbukitan karst. Nilai pentingnya tersimpan dalam empat lapisan budaya, dari sekitar 22.000 tahun lalu hingga abad-abad awal Masehi (sekitar 164 ± 36 M di lapisan teratas).', 'kmsGuaHarimau'),
        fact('history', 'Gua Harimau ditetapkan sebagai Situs Cagar Budaya oleh Bupati OKU pada 2017 (Keputusan Bupati OKU Nomor 430/338A/XV/2017) dan sebagai cagar budaya peringkat nasional pada 2019 (Kepmendikbud No. 224/P/2019).', 'kmsGuaHarimau'),
        fact('history', 'Sedikitnya sepuluh gua dan ceruk lain di karst Padang Bindu, di antaranya Gua Putri dan Gua Selabe, dinilai berpotensi arkeologis serupa. Kajian BPCB Jambi pada 2014 mendasarinya.', 'kmsGuaHarimau'),
        fact('folklore', 'Nama Gua Putri berasal dari legenda setempat tentang Putri Dayang Merindu dan Serunting Sakti (tokoh Si Pahit Lidah). Ini cerita rakyat, bukan catatan sejarah.', 'mozaikGoaPutri'),
        fact('history', 'Nama Ogan Komering Ulu diambil dari dua sungai besar yang melintasi wilayahnya, Ogan dan Komering. Tahun 1878 ditetapkan sebagai tahun kelahiran nama itu menurut Perda tahun 1997.', 'wOku'),
        fact('history', 'Baturaja, ibu kotanya, dibelah Sungai Ogan dan Sungai Lengkayap, dan memiliki semboyan “Baturaja Kota Beras”.', 'wBaturaja'),
      ],
      traditions: [
        fact('contemporary', 'OKU dikenal sebagai wilayah dengan penduduk Suku Ogan terbanyak di Sumatera Selatan. Di sini juga tinggal suku Komering, Jawa, Lampung, Minang, Batak, dan Bali.', 'wOku', 'wOgan'),
        fact('contemporary', 'Suku Ogan bermukim di sepanjang Sungai Ogan, di Kabupaten OKU, OKI, Ogan Ilir, dan juga banyak di Lampung.', 'wOgan'),
      ],
    },
    spots: [
      spot('Karst Padang Bindu', 'Lanskap', [-1.6, 3.0, -1.5], fact('history', 'Gua Harimau terletak di perbukitan karst Padang Bindu; dari kajian zonasi 2014 sedikitnya ada sepuluh gua dan ceruk lain di kawasan itu yang berpotensi serupa.', 'kmsGuaHarimau')),
      spot('Mulut gua', 'Sejarah', [-1.5, 1.4, 0.6], fact('history', 'Gua Harimau memiliki empat lapisan budaya, dari sekitar 22.000 tahun lalu hingga abad-abad awal Masehi.', 'kmsGuaHarimau')),
      spot('Sungai Ogan', 'Lanskap', [0.4, 0.5, 2.3], fact('history', 'Kota Baturaja dibelah oleh Sungai Ogan dan Sungai Lengkayap.', 'wBaturaja')),
    ],
    quiz: [
      q('Nama Ogan Komering Ulu berasal dari…', ['Dua sungai: Ogan dan Komering', 'Dua gunung', 'Dua kerajaan'], 0, 'Kedua sungai besar itu melintasi wilayah kabupaten.'),
      q('Suku mana yang paling banyak di OKU?', ['Ogan', 'Bugis', 'Madura'], 0, 'OKU dikenal dengan jumlah penduduk Suku Ogan terbanyak di Sumatera Selatan.'),
      q('Lapisan budaya tertua di Gua Harimau, Padang Bindu, berusia sekitar…', ['22.000 tahun', '2.000 tahun', '500 tahun'], 0, 'Empat lapisan budayanya membentang dari sekitar 22.000 tahun lalu hingga abad-abad awal Masehi.'),
      q('Semboyan Baturaja adalah…', ['Baturaja Kota Beras', 'Baturaja Kota Minyak', 'Baturaja Kota Durian'], 0, 'BERAS di sini singkatan dari Bersih, Elok, Rapi, Aman, Sejahtera.'),
    ],
  },

  'oku-timur': {
    id: 'oku-timur', name: 'Bendungan Perjaya dan dataran Belitang', category: 'Warisan transportasi', evidence: 'terbatas',
    preview: 'Bendungan yang mengairi sawah transmigran dan menjadikan OKU Timur salah satu penghasil beras terbesar.', place: 'Kabupaten di tenggara OKU; ibu kotanya Martapura.',
    communities: 'Suku Komering adalah salah satu suku asli. Banyak warga Jawa menetap di Belitang lewat program transmigrasi sejak masa kolonial Belanda.',
    why: 'Bendungan Perjaya disebut sebagai salah satu ikon daerah dan menandai sejarah transmigrasi. Budaya Komering di kabupaten ini belum kami teliti dengan sumber yang cukup, sehingga kami menandainya terbatas.',
    modelNote: 'Pintu air, bendungan, dan petak sawah digambarkan sangat sederhana. Ukuran dan bentuk bendungan asli tidak diukur.',
    facts: {
      history: [
        fact('contemporary', 'Sensus Penduduk 2020 (BPS) mencatat 649.853 jiwa di kabupaten ini: 333.407 laki-laki dan 316.446 perempuan.', 'bpsSp2020'),
        
        fact('history', 'Bendungan Perjaya dibangun pada 1991 untuk mendukung pertanian dan transmigrasi.', 'wOkuTimur'),
        fact('history', 'Warga Jawa terutama di Belitang membuka lahan pertanian melalui program transmigrasi sejak zaman kolonial Belanda.', 'wOkuTimur'),
      ],
      traditions: [fact('contemporary', 'Suku Komering adalah salah satu suku asli kabupaten ini, dan tanah air Komering meliputi sepanjang aliran Sungai Komering di beberapa kabupaten.', 'wOkuTimur', 'wKomering')],
    },
    spots: [
      spot('Bendungan', 'Struktur', [0, 2.3, 0], fact('history', 'Bendungan Perjaya dibangun tahun 1991 untuk pertanian dan transmigrasi.', 'wOkuTimur')),
      spot('Sawah', 'Lanskap', [0, 0.5, 2.1], fact('contemporary', 'OKU Timur menjadi salah satu penghasil beras terbesar di Sumatera Selatan.', 'wOkuTimur')),
      spot('Waduk', 'Lanskap', [0, 1.1, -2.5], fact('history', 'Pengairan ini mendukung pertanian di dataran Belitang.', 'wOkuTimur')),
    ],
    quiz: [
      q('Apa fungsi utama Bendungan Perjaya?', ['Mendukung pertanian dan transmigrasi', 'Membangkitkan listrik tenaga angin', 'Menahan air laut'], 0, 'Dibangun 1991 untuk pertanian dan transmigrasi.'),
      q('Kecamatan yang menerima banyak transmigran Jawa adalah…', ['Belitang', 'Pulau Kemaro', 'Sembilang'], 0, 'Belitang dan sekitarnya membuka lahan lewat transmigrasi.'),
      q('Suku asli yang disebut di OKU Timur adalah…', ['Komering', 'Besemah', 'Semende'], 0, 'Sumber menyebut suku Komering sebagai salah satu suku asli.'),
    ],
  },

  'oku-selatan': {
    id: 'oku-selatan', name: 'Danau Ranau dan Gunung Seminung', category: 'Warisan alam', evidence: 'cukup',
    preview: 'Danau vulkanik terbesar kedua di Sumatra, dengan gunung api di tepinya.', place: 'Perbatasan OKU Selatan dan Lampung Barat, di kaki Bukit Barisan.',
    communities: 'Danau ini dikelilingi permukiman dua provinsi. Wilayah OKU Selatan juga mencakup komunitas Semende Lembak dan penduduk lain.',
    why: 'Danau Ranau adalah penanda alam yang paling jelas di kabupaten ini. Danau ini dibagi dua provinsi, jadi bukan milik satu kabupaten saja.',
    modelNote: 'Danau, gunung, dan pulau digambar sederhana. Pondok di Pulau Marisa dan perahu hanyalah ilustrasi.',
    facts: {
      history: [
        fact('contemporary', 'Sensus Penduduk 2020 (BPS) mencatat 408.981 jiwa di kabupaten ini: 212.333 laki-laki dan 196.648 perempuan.', 'bpsSp2020'),
        
        fact('history', 'Kabupaten OKU Selatan dibentuk lewat UU No. 37 Tahun 2003 dan diresmikan pada 16 Januari 2004, dimekarkan dari Ogan Komering Ulu; ibu kotanya Muaradua. Undang-undangnya, UU No. 37 Tahun 2003, ditetapkan 18 Desember 2003 dan sekaligus membentuk OKU Timur dan Ogan Ilir.', 'wOkuSelatan', 'uu37_2003'),
        fact('history', 'Danau Ranau terbentuk oleh letusan besar yang melepaskan sedikitnya 150 km³ material vulkanik dan meruntuhkan ruang magma, membentuk cekungan kaldera.', 'wRanau'),
      ],
      architecture: [
        fact('contemporary', 'Danau berada pada ketinggian sekitar 540 m dengan kedalaman maksimum sekitar 229 m (sumber lain menyebut 174–228 m). Luasnya sekitar 125,9 km² (satu kajian geologi menyebut sekitar 127 km²).', 'wRanau', 'jpsRanau'),
      ],
      traditions: [fact('contemporary', 'Nelayan danau mencari ikan seperti mujair, kepor, kepiat, dan harongan.', 'wRanau')],
    },
    spots: [
      spot('Danau Ranau', 'Lanskap', [0.8, 0.5, 1], fact('history', 'Danau terbesar kedua di Sumatra setelah Danau Toba, berada di perbatasan OKU Selatan dan Lampung Barat.', 'wRanau')),
      spot('Gunung Seminung', 'Lanskap', [-1.4, 3.7, -2.3], fact('history', 'Gunung Seminung adalah stratovolcano pascakaldera di tepi selatan danau.', 'wRanau')),
      spot('Pulau Marisa', 'Lanskap', [1.2, 1.1, 1.2], fact('contemporary', 'Di tengah danau terdapat Pulau Marisa dengan sumber air panas dan air terjun.', 'wRanau')),
    ],
    quiz: [
      q('Danau Ranau terbentuk oleh…', ['Letusan vulkanik besar dan amblesnya kaldera', 'Galian manusia', 'Aliran sungai biasa'], 0, 'Danau mengisi cekungan kaldera.'),
      q('Pulau di tengah Danau Ranau bernama…', ['Pulau Marisa', 'Pulau Kemaro', 'Pulau Bangka'], 0, 'Pulau Marisa memiliki sumber air panas.'),
      q('Di provinsi mana lagi Danau Ranau berada?', ['Lampung', 'Jambi', 'Bengkulu'], 0, 'Danau ini berbatasan dengan Lampung Barat.'),
    ],
  },

  'ogan-ilir': {
    id: 'ogan-ilir', name: 'Indralaya dan jalur Palembang–Indralaya', category: 'Warisan transportasi', evidence: 'terbatas',
    preview: 'Kota satelit Palembang di dataran rendah, dihubungkan jalan tol dengan ibu kota provinsi.', place: 'Kabupaten di jalur lintas timur Sumatra, sekitar 35 km dari Palembang.',
    communities: MIXED,
    why: 'Kami belum menemukan sumber tepercaya tentang penanda budaya tradisional Ogan Ilir. Pilihan ini jujur tentang peran kabupaten sebagai penyangga Palembang Raya, dan perlu diganti bila riset budaya lebih lanjut tersedia.',
    modelNote: 'Sawah, jalan layang, dan rumah panggung adalah ilustrasi umum, bukan lokasi tertentu.',
    facts: {
      history: [
        fact('contemporary', 'Sensus Penduduk 2020 (BPS) mencatat 416.549 jiwa di kabupaten ini: 211.127 laki-laki dan 205.422 perempuan.', 'bpsSp2020'),
        
        fact('history', 'Ogan Ilir dimekarkan dari Ogan Komering Ilir lewat UU No. 37 Tahun 2003 (ditetapkan 18 Desember 2003). Ibu kotanya Indralaya.', 'wOganIlir', 'uu37_2003'),
        fact('contemporary', 'Indralaya berjarak sekitar 31 km dari Palembang dan termasuk kawasan metropolitan Palembang Raya. Tol Palembang–Indralaya (Palindra) mempersingkat jarak, termasuk bagi mahasiswa Universitas Sriwijaya.', 'wIndralaya'),
      ],
      traditions: [fact('history', 'Suku Ogan bermukim di sepanjang Sungai Ogan, termasuk di Kecamatan Muara Kuang, Ogan Ilir.', 'wOgan')],
    },
    spots: [
      spot('Sawah', 'Lanskap', [-1.3, 0.5, -1.5], fact('contemporary', 'Ogan Ilir berada di dataran rendah jalur lintas timur Sumatra.', 'wOganIlir')),
      spot('Jalan tol', 'Fungsi', [0, 1.9, 1.9], fact('contemporary', 'Tol Palindra menghubungkan Palembang dan Indralaya.', 'wIndralaya')),
      spot('Penyangga ibu kota', 'Makna', [0, 0.4, 0.5], fact('contemporary', 'Ogan Ilir termasuk kawasan Palembang Raya (Patungraya Agung).', 'wIndralaya', 'wPalembang')),
    ],
    quiz: [
      q('Ibu kota Kabupaten Ogan Ilir adalah…', ['Indralaya', 'Baturaja', 'Kayuagung'], 0, 'Indralaya adalah pusat pemerintahan Ogan Ilir.'),
      q('Ogan Ilir dimekarkan dari…', ['Ogan Komering Ilir', 'Lahat', 'Musi Rawas'], 0, 'Dasarnya UU No. 37 Tahun 2003.'),
      q('Tol apa yang menghubungkan Palembang dan Indralaya?', ['Palindra', 'Trans Jawa', 'Cipularang'], 0, 'Palindra mempersingkat jarak kedua kota.'),
    ],
  },

  'empat-lawang': {
    id: 'empat-lawang', name: 'Curug Tanjung Alam dan Air Lintang', category: 'Warisan alam', evidence: 'terbatas',
    preview: 'Air terjun dan pertemuan sungai di kabupaten pegunungan bagian barat provinsi.', place: 'Kabupaten di barat provinsi, dimekarkan dari Lahat, beribu kota di Tebing Tinggi.',
    communities: 'Suku Lintang adalah yang terbanyak (sekitar 55%), bersama Pasemah, Saling, Musi, dan Kisam.',
    why: 'Sumber kami hanya menyebut curug dan pertemuan sungai sebagai wisata alam. Ini penanda alam sementara, bukan klaim tentang kebudayaan Empat Lawang.',
    modelNote: 'Air terjun bertingkat ini ilustrasi umum, bukan rupa Curug Tanjung Alam yang sebenarnya.',
    facts: {
      history: [
        fact('contemporary', 'Sensus Penduduk 2020 (BPS) mencatat 333.622 jiwa di kabupaten ini: 171.711 laki-laki dan 161.911 perempuan.', 'bpsSp2020'),
        
        fact('history', 'Dasar hukum Empat Lawang adalah UU No. 1 Tahun 2007 (ditetapkan 2 Januari 2007). Kabupaten ini diresmikan pada 20 April 2007 setelah RUU-nya disetujui DPR pada 8 Desember 2006, dimekarkan dari Lahat.', 'wEmpatLawang', 'uu1_2007'),
      ],
      traditions: [
        fact('contemporary', 'Penduduknya terutama suku Lintang (Jemo Lintang, sekitar 55%), selain Pasemah, Saling, Musi, dan Kisam.', 'wEmpatLawang'),
        fact('tradition', 'Dikir adalah arak-arakan mengiringi kedua mempelai menuju rumah sebelum ijab kabul.', 'wEmpatLawang'),
      ],
      culinary: [fact('tradition', 'Makanan khas yang disebut sumber antara lain kelicuk, lempeng, serabi, bubur suro, gulai kojo, dan lempuk durian.', 'wEmpatLawang')],
    },
    spots: [
      spot('Air terjun', 'Lanskap', [0, 2.7, -2.0], fact('contemporary', 'Curug Tanjung Alam berada di Kecamatan Lintang Kanan.', 'wEmpatLawang')),
      spot('Pertemuan sungai', 'Lanskap', [0, 0.5, 0.9], fact('contemporary', 'Air Lintang di Kecamatan Pendopo merupakan pertemuan Air Bayau dan Air Lintang.', 'wEmpatLawang')),
      spot('Hutan', 'Lanskap', [-3.3, 2.2, -0.5], fact('contemporary', 'Selain bertani, warga mengandalkan wisata alam setempat.', 'wEmpatLawang')),
    ],
    quiz: [
      q('Empat Lawang dimekarkan dari…', ['Lahat', 'Muara Enim', 'Banyuasin'], 0, 'Diresmikan 20 April 2007.'),
      q('Suku yang terbanyak di Empat Lawang adalah…', ['Lintang', 'Bugis', 'Madura'], 0, 'Sekitar 55% penduduk.'),
      q('Dikir adalah…', ['Arak-arakan pengantin', 'Alat musik', 'Jenis ikan'], 0, 'Dikir mengiringi mempelai sebelum ijab kabul.'),
    ],
  },

  pali: {
    id: 'pali', name: 'Lapangan minyak Pendopo dan Talang Akar', category: 'Warisan transportasi', evidence: 'cukup',
    preview: 'Sumur minyak yang telah ditambang sejak masa Hindia Belanda.', place: 'Kabupaten di tengah provinsi, 160 km dari Palembang dan 67 km dari Prabumulih.',
    communities: MIXED,
    why: 'Minyak adalah identitas PALI yang paling jelas tercatat. Percandian Bumiayu adalah penanda budaya lain yang belum dimodelkan. Penanda ini bersifat ekonomi dan sejarah industri, bukan penanda budaya masyarakat tertentu.',
    modelNote: 'Pompa angguk, menara bor, dan tangki disederhanakan dan tidak menggambarkan fasilitas tertentu.',
    facts: {
      history: [
        fact('contemporary', 'Sensus Penduduk 2020 (BPS) mencatat 194.900 jiwa di kabupaten ini: 98.434 laki-laki dan 96.466 perempuan.', 'bpsSp2020'),
        
        fact('history', 'PALI adalah daerah otonom baru hasil pemekaran Muara Enim, ditetapkan 11 Januari 2013 lewat UU No. 7 Tahun 2013, beribu kota di Talang Ubi.', 'wPali', 'uu7_2013'),
        fact('history', 'Percandian Bumiayu berada di Desa Bumi Ayu, Kecamatan Tanah Abang. Saat artikel BRIN ditulis, lokasinya tercatat di Kabupaten Muara Enim; kecamatan itu kini termasuk PALI. Di Candi 1 ditemukan arca Siwa, Agastya, dan Nandi serta lempengan emas yang menyebut Dewi Prtiwi dan Dewa Agni, sehingga candi itu berlatar Hindu dan diduga berasal sekitar abad ke-8.', 'jbaBumiayu', 'wPali'),
        fact('interpretation', 'Peneliti memandang temuan di Bumiayu sebagai bukti adanya budaya lain di samping Sriwijaya, yang selama ini mendominasi sejarah lokal Sumatera Selatan.', 'jbaBumiayu'),
        fact('history', 'Kawasan Pendopo dan Talang Akar dikenal sebagai penghasil minyak bumi dan telah ditambang sejak masa Hindia Belanda; kini dikelola Pertamina EP.', 'wPali'),
        fact('contemporary', 'Nama Penukal Abab Lematang Ilir adalah nama kabupaten/kota terpanjang kedua di Indonesia (26 karakter dengan spasi).', 'wPali'),
      ],
    },
    spots: [
      spot('Pompa angguk', 'Fungsi', [-1.7, 1.9, 0.3], fact('history', 'Sumur minyak di Pendopo dan Talang Akar telah ditambang sejak masa Hindia Belanda.', 'wPali')),
      spot('Menara bor', 'Sejarah', [2.2, 2.9, 1.8], fact('history', 'Penambangan minyak di kawasan ini berlangsung sejak masa Hindia Belanda.', 'wPali')),
      spot('Tangki', 'Fungsi', [-2.9, 1.5, -2], fact('contemporary', 'Sumur dikelola PT Pertamina EP Asset 2 Pendopo Field.', 'wPali')),
    ],
    quiz: [
      q('Hasil bumi yang menjadi ciri PALI adalah…', ['Minyak bumi', 'Nanas', 'Durian'], 0, 'Pendopo dan Talang Akar dikenal sebagai penghasil minyak.'),
      q('PALI dimekarkan dari…', ['Muara Enim', 'Lahat', 'OKI'], 0, 'Disahkan 11 Januari 2013.'),
      q('Sejak masa apa minyak di kawasan ini ditambang?', ['Hindia Belanda', 'Sriwijaya', 'Kemerdekaan'], 0, 'Penambangannya tercatat sejak masa Hindia Belanda.'),
    ],
  },

  muratara: {
    id: 'muratara', name: 'Sungai Rawas dan Rupit', category: 'Warisan alam', evidence: 'terbatas',
    preview: 'Lanskap sungai di kabupaten termuda hasil pemekaran Musi Rawas.', place: 'Kabupaten di barat laut provinsi, beribu kota di Rupit.',
    communities: MIXED,
    why: 'Sumber awal kami hanya memuat sejarah administratif Muratara; belakangan kami menambahkan kajian arkeologi candi Tingkip dan Lesung Batu di Rawas Ulu, yang belum dimodelkan. Untuk miniatur kami memilih Sungai Rawas, sungai besar yang tercatat di sistem Musi, sebagai penanda sementara dan menandainya terbatas.',
    modelNote: 'Jembatan gantung, rumah panggung, dan tepi sungai adalah ilustrasi umum, bukan lokasi di Muratara. Kami belum memiliki sumber tentang arsitektur setempat.',
    facts: {
      history: [
        fact('contemporary', 'Sensus Penduduk 2020 (BPS) mencatat 188.861 jiwa di kabupaten ini: 96.186 laki-laki dan 92.675 perempuan.', 'bpsSp2020'),
        fact('history', 'Muratara dibentuk lewat UU No. 16 Tahun 2013 (ditetapkan 10 Juli 2013) dengan memisahkan diri dari Musi Rawas. Ibu kotanya berada di Kecamatan Rupit.', 'wMuratara', 'uu16_2013'),
        fact('history', 'Candi Tingkip dan Candi Lesung Batu berada di Kecamatan Rawas Ulu, di tepi Sungai Rawas. Artikel tahun 2017 menuliskannya di Kabupaten Musi Rawas; Rawas Ulu kini termasuk Muratara. Arca Buddha dari Tingkip diperkirakan berasal dari abad ke-8 karena gayanya mirip arca di Tuol Prah Theat, Thailand, dan mungkin buatan setempat.', 'nwTingkip', 'mongabayUluRawas'),
        fact('history', 'Mongabay melaporkan bahwa manusia sudah ada di lanskap Ulu Rawas sekitar 4.000 tahun lalu.', 'mongabayUluRawas'),
      ],
      traditions: [fact('history', 'Sungai Rawas dan Sungai Rupit termasuk delapan sungai besar yang bermuara ke Sungai Musi.', 'wMusi')],
    },
    spots: [
      spot('Sungai Rawas', 'Lanskap', [0, 0.5, 0], fact('history', 'Sungai Rawas termasuk sungai besar yang bermuara ke Sungai Musi.', 'wMusi')),
      spot('Jembatan', 'Fungsi', [0, 2.6, 0], fact('contemporary', 'Ini ilustrasi: sungai besar sering diseberangi dengan jembatan gantung.', 'wMuratara')),
      spot('Permukiman', 'Fungsi', [-3.8, 1.9, -1.9], fact('contemporary', 'Muratara terdiri atas 7 kecamatan dan 89 desa/kelurahan.', 'wMuratara')),
    ],
    quiz: [
      q('Ibu kota Muratara adalah…', ['Rupit', 'Lahat', 'Sekayu'], 0, 'Rupit adalah ibu kota kabupaten ini.'),
      q('Muratara dimekarkan dari…', ['Musi Rawas', 'Musi Banyuasin', 'Lahat'], 0, 'Berpisah pada 2013.'),
      q('Rawas dan Rupit adalah…', ['Anak sungai Musi', 'Nama gunung', 'Nama kota'], 0, 'Keduanya termasuk Batanghari Sembilan.'),
    ],
  },

  'kota-prabumulih': {
    id: 'kota-prabumulih', name: 'Nanas dan ladang minyak Prabumulih', category: 'Kuliner dan hasil bumi', evidence: 'cukup',
    preview: 'Kota yang dijuluki kota nanas dan kota minyak.', place: 'Kota di tengah provinsi, hasil pemekaran Muara Enim.',
    communities: MIXED,
    why: 'Nanas madu dan minyak bumi sama-sama tercatat sebagai ciri Prabumulih. Keduanya mewakili ekonomi kota, bukan satu komunitas budaya.',
    modelNote: 'Tanaman nanas dan pompa angguk digambar sederhana dan tidak menunjuk kebun tertentu.',
    facts: {
      history: [
        fact('contemporary', 'Sensus Penduduk 2020 (BPS) mencatat 193.196 jiwa di kota ini: 97.197 laki-laki dan 95.999 perempuan.', 'bpsSp2020'),
        
        fact('history', 'Prabumulih berstatus kota administratif di bawah Muara Enim lewat PP No. 18 Tahun 1982, lalu menjadi kota lewat UU No. 6 Tahun 2001. Nama Prabumulih diterangkan berarti “tanah yang meninggi”.', 'wPrabumulih'),
      ],
      culinary: [fact('contemporary', 'Nanas madu menjadi komoditas unggulan, dan nanas Prabumulih terkenal manis dengan pemasaran sampai ke Pulau Jawa.', 'wPrabumulih')],
      traditions: [fact('contemporary', 'Wilayah ini berada di Cekungan Sumatra Selatan yang kaya minyak, dengan Prabumulih Field yang dikelola Pertamina EP.', 'wPrabumulih')],
    },
    spots: [
      spot('Nanas', 'Fungsi', [-1.6, 1.1, 0.4], fact('contemporary', 'Nanas madu adalah komoditas unggulan kota ini.', 'wPrabumulih')),
      spot('Pompa angguk', 'Fungsi', [2.5, 2.0, -2.2], fact('contemporary', 'Prabumulih dijuluki kota minyak karena produksi minyak dan gas buminya.', 'wPrabumulih')),
      spot('Tanah subur', 'Lanskap', [0, 0.3, 1.3], fact('contemporary', 'Jenis tanah utama podsolik merah kuning dan aluvial yang subur untuk pertanian.', 'wPrabumulih')),
    ],
    quiz: [
      q('Julukan Prabumulih karena hasil pertaniannya adalah…', ['Kota nanas', 'Kota apel', 'Kota kopi'], 0, 'Nanas Prabumulih terkenal manis.'),
      q('Julukan lain Prabumulih adalah…', ['Kota minyak', 'Kota garam', 'Kota batik'], 0, 'Wilayahnya kaya minyak bumi.'),
      q('Prabumulih menjadi kota lewat…', ['UU No. 6 Tahun 2001', 'UU No. 7 Tahun 2013', 'PP No. 18 Tahun 1982'], 0, 'PP 1982 hanya menjadikannya kota administratif.'),
    ],
  },

  'kota-pagar-alam': {
    id: 'kota-pagar-alam', name: 'Gunung Dempo dan kebun teh', category: 'Warisan alam', evidence: 'cukup',
    preview: 'Gunung tertinggi di Sumatera Selatan, dikelilingi kebun teh di Bukit Barisan.', place: 'Kota di barat daya provinsi, sekitar 298 km dari Palembang.',
    communities: 'Pagar Alam berada di wilayah budaya Besemah, yang juga mencakup Lahat, Empat Lawang, dan OKU Selatan.',
    why: 'Gunung Dempo adalah penanda alam yang paling jelas di Pagar Alam. Peninggalan megalitik di kota ini dibahas di halaman Lahat, karena wilayah Besemah melintasi keduanya.',
    modelNote: 'Kerucut gunung dan petak teh disederhanakan. Kawah, hutan, dan jalur pendakian tidak digambarkan secara akurat.',
    facts: {
      history: [
        fact('contemporary', 'Sensus Penduduk 2020 (BPS) mencatat 143.844 jiwa di kota ini: 73.715 laki-laki dan 70.129 perempuan.', 'bpsSp2020'),
        
        fact('history', 'Kota Pagar Alam dibentuk lewat UU No. 8 Tahun 2001 (ditetapkan 21 Juni 2001), sebelumnya kota administratif di bawah Lahat. Luasnya sekitar 633,66 km².', 'wPagarAlam', 'uu8_2001'),
        fact('history', 'Gunung Dempo (Besemah: Dimpu) berada di Pagar Alam; sumber menyebut tingginya 3.159 atau 3.178 mdpl, sedangkan sebagian laporan lain menyebut angka lebih rendah (sekitar 3.050 hingga 3.140 mdpl). Yang mana pun angkanya, ia tertinggi di Bukit Barisan wilayah ini.', 'wDempo', 'wMegalit'),
      ],
      traditions: [
        fact('contemporary', 'Pagar Alam memiliki banyak objek wisata alam, juga lokasi-lokasi purbakala.', 'wPagarAlam'),
        fact('contemporary', 'Jalan menuju kaki gunung melewati kebun teh dan Pabrik Teh PTPN VII sekitar 8 km dari terminal; di dekat sana terdapat air terjun, danau, dan kawah.', 'wDempo'),
      ],
    },
    spots: [
      spot('Gunung Dempo', 'Lanskap', [0, 4.7, -1.4], fact('history', 'Gunung Dempo setinggi sekitar 3.159–3.178 mdpl, tertinggi di Bukit Barisan sekitar Pagar Alam.', 'wDempo', 'wMegalit')),
      spot('Kebun teh', 'Fungsi', [0, 0.9, 1.2], fact('contemporary', 'Jalan menuju kaki Dempo melewati kebun teh hijau.', 'wDempo')),
      spot('Pabrik teh', 'Fungsi', [-2.3, 1.5, 3], fact('contemporary', 'Pabrik Teh PTPN VII berjarak sekitar 8 km dari terminal Pagar Alam.', 'wDempo')),
    ],
    quiz: [
      q('Gunung tertinggi di sekitar Pagar Alam adalah…', ['Gunung Dempo', 'Gunung Seminung', 'Gunung Kerinci'], 0, 'Dempo adalah puncak tertinggi Bukit Barisan di wilayah ini.'),
      q('Tanaman apa yang tumbuh di lereng Dempo?', ['Teh', 'Tebu', 'Nanas'], 0, 'Jalan menuju gunung melewati kebun teh.'),
      q('Pagar Alam sebelumnya…', ['Kota administratif di Lahat', 'Bagian Muara Enim', 'Bagian OKI'], 0, 'Dibentuk jadi kota lewat UU No. 8 Tahun 2001.'),
    ],
  },

  'kota-lubuklinggau': {
    id: 'kota-lubuklinggau', name: 'Air Terjun Temam', category: 'Warisan alam', evidence: 'cukup',
    preview: 'Tebing batu setinggi 12 meter yang dijuluki “Niagara Kecil” Sumatera Selatan.', place: 'Kota di barat laut provinsi, persimpangan Lintas Tengah Sumatra.',
    communities: MIXED,
    why: 'Air Terjun Temam adalah penanda wisata alam yang tercatat dan punya sejarah dikenal sejak 1920-an. Julukan “Kota Durian” kami tampilkan lewat pohon durian di model.',
    modelNote: 'Tebing bertingkat, tangga, dan pohon durian disederhanakan; jumlah tingkat tidak sama dengan aslinya.',
    facts: {
      history: [
        fact('contemporary', 'Sensus Penduduk 2020 (BPS) mencatat 234.166 jiwa di kota ini: 118.042 laki-laki dan 116.124 perempuan.', 'bpsSp2020'),
        
        fact('history', 'Lubuklinggau memperoleh status kota lewat UU No. 7 Tahun 2001 (ditetapkan 21 Juni 2001; judul undang-undangnya menulis "Lubuk Linggau"), diresmikan 17 Agustus 2001, dimekarkan dari Musi Rawas. Pada 1929 statusnya ibu kota Marga Sindang Kelingi Ilir.', 'wLubuklinggau', 'uu7_2001'),
        fact('history', 'Pada Agresi Belanda II (1947–1949), Lubuklinggau menjadi pusat komando tertinggi tentara Indonesia di Sumatra bagian selatan.', 'wLubuklinggau'),
        fact('history', 'Air Terjun Temam pertama kali dikenalkan Belanda pada 1920-an karena kawasan ini menjadi tempat liburan mereka.', 'wTemam'),
      ],
      architecture: [fact('contemporary', 'Tebing batu air terjun ini setinggi 12 m dengan lebar 25 m, dan jembatan gantung membentang sekitar 50 m di atasnya.', 'wTemam')],
      culinary: [fact('contemporary', 'Lubuklinggau dijuluki Kota Durian karena menjadi penghasil durian setiap musimnya.', 'wLubuklinggau')],
    },
    spots: [
      spot('Air terjun', 'Lanskap', [0, 2.0, -2.5], fact('contemporary', 'Tebing setinggi 12 m dan lebar 25 m membuat Temam dijuluki “Niagara Kecil”.', 'wTemam')),
      spot('Jembatan dan tangga', 'Fungsi', [2.6, 2.0, -1.3], fact('contemporary', 'Jembatan gantung di atas aliran air terjun membentang sekitar 50 m.', 'wTemam')),
      spot('Durian', 'Fungsi', [-2.6, 3.3, 1.4], fact('contemporary', 'Lubuklinggau dijuluki Kota Durian.', 'wLubuklinggau')),
    ],
    quiz: [
      q('Julukan Air Terjun Temam adalah…', ['Niagara Kecil', 'Air Terjun Pelangi', 'Curug Seribu'], 0, 'Karena bentangan dinding batu yang lebar.'),
      q('Siapa yang pertama mengenalkan Temam sebagai tempat liburan?', ['Belanda', 'Portugis', 'Jepang'], 0, 'Sekitar 1920-an.'),
      q('Julukan Lubuklinggau karena buahnya…', ['Kota Durian', 'Kota Nanas', 'Kota Salak'], 0, 'Kota ini menghasilkan durian setiap musimnya.'),
    ],
  },
};

export const landmarkById = (id: string | null) => (id ? LANDMARKS[id] : undefined);
