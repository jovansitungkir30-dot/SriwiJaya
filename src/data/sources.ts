export interface Source {
  title: string;
  publisher: string;
  url: string;
  type: 'Lembaga warisan budaya' | 'Akademik' | 'Pemerintah / media publik' | 'Ensiklopedia' | 'Pers';
}

const src = (title: string, publisher: string, url: string, type: Source['type']): Source => ({ title, publisher, url, type });
const bpk = (title: string, path: string): Source => src(title, 'JDIH BPK (peraturan.bpk.go.id)', `https://peraturan.bpk.go.id/Details/${path}`, 'Pemerintah / media publik');

const w = (title: string, path = title.replace(/ /g, '_')): Source => ({
  title,
  publisher: 'Wikipedia bahasa Indonesia',
  url: `https://id.wikipedia.org/wiki/${encodeURI(path)}`,
  type: 'Ensiklopedia',
});

/**
 * Starting points for verification. Every entry is an Indonesian Wikipedia article whose text was retrieved and
 * read (the lead and the sections named in the claims) while writing this atlas. They are secondary sources, good
 * for orientation; each article's own references, and a subject specialist, should still be consulted before
 * formal teaching use. Primary and academic sources that were read in full or by record page are listed separately below and marked 'read'.
 */
export const SOURCES = {
  // Regencies and cities
  wOku: w('Kabupaten Ogan Komering Ulu'),
  wOki: w('Kabupaten Ogan Komering Ilir'),
  wMuaraEnim: w('Kabupaten Muara Enim'),
  wLahat: w('Kabupaten Lahat'),
  wMusiRawas: w('Kabupaten Musi Rawas'),
  wMuba: w('Kabupaten Musi Banyuasin'),
  wBanyuasin: w('Kabupaten Banyuasin'),
  wOkuTimur: w('Kabupaten Ogan Komering Ulu Timur'),
  wOkuSelatan: w('Kabupaten Ogan Komering Ulu Selatan'),
  wOganIlir: w('Kabupaten Ogan Ilir'),
  wEmpatLawang: w('Kabupaten Empat Lawang'),
  wPali: w('Kabupaten Penukal Abab Lematang Ilir'),
  wMuratara: w('Kabupaten Musi Rawas Utara'),
  wPalembang: w('Kota Palembang'),
  wPrabumulih: w('Kota Prabumulih'),
  wPagarAlam: w('Kota Pagar Alam'),
  wLubuklinggau: w('Kota Lubuk Linggau', 'Kota_Lubuk_Linggau'),
  // Places and history
  wSriwijaya: w('Sriwijaya'),
  wKedukan: w('Prasasti Kedukan Bukit'),
  wKesultanan: w('Kesultanan Palembang'),
  wAmpera: w('Jembatan Ampera'),
  wBKB: w('Benteng Kuto Besak'),
  wKemaro: w('Pulau Kemaro'),
  wMusi: w('Sungai Musi'),
  wMasjidAgung: w('Masjid Agung Palembang'),
  wSMB2: w('Museum Sultan Mahmud Badaruddin II'),
  wSembilang: w('Taman Nasional Sembilang'),
  wTemam: w('Air Terjun Temam'),
  wTelukGelam: w('Danau Teluk Gelam'),
  wBaturaja: w('Baturaja, Ogan Komering Ulu', 'Baturaja,_Ogan_Komering_Ulu'),
  wIndralaya: w('Indralaya, Ogan Ilir', 'Indralaya,_Ogan_Ilir'),
  wBelitang: w('Belitang, Ogan Komering Ulu Timur', 'Belitang,_Ogan_Komering_Ulu_Timur'),
  wMegalit: w('Megalit Besemah'),
  wDempo: w('Gunung Dempo'),
  wRanau: w('Danau Ranau'),
  // Communities
  wKomering: w('Suku Komering'),
  wBesemah: w('Suku Basemah'),
  wSemende: w('Suku Semende'),
  wOgan: w('Suku Ogan'),
  wTunggu: w('Tunggu tubang'),
  // Crafts, arts, food
  wLimas: w('Rumah Limas'),
  wSongket: w('Songket Palembang'),
  wTajung: w('Tajung'),
  wGending: w('Gending Sriwijaya'),
  wTanggai: w('Tari tanggai', 'Tari_tanggai'),
  wDulmuluk: w('Dulmuluk'),
  wPempek: w('Pempek'),
  wTekwan: w('Tekwan'),
  wModel: w('Model (makanan)', 'Model_(makanan)'),
  wCelimpungan: w('Celimpungan'),
  wPindang: w('Pindang'),
  wTempoyak: w('Tempoyak'),
  wBurgo: w('Burgo'),
  wLaksan: w('Laksan'),
  wLakso: w('Lakso'),
  wMaksuba: w('Kue maksuba'),

  // Primary and academic sources that were opened and read directly (see CHECKED below).
  uu37_2003: bpk('UU No. 37 Tahun 2003 tentang Pembentukan Kabupaten Ogan Komering Ulu Timur, Kabupaten Ogan Komering Ulu Selatan, dan Kabupaten Ogan Ilir di Provinsi Sumatera Selatan', '44164/uu-no-37-tahun-2003'),
  uu8_2001: bpk('UU No. 8 Tahun 2001 tentang Pembentukan Kota Pagar Alam', '44863/uu-no-8-tahun-2001'),
  uu7_2001: bpk('UU No. 7 Tahun 2001 tentang Pembentukan Kota Lubuk Linggau', '44860/uu-no-7-tahun-2001'),
  uu1_2007: bpk('UU No. 1 Tahun 2007 tentang Pembentukan Kabupaten Empat Lawang di Provinsi Sumatera Selatan', '39800/uu-no-1-tahun-2007'),
  uu7_2013: bpk('UU No. 7 Tahun 2013 tentang Pembentukan Kabupaten Penukal Abab Lematang Ilir di Provinsi Sumatera Selatan', '38837/uu-no-7-tahun-2013'),
  uu16_2013: bpk('UU No. 16 Tahun 2013 tentang Pembentukan Kabupaten Musi Rawas Utara di Provinsi Sumatera Selatan', '38874/uu-no-16-tahun-2013'),
  jbaSukendar: src('Sukendar, H. Tinjauan arca megalitik Tinggihari dan sekitarnya. Berkala Arkeologi 5(2)', 'BRIN, Berkala Arkeologi', 'https://doi.org/10.30883/jba.v5i2.423', 'Akademik'),
  jvadPasemah: src('Suryanegara, E., Damayanti, N., Yudoseputro, W. Artifak purba Pasemah: analisis ungkap rupa patung megalitik di Pasemah. ITB Journal of Visual Art 1D(1), 2007, hlm. 128–151', 'Institut Teknologi Bandung', 'https://journals.itb.ac.id/index.php/jvad', 'Akademik'),
  mongabayPasemah: src('Mario Andramartik dan jejak peradaban megalitikum Pasemah (19 Juli 2026)', 'Mongabay Indonesia', 'https://mongabay.co.id/2026/07/19/mario-andramartik-dan-jejak-peradaban-megalitikum-pasemah/', 'Pers'),
  unsriLimas: src('Anwar, W. F. F., Amalia, F., Putro, H. W. S. Perubahan layout ruang pada bangunan limas Palembang. Seminar Nasional AVoER IX 2017', 'Universitas Sriwijaya', 'https://repository.unsri.ac.id/20437/1/AVOER%209%20Penelitian.pdf', 'Akademik'),
  jpsRanau: src('Zainal, P. A. A., Sutriyono, E., Ibrahim, M. M. Perkiraan temperatur reservoir panas bumi berdasarkan metode geotermometer silika pada daerah Danau Ranau dan sekitarnya. Jurnal Penelitian Sains 26(3), 2024', 'Universitas Sriwijaya (JPS MIPA)', 'https://doi.org/10.56064/jps.v26i3.1064', 'Akademik'),
  unimedSriwijaya: src('Najuah dkk. Analisis lokasi ibukota Kerajaan Sriwijaya abad 7-8 M. Puteri Hijau: Jurnal Pendidikan Sejarah 8(1), 2023', 'Universitas Negeri Medan', 'https://doi.org/10.24114/ph.v8i1.44339', 'Akademik'),
  setkabAmpera: src('Dipasang jam analog pada menara, pemerintah rehabilitasi Jembatan Ampera Palembang', 'Sekretariat Kabinet RI', 'https://setkab.go.id/dipasang-jam-analog-pada-menara-pemerintah-rehabilitas-jembatan-ampera-palembang/', 'Pemerintah / media publik'),
  jbaBumiayu: src('Bata bertulis kaitannya dengan bangunan Candi 1 Bumiayu. Berkala Arkeologi', 'BRIN, Berkala Arkeologi', 'https://ejournal.brin.go.id/berkalaarkeologi/article/view/5278', 'Akademik'),
  nwTingkip: src('Siregar, S. M., Armanto, M. E., Susanti, L. R. R. Penempatan bangunan Candi Tingkip, Lesung Batu, dan Bingin Jungut pada bentang lahan fluvial Musi Rawas, Provinsi Sumatra Selatan. Naditira Widya, 2017', 'BRIN, Naditira Widya', 'https://ejournal.brin.go.id/nw/article/view/5709', 'Akademik'),
  mongabayUluRawas: src('Ulu Rawas, jejak peradaban manusia di Sumatera yang terlupakan (9 Januari 2021)', 'Mongabay Indonesia', 'https://mongabay.co.id/2021/01/09/ulu-rawas-jejak-peradaban-manusia-di-sumatera-yang-terlupakan/', 'Pers'),
  kmsGuaHarimau: src('Bimas, I. S. Masa depan pelestarian: cagar budaya nasional Gua Harimau, OKU, Sumatera Selatan. Konferensi 2024 (DOI 10.55981/konpi.2024.37)', 'Balai Pelestarian Kebudayaan Wilayah VI / BRIN (CC BY-SA)', 'https://doi.org/10.55981/konpi.2024.37', 'Pemerintah / media publik'),
  mozaikGoaPutri: src('Hudaidah. Pola hunian manusia prasejarah di Goa Putri Padang Bindu, Kabupaten Ogan Komering Ulu. Mozaik Humaniora 21(1), 2021, hlm. 42–56', 'Universitas Sriwijaya / Universitas Airlangga (CC BY-SA)', 'https://doi.org/10.20473/mozaik.v21i1.22858', 'Akademik'),
  mongabayKopiPasemah: src('Lanskap kopi dan lestarinya peradaban megalitikum Pasemah (8 Maret 2021)', 'Mongabay Indonesia', 'https://mongabay.co.id/2021/03/08/lanskap-kopi-dan-lestarinya-peradaban-megalitikum-pasemah/', 'Pers'),
  bpsSp2020: src('Jumlah penduduk menurut jenis kelamin dan kabupaten/kota, hasil Sensus Penduduk 2020 (tabel 1.7.2)', 'BPS (sensus.bps.go.id)', 'https://sensus.bps.go.id/topik/tabular/sp2020/1/7/2', 'Pemerintah / media publik'),
  gnfiBurgo: src('Burgo, makanan khas Palembang yang jadi salah satu Warisan Budaya Tak Benda Indonesia', 'Good News from Indonesia', 'https://www.goodnewsfromindonesia.id/2025/05/25/burgo-makanan-khas-palembang-yang-jadi-salah-satu-warisan-budaya-tak-benda-indonesia', 'Pers'),
  detikBurgo: src('Mengenal burgo makanan khas Palembang, lengkap resep adonan dan kuahnya', 'detikSumbagsel', 'https://www.detik.com/sumbagsel/kuliner/d-8120654/mengenal-burgo-makanan-khas-palembang-lengkap-resep-adonan-dan-kuahnya', 'Pers'),
  artsSongket: src('Woven Tales of Indonesia: Songket Palembang', 'Google Arts & Culture', 'https://artsandculture.google.com/story/woven-tales-of-indonesia-songket-palembang/pwUhhHL_VR8VOw', 'Lembaga warisan budaya'),
} satisfies Record<string, Source>;

export type SourceId = keyof typeof SOURCES;

/** How thoroughly a source was checked. Every entry here was read in part (lead and named sections). */
export type Check = 'read' | 'partial' | 'unopened' | 'summary';

/** Non-encyclopedia sources whose full text (or official record page) was opened and compared with the claims they support. */
const READ = new Set<string>(['uu37_2003', 'uu8_2001', 'uu7_2001', 'uu1_2007', 'uu7_2013', 'uu16_2013', 'jbaSukendar', 'jvadPasemah', 'mongabayPasemah', 'unsriLimas', 'jpsRanau', 'unimedSriwijaya', 'setkabAmpera', 'artsSongket', 'gnfiBurgo', 'detikBurgo', 'jbaBumiayu', 'nwTingkip', 'mongabayUluRawas', 'kmsGuaHarimau', 'mozaikGoaPutri', 'mongabayKopiPasemah', 'bpsSp2020']);

export const checkOf = (id: SourceId): Check => (READ.has(id) ? 'read' : 'partial');

export const CHECK_LABEL: Record<Check, string> = {
  read: 'sudah dibuka dan dicek',
  partial: 'dicek sebagian',
  unopened: 'gagal dibuka',
  summary: 'hanya ringkasan pencarian',
};
