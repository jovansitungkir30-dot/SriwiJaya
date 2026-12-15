export type PinIcon = 'house' | 'lake' | 'drum' | 'stone' | 'cloth' | 'bowl' | 'city' | 'people' | 'leaf';

export interface Pin {
  /** Administrative area id. */
  id: string;
  label: string;
  icon: PinIcon;
  /** Pixel nudge that keeps neighbouring markers from covering each other. */
  shift?: [number, number];
  /** Stop number on the exploration trail. Only areas with a diorama are stops. */
  stop?: number;
}

export const PINS: Pin[] = [
  { id: 'kota-palembang', label: 'Ampera', icon: 'city', stop: 1 },
  { id: 'kota-pagar-alam', label: 'Dempo', icon: 'leaf', stop: 2 },
  { id: 'oku-selatan', label: 'Danau Ranau', icon: 'lake', stop: 3 },
  { id: 'lahat', label: 'Megalit Besemah', icon: 'stone', stop: 4 },
  { id: 'banyuasin', label: 'Sembilang', icon: 'leaf' },
  { id: 'oki', label: 'Teluk Gelam', icon: 'lake' },
  { id: 'kota-lubuklinggau', label: 'Temam', icon: 'leaf' },
];

export const STOPS = PINS.filter((p) => p.stop).sort((a, b) => a.stop! - b.stop!);
