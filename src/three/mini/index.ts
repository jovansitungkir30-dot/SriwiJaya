import type { BufferGeometry } from 'three';
import { Builder } from './builder';
import { sumsel, type Model } from './sumsel';

export const MODELS_BY_AREA: Record<string, Model> = sumsel;

const cache = new Map<string, BufferGeometry>();

/** The merged geometry of one area's landmark. Built once, then shared by the map and the area page. */
export function landmarkGeometry(id: string) {
  let g = cache.get(id);
  if (!g) {
    const builder = new Builder();
    MODELS_BY_AREA[id](builder);
    cache.set(id, (g = builder.build()));
  }
  return g;
}
