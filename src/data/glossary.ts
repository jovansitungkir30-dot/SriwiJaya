/** Local terms that appear in an area's material. Each rests on the same references as the facts. */
import type { SourceId } from './sources';

export interface Term {
  term: string;
  meaning: string;
  sources: SourceId[];
}

const t = (term: string, meaning: string, ...sources: SourceId[]): Term => ({ term, meaning, sources });

const LIMAS = t('Bengkilas (kijing)', 'Bagian lantai bertingkat pada Rumah Limas yang dipakai untuk kepentingan keluarga seperti hajatan.', 'wLimas');

export const GLOSSARY: Record<string, Term[]> = {
  'kota-palembang': [LIMAS, t('Rumah Bari', 'Nama lain Rumah Limas.', 'wLimas'), t('Songket', 'Kain tenun berbenang emas dan perak yang dipakai pada upacara perkawinan dan cukur rambut bayi.', 'wSongket')],
  'muara-enim': [t('Tunggu tubang', 'Adat Semende yang menempatkan anak perempuan sulung sebagai penjaga rumah, kebun, sawah, dan kolam keluarga.', 'wTunggu'), t('Tebat', 'Danau buatan yang termasuk harta keluarga yang dijaga dalam tunggu tubang, bersama rumah, kebun, sawah, dan kolam ikan.', 'wTunggu')],
  oki: [t('Midang', 'Arak-arakan dalam adat pernikahan yang diiringi musik seperti tanjidor.', 'wOki'), t('Mulah', 'Malam persiapan sebelum akad nikah.', 'wOki'), t('Kungayan', 'Rombongan bapak-bapak pihak perempuan yang menyaksikan ijab kabul.', 'wOki')],
  'empat-lawang': [t('Dikir', 'Arak-arakan yang mengiringi mempelai menuju rumah sebelum ijab kabul.', 'wEmpatLawang')],
  lahat: [t('Marga', 'Kelompok masyarakat dan wilayah adat yang tercatat di Lahat sejak sekitar 1830, antara lain Lematang, Besemah, Lintang, Gumai, Col, dan Kikim.', 'wLahat')],
  'musi-banyuasin': [t('Serasan sekate', 'Motto kabupaten Musi Banyuasin.', 'wMuba')],
};
