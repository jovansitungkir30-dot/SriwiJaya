/**
 * Editorial content for each of the 13 regencies and 4 cities of South Sumatra.
 * A food or tradition link always says why it appears here. `daerah` means the source ties it to this
 * place; `komunitas` means the source ties it to a community that the area's sources say lives here,
 * which does NOT make it exclusive to, or typical of, the whole area. `luas` means it is also practised or
 * eaten across a wider region. Where our sources are thin, an area's text says so instead of filling the gap.
 */
import type { CustomId, FoodId } from './heritage';
import type { SourceId } from './sources';
import type { Knowledge } from './types';

export interface Moment {
  when: string;
  title: string;
  text: string;
  kind: Knowledge;
  sources: SourceId[];
}

export type Basis = 'daerah' | 'komunitas' | 'luas';
export type Link<T> = [id: T, basis: Basis, why: string];

export interface Sight {
  name: string;
  kind?: string;
  /** Location within the area, as precisely as the source gives it. */
  where?: string;
  text: string;
  why?: string;
  sources: SourceId[];
  photo?: string;
}

export interface Topic {
  title: string;
  text: string;
  /** How this connects to local identity. */
  link: string;
  sources: SourceId[];
  photo?: string;
}

export interface AreaContent {
  /** What makes this area worth opening, in its own words. */
  lead: string;
  people: { text: string; sources: SourceId[] };
  timeline: Moment[];
  traditions: Link<CustomId>[];
  foods: Link<FoodId>[];
  places: Sight[];
  /** One or two sentences on what sets the area apart. */
  identity: string;
  /** Short landscape characteristics for the header. */
  terrain: string[];
  /** How environment, work, and custom meet in daily life. */
  life: Topic[];
}

const m = (when: string, title: string, text: string, kind: Knowledge, ...sources: SourceId[]): Moment => ({ when, title, text, kind, sources });
const people = (text: string, ...sources: SourceId[]) => ({ text, sources });
const sight = (name: string, kind: string, where: string, text: string, why: string, ...sources: SourceId[]): Sight => ({ name, kind, where, text, why, sources });
const topic = (title: string, text: string, link: string, ...sources: SourceId[]): Topic => ({ title, text, link, sources });

export const AREAS: Record<string, AreaContent> = {
  'kota-palembang': {
    lead: 'Kota di tepi Sungai Musi yang diyakini sebagai pusat Sriwijaya, lalu ibu kota kesultanan, dan kini ibu kota provinsi.',
    people: people('Palembang dihuni masyarakat Melayu Palembang bersama komunitas Tionghoa, Arab, Jawa, dan banyak pendatang lain. Kesultanan Palembang disebut berpenduduk heterogen sejak awal. Menurut Sensus Penduduk 2020 (BPS), penduduknya 1.668.848 jiwa (837.031 laki-laki, 831.817 perempuan).', 'wPalembang', 'wKesultanan', 'bpsSp2020'),
    identity: 'Sungai Musi membelah kota menjadi Ilir dan Ulu. Dari Sriwijaya sampai kesultanan, sungai ini menjadi jalan hidup kota, dan makanan, kain, serta seni pertunjukannya tumbuh dari sana.',
    terrain: ['Dataran rendah', 'Tepi Sungai Musi', 'Rawa dan tanah aluvial'],
    timeline: [
      m('Abad ke-7', 'Sriwijaya', 'Sriwijaya adalah kedatuan bahari yang berpusat di muara Sungai Musi. Pendeta I Tsing menulis mengunjunginya pada 671. Prasasti Kedukan Bukit, yang ditemukan pada akhir 1920 (tanggal pastinya berbeda antarsumber), menjadi bukti tertulis tertua dalam bahasa Melayu Kuno.', 'history', 'wSriwijaya', 'wKedukan'),
      m('1659', 'Kesultanan Palembang Darussalam', 'Kesultanan diproklamasikan oleh Sri Susuhunan Abdurrahman pada 1659, dan dihapus pemerintah kolonial Belanda pada 7 Oktober 1823.', 'history', 'wKesultanan'),
      m('1780', 'Benteng Kuto Besak', 'Pembangunan benteng dimulai pada masa Sultan Muhammad Bahauddin. Bangunan ini dibuat oleh penguasa setempat, bukan oleh Belanda.', 'history', 'wBKB'),
      m('1962', 'Jembatan Ampera', 'Pembangunan dimulai pada April 1962 setelah disetujui Presiden Soekarno. Sejak 1970 bagian tengahnya tidak lagi diangkat.', 'history', 'wAmpera'),
    ],
    traditions: [
      ['songket', 'daerah', 'Songket Palembang dicatat sebagai Warisan Budaya Takbenda Indonesia tahun 2013.'],
      ['tajung', 'daerah', 'Kain tenun khas Palembang yang dikaitkan dengan masa kesultanan.'],
      ['dulmuluk', 'daerah', 'Teater tradisional yang tumbuh di Palembang.'],
      ['gending', 'daerah', 'Lagu dan tarian penyambutan yang diciptakan di Palembang.'],
      ['tanggai', 'luas', 'Dipakai di banyak daerah di Sumatera Selatan, termasuk Palembang.'],
    ],
    foods: [
      ['pempek', 'daerah', 'Makanan khas Palembang, kini ada di banyak tempat.'],
      ['tekwan', 'daerah', 'Makanan khas Palembang.'],
      ['model', 'daerah', 'Makanan khas Palembang dari adonan serupa pempek.'],
      ['celimpungan', 'luas', 'Banyak dijumpai di Palembang, tetapi dikenal di Sumatera Selatan.'],
      ['burgo', 'daerah', 'Warisan Budaya Takbenda dari Sumatera Selatan (2021), sering dijual di warung Palembang.'],
      ['lakso', 'daerah', 'Sarapan populer di Palembang.'],
      ['laksan', 'daerah', 'Makanan khas Palembang.'],
      ['tempoyak', 'luas', 'Tercatat sebagai bagian tradisi kuliner Palembang; juga dikenal di Jambi dan Lampung.'],
    ],
    places: [
      sight('Jembatan Ampera', 'Bangunan', 'Tengah kota, menghubungkan Seberang Ulu dan Ilir', 'Jembatan sepanjang sekitar 1,1 km (1.117 atau 1.177 m, tergantung sumber) dengan menara setinggi 63 m, ikon kota.', 'Mudah dikenali dan terdokumentasi baik.', 'wAmpera'),
      sight('Benteng Kuto Besak', 'Bangunan', 'Tepi Sungai Musi, Jl. Sultan Mahmud Badaruddin', 'Benteng yang dibangun penguasa setempat, dengan tembok setebal 1,99 m.', 'Peninggalan kesultanan di tepi sungai.', 'wBKB'),
      sight('Museum Sultan Mahmud Badaruddin II', 'Museum', 'Bekas Benteng Kuto Lama', 'Museum di bekas rumah residen kolonial abad ke-19, berdiri di atas bekas Benteng Kuto Lama.', 'Menyimpan sejarah kesultanan.', 'wSMB2'),
      sight('Masjid Agung Palembang', 'Tempat ibadah', 'Kawasan 19 Ilir', 'Masjid terbesar di Palembang, didirikan abad ke-18 oleh Sultan Mahmud Badaruddin I Jayo Wikramo.', 'Kampung lama Melayu Palembang dan Arab.', 'wMasjidAgung'),
      sight('Pulau Kemaro', 'Situs', 'Delta kecil di Sungai Musi, sekitar 6 km dari Ampera', 'Pulau dengan pagoda berlantai sembilan, klenteng, dan makam yang dikaitkan dengan legenda Siti Fatimah.', 'Pertemuan budaya Tionghoa dan Palembang.', 'wKemaro'),
    ],
    life: [
      topic('Hidup di tepi Musi', 'Sungai Musi sepanjang 720 km membelah kota dan sejak masa Sriwijaya menjadi sarana transportasi utama.', 'Kota ini tumbuh mengelilingi sungai.', 'wMusi'),
      topic('Rumah Limas', 'Rumah tradisional Sumatera Selatan berlantai bertingkat (bengkilas atau kijing) yang berbentuk panggung. Tamu biasanya diterima di teras atau lantai kedua, sedangkan lantai bertingkat (bengkilas) hanya dipakai untuk kepentingan keluarga seperti hajatan.', 'Susunan lantai mencerminkan tata kehidupan sosial.', 'wLimas'),
    ],
  },

  banyuasin: {
    lead: 'Kabupaten pesisir yang mengelilingi dua pertiga Kota Palembang, dengan mangrove Sembilang di tepi Selat Bangka.',
    people: people('Penduduk asli adalah Melayu Banyuasin (Melayu Pesisir). Jawa, Madura, Bugis, dan Bali juga menetap di sini. Menurut Sensus Penduduk 2020 (BPS), penduduknya 836.914 jiwa (429.859 laki-laki, 407.055 perempuan).', 'wBanyuasin', 'bpsSp2020'),
    identity: 'Kabupaten penyangga Palembang di dataran rendah pesisir, bernama dari sungai berair asin.',
    terrain: ['Pesisir dan rawa', 'Hutan bakau', 'Dataran rendah'],
    timeline: [m('2002', 'Menjadi kabupaten', 'Dimekarkan dari Musi Banyuasin lewat UU No. 6 Tahun 2002.', 'history', 'wBanyuasin')],
    traditions: [],
    foods: [],
    places: [sight('Taman Nasional Sembilang', 'Warisan alam', 'Pesisir timur Sumatra', 'Taman nasional seluas 2.051 km² yang berupa rawa dan hutan gambut, lahan basah Ramsar, dengan komunitas burung pantai yang sangat beragam.', 'Penanda alam terdokumentasi paling jelas.', 'wSembilang')],
    life: [topic('Penyangga ibu kota', 'Banyak pembangunan provinsi, seperti LRT dan pelabuhan Tanjung Api-Api, dilakukan di pinggir Banyuasin yang berbatasan dengan Palembang.', 'Kabupaten ini mendukung pertumbuhan Palembang.', 'wBanyuasin')],
  },

  oki: {
    lead: 'Kabupaten terluas di Sumatera Selatan, dari rawa dekat Palembang sampai pesisir timur, dengan tradisi pernikahan Midang yang meriah.',
    people: people('Penduduk asli antara lain Melayu dan Melayu Penesak; suku Komering juga bermukim di sepanjang sungainya. Ada pula banyak pendatang. Menurut Sensus Penduduk 2020 (BPS), penduduknya 769.348 jiwa (396.310 laki-laki, 373.038 perempuan).', 'wOki', 'wKomering', 'bpsSp2020'),
    identity: 'Dataran rawa luas dengan kehidupan sungai dan danau, serta adat pernikahan yang kaya istilah: midang, mulah, kungayan.',
    terrain: ['Dataran rendah', 'Rawa dan sungai', 'Pesisir timur'],
    timeline: [
      m('Masa kolonial', 'Onder afdeeling', 'Wilayah ini termasuk onder afdeeling Komering Ilir dan Ogan Ilir dalam Keresidenan Palembang.', 'history', 'wOki'),
      m('Abad ke-17', 'Awal Midang', 'Tradisi Midang disebut telah ada sejak abad ke-17, berawal dari persyaratan keluarga perempuan dalam menikahkan anak mereka.', 'tradition', 'wOki'),
    ],
    traditions: [['tanggai', 'luas', 'Tarian penyambutan dari Sumatera Selatan yang dipakai dalam pernikahan adat.']],
    foods: [['pempek', 'luas', 'Hidangan khas Sumatera Selatan yang juga dikenal di sini.']],
    places: [
      sight('Danau Teluk Gelam', 'Warisan alam', 'Kecamatan Teluk Gelam / Tanjung Lubuk, tepi Jalan Lintas Timur', 'Danau alami sekitar 250 hektare, sekitar 92 km dari Palembang, dengan daratan berpohon gelam di tengahnya.', 'Penanda alam yang mudah dikunjungi.', 'wTelukGelam', 'wOki'),
      sight('Rumah Seratus Tiang', 'Arsitektur', 'Desa Sugi Waras, Teluk Gelam', 'Rumah bersejarah dengan seratus tiang, terkait pernikahan Pangeran Rejed dari suku Rambang dan putri suku Kayuagung.', 'Contoh rumah besar yang terdokumentasi.', 'wOki'),
      sight('Bukit Batu (Batu Gajah)', 'Situs', 'Pangkalan Lampam', 'Situs yang dikaitkan dengan legenda Serunting Sakti atau Si Pahit Lidah.', 'Cerita rakyat, bukan catatan sejarah.', 'wOki'),
    ],
    life: [
      topic('Midang, mulah, dan kungayan', 'Midang adalah arak-arakan diiringi musik seperti tanjidor. Malam mulah adalah malam persiapan sebelum akad nikah, dan kungayan adalah rombongan bapak-bapak pihak perempuan yang menyaksikan ijab kabul.', 'Tiga tahap yang menunjukkan peran keluarga dan tetangga.', 'wOki'),
    ],
  },

  'muara-enim': {
    lead: 'Pertemuan Sungai Enim dengan banyak sungai, dan rumah bagi masyarakat Semende yang menjaga adat tunggu tubang.',
    people: people('Semende (terutama Semende Darat) adalah salah satu komunitas di sini. Sumber menyebut sebagian leluhur penduduk berasal dari Jawa dan Banten, dan cerita tutur Semende menyebut leluhur dari Pagaruyung dan Besemah. Menurut Sensus Penduduk 2020 (BPS), penduduknya 612.900 jiwa (312.953 laki-laki, 299.947 perempuan).', 'wMuaraEnim', 'wSemende', 'bpsSp2020'),
    identity: 'Kabupaten dengan jumlah tetangga terbanyak di Indonesia dan adat warisan yang unik: anak perempuan sulung sebagai penjaga harta keluarga.',
    terrain: ['Perbukitan dan dataran', 'Sungai Enim dan Lematang', 'Tambang batu bara'],
    timeline: [
      m('Abad ke-13', 'Islam diperkenalkan', 'Sumber menyebut Islam mulai diperkenalkan di Muara Enim pada abad ke-13.', 'interpretation', 'wMuaraEnim'),
      m('Masa kesultanan', 'Wilayah Kesultanan Palembang', 'Penduduk punya hubungan dagang dengan Kayuagung dan Palembang, dan wilayah ini pernah menjadi bagian Kesultanan Palembang.', 'history', 'wMuaraEnim'),
    ],
    traditions: [['tunggu', 'komunitas', 'Adat masyarakat Semende, terutama Semende Darat.']],
    foods: [],
    places: [sight('Kawasan Semende Darat', 'Kawasan adat', 'Pegunungan selatan kabupaten', 'Kawasan budaya tempat tunggu tubang dijaga.', 'Pusat adat Semende.', 'wSemende', 'wTunggu')],
    life: [topic('Tunggu tubang', 'Anak perempuan sulung mengelola rumah, kebun, sawah, kolam, dan tebat keluarga, serta menentukan waktu tanam dan panen.', 'Warisan dijaga turun-temurun lewat garis ibu.', 'wTunggu')],
  },

  lahat: {
    lead: 'Dataran tinggi Besemah dengan arca-arca batu andesit yang menjadi salah satu kumpulan megalit penting di Sumatra.',
    people: people('Wilayah ini dihuni beberapa kelompok yang tercatat sebagai marga sejak 1830-an: Lematang, Besemah, Lintang, Gumai, Col, dan Kikim. Menurut Sensus Penduduk 2020 (BPS), penduduknya 430.071 jiwa (220.015 laki-laki, 210.056 perempuan).', 'wLahat', 'wBesemah', 'bpsSp2020'),
    identity: 'Tanah Besemah, tempat arca dan batu besar berdiri sejak masa lampau, dan kumpulan marga yang membentuk pemerintahan awalnya.',
    terrain: ['Dataran tinggi', 'Kaki Bukit Barisan', 'Batuan beku andesit'],
    timeline: [
      m('1850', 'Penulisan awal', 'L. Ullmann menulis tentang peninggalan megalitik Besemah, dan Van der Hoop pada 1932 menilai usianya lebih tua dari dugaan semula.', 'history', 'wMegalit'),
      m('Sekitar 1830', 'Marga-marga', 'Pada masa Kesultanan Palembang telah ada marga yang terbentuk dari sumbai dan suku-suku setempat.', 'history', 'wLahat'),
      m('2001 – 2007', 'Pemekaran', 'Kota Pagar Alam dimekarkan pada 2001 dan Kabupaten Empat Lawang pada 2007.', 'history', 'wLahat'),
    ],
    traditions: [],
    foods: [],
    places: [
      sight('Situs megalit Besemah', 'Situs arkeologi', 'Dataran tinggi Besemah, area sekitar 80 km²', 'Sedikitnya 19 situs tercatat pada 1996, sebagian di bukit (Tinggihari, Tanjungsirih, Gunungkaya), sebagian di lembah (Belumai, Tanjung Ara, Tegurwangi).', 'Sebagian situs berada di Pagar Alam; objek ini milik wilayah Besemah.', 'wMegalit'),
      sight('Suaka Margasatwa Isau-Isau', 'Warisan alam', 'Kabupaten Lahat', 'Kawasan konservasi di wilayah kabupaten.', 'Disebut dalam ringkasan kabupaten.', 'wLahat'),
    ],
    life: [topic('Batu dan kepercayaan leluhur', 'Para peneliti menafsirkan patung megalitik sebagai wujud arwah leluhur dalam kosmologi masyarakat Besemah masa itu.', 'Penafsiran peneliti; bukan fakta yang pasti.', 'wMegalit')],
  },

  'musi-rawas': {
    lead: 'Kabupaten perkebunan karet di utara provinsi, yang ibu kotanya sempat berpindah dari Lubuklinggau ke Muara Beliti.',
    people: people('Susunan komunitas Musi Rawas belum kami riset dengan sumber yang cukup. Menurut Sensus Penduduk 2020 (BPS), penduduknya 395.570 jiwa (202.703 laki-laki, 192.867 perempuan).', 'wMusiRawas', 'bpsSp2020'),
    identity: 'Wilayah dengan ketinggian 25–1.000 m, dialiri Sungai Rawas, dengan ekonomi yang bertumpu pada perkebunan.',
    terrain: ['Dataran rendah sampai perbukitan', 'Aluvial dan podsolik', 'Perkebunan karet'],
    timeline: [
      m('1825 – 1966', 'Keresidenan Palembang', 'Musi Rawas termasuk wilayah Keresidenan Palembang.', 'history', 'wMusiRawas'),
      m('2001 – 2005', 'Ibu kota berpindah', 'Lubuklinggau menjadi kota otonom pada 2001, dan ibu kota kabupaten pindah ke Muara Beliti sejak 2005.', 'history', 'wMusiRawas', 'wLubuklinggau'),
      m('Sekitar abad ke-8', 'Candi di hulu Sungai Musi', 'Candi Bingin Jungut di Muara Kelingi, bersama Tingkip dan Lesung Batu, termasuk situs keagamaan masa lalu di hulu Sungai Musi.', 'history', 'nwTingkip'),
      m('2013', 'Muratara berpisah', 'Musi Rawas Utara resmi berpisah dari Musi Rawas.', 'history', 'wMuratara', 'uu16_2013'),
    ],
    traditions: [],
    foods: [],
    places: [sight('Candi Bingin Jungut', 'Warisan sejarah', 'Desa Bingin Jungut, Kecamatan Muara Kelingi', 'Dua candi (Bingin Jungut 1 dan 2) yang diapit Sungai Musi, pada ketinggian sekitar 47 m dpl.', 'Salah satu dari tiga candi di hulu Musi yang dikaji arkeolog.', 'nwTingkip')],
    life: [topic('Hidup dari karet', 'Tanahnya umumnya cocok untuk perkebunan, khususnya karet, dan banyak warga menggantungkan penghidupan padanya.', 'Ekonomi kabupaten bertumpu pada kebun.', 'wMusiRawas')],
  },

  'musi-banyuasin': {
    lead: 'Kabupaten yang namanya berasal dari Sungai Musi dan Banyuasin, beribu kota di Sekayu dengan motto Serasan Sekate.',
    people: people('Susunan komunitas Musi Banyuasin belum kami riset dengan sumber yang cukup. Menurut Sensus Penduduk 2020 (BPS), penduduknya 622.206 jiwa (320.561 laki-laki, 301.645 perempuan).', 'wMuba', 'bpsSp2020'),
    identity: 'Wilayah di aliran Sungai Musi, dengan luas lebih dari 14 ribu km² di antara 103°–105° BT.',
    terrain: ['Dataran rendah', 'Sungai Musi dan anak sungai', 'Rawa'],
    timeline: [m('1945 – 1950', 'Dua kewedanaan', 'Pada awal kemerdekaan kabupaten terdiri atas Kewedanaan Musi Ilir (Sekayu) dan Kewedanaan Banyuasin, di bawah Keresidenan Palembang.', 'history', 'wMuba')],
    traditions: [],
    foods: [],
    places: [sight('Sungai Musi', 'Sungai', 'Mengalir melalui kabupaten', 'Sungai sepanjang 720 km yang dijuluki Batanghari Sembilan bersama delapan sungai besar yang bermuara ke dalamnya.', 'Bentang alam yang menyatukan banyak daerah.', 'wMusi')],
    life: [topic('Serasan sekate', 'Motto kabupaten ini adalah “serasan sekate”, dan pembangunannya bersemboyan Kota Randik.', 'Cara daerah menyebut dirinya.', 'wMuba')],
  },

  oku: {
    lead: 'Kabupaten di pertemuan Sungai Ogan dan Komering, tempat masyarakat Ogan paling banyak bermukim.',
    people: people('Suku Ogan paling banyak, bersama Komering, Daya, Tionghoa, Jawa, Minang, Batak, dan Bali. Kampung Jawa di Lubuk Rukam disinyalir sudah ada sejak 1556. Menurut Sensus Penduduk 2020 (BPS), penduduknya 367.603 jiwa (188.494 laki-laki, 179.109 perempuan).', 'wOku', 'wOgan', 'bpsSp2020'),
    identity: 'Wilayah yang namanya diambil dari dua sungai, dan kota Baturaja yang dibelah Sungai Ogan dan Lengkayap.',
    terrain: ['Perbukitan kapur', 'Lembah sungai', 'Dataran Baturaja'],
    timeline: [
      m('Sekitar 22.000 tahun lalu', 'Hunian di Gua Harimau', 'Lapisan budaya tertua di Gua Harimau, Padang Bindu, berusia sekitar 22.000 tahun; lapisan teratasnya berasal dari abad-abad awal Masehi.', 'history', 'kmsGuaHarimau'),
      m('2017 / 2019', 'Cagar budaya', 'Gua Harimau ditetapkan sebagai cagar budaya oleh Bupati OKU pada 2017 dan sebagai cagar budaya peringkat nasional pada 2019.', 'history', 'kmsGuaHarimau'),
      m('1878 / 1950', 'Nama dan pembentukan', 'Tahun 1878 ditetapkan sebagai tahun lahir nama Ogan Komering Ulu menurut Perda 1997. Kabupaten terbentuk lewat UU No. 11 Tahun 1950.', 'history', 'wOku'),
    ],
    traditions: [],
    foods: [],
    places: [
      sight('Gua Harimau', 'Situs arkeologi', 'Desa Padang Bindu, Kecamatan Semidang Aji', 'Gua di perbukitan karst Padang Bindu dengan empat lapisan budaya, dari sekitar 22.000 tahun lalu sampai abad-abad awal Masehi (Paleolitik, Preneolitik, Neolitik, hingga masa logam).', 'Cagar budaya peringkat nasional (2019) dengan lapisan hunian hingga sekitar 22.000 tahun lalu.', 'kmsGuaHarimau'),
      sight('Gua Putri dan gua-gua Padang Bindu', 'Situs arkeologi', 'Desa Padang Bindu, Kecamatan Semidang Aji', 'Selain Gua Harimau, kawasan karst ini memiliki Gua Putri dan Gua Selabe, dikaji sebagai gua hunian manusia prasejarah. Nama Gua Putri berasal dari legenda setempat tentang Putri Dayang Merindu dan Serunting Sakti.', 'Kajian arkeologi dan cerita rakyat bertemu di satu kawasan; legendanya tidak boleh dibaca sebagai fakta sejarah.', 'mozaikGoaPutri', 'kmsGuaHarimau'),
      sight('Wisata sekitar Baturaja', 'Warisan alam', 'Sekitar Baturaja', 'Lesung Bintang, Gua Kelambit, Bukit Katung, Bukit Pelawi, dan Bukit Balau.', 'Daftar tujuan wisata di ibu kota kabupaten.', 'wBaturaja'),
    ],
    life: [topic('Sungai Ogan', 'Suku Ogan bermukim di sepanjang Sungai Ogan sampai ke Lampung.', 'Sungai menjadi penanda tanah air masyarakat Ogan.', 'wOgan')],
  },

  'oku-timur': {
    lead: 'Lumbung beras dengan bendungan dan sejarah transmigrasi Belitang, di tanah Komering.',
    people: people('Suku Komering adalah salah satu suku asli. Banyak warga Jawa di Belitang dan sekitarnya hasil transmigrasi sejak masa kolonial. Menurut Sensus Penduduk 2020 (BPS), penduduknya 649.853 jiwa (333.407 laki-laki, 316.446 perempuan).', 'wOkuTimur', 'wKomering', 'bpsSp2020'),
    identity: 'Perpaduan tanah Komering dengan permukiman transmigran Jawa di dataran subur.',
    terrain: ['Dataran subur', 'Sawah beririgasi', 'Sungai Komering'],
    timeline: [m('1991', 'Bendungan Perjaya', 'Bendungan dibangun untuk mendukung pertanian dan transmigrasi.', 'history', 'wOkuTimur')],
    traditions: [],
    foods: [],
    places: [sight('Bendungan Perjaya', 'Infrastruktur', 'Belitang', 'Bendungan irigasi yang disebut ikon daerah.', 'Menandai pertanian padi.', 'wOkuTimur', 'wBelitang')],
    life: [topic('Padi dan transmigrasi', 'Belitang berjarak sekitar 185 km dari Palembang. Warga Jawa yang datang membuka lahan pertanian sejak masa kolonial, dan kini kabupaten ini penghasil beras terbesar.', 'Dua komunitas membentuk lanskap pertanian.', 'wBelitang', 'wOkuTimur')],
  },

  'oku-selatan': {
    lead: 'Kabupaten di tepi Danau Ranau, danau vulkanik terbesar kedua di Sumatra.',
    people: people('Penduduk meliputi komunitas Semende Lembak dan lainnya. Danau Ranau dibagi dengan Lampung Barat. Menurut Sensus Penduduk 2020 (BPS), penduduknya 408.981 jiwa (212.333 laki-laki, 196.648 perempuan).', 'wOkuSelatan', 'wSemende', 'wRanau', 'bpsSp2020'),
    identity: 'Bentang alam kaldera dan pegunungan di kaki Bukit Barisan, dengan danau yang menjadi tujuan wisata dan olahraga.',
    terrain: ['Danau kaldera', 'Gunung api', 'Perbukitan'],
    timeline: [m('2003 – 2004', 'Menjadi kabupaten', 'Dibentuk lewat UU No. 37 Tahun 2003 dan diresmikan 16 Januari 2004, dimekarkan dari OKU.', 'history', 'wOkuSelatan')],
    traditions: [],
    foods: [],
    places: [
      sight('Danau Ranau', 'Warisan alam', 'Perbatasan OKU Selatan dan Lampung Barat', 'Danau kaldera setinggi sekitar 540 mdpl dengan kedalaman maksimum sekitar 229 m.', 'Penanda alam yang dibagi dua provinsi.', 'wRanau'),
      sight('Pulau Marisa', 'Warisan alam', 'Tengah Danau Ranau', 'Pulau dengan sumber air panas, air terjun, dan penginapan.', 'Tujuan wisata di danau.', 'wRanau'),
    ],
    life: [topic('Nelayan Ranau', 'Nelayan mencari mujair, kepor, kepiat, dan harongan di danau.', 'Danau menjadi sumber pangan.', 'wRanau')],
  },

  'ogan-ilir': {
    lead: 'Kabupaten dataran rendah di dekat Palembang, beribu kota di Indralaya.',
    people: people('Suku Ogan bermukim di sepanjang Sungai Ogan, termasuk di Muara Kuang, Ogan Ilir. Menurut Sensus Penduduk 2020 (BPS), penduduknya 416.549 jiwa (211.127 laki-laki, 205.422 perempuan).', 'wOgan', 'bpsSp2020'),
    identity: 'Kabupaten penyangga Palembang Raya di jalur lintas timur Sumatra.',
    terrain: ['Dataran rendah', 'Rawa', 'Sungai Ogan'],
    timeline: [m('2003', 'Menjadi kabupaten', 'Dibentuk lewat UU No. 37 Tahun 2003 yang disahkan 18 Desember 2003, dimekarkan dari OKI.', 'history', 'wOganIlir')],
    traditions: [],
    foods: [],
    places: [sight('Indralaya', 'Kota', 'Ibu kota kabupaten', 'Kota satelit sekitar 31 km dari Palembang, terhubung tol Palindra.', 'Pusat pemerintahan dan kawasan pendidikan.', 'wIndralaya')],
    life: [topic('Dekat Palembang', 'Tol Palindra mempersingkat jarak ke Palembang, termasuk bagi mahasiswa Universitas Sriwijaya.', 'Hubungan kuat dengan ibu kota provinsi.', 'wIndralaya')],
  },

  'empat-lawang': {
    lead: 'Kabupaten di barat provinsi dengan curug, pertemuan sungai, dan suku Lintang sebagai penduduk terbanyak.',
    people: people('Suku Lintang (Jemo Lintang) sekitar 55%, bersama Pasemah, Saling, Musi, dan Kisam. Menurut Sensus Penduduk 2020 (BPS), penduduknya 333.622 jiwa (171.711 laki-laki, 161.911 perempuan).', 'wEmpatLawang', 'bpsSp2020'),
    identity: 'Kabupaten pegunungan yang dimekarkan dari Lahat, dengan adat arak-arakan dikir dan makanan khas seperti kelicuk.',
    terrain: ['Pegunungan', 'Sungai dan curug', 'Lahan pertanian'],
    timeline: [
      m('Prasejarah – masa Sriwijaya', 'Tradisi megalitik Pasemah', 'Menurut arkeolog Balai Arkeologi Sumsel, tradisi megalitik Pasemah tersebar di Lahat, Pagar Alam, Empat Lawang, dan Muara Enim, dan berlangsung dari masa prasejarah sampai masa sejarah (Sriwijaya).', 'history', 'mongabayKopiPasemah'),
      m('2007', 'Menjadi kabupaten', 'Ditetapkan lewat UU No. 1 Tahun 2007 (2 Januari 2007) dan diresmikan 20 April 2007, dimekarkan dari Lahat.', 'history', 'wEmpatLawang', 'uu1_2007'),
    ],
    traditions: [],
    foods: [],
    places: [
      sight('Curug Tanjung Alam', 'Warisan alam', 'Kecamatan Lintang Kanan', 'Air terjun yang disebut sebagai salah satu wisata alam.', 'Penanda alam kabupaten.', 'wEmpatLawang'),
      sight('Situs megalitik Pasemah', 'Warisan sejarah', 'Bagian barat kabupaten', 'Empat Lawang termasuk wilayah sebaran megalit Pasemah. Arkeolog mencatat masyarakat setempat menjaga situs-situsnya, meski tidak ada tradisi kepercayaan khusus terkait megalit.', 'Menghubungkan Empat Lawang dengan Lahat dan Pagar Alam.', 'mongabayKopiPasemah'),
      sight('Air Lintang', 'Sungai', 'Kecamatan Pendopo', 'Pertemuan Air Bayau dan Air Lintang.', 'Penanda alam.', 'wEmpatLawang'),
    ],
    life: [topic('Dikir', 'Dikir adalah arak-arakan mengiringi mempelai menuju rumah sebelum ijab kabul, siang atau malam.', 'Adat pernikahan setempat.', 'wEmpatLawang')],
  },

  pali: {
    lead: 'Kabupaten penghasil minyak yang namanya terpanjang kedua di Indonesia.',
    people: people('Susunan komunitas PALI belum kami riset dengan sumber yang cukup. Menurut Sensus Penduduk 2020 (BPS), penduduknya 194.900 jiwa (98.434 laki-laki, 96.466 perempuan).', 'wPali', 'bpsSp2020'),
    identity: 'Daerah di cekungan yang kaya minyak, ditambang sejak Hindia Belanda.',
    terrain: ['Dataran bergelombang', 'Lapangan minyak', 'Sungai Lematang'],
    timeline: [
      m('Sekitar abad ke-8', 'Percandian Bumiayu', 'Candi 1 di Bumiayu, Tanah Abang, diduga berasal sekitar abad ke-8 dan berlatar Hindu.', 'history', 'jbaBumiayu'),
      m('2013', 'Menjadi kabupaten', 'Ditetapkan 11 Januari 2013 lewat UU No. 7 Tahun 2013, dimekarkan dari Muara Enim.', 'history', 'wPali', 'uu7_2013'),
    ],
    traditions: [],
    foods: [],
    places: [
      sight('Percandian Bumiayu', 'Warisan sejarah', 'Desa Bumi Ayu, Kecamatan Tanah Abang', 'Sisa candi Hindu; di Candi 1 ditemukan arca Siwa, Agastya, dan Nandi, serta lempengan emas yang menyebut Dewi Prtiwi dan Dewa Agni. Bentuk dan denahnya membuat candi ini diduga berasal sekitar abad ke-8.', 'Peneliti memandangnya sebagai bukti adanya budaya lain di samping Sriwijaya.', 'jbaBumiayu'),
      sight('Pendopo dan Talang Akar', 'Warisan industri', 'Kawasan Pendopo', 'Sumur minyak yang telah ditambang sejak masa Hindia Belanda.', 'Identitas ekonomi kabupaten.', 'wPali'),
    ],
    life: [topic('Kabupaten minyak', 'Sumur minyak kini dikelola PT Pertamina EP Asset 2 Pendopo Field.', 'Identitas industri yang panjang.', 'wPali')],
  },

  muratara: {
    lead: 'Kabupaten termuda di antara kabupaten Sumatera Selatan, beribu kota di Rupit.',
    people: people('Susunan komunitas Muratara belum kami riset dengan sumber yang cukup. Menurut Sensus Penduduk 2020 (BPS), penduduknya 188.861 jiwa (96.186 laki-laki, 92.675 perempuan).', 'wMuratara', 'bpsSp2020'),
    identity: 'Wilayah di aliran Sungai Rawas dan Rupit, dua sungai besar kawasan Musi.',
    terrain: ['Dataran rendah', 'Sungai Rawas dan Rupit', 'Hutan'],
    timeline: [
      m('Sekitar 4.000 tahun lalu', 'Manusia di Ulu Rawas', 'Mongabay melaporkan bahwa manusia sudah ada di lanskap Ulu Rawas sekitar 4.000 tahun lalu.', 'history', 'mongabayUluRawas'),
      m('Sekitar abad ke-8', 'Candi Tingkip dan Lesung Batu', 'Arca Buddha dari Tingkip diperkirakan berasal dari abad ke-8.', 'history', 'nwTingkip'),
      m('2013', 'Berpisah dari Musi Rawas', 'Dibentuk lewat UU No. 16 Tahun 2013 (ditetapkan 10 Juli 2013), memisahkan diri dari Musi Rawas.', 'history', 'wMuratara', 'uu16_2013'),
    ],
    traditions: [],
    foods: [],
    places: [
      sight('Candi Tingkip dan Candi Lesung Batu', 'Warisan sejarah', 'Kecamatan Rawas Ulu, di tepi Sungai Rawas', 'Dua candi di hulu Sungai Musi. Arca Buddha dari Tingkip diperkirakan berasal dari abad ke-8 karena gayanya mirip arca di Tuol Prah Theat, Thailand, tetapi wajahnya agak berbeda, sehingga mungkin buatan setempat.', 'Bukti keagamaan masa lalu di tepi Sungai Rawas. Artikel sumber (2017) menulis lokasinya di Kabupaten Musi Rawas; Rawas Ulu kini termasuk Muratara.', 'nwTingkip', 'mongabayUluRawas'),
    ],
    life: [topic('Sungai besar', 'Sungai Rawas dan Rupit termasuk delapan sungai besar yang bermuara ke Sungai Musi.', 'Sungai menjadi penanda wilayah.', 'wMusi')],
  },

  'kota-prabumulih': {
    lead: 'Kota nanas dan kota minyak di tengah provinsi, bernama dari “tanah yang meninggi”.',
    people: people('Susunan komunitas Prabumulih belum kami riset dengan sumber yang cukup. Menurut Sensus Penduduk 2020 (BPS), penduduknya 193.196 jiwa (97.197 laki-laki, 95.999 perempuan).', 'wPrabumulih', 'bpsSp2020'),
    identity: 'Kota yang hidup dari kebun nanas madu dan lapangan migas.',
    terrain: ['Dataran bergelombang', 'Tanah subur', 'Tepi Sungai Lematang'],
    timeline: [m('1982 – 2001', 'Dari kota administratif ke kota', 'Berstatus kota administratif lewat PP No. 18 Tahun 1982, lalu menjadi kota lewat UU No. 6 Tahun 2001.', 'history', 'wPrabumulih')],
    traditions: [],
    foods: [],
    places: [sight('Pantai Pasir Payuputat', 'Warisan alam', 'Tepi Sungai Lematang', 'Tujuan wisata alam yang disebut berkembang.', 'Wisata sungai.', 'wPrabumulih')],
    life: [topic('Nanas madu', 'Nanas Prabumulih terkenal manis dan dipasarkan sampai Jawa.', 'Julukan kota nanas.', 'wPrabumulih')],
  },

  'kota-pagar-alam': {
    lead: 'Kota pegunungan di kaki Gunung Dempo, dikelilingi Bukit Barisan, di jantung wilayah budaya Besemah.',
    people: people('Pagar Alam berada di tanah Besemah. Suku Basemah (Pasemah) mendiami sekitar Gunung Dempo dan beberapa kabupaten di sekitarnya. Menurut Sensus Penduduk 2020 (BPS), penduduknya 143.844 jiwa (73.715 laki-laki, 70.129 perempuan).', 'wPagarAlam', 'wBesemah', 'bpsSp2020'),
    identity: 'Pegunungan, kebun teh, dan situs purbakala dalam satu kota.',
    terrain: ['Pegunungan Bukit Barisan', 'Gunung api', 'Kebun teh'],
    timeline: [m('2001', 'Menjadi kota', 'Dibentuk lewat UU No. 8 Tahun 2001, sebelumnya kota administratif di bawah Lahat.', 'history', 'wPagarAlam')],
    traditions: [],
    foods: [],
    places: [
      sight('Gunung Dempo', 'Warisan alam', 'Pagar Alam', 'Gunung setinggi sekitar 3.159–3.178 mdpl dengan kawah, air terjun, dan danau.', 'Puncak tertinggi di sekitar kota.', 'wDempo'),
      sight('Pabrik teh dan kebun teh', 'Warisan industri', 'Sekitar 8 km dari terminal', 'Jalan menuju kaki Dempo melewati kebun teh.', 'Lanskap khas lereng Dempo.', 'wDempo'),
    ],
    life: [topic('Air dari Dempo', 'Air jernih mengalir dari Dempo, sebagian lewat Tebing Tinggi dan sebagian lewat Lahat.', 'Gunung menghidupi wilayah sekitarnya.', 'wDempo')],
  },

  'kota-lubuklinggau': {
    lead: 'Kota persimpangan Lintas Tengah Sumatra, markas komando tentara pada 1947–1949, dan kota durian.',
    people: people('Susunan komunitas Lubuklinggau belum kami riset dengan sumber yang cukup. Menurut Sensus Penduduk 2020 (BPS), penduduknya 234.166 jiwa (118.042 laki-laki, 116.124 perempuan).', 'wLubuklinggau', 'bpsSp2020'),
    identity: 'Kota transit dengan air terjun dan bukit yang dikunjungi sejak masa Belanda.',
    terrain: ['Perbukitan', 'Air terjun', 'Lintas Tengah Sumatra'],
    timeline: [
      m('1929', 'Ibu kota marga', 'Berstatus ibu kota Marga Sindang Kelingi Ilir di bawah Onder District Musi Ulu.', 'history', 'wLubuklinggau'),
      m('1947 – 1949', 'Pusat komando', 'Pada Agresi Belanda II, kota menjadi pusat komando tertinggi tentara Indonesia di Sumatra bagian selatan.', 'history', 'wLubuklinggau'),
      m('2001', 'Menjadi kota', 'Diresmikan 17 Agustus 2001, dimekarkan dari Musi Rawas.', 'history', 'wLubuklinggau'),
    ],
    traditions: [],
    foods: [],
    places: [
      sight('Air Terjun Temam', 'Warisan alam', 'Sekitar 8 km dari pusat kota', 'Tebing setinggi 12 m dan lebar 25 m; dikenalkan Belanda pada 1920-an.', 'Penanda wisata alam tertua.', 'wTemam'),
      sight('Bukit Sulap', 'Warisan alam', 'Sekitar 2 km dari pusat kota', 'Bukit dengan pandangan ke kota, diresmikan sebagai wisata pada 2014.', 'Titik pandang kota.', 'wLubuklinggau'),
    ],
    life: [topic('Kota durian', 'Kota ini dijuluki Kota Durian karena menghasilkan durian setiap musimnya.', 'Julukan dari buah musiman.', 'wLubuklinggau')],
  },
};
