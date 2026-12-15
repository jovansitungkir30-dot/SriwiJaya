# RuangNusantara: Sumatera Selatan

**Menjelajahi Warisan Budaya Sumatera Selatan melalui Atlas Digital Interaktif 3D.**

Atlas belajar yang memuat 13 kabupaten dan 4 kota di Sumatera Selatan: peta relief 3D dengan batas wilayah resmi,
miniatur landmark untuk tiap wilayah, halaman wilayah, artefak 3D, Arena 3D, jalur belajar, modul, dan kuis.
Dapat dipakai tanpa login.

## Status jujur

Proyek ini diubah dari atlas Sumatera Utara. Materi baru ditulis hanya dari sumber yang sudah dibaca
(terutama artikel Wikipedia berbahasa Indonesia). Karena itu:

- Semua materi **perlu diverifikasi** dengan sumber akademik, instansi budaya, dan komunitas setempat.
- Delapan wilayah ditandai **bukti terbatas** (Muara Enim, Musi Rawas, Musi Banyuasin, OKU, OKU Timur, Ogan Ilir, Empat Lawang, Muratara); pilihan landmarknya masih sementara.
- Foto berasal dari Wikimedia Commons dengan penulis, lisensi, dan tautan tercatat di `src/data/media-sumsel.json` dan `src/data/photos.json`. Beberapa wilayah belum punya foto terverifikasi dan menampilkannya sebagai kosong, bukan foto pengganti.
- Empat diorama buatan tangan: Palembang (Sungai Musi, Ampera, prasasti, Rumah Limas, songket), Pagar Alam (Gunung Dempo, kebun teh, arca batu), OKU Selatan (Danau Ranau) dan Lahat (megalit Besemah). Wilayah lain memakai adegan studi landmark.
- Miniatur dan model 3D adalah **interpretasi artistik** yang disederhanakan, bukan replika terukur.
- Belum ada rekaman bunyi atau alat musik. Maskot lama (khas Sumatera Utara) diganti emblem sederhana.
- Danau Ranau belum digambar sebagai danau pada peta relief.

## Menjalankan

Butuh [Node.js](https://nodejs.org) 20.19+ atau 22.12+.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # tsc --noEmit lalu vite build
node scripts/audit-content.mjs   # cek data 17 wilayah, sumber, dan berkas foto
```

## Data dan skrip

| Berkas | Isi |
| --- | --- |
| `scripts/build-sumsel-geo.py` | Batas 17 wilayah dari geoBoundaries (gbOpen, BPS/WFP/OCHA ROAP, CC BY 3.0 IGO) |
| `scripts/build-sumsel-terrain.py` | Tekstur relief: citra Sentinel-2 cloudless 2018 (EOX, CC BY 4.0) dan ketinggian Mapterhorn |
| `scripts/header-images.py` | Citra satelit latar tiap halaman wilayah |
| `src/data/area-content.ts`, `landmarks.ts`, `heritage.ts`, `sources.ts` | Materi wilayah, landmark, kuliner/tradisi, dan sumber |
| `src/three/mini/sumsel.ts` | 17 miniatur landmark |

Kemajuan pengguna disimpan di `localStorage` dengan kunci versi baru; data lama dari atlas Sumatera Utara diabaikan, tidak menyebabkan galat.
