import raw from './photos.json';

/** Shared pictures from Wikimedia Commons. Author, licence and page come from the file's own metadata. */
export type PhotoId = keyof typeof raw;

export const photo = (id: PhotoId) => ({ id, ...raw[id] });
export const ALL_PHOTOS = (Object.keys(raw) as PhotoId[]).map(photo);
