/** Photos and recordings, with their provenance. Edit the JSON files to add or correct an item. */
import media from './media-sumsel.json';
import { AREAS, type AreaContent, type Sight, type Topic } from './area-content';
import { CONTENT_LINKS } from './atlas';
import { regionById } from './regions';

/** What a photograph actually shows in relation to the area it appears under. */
export type Relation = 'objek' | 'wilayah' | 'arsip' | 'ilustrasi' | 'komunitas';

export const RELATIONS: Record<Relation, { label: string; hint: string }> = {
  objek: { label: 'Objek yang dibahas', hint: 'Memperlihatkan landmark atau benda yang dibahas, atau bagiannya.' },
  wilayah: { label: 'Suasana wilayah', hint: 'Diambil di wilayah ini, tetapi bukan foto landmarknya.' },
  arsip: { label: 'Foto arsip', hint: 'Foto lama. Keadaan sekarang bisa sudah berbeda.' },
  ilustrasi: { label: 'Foto terkait', hint: 'Subjeknya berkaitan, tetapi difoto di tempat lain atau tempatnya tidak diketahui.' },
  komunitas: { label: 'Materi komunitas', hint: 'Berasal dari halaman komunitas terkait. Belum tentu diambil di wilayah ini.' },
};

export interface MediaItem {
  file: string;
  alt: string;
  relation: Relation;
  /** Where the picture was taken, as far as it is known. */
  place?: string;
  /** 'koordinat': the file's GPS tag falls inside the area. 'keterangan': relies on the uploader's description. */
  verification: 'koordinat' | 'keterangan';
  author: string;
  license: string;
  licenseUrl: string;
  page: string;
  title?: string;
  /** Repository the file came from. Absent means Wikimedia Commons. */
  source?: string;
  /** Date the file and its licence were retrieved. */
  accessed?: string;
}

const areaItems = media.areas as unknown as Record<string, (GalleryItem & { id?: string })[]>;

export const AREA_PHOTOS = areaItems as unknown as Record<string, MediaItem[]>;

/** Pictures of a dish or tradition, keyed by its catalogue id. */
export const HERITAGE_PHOTOS = media.heritage as unknown as Record<string, MediaItem>;

/** An area's own photographs, then those of linked community pages, labelled as such. */
export function photosFor(id: string): MediaItem[] {
  const own = AREA_PHOTOS[id] ?? [];
  const linked = (CONTENT_LINKS[id] ?? []).flatMap((c) => (regionById(c)?.photos ?? []) as never[]);
  return [...own, ...linked];
}

export interface Recording {
  word: string;
  file: string;
  speaker: string;
  author: string;
  license: string;
  licenseUrl: string;
  page: string;
}

/** No pronunciation recordings have been collected for South Sumatra yet, so none is shown. */
export type Language = string;
export const LANGUAGES: Record<Language, string> = {};
export const RECORDINGS: Record<Language, Recording[]> = {};
export const AREA_LANGUAGES: Record<string, Language[]> = {};

/** Resolves the picture reference of a place or daily-life topic: 'own:N' is the N-th picture of the area. */
export function photoRef(areaId: string, ref?: string): MediaItem | undefined {
  if (!ref) return undefined;
  const [kind, value] = ref.split(':');
  if (kind === 'own') return AREA_PHOTOS[areaId]?.[Number(value)];
  if (kind === 'heritage') return HERITAGE_PHOTOS[value];
  return undefined;
}

export const GALLERY_CATEGORIES = {
  lanskap: 'Bentang alam',
  landmark: 'Tempat dan landmark',
  tradisi: 'Tradisi dan seni',
  kuliner: 'Kuliner',
  kehidupan: 'Kehidupan warga',
  sejarah: 'Sejarah dan benda budaya',
} as const;

export type GalleryCategory = keyof typeof GALLERY_CATEGORIES;

export interface GalleryItem extends MediaItem {
  category: GalleryCategory;
  width?: number;
  height?: number;
  /** Set for pictures shared between areas because they show a dish or practice, not this place. */
  shared?: boolean;
  /** Name of the place, or title of the daily-life story, that the picture shows. */
  spot?: string;
  /** Catalogue id of a dish or practice this picture shows. */
  heritage?: string;
}

/** Pictures collected for one area, with their provenance (see media-sumsel.json). */
export const COLLECTION = areaItems as unknown as Record<string, (GalleryItem & { id: string })[]>;

const sameOriginal = (p: MediaItem) => (p.page ? decodeURIComponent(p.page).replaceAll(' ', '_') : p.file);

/**
 * Everything the area's page can show, each original once: the collected pictures, those already attached to
 * places and daily-life stories, and finally dish and tradition pictures, marked as shared material.
 */
export function galleryFor(id: string): GalleryItem[] {
  const area = AREAS[id];
  const tag = (items: (MediaItem | undefined)[], category: GalleryCategory): GalleryItem[] =>
    items.flatMap((p) => (p ? [{ ...p, category }] : []));
  const shared = (keys: string[], category: GalleryCategory): GalleryItem[] =>
    keys.flatMap((k) => {
      const p = HERITAGE_PHOTOS[k];
      if (!p) return [];
      return [{ ...p, category, shared: true, relation: p.relation === 'ilustrasi' ? ('ilustrasi' as const) : ('komunitas' as const) }];
    });
  const all: GalleryItem[] = [
    ...(COLLECTION[id] ?? []),
    ...tag(area.places.map((x) => photoRef(id, x.photo)), 'landmark'),
    ...tag(area.life.map((x) => photoRef(id, x.photo)), 'kehidupan'),
    ...photosFor(id).map((p) => ({ ...p, category: p.relation === 'arsip' ? ('sejarah' as const) : ('landmark' as const) })),
    ...shared(area.traditions.map((x) => x[0]), 'tradisi'),
    ...shared(area.foods.map((x) => x[0]), 'kuliner'),
  ];
  const seen = new Set<string>();
  return all.filter((p) => !seen.has(sameOriginal(p)) && !!seen.add(sameOriginal(p)));
}

// Collected pictures that show a dish or practice also fill its card, where the project had none.
for (const item of Object.values(COLLECTION).flat()) {
  if (item.heritage && !HERITAGE_PHOTOS[item.heritage]) {
    HERITAGE_PHOTOS[item.heritage] = item.relation === 'objek' || item.relation === 'ilustrasi' ? item : { ...item, relation: 'komunitas' };
  }
}

/** A place's own picture first, then collected pictures that show the same place. */
export function placePictures(areaId: string, place: Sight): MediaItem[] {
  const all = [photoRef(areaId, place.photo), ...(COLLECTION[areaId] ?? []).filter((p) => p.spot === place.name)];
  return all.filter((p, i): p is MediaItem => !!p && all.findIndex((q) => q?.file === p.file) === i);
}

export const lifePicture = (areaId: string, topic: Topic): MediaItem | undefined =>
  photoRef(areaId, topic.photo) ?? COLLECTION[areaId]?.find((p) => p.spot === topic.title);

/**
 * What an area page and its quiz show: only entries that have a picture. The others stay in the data and
 * appear on their own once a picture is added.
 */
export function shownArea(id: string): AreaContent {
  return AREAS[id];
}
