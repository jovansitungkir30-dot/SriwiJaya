import { fact, type Fact } from './types';

export type ModelId = 'rumah-limas' | 'arca-megalit' | 'prasasti' | 'songket';

export interface Hotspot {
  position: [number, number, number];
  label: string;
  text: string;
}

export interface Artifact {
  id: ModelId;
  name: string;
  origin: string;
  description: string;
  history: Fact;
  significance: Fact;
  /** Only filled where a source supports it. */
  materials?: Fact;
  hotspots: Hotspot[];
  regionId: string;
  camera: [number, number, number];
}

export const ARTIFACTS: Artifact[] = [
  {
    id: 'rumah-limas', name: 'Rumah Limas', origin: 'Sumatera Selatan, tradisi Palembang', regionId: 'kota-palembang', camera: [8, 4.5, 9],
    description: 'Studi sederhana rumah panggung dengan atap limas dan lantai bertingkat. Proporsi dan hiasannya disederhanakan.',
    history: fact('history', 'Rumah Limas, juga disebut Rumah Bari, adalah rumah tradisional Sumatera Selatan berbentuk panggung dengan atap limas.', 'wLimas'),
    significance: fact('tradition', 'Lantainya dibuat bertingkat. Tamu biasanya diterima di teras atau lantai kedua, sedangkan bagian bertingkat (bengkilas) dipakai untuk kepentingan keluarga seperti hajatan.', 'wLimas'),
    hotspots: [
      { position: [0, 3.6, 0], label: 'Atap limas', text: 'Atap berbentuk limas, yaitu piramida bersegi, memberi rumah ini namanya.' },
      { position: [0, 1.5, 1.9], label: 'Lantai bertingkat', text: 'Lantai dibuat bertingkat. Model ini hanya menunjukkan dua tingkat; rumah asli bisa lebih rumit.' },
      { position: [1.5, 0.6, 2], label: 'Tiang panggung', text: 'Rumah ditinggikan dari tanah dengan tiang kayu.' },
    ],
  },
  {
    id: 'arca-megalit', name: 'Studi arca megalit Besemah', origin: 'Dataran tinggi Besemah (Lahat dan Pagar Alam)', regionId: 'lahat', camera: [5, 3, 7],
    description: 'Representasi sosok batu bergaya Besemah. Model ini tidak meniru arca tertentu; bentuknya sengaja sederhana.',
    history: fact('history', 'Peninggalan megalitik Besemah pertama kali ditulis L. Ullmann pada 1850. Sedikitnya 19 situs tercatat pada 1996 di dataran tinggi seluas sekitar 80 km².', 'wMegalit'),
    significance: fact('interpretation', 'Peneliti menafsirkan patung megalitik Besemah, yang dipahat dari batuan andesit, sebagai wujud arwah leluhur. Ini penafsiran, bukan fakta yang pasti.', 'wMegalit'),
    hotspots: [
      { position: [0, 2.6, 0.5], label: 'Kepala', text: 'Wajah pada arca asli bervariasi. Model ini sengaja tidak memberi raut tertentu.' },
      { position: [0, 1.2, 0.6], label: 'Badan', text: 'Arca asli dipahat dari batu andesit dengan bentuk yang disebut dinamis dan realistik oleh peneliti seni rupa.' },
      { position: [0, 0.25, 1.5], label: 'Alas', text: 'Alas batu pada model ini hanya penanda tempat berdiri, bukan struktur situs yang sebenarnya.' },
    ],
  },
  {
    id: 'prasasti', name: 'Studi batu prasasti', origin: 'Palembang, masa Sriwijaya', regionId: 'kota-palembang', camera: [4.5, 3, 6.5],
    description: 'Lempeng batu bergaris yang mengingatkan pada prasasti. Garis di permukaannya hanya hiasan dan bukan aksara.',
    history: fact('history', 'Prasasti Kedukan Bukit ditemukan pada akhir 1920 di Palembang; tanggal pastinya berbeda antarsumber. Prasasti ini ditulis dalam bahasa Melayu Kuno dan bertarikh 682 (604 Saka).', 'wKedukan', 'unimedSriwijaya'),
    significance: fact('history', 'Prasasti ini termasuk bukti tertulis tertua tentang Sriwijaya.', 'wKedukan', 'wSriwijaya'),
    hotspots: [
      { position: [0, 1.6, 0.4], label: 'Bidang tulisan', text: 'Pada prasasti asli, permukaan dipenuhi aksara. Garis pada model ini hanya hiasan.' },
      { position: [0, 3.1, 0.3], label: 'Puncak melengkung', text: 'Bentuk puncak pada model ini hanya penyederhanaan.' },
      { position: [0, 0.15, 1], label: 'Alas', text: 'Alas hanyalah penopang model agar berdiri.' },
    ],
  },
  {
    id: 'songket', name: 'Studi kain songket', origin: 'Tradisi tenun Palembang', regionId: 'kota-palembang', camera: [0, 0.8, 6.5],
    description: 'Kain merah dengan garis dan belah ketupat emas rancangan sendiri. Tampilannya mengesankan songket dan bukan salinan motif tertentu.',
    history: fact('tradition', 'Songket Palembang ditetapkan sebagai Warisan Budaya Takbenda Indonesia pada 2013. Benangnya emas dan perak, dengan motif yang masing-masing bermakna.', 'wSongket', 'artsSongket'),
    significance: fact('tradition', 'Songket umumnya dipakai sebagai pakaian adat Palembang pada upacara perkawinan dan upacara cukur rambut bayi, serta sebagai busana penari Gending Sriwijaya.', 'wSongket'),
    hotspots: [
      { position: [0, 0.3, 0.3], label: 'Belah ketupat emas', text: 'Pola ini rancangan sendiri. Motif songket asli punya nama dan makna yang sebaiknya dipelajari dari pengrajinnya.' },
      { position: [0, 1.3, 0.3], label: 'Garis emas bagian atas', text: 'Pita emas di dekat tepi atas hanya hiasan pada model ini.' },
      { position: [-1.75, 1.2, 0.3], label: 'Tepi', text: 'Garis emas di tepi menggambarkan benang logam yang ditenun bersama benang dasar.' },
    ],
  },
];
