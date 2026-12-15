import type { PhotoId } from './photos';
import type { SourceId } from './sources';

export const THEMES = ['Bangunan dan situs', 'Bentang alam', 'Kain dan kerajinan', 'Kuliner'] as const;
export type Theme = (typeof THEMES)[number];

export interface GalleryItem {
  id: PhotoId;
  title: string;
  theme: Theme;
  origin: string;
  context: string;
  learn: string;
  related: PhotoId[];
  sources: SourceId[];
}

export const GALLERY: GalleryItem[] = [
  { id: 'ampera', title: 'Jembatan Ampera', theme: 'Bangunan dan situs', origin: 'Palembang', context: 'Perahu warung terapung di Sungai Musi dengan Jembatan Ampera di kejauhan.', learn: 'Jembatan sepanjang sekitar 1,1 km ini mulai dibangun pada April 1962. Sungai di bawahnya menjadi jalan hidup kota sejak masa Sriwijaya.', related: ['bkb', 'masjid-agung'], sources: ['wAmpera', 'wMusi'] },
  { id: 'bkb', title: 'Benteng Kuto Besak (foto lama)', theme: 'Bangunan dan situs', origin: 'Palembang', context: 'Foto hitam putih gerbang berlengkung benteng. Foto lama; keadaan sekarang bisa berbeda.', learn: 'Benteng mulai dibangun pada 1780 oleh penguasa setempat, dengan tembok setebal 1,99 m.', related: ['ampera', 'museum-smb2'], sources: ['wBKB'] },
  { id: 'masjid-agung', title: 'Masjid Agung Palembang', theme: 'Bangunan dan situs', origin: 'Palembang', context: 'Bagian depan masjid dengan kolam di depannya.', learn: 'Masjid ini didirikan pada abad ke-18 pada masa Kesultanan Palembang.', related: ['bkb'], sources: ['wMasjidAgung'] },
  { id: 'museum-smb2', title: 'Museum Sultan Mahmud Badaruddin II', theme: 'Bangunan dan situs', origin: 'Palembang', context: 'Bangunan berlengkung merah beratap genteng.', learn: 'Museum ini berdiri di atas bekas Benteng Kuto Lama dan menyimpan sejarah kesultanan.', related: ['bkb', 'masjid-agung'], sources: ['wSMB2'] },
  { id: 'taman-sriwijaya', title: 'Taman Purbakala Kerajaan Sriwijaya', theme: 'Bangunan dan situs', origin: 'Palembang', context: 'Kolam berhias eceng gondok dan pepohonan, dengan Pulau Cempaka di tengahnya.', learn: 'Taman ini mengenang Sriwijaya, kedatuan bahari yang berpusat di Palembang.', related: ['ampera'], sources: ['wSriwijaya'] },
  { id: 'arca-macan', title: 'Arca Macan', theme: 'Bangunan dan situs', origin: 'Pagar Alam, Besemah', context: 'Arca batu di tanah lapang berpagar dengan perbukitan di latar belakang.', learn: 'Patung megalitik Besemah dipahat dari batuan andesit. Tafsir tentang arwah leluhur adalah penafsiran peneliti.', related: ['batu-surau', 'dempo'], sources: ['wMegalit'] },
  { id: 'batu-surau', title: 'Batu Surau', theme: 'Bangunan dan situs', origin: 'Kota Agung, Lahat', context: 'Batu besar bergurat di padang rumput; seorang perempuan berdiri di sampingnya.', learn: 'Batu besar ini berada di Lahat, wilayah yang dikenal dengan peninggalan megalitik Besemah.', related: ['arca-macan'], sources: ['wLahat', 'wMegalit'] },
  { id: 'dempo', title: 'Gunung Dempo', theme: 'Bentang alam', origin: 'Pagar Alam', context: 'Gunung menjulang di atas sawah dan pohon pisang.', learn: 'Tinggi Dempo disebut 3.159 atau 3.178 mdpl, tergantung sumber.', related: ['dempo-wisata', 'arca-macan'], sources: ['wDempo'] },
  { id: 'dempo-wisata', title: 'Taman wisata di kaki Dempo', theme: 'Bentang alam', origin: 'Pagar Alam', context: 'Gunung dilihat dari taman wisata, dengan bangunan beratap limas dan pengunjung.', learn: 'Kebun teh dan wisata alam memenuhi kaki gunung ini.', related: ['dempo'], sources: ['wDempo'] },
  { id: 'ranau', title: 'Danau Ranau', theme: 'Bentang alam', origin: 'OKU Selatan', context: 'Danau dilihat dari puncak Gunung Seminung.', learn: 'Danau kaldera ini dibagi dua provinsi dan terbentuk oleh letusan besar.', related: ['temam'], sources: ['wRanau'] },
  { id: 'temam', title: 'Air Terjun Temam', theme: 'Bentang alam', origin: 'Lubuklinggau', context: 'Tebing lebar yang dialiri air, dilihat dari atas, dikelilingi hutan.', learn: 'Tebing setinggi sekitar 12 m dan selebar 25 m ini diperkenalkan Belanda pada 1920-an.', related: ['buluh-tujuh'], sources: ['wTemam'] },
  { id: 'buluh-tujuh', title: 'Curug Buluh Tujuh Tingkat', theme: 'Bentang alam', origin: 'Gumay Ulu, Lahat', context: 'Air terjun bertingkat di antara bebatuan.', learn: 'Salah satu air terjun di Kabupaten Lahat.', related: ['sambar-nyawa'], sources: ['wLahat'] },
  { id: 'sambar-nyawa', title: 'Air Terjun Sambar Nyawa', theme: 'Bentang alam', origin: 'Lahat', context: 'Air terjun di Kabupaten Lahat.', learn: 'Lahat memiliki banyak air terjun di kaki Bukit Barisan.', related: ['buluh-tujuh'], sources: ['wLahat'] },
  { id: 'sembilang', title: 'Burung migran Sembilang', theme: 'Bentang alam', origin: 'Taman Nasional Sembilang, Banyuasin', context: 'Lima burung migran bertengger di satu dahan dengan laut di belakangnya.', learn: 'Sembilang adalah lahan basah Ramsar dengan komunitas burung pantai yang sangat beragam.', related: ['temam'], sources: ['wSembilang'] },
  { id: 'perjaya', title: 'Bendungan Perjaya', theme: 'Bangunan dan situs', origin: 'OKU Timur', context: 'Foto udara bendungan, bangunan pengelola, dan petak-petak sawah.', learn: 'Bendungan irigasi ini menopang pertanian padi di OKU Timur.', related: [], sources: ['wOkuTimur', 'wBelitang'] },
  { id: 'songket', title: 'Menenun songket', theme: 'Kain dan kerajinan', origin: 'Palembang', context: 'Perajin menenun songket pada alat tenun, dilihat dari atas.', learn: 'Songket Palembang ditetapkan sebagai Warisan Budaya Takbenda pada 2013. Benangnya emas dan perak.', related: ['museum-smb2'], sources: ['wSongket'] },
  { id: 'tekwan', title: 'Tekwan', theme: 'Kuliner', origin: 'Palembang', context: 'Semangkuk bola-bola adonan ikan dalam kuah bening.', learn: 'Tekwan dikenal sebagai makanan khas Palembang.', related: ['burgo', 'lakso'], sources: ['wTekwan'] },
  { id: 'burgo', title: 'Burgo', theme: 'Kuliner', origin: 'Palembang', context: 'Lembaran tipis tepung beras terlipat dalam kuah santan.', learn: 'Burgo ditetapkan sebagai Warisan Budaya Takbenda pada 2021.', related: ['lakso', 'laksan'], sources: ['wBurgo', 'gnfiBurgo', 'detikBurgo'] },
  { id: 'lakso', title: 'Lakso', theme: 'Kuliner', origin: 'Palembang', context: 'Mi beras tebal dalam kuah santan kuning dengan sambal.', learn: 'Lakso populer sebagai sarapan di Palembang.', related: ['burgo', 'laksan'], sources: ['wLakso'] },
  { id: 'laksan', title: 'Laksan', theme: 'Kuliner', origin: 'Palembang', context: 'Panganan seperti pempek dalam kuah santan.', learn: 'Laksan dikenal sebagai makanan khas Palembang.', related: ['lakso', 'burgo'], sources: ['wLaksan'] },
];
