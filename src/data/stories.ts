import { fact, type Fact, type Knowledge } from './types';
import type { PhotoId } from './photos';

export interface Chapter {
  title: string;
  fact: Fact;
  photo: PhotoId;
}

export interface Story {
  id: string;
  title: string;
  kicker: string;
  /** The dominant kind of knowledge in the story. Each chapter also carries its own label. */
  kind: Knowledge;
  intro: string;
  chapters: Chapter[];
}

export const STORIES: Story[] = [
  {
    id: 'musi', title: 'Sungai yang menyatukan', kicker: 'Sejarah dan bentang alam', kind: 'history',
    intro: 'Dari Sriwijaya sampai sekarang, Sungai Musi dan sungai-sungai besarnya menjadi jalan hidup banyak komunitas.',
    chapters: [
      { title: 'Sembilan sungai', photo: 'temam', fact: fact('history', 'Sungai Musi sepanjang sekitar 720 km dijuluki Batanghari Sembilan bersama delapan sungai besar yang bermuara ke dalamnya: Komering, Rawas, Batanghari Leko, Lakitan, Kelingi, Lematang, Rupit, dan Ogan.', 'wMusi') },
      { title: 'Kedatuan di muara', photo: 'taman-sriwijaya', fact: fact('history', 'Sriwijaya adalah kedatuan bahari yang berpusat di Palembang dari sekitar abad ke-7 sampai ke-11. Sejak masa itu Sungai Musi menjadi sarana transportasi utama.', 'wSriwijaya', 'wMusi') },
      { title: 'Kota yang bertumpu pada sungai', photo: 'ampera', fact: fact('history', 'Jembatan Ampera, yang pembangunannya dimulai pada April 1962, menghubungkan dua sisi kota yang dibelah Sungai Musi.', 'wAmpera') },
    ],
  },
  {
    id: 'megalit', title: 'Batu dan leluhur di Besemah', kicker: 'Arkeologi dan penafsiran', kind: 'interpretation',
    intro: 'Apa yang tercatat tentang megalit Besemah, dan apa yang masih penafsiran.',
    chapters: [
      { title: 'Tercatat sejak 1850', photo: 'batu-surau', fact: fact('history', 'L. Ullmann menulis tentang peninggalan megalitik Besemah pada 1850. Van der Hoop pada 1932 menilai usianya lebih tua daripada dugaan awal.', 'wMegalit') },
      { title: 'Sebaran situs', photo: 'dempo', fact: fact('history', 'Survei 1996 mencatat sedikitnya 19 situs pada sekitar 80 km², sebagian di bukit dan sebagian di lembah.', 'wMegalit') },
      { title: 'Arca andesit', photo: 'arca-macan', fact: fact('history', 'Patung-patungnya dipahat dari batuan andesit.', 'wMegalit') },
      { title: 'Tafsir tentang leluhur', photo: 'arca-macan', fact: fact('interpretation', 'Peneliti menafsirkan patung itu sebagai wujud arwah leluhur dalam kosmologi masyarakat Besemah masa itu. Ini penafsiran, bukan fakta yang pasti.', 'wMegalit') },
    ],
  },
  {
    id: 'kemaro', title: 'Pulau Kemaro', kicker: 'Cerita rakyat', kind: 'folklore',
    intro: 'Sebuah pulau kecil di Sungai Musi dan kisah yang dikaitkan dengannya. Ceritanya legenda, bukan catatan sejarah.',
    chapters: [
      { title: 'Pulau di tengah sungai', photo: 'ampera', fact: fact('history', 'Pulau Kemaro adalah delta kecil di Sungai Musi dengan pagoda berlantai sembilan, klenteng, dan makam.', 'wKemaro') },
      { title: 'Kisah cinta', photo: 'ampera', fact: fact('folklore', 'Legenda mengaitkan pulau ini dengan kisah cinta saudagar Tionghoa Tan Bun An dan putri Siti Fatimah. Penutur dapat berbeda dalam rincian.', 'wKemaro') },
    ],
  },
];
