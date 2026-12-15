import { useState } from 'react';
import { ESSENTIALS } from '../components/credits/AboutExperience';
import { MascotStage } from '../components/Mascot';
import SourcesPanel from '../components/credits/SourcesPanel';
import { KindTag, SectionHead } from '../components/ui';
import { AREA_PHOTOS, HERITAGE_PHOTOS, RECORDINGS, type Language, type MediaItem } from '../data/media';
import { ALL_PHOTOS } from '../data/photos';
import { SOURCES, type SourceId } from '../data/sources';
import { KNOWLEDGE, type Knowledge } from '../data/types';
import { href } from '../lib/router';

const MORE = [
  'Banyak materi berasal dari ensiklopedia dan pers. Status pemeriksaan tercantum di panel Sumber & Kredit.',
  'Kelengkapan materi tiap wilayah belum sama.',
  'Ukuran semua foto diubah dari berkas aslinya.',
  'Karakter pemandu (perempuan berbusana adat Palembang) adalah ilustrasi yang dibuat dengan Gemini dan disediakan pemilik proyek. Ia bukan potret orang sungguhan, dan busananya adalah gambaran umum, bukan rekonstruksi satu pakaian adat tertentu.',
  'Sebagian foto memperlihatkan objek sejenis atau tempat lain. Baca keterangan di bawah foto.',
  'Delapan pilihan landmark masih lemah dasarnya dan diberi tanda “bukti terbatas”: Muara Enim, Musi Rawas, Musi Banyuasin, OKU, OKU Timur, Ogan Ilir, Empat Lawang, dan Muratara.',
  'Sumber utama adalah artikel Wikipedia berbahasa Indonesia yang sudah kami baca; semuanya perlu diverifikasi lebih lanjut dengan sumber akademik, instansi budaya, dan komunitas setempat.',
  'Belum ada foto untuk PALI, dan foto OKU, OKI, OKU Timur, Prabumulih, serta Lubuklinggau masih sedikit. Banyak foto arsip (Tropenmuseum, KITLV) menunjukkan keadaan masa lalu. Belum ada rekaman bunyi atau pelafalan.',
  'Danau Ranau belum digambar sebagai danau pada peta relief.',
  'Batas wilayah (data 2020) disederhanakan, bukan untuk hukum atau navigasi. Relief diperbesar sekitar 25 kali; garis putus-putus bukan jalan.',
];

const PHOTOS: MediaItem[] = [
  ...ALL_PHOTOS.map((p) => ({ ...p, relation: 'objek' as const, verification: 'keterangan' as const })),
  ...Object.values(AREA_PHOTOS).flat(),
  ...Object.values(HERITAGE_PHOTOS),
];
const AUDIO = (Object.keys(RECORDINGS) as Language[]).flatMap((language) => RECORDINGS[language].map((r) => ({ ...r, language })));
const REFERENCES = (Object.keys(SOURCES) as SourceId[]).sort((a, b) => SOURCES[a].title.localeCompare(SOURCES[b].title, 'id'));

export default function About() {
  const [panel, setPanel] = useState(false);
  return (
    <div className="pt-30 pb-24">
      <div className="wrap !max-w-4xl">
        <div className="grid items-center gap-6 sm:grid-cols-[1fr_auto]">
          <SectionHead as="h1" title="Atlas belajar budaya Sumatera Selatan">
            Menjelajahi Warisan Budaya Sumatera Selatan melalui Atlas Digital Interaktif 3D: 13 kabupaten dan 4 kota lewat peta, 3D, sejarah, tradisi, dan kuliner.
          </SectionHead>
          <div className="flex items-center gap-3">
            <p className="relative m-0 hidden max-w-[14rem] rounded-2xl border border-ivory/15 bg-forest-900 px-4 py-3 text-sm leading-snug md:block">
              <strong className="block font-display text-lg text-gold-300">Salam!</strong>
              Atlas ini untuk belajar, bukan rujukan akhir. Setiap materi punya label dan sumber, dan koreksi dari komunitas setempat kami utamakan.
              <span aria-hidden="true" className="absolute top-1/2 -right-1.5 size-3 -translate-y-1/2 rotate-45 border-t border-r border-ivory/15 bg-forest-900" />
            </p>
            <div className="mx-auto w-40 sm:w-48"><MascotStage pose="salam" /></div>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <a className="btn btn-gold" href={href('/explore')}>Mulai dari peta</a>
          <button type="button" className="btn btn-line" onClick={() => setPanel(true)}>Sumber &amp; Kredit</button>
        </div>

        <section className="paper mt-10 rounded-xl p-6 sm:p-9">
          <h2 className="mt-0 text-3xl">Yang perlu Anda tahu</h2>
          <dl className="m-0 grid gap-x-10 sm:grid-cols-2">
            {ESSENTIALS.map(([title, text]) => (
              <div key={title} className="border-t border-ink/15 py-3"><dt className="font-semibold">{title}</dt><dd className="m-0">{text}</dd></div>
            ))}
          </dl>
          <details className="mt-3 border-t border-ink/15">
            <summary className="min-h-11 cursor-pointer py-3 font-semibold">Keterbatasan selengkapnya</summary>
            <ul className="mt-0 list-disc space-y-1.5 pl-5">{MORE.map((l) => <li key={l}>{l}</li>)}</ul>
          </details>
          <details className="border-t border-ink/15">
            <summary className="min-h-11 cursor-pointer py-3 font-semibold">Arti label pada teks</summary>
            <dl className="m-0 grid gap-4 pb-3 sm:grid-cols-2">
              {(Object.keys(KNOWLEDGE) as Knowledge[]).map((k) => <div key={k}><dt><KindTag kind={k} /></dt><dd className="mt-1 ml-0 text-sm">{KNOWLEDGE[k].hint}</dd></div>)}
            </dl>
          </details>
          <details className="border-t border-ink/15">
            <summary className="min-h-11 cursor-pointer py-3 font-semibold">Data peta dan huruf</summary>
            <p className="mt-0 max-w-[78ch] text-sm">Batas wilayah: geoBoundaries (sumber BPS, WFP, OCHA ROAP; data 2020), CC BY 3.0 IGO, disederhanakan. Citra peta: Sentinel-2 cloudless 2016, https://s2maps.eu oleh EOX IT Services GmbH (memuat data Copernicus Sentinel 2016 &amp; 2017 yang dimodifikasi), CC BY 4.0; warna diubah, awan diredam, dan laut digambar ulang. Latar header halaman wilayah dipotong dari citra yang sama dengan bagian terang diredam. Ketinggian: AWS Terrain Tiles (Mapzen; SRTM, USGS). Huruf: Literata dan Source Sans 3 (SIL Open Font License).</p>
          </details>
          <p className="mb-0">Menemukan kekeliruan? Koreksi dari komunitas setempat kami utamakan.</p>
        </section>
      </div>
      <SourcesPanel open={panel} onClose={() => setPanel(false)} references={REFERENCES} photos={PHOTOS} audio={AUDIO} />
    </div>
  );
}
