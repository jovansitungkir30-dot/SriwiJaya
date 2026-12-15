/**
 * Miniature studies for the 17 regencies and cities of South Sumatra.
 * All are stylised, educational representations, not measured replicas. Each one is a different composition
 * built around the landmark chosen in data/landmarks.ts, and the discovery points in that file sit at the
 * coordinates used here.
 */
import { Builder, C, type V3 } from './builder';

export type Model = (b: Builder) => void;

/** A simplified seated megalithic figure: massive body, bent legs, head tilted slightly upward. */
const statue = (b: Builder, x: number, z: number, s = 1, tone: string = C.stone) => {
  b.rock([x, 0.55 * s, z], 0.62 * s, tone, [1, 0.9, 0.95]);
  b.rock([x, 1.3 * s, z], 0.5 * s, tone, [0.95, 1.15, 0.9]);
  b.rock([x, 1.98 * s, z + 0.08 * s], 0.3 * s, tone, [1, 1, 1]);
  b.beam([x - 0.3 * s, 0.35 * s, z + 0.35 * s], [x - 0.34 * s, 0.9 * s, z + 0.7 * s], 0.11 * s, tone);
  b.beam([x + 0.3 * s, 0.35 * s, z + 0.35 * s], [x + 0.34 * s, 0.9 * s, z + 0.7 * s], 0.11 * s, tone);
  b.ball([x, 0.12 * s, z - 0.5 * s], 0.18 * s, C.leaf, [1.8, 0.5, 1.4]);
};

const stiltHouse = (b: Builder, x: number, z: number, wall: string = C.plank, roof: string = C.terracotta, s = 1) => {
  b.posts([x - 0.45 * s, x + 0.45 * s], [z - 0.4 * s, z + 0.4 * s], 0.55 * s, 0.05 * s);
  b.box([x, 0.62 * s, z], [1.2 * s, 0.07, 1.05 * s], C.wood);
  b.box([x, 0.98 * s, z], [1.05 * s, 0.65 * s, 0.9 * s], wall);
  b.hip([x, 1.3 * s, z], 1.5 * s, 1.3 * s, 0.55 * s, roof, [0.25 * s, 0.25 * s]);
};

const pumpjack = (b: Builder, x: number, z: number, s = 1) => {
  b.box([x, 0.08 * s, z], [1.3 * s, 0.16 * s, 0.5 * s], C.darkStone);
  b.beam([x - 0.1 * s, 0.1 * s, z], [x - 0.1 * s, 1.05 * s, z], 0.05 * s, C.blue);
  b.beam([x + 0.45 * s, 0.1 * s, z], [x - 0.1 * s, 1.05 * s, z], 0.04 * s, C.blue);
  b.beam([x - 0.7 * s, 1.15 * s, z], [x + 0.55 * s, 0.95 * s, z], 0.06 * s, C.blue);
  b.box([x - 0.78 * s, 1.0 * s, z], [0.12 * s, 0.4 * s, 0.1 * s], C.metal);
  b.cyl([x + 0.6 * s, 0.6 * s, z], 0.16 * s, 0.16 * s, 0.16 * s, C.black, 12, [Math.PI / 2, 0, 0]);
  b.box([x + 0.95 * s, 0.22 * s, z], [0.3 * s, 0.28 * s, 0.3 * s], C.red);
};

export const sumsel: Record<string, Model> = {
  // Palembang: Ampera Bridge across the Musi, with a river boat and the two banks (Seberang Ulu and Ilir).
  'kota-palembang'(b) {
    b.pool([0, 0, 0], 4.3, 1.7);
    b.box([-3.9, 0.18, 0], [1.1, 0.36, 3.4], C.earth).box([3.9, 0.18, 0], [1.1, 0.36, 3.4], C.earth);
    b.box([0, 0.78, 0], [8.6, 0.14, 0.95], C.metal);
    for (const x of [-1.4, 1.4]) {
      for (const z of [-0.42, 0.42]) b.beam([x, 0.75, z], [x, 3.35, z], 0.075, C.red);
      b.box([x, 3.4, 0], [0.34, 0.16, 1.05], C.red).box([x, 2.55, 0], [0.12, 0.12, 0.95], C.red).box([x, 1.7, 0], [0.12, 0.12, 0.95], C.red);
      for (const z of [-0.42, 0.42]) {
        b.beam([x, 3.35, z], [x < 0 ? -4.1 : 4.1, 0.85, z], 0.025, C.chrome);
        b.beam([x, 3.35, z], [0, 1.25, z], 0.025, C.chrome);
      }
    }
    for (let i = 0; i < 6; i++) b.beam([-1.4 + i * 0.47, 0.85, 0.44], [-1.4 + (i + 1) * 0.47, 1.35, 0.44], 0.025, C.metal);
    b.box([0, 1.4, 0.45], [2.8, 0.06, 0.05], C.metal);
    b.box([-2.2, 0.12, 1.05], [1.4, 0.2, 0.42], C.maroon).box([-2.2, 0.38, 1.05], [0.7, 0.3, 0.36], C.cream);
    b.box([2.3, 0.1, -1.0], [1.2, 0.18, 0.36], C.blue);
    for (const x of [-4.2, 4.2]) b.tree([x, 0.36, 1.2], 0.9).palm([x, 0.36, -1.2], 2);
  },

  // Banyuasin: the tidal flats and mangroves of Sembilang National Park, with shorebirds.
  banyuasin(b) {
    b.cyl([0, 0.02, 0], 4, 4, 0.04, C.earth, 28);
    b.pool([0.5, 0.02, 0.5], 2.7, 1.8);
    const mangrove = (x: number, z: number, s = 1) => {
      b.cyl([x, 0.65 * s, z], 0.07 * s, 0.11 * s, 1.1 * s, C.darkWood, 7);
      for (const [dx, dz] of [[0.35, 0.1], [-0.3, 0.2], [0.1, -0.35], [-0.15, -0.3]]) b.beam([x, 0.75 * s, z], [x + dx * s, 0.02, z + dz * s], 0.035 * s, C.wood);
      b.rock([x, 1.4 * s, z], 0.55 * s, C.darkLeaf, [1.2, 0.85, 1.2]);
      b.rock([x + 0.3 * s, 1.25 * s, z + 0.1 * s], 0.34 * s, C.leaf);
    };
    for (const [x, z, s] of [[-2.5, -1.2, 1], [-1.4, -2.3, 1.1], [-2.9, 0.7, 0.9], [2.7, -1.6, 1], [1.7, -2.7, 0.9], [3, 1.2, 1.1], [-1.3, 2.5, 1]] as [number, number, number][]) mangrove(x, z, s);
    for (const [x, z] of [[0.3, 1.0], [1.2, 0.2], [-0.6, -0.2]]) {
      b.beam([x, 0.02, z], [x, 0.5, z], 0.018, C.black).beam([x + 0.05, 0.02, z], [x + 0.05, 0.5, z], 0.018, C.black);
      b.ball([x, 0.62, z], 0.13, C.white, [1.5, 0.9, 1]);
      b.beam([x + 0.12, 0.68, z], [x + 0.2, 0.92, z], 0.025, C.white);
      b.cone([x + 0.3, 0.94, z], 0.03, 0.2, C.orange, 5, [0, 0, -Math.PI / 2]);
    }
  },

  // Ogan Komering Ilir: Danau Teluk Gelam with a plank pier and gelam trees along the shore.
  oki(b) {
    b.pool([0, 0.02, 0.3], 3.5, 2.5);
    const gelam = (x: number, z: number, s = 1) => {
      b.cyl([x, 0.8 * s, z], 0.05 * s, 0.09 * s, 1.6 * s, C.cream, 6);
      b.cyl([x + 0.18 * s, 1.35 * s, z], 0.03 * s, 0.05 * s, 0.9 * s, C.cream, 5, [0, 0, -0.5]);
      b.rock([x, 1.75 * s, z], 0.5 * s, C.grass, [1.1, 0.7, 1.1]);
      b.rock([x + 0.4 * s, 1.55 * s, z], 0.3 * s, C.leaf);
    };
    for (const [x, z, s] of [[-3, -1.9, 1], [-3.4, -0.3, 0.9], [3.1, -2, 1.1], [3.5, -0.1, 0.9], [-2.4, 2.8, 1], [2.6, 2.6, 1]] as [number, number, number][]) gelam(x, z, s);
    b.box([-0.4, 0.22, 3.3], [4.8, 0.08, 0.55], C.plank);
    b.posts([-2.7, -1.5, -0.3, 0.9, 1.9], [3.05, 3.55], 0.22, 0.045);
    b.box([2.5, 0.22, 3.3], [1.1, 0.08, 1.1], C.plank);
    b.posts([2.1, 2.9], [2.8, 3.8], 0.9, 0.05);
    b.hip([2.5, 1.12, 3.3], 1.6, 1.6, 0.5, C.thatch, [0.2, 0.2]);
    b.box([1, 0.1, 0.4], [1.5, 0.14, 0.4], C.wood).box([1, 0.22, 0.4], [0.5, 0.12, 0.34], C.red);
  },

  // Muara Enim: a Semende house of a tunggu tubang, its tebat (fish pond) and terraced rice fields.
  'muara-enim'(b) {
    b.posts([-1.2, -0.4, 0.4, 1.2], [-1, 0, 1], 0.9, 0.1);
    b.box([0, 1.0, 0], [3, 0.14, 2.6], C.wood).box([0, 1.5, 0], [2.7, 0.9, 2.3], C.plank);
    for (const x of [-0.9, 0, 0.9]) b.box([x, 1.55, 1.16], [0.4, 0.5, 0.05], C.black);
    b.roof([0, 1.95, 0], 1.7, 3.3, 1.05, C.thatch, { sweep: 0.3, gable: C.plank, turn: Math.PI / 2 });
    b.stairs(0, 1.5, 1, 0.8, C.plank, 6);
    b.pool([2.7, 0.02, 2.2], 1.4, 1.0);
    for (let i = 0; i < 4; i++) b.box([-1.5 + i * 0.5, 0.18 + i * 0.28, -2.4 - i * 0.45], [4.4 - i * 0.5, 0.2, 0.9], i % 2 ? C.leaf : C.grass);
    b.palm([-3.3, 0, 1.4], 2.5).tree([3.4, 0, -0.8], 1.2).tree([-3.4, 0, -1], 1.1);
  },

  // Lahat: a field of Besemah megalithic statues and a dolmen, in the Pasemah highlands.
  lahat(b) {
    b.cyl([0, 0.04, 0], 4, 4.1, 0.08, C.grass, 28);
    statue(b, -1.4, 0.2, 1.15);
    statue(b, 1.5, -0.6, 0.9, C.darkStone);
    statue(b, 0.2, 1.9, 0.7);
    b.box([-2.5, 0.65, -2.1], [0.4, 1.3, 0.5], C.stone).box([-1.1, 0.65, -2.1], [0.4, 1.3, 0.5], C.darkStone);
    b.box([-1.8, 1.45, -2.1], [2.1, 0.3, 0.9], C.stone);
    for (const [x, z, s] of [[2.9, 1.6, 0.7], [-3.1, 1.7, 0.5], [3.3, -2, 0.6]] as [number, number, number][]) b.rock([x, 0.25 * s, z], 0.5 * s, C.stone, [1, 0.7, 1]);
    b.tree([3.2, 0, 0.4], 1.3).tree([-3.4, 0, -0.3], 1.2).pine([2.2, 0, -3], 1.4);
  },

  // Musi Rawas: a rubber plantation in rows, a bend of the river and a small wooden bridge.
  'musi-rawas'(b) {
    b.pool([2.8, 0.02, 0], 0.95, 3.7);
    b.box([2.8, 0.34, 0.2], [2.4, 0.1, 0.5], C.plank);
    b.posts([1.8, 3.8], [-0.02, 0.42], 0.3, 0.05);
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        const x = -3 + r * 1.1;
        const z = -2.7 + c * 1.5;
        b.cyl([x, 0.7, z], 0.05, 0.08, 1.4, C.cream, 6);
        b.rock([x, 1.5, z], 0.38, C.leaf, [1, 0.8, 1]);
        b.ball([x + 0.1, 0.45, z + 0.08], 0.05, C.black);
      }
    }
    b.rock([-2.2, 0.8, -3.4], 1.8, C.darkLeaf, [1.6, 0.6, 0.9]);
    stiltHouse(b, 0.9, 2.9, C.plank, C.metal, 0.9);
  },

  // Musi Banyuasin: the Musi at Sekayu, a river boat and houses on stilts along the bank.
  'musi-banyuasin'(b) {
    b.pool([0, 0.02, 0.8], 4.2, 1.8);
    b.box([0, 0.14, -2.4], [8.4, 0.28, 1.8], C.earth);
    stiltHouse(b, -2.8, -2.3, C.plank, C.terracotta, 1);
    stiltHouse(b, -0.8, -2.5, C.cream, C.red, 1.1);
    stiltHouse(b, 1.4, -2.3, C.plank, C.metal, 1);
    stiltHouse(b, 3.2, -2.45, C.cream, C.terracotta, 0.9);
    b.box([-1.2, 0.12, 0.6], [2, 0.2, 0.5], C.blue).box([-1.0, 0.45, 0.6], [1.1, 0.4, 0.46], C.white).box([-1.0, 0.7, 0.6], [1.25, 0.06, 0.55], C.red);
    b.box([2.2, 0.1, 1.5], [1.2, 0.16, 0.34], C.wood);
    b.palm([-3.6, 0.28, -1.2], 2.4).palm([3.8, 0.28, -1.1], 2.2);
  },

  // Ogan Komering Ulu: limestone hills around Baturaja, a cave mouth, and the Ogan river.
  oku(b) {
    b.rock([-1.6, 1.3, -1.5], 1.9, C.cream, [1.1, 1.3, 1]);
    b.rock([0.5, 1.0, -2.3], 1.5, C.stone, [1.2, 1.1, 1]);
    b.rock([2.2, 0.9, -0.9], 1.3, C.cream, [1, 1.2, 1]);
    b.arch([-1.5, 0.05, 0.55], 0.95, 1.05, C.black);
    b.rock([-1.5, 0.12, 0.8], 0.4, C.darkStone, [1.6, 0.5, 0.8]);
    b.pool([0.4, 0.02, 2.3], 3.6, 1);
    b.box([0.4, 0.32, 2.3], [3, 0.1, 0.5], C.stone);
    b.posts([-0.7, 1.5], [2.1, 2.5], 0.3, 0.06);
    b.tree([-3.3, 0, 0.4], 1.3).tree([3.3, 0, 0.7], 1.2).palm([3.2, 0, 2.7], 2.2);
  },

  // Ogan Komering Ulu Timur: the Perjaya dam above irrigated rice fields (the Belitang plain).
  'oku-timur'(b) {
    b.box([0, 0.85, 0], [5.4, 1.5, 0.8], C.stone);
    for (const x of [-1.6, 0, 1.6]) b.box([x, 1.8, 0], [1.1, 0.5, 0.7], C.metal).box([x, 1.58, 0.42], [1.1, 0.06, 0.08], C.darkStone);
    b.pool([0, 0.8, -2.5], 3.2, 1.7);
    for (let i = 0; i < 4; i++) b.box([-2.1 + i * 1.4, 0.07, 2.1], [1.2, 0.13, 2.2], i % 2 ? C.grass : C.leaf);
    b.box([0, 0.06, 0.9], [5.2, 0.1, 0.35], C.water);
    for (const x of [-2.8, 0, 2.8]) b.box([x, 0.25, 3.7], [0.3, 0.35, 0.3], C.wood);
    stiltHouse(b, 3.1, 3.4, C.plank, C.terracotta, 0.8);
    b.palm([-3.6, 0, 3.4], 2.2).palm([3.6, 0, 0.6], 2);
  },

  // Ogan Komering Ulu Selatan: Danau Ranau, a wooded volcanic mountain, and Pulau Marisa.
  'oku-selatan'(b) {
    b.pool([0.8, 0.02, 1], 3.5, 2.5);
    b.cone([-1.4, 1.6, -2.3], 2.3, 3.2, C.darkLeaf, 14);
    b.cone([-1.4, 2.95, -2.3], 0.8, 0.9, C.stone, 12);
    b.rock([1.5, 0.9, -2.6], 1.4, C.leaf, [1.5, 0.8, 1]);
    b.rock([-3.5, 0.7, -0.5], 1.2, C.leaf, [1, 0.9, 1.2]);
    b.cyl([1.2, 0.18, 1.2], 0.7, 0.85, 0.3, C.leaf, 12);
    b.box([1.2, 0.5, 1.2], [0.45, 0.3, 0.4], C.plank).hip([1.2, 0.65, 1.2], 0.7, 0.65, 0.3, C.terracotta, [0, 0]);
    b.box([-0.5, 0.1, 2.2], [1.2, 0.16, 0.34], C.wood);
    b.pine([-3.3, 0, 1.4], 1.4).pine([-3.6, 0, 2.2], 1.1).pine([3.7, 0, 2.5], 1.2);
  },

  // Ogan Ilir: lowland rice fields beside the Palembang to Indralaya toll road on a raised viaduct.
  'ogan-ilir'(b) {
    for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) b.box([-3 + i * 1.7, 0.06, -1.9 + j * 1.15], [1.55, 0.1, 1], (i + j) % 2 ? C.grass : C.leaf);
    b.pool([0, 0.02, 0.5], 4.2, 0.4);
    for (const x of [-3.2, -1.6, 0, 1.6, 3.2]) b.box([x, 0.55, 1.9], [0.3, 1.1, 0.3], C.stone);
    b.box([0, 1.18, 1.9], [7.6, 0.16, 1.2], C.darkStone).box([0, 1.28, 1.35], [7.6, 0.14, 0.06], C.chrome).box([0, 1.28, 2.45], [7.6, 0.14, 0.06], C.chrome);
    b.box([-1, 1.45, 1.9], [0.7, 0.28, 0.4], C.red).box([1.6, 1.45, 1.9], [0.7, 0.28, 0.4], C.blue);
    stiltHouse(b, -3.3, 0.1, C.plank, C.terracotta, 0.8);
    b.palm([3.6, 0, -0.5], 2.3).palm([-3.9, 0, -2.6], 2).tree([3.7, 0, -2.5], 1);
  },

  // Empat Lawang: a waterfall tumbling down stepped rock into a forest pool.
  'empat-lawang'(b) {
    for (const [x, y, z, r, sx] of [[-1.4, 1.4, -2.2, 1.4, 1.1], [1.6, 1.2, -2.3, 1.3, 1], [0, 2.1, -2.8, 1.5, 1.4], [0, 0.8, -1.2, 1, 1.5]] as number[][]) b.rock([x, y, z], r, C.darkStone, [sx, 1.1, 0.9]);
    for (const [y, h, z] of [[2.5, 1.2, -2.0], [1.4, 1.2, -1.6], [0.5, 0.9, -1.0]]) b.box([0, y, z], [0.8 - y * 0.05, h, 0.12], C.foam, [0.2, 0, 0]);
    b.pool([0, 0.02, 0.9], 2.1, 1.4);
    for (const [x, z] of [[-2, 0.6], [2, 0.7], [-1.6, 1.7], [1.8, 1.9]]) b.rock([x, 0.22, z], 0.36, C.stone, [1.2, 0.7, 1]);
    b.tree([-3.3, 0, -0.5], 1.4).tree([3.3, 0, -0.3], 1.3).tree([-3, 0, 2], 1.1).pine([3.1, 0, 2.2], 1.3);
  },

  // Penukal Abab Lematang Ilir: oil pumpjacks, a derrick, and storage tanks of the Pendopo and Talang Akar fields.
  pali(b) {
    b.cyl([0, 0.02, 0], 4, 4.1, 0.05, C.earth, 28);
    pumpjack(b, -1.7, 0.3, 1.2);
    pumpjack(b, 1.6, -1.3, 1);
    for (const [x, z] of [[0.3, 1.6], [-0.3, 1.6]]) b.cyl([x, 0.7, z], 0.1, 0.1, 1.4, C.metal, 6);
    for (const [dx, dz] of [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]]) b.beam([2.2 + dx, 0.05, 1.8 + dz], [2.2, 2.6, 1.8], 0.04, C.darkWood);
    b.box([2.2, 1.2, 1.8], [0.7, 0.05, 0.7], C.darkWood).box([2.2, 1.9, 1.8], [0.4, 0.05, 0.4], C.darkWood);
    b.cyl([-2.9, 0.5, -2], 0.9, 0.9, 1, C.chrome, 18).cyl([-1, 0.5, -2.6], 0.9, 0.9, 1, C.chrome, 18);
    b.beam([-2.9, 0.15, -1.1], [-1.9, 0.15, 0.3], 0.05, C.red).beam([-1.7, 0.15, 0.1], [1.6, 0.15, -1.3], 0.05, C.red);
    b.palm([3.4, 0, -2.6], 2.2).tree([-3.5, 0, 2], 1.2);
  },

  // Musi Rawas Utara: a suspension footbridge over the Rawas, a stilt house, and forested banks.
  muratara(b) {
    b.pool([0, 0.02, 0], 4.2, 1.2);
    b.box([-3.9, 0.2, 0], [1.1, 0.4, 3.2], C.earth).box([3.9, 0.2, 0], [1.1, 0.4, 3.2], C.earth);
    b.box([0, 0.9, 0], [7.6, 0.1, 0.5], C.plank);
    for (const x of [-3.3, 3.3]) for (const z of [-0.3, 0.3]) b.beam([x, 0.4, z], [x, 2.3, z], 0.07, C.darkWood);
    for (const z of [-0.3, 0.3]) {
      for (let i = 0; i < 12; i++) {
        const a = -3.3 + (i * 6.6) / 12;
        const b2 = -3.3 + ((i + 1) * 6.6) / 12;
        const y = (x: number) => 1.1 + 1.2 * (x / 3.3) ** 2;
        b.beam([a, y(a), z], [b2, y(b2), z], 0.025, C.chrome);
        if (i) b.beam([a, y(a), z], [a, 0.95, z], 0.014, C.chrome);
      }
    }
    stiltHouse(b, -3.8, -1.9, C.plank, C.metal, 0.9);
    b.tree([3.6, 0.4, -1.8], 1.3).tree([-3.4, 0.4, 1.8], 1.2).palm([3.9, 0.4, 1.7], 2.2);
  },

  // Prabumulih: pineapple fields beside an oil pumpjack, the two things the city is known for.
  'kota-prabumulih'(b) {
    b.cyl([0, 0.02, 0], 3.9, 4, 0.05, C.earth, 26);
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 4; c++) {
        const x = -3.1 + c * 0.95;
        const z = -0.6 + r * 1.0;
        for (let k = 0; k < 6; k++) b.cone([x + Math.cos(k * 1.05) * 0.2, 0.3, z + Math.sin(k * 1.05) * 0.2], 0.09, 0.6, k % 2 ? C.leaf : C.darkLeaf, 5, [Math.sin(k * 1.05) * 0.5, 0, -Math.cos(k * 1.05) * 0.5]);
        b.ball([x, 0.32, z], 0.18, C.orange, [1, 1.3, 1]);
        for (let k = 0; k < 4; k++) b.cone([x + Math.cos(k * 1.6) * 0.08, 0.6, z + Math.sin(k * 1.6) * 0.08], 0.05, 0.28, C.leaf, 4, [Math.sin(k * 1.6) * 0.5, 0, -Math.cos(k * 1.6) * 0.5]);
      }
    }
    pumpjack(b, 2.5, -2.2, 1.1);
    stiltHouse(b, 2.7, 1.9, C.cream, C.terracotta, 0.8);
    b.tree([-3.4, 0, -2.4], 1.2).tree([-0.3, 0, -2.8], 1);
  },

  // Pagar Alam: Gunung Dempo rising above terraced tea plantations in the Bukit Barisan.
  'kota-pagar-alam'(b) {
    b.cone([0, 2.0, -1.4], 3.0, 4, C.darkLeaf, 18);
    b.cone([0, 3.65, -1.4], 1.0, 1.1, C.stone, 14);
    b.rock([-2.9, 0.9, -1.6], 1.5, C.leaf, [1.3, 0.9, 1]);
    b.rock([2.9, 0.8, -1.9], 1.4, C.leaf, [1.3, 0.9, 1]);
    for (let i = 0; i < 5; i++) {
      b.cyl([0, 0.1 + i * 0.12, 1.2], 3.3 - i * 0.45, 3.7 - i * 0.45, 0.14, i % 2 ? C.grass : C.leaf, 28);
      for (let k = 0; k < 8; k++) {
        const a = -2.4 + k * 0.6;
        b.ball([Math.sin(a) * (3.1 - i * 0.45) * 0.6, 0.2 + i * 0.12, 1.2 + Math.cos(a * 0.8) * (3.0 - i * 0.45) * 0.45], 0.07, C.darkLeaf, [1.6, 0.8, 1.4]);
      }
    }
    b.box([-2.3, 0.4, 3], [1.2, 0.6, 0.9], C.cream).roof([-2.3, 0.7, 3], 0.75, 1.3, 0.45, C.terracotta, { turn: Math.PI / 2 });
    b.pine([3.3, 0, 2.6], 1.4).pine([3.6, 0, 1.6], 1.1);
  },

  // Lubuklinggau: Temam waterfall with its terraced rock face, a durian tree, and Bukit Sulap behind.
  'kota-lubuklinggau'(b) {
    b.rock([0, 1.3, -3.2], 2.6, C.darkLeaf, [1.9, 0.75, 1]);
    for (let i = 0; i < 4; i++) {
      b.box([0, 0.3 + i * 0.55, -2.2 - i * 0.3], [2.4 - i * 0.25, 0.5, 0.7], i % 2 ? C.darkStone : C.stone);
      b.box([0, 0.5 + i * 0.55, -1.86 - i * 0.3], [0.7, 0.07, 0.3], C.foam);
    }
    b.pool([0, 0.02, -0.5], 2, 1.2);
    b.stairs(2.6, -1.3, 1.7, 0.6, C.stone, 6);
    b.cyl([-2.6, 1.0, 1.4], 0.1, 0.17, 2, C.darkWood, 7);
    b.rock([-2.6, 2.25, 1.4], 0.95, C.leaf, [1.25, 0.8, 1.25]);
    for (const [x, y, z] of [[-2.2, 1.85, 1.9], [-3.1, 1.9, 1.1], [-2.7, 1.65, 1.8]]) b.rock([x, y, z], 0.17, C.yellow);
    b.tree([3.3, 0, 1.6], 1.2).palm([3.6, 0, 2.6], 2).tree([-3.5, 0, -1.2], 1.1);
  },
};

export const SUMSEL_IDS = Object.keys(sumsel);
export type { V3 };
