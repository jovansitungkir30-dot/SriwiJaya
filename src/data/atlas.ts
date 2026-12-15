import raw from './geo/sumatera-selatan.json';
import type { ProgressState } from '../lib/progress';

/** One administrative area. Boundaries: geoBoundaries IDN ADM2 (BPS, WFP, OCHA ROAP), 2020, simplified. */
export interface District {
  id: string;
  name: string;
  type: 'kabupaten' | 'kota' | 'air';
  /** polygons -> rings (first is outer, the rest are holes) -> [longitude, latitude] */
  polygons: number[][][][];
}

export const DISTRICTS = raw as District[];
/** The 13 regencies and 4 cities of South Sumatra. */
export const ADMIN = DISTRICTS.filter((d) => d.type !== 'air');

export const districtById = (id: string | null) => DISTRICTS.find((d) => d.id === id);

export const fullName = (d: District) => (d.type === 'kabupaten' ? `Kabupaten ${d.name}` : d.type === 'kota' ? `Kota ${d.name}` : d.name);

/**
 * Links an area to cultural content. A link means the content is relevant there, NOT that the area has a
 * single culture or that the community lives only there. Areas without an entry are open research gaps.
 */
export const CONTENT_LINKS: Record<string, string[]> = {
  'kota-palembang': ['palembang', 'sungai-musi'],
  banyuasin: ['sungai-musi'],
  oki: ['komering', 'sungai-musi'],
  'muara-enim': ['semende'],
  lahat: ['besemah'],
  'musi-rawas': ['sungai-musi'],
  'musi-banyuasin': ['sungai-musi'],
  oku: ['ogan', 'komering'],
  'oku-timur': ['komering'],
  'oku-selatan': ['danau-ranau', 'komering', 'semende'],
  'ogan-ilir': ['ogan', 'komering'],
  'empat-lawang': ['besemah'],
  muratara: ['sungai-musi'],
  'kota-prabumulih': ['semende'],
  'kota-pagar-alam': ['besemah'],
};

/** Preferred map area when a link names a community or place instead of an administrative area. */
export const HOME_DISTRICT: Record<string, string> = {
  'sungai-musi': 'kota-palembang', palembang: 'kota-palembang', besemah: 'kota-pagar-alam', komering: 'oku-timur',
  semende: 'muara-enim', ogan: 'oku', 'danau-ranau': 'oku-selatan',
};

export const visitedDistricts = (s: ProgressState) => ADMIN.filter((d) => s.visited.region.includes(d.id));
