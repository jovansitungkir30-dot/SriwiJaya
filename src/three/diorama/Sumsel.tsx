/**
 * Four hand-built dioramas. Every shape is a simplified, illustrative interpretation (see each diorama's caveat);
 * none is a survey or a replica. Scene units: the plinth has radius 11.
 */
import { useMemo } from 'react';
import { ContactShadows } from '@react-three/drei';
import { DoubleSide } from 'three';
import { Builder, C, type V3 } from '../mini/builder';
import { Bushes, Grass, Mountain, Palm, Pines, Plinth, Rocks, Water, type Keep } from './kit';

function Model({ build }: { build: (b: Builder) => void }) {
  const geometry = useMemo(() => {
    const b = new Builder();
    build(b);
    return b.build();
  }, [build]);
  return (
    <mesh geometry={geometry} castShadow receiveShadow>
      <meshStandardMaterial vertexColors flatShading side={DoubleSide} roughness={0.82} />
    </mesh>
  );
}

const Shadow = () => <ContactShadows position={[0, 0.015, 0]} scale={17} resolution={512} blur={2.2} opacity={0.55} far={3} frames={1} />;

/** A flat band of river water. */
function Band({ z, width, depth = 0.06 }: { z: number; width: number; depth?: number }) {
  return (
    <mesh position={[0, depth, z]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[19, width]} />
      <meshStandardMaterial color="#3794ad" roughness={0.25} metalness={0.1} />
    </mesh>
  );
}

function longBoat(b: Builder, x: number, z: number, canopy = true) {
  b.box([x, 0.2, z], [2.2, 0.28, 0.7], C.wood);
  b.box([x + 1.15, 0.32, z], [0.35, 0.3, 0.5], C.darkWood);
  b.box([x - 1.15, 0.32, z], [0.35, 0.3, 0.5], C.darkWood);
  if (canopy) b.box([x - 0.1, 0.78, z], [1.2, 0.08, 0.8], C.red);
  if (canopy) b.posts([x - 0.6, x + 0.4], [z - 0.3, z + 0.3], 0.5, 0.04, C.darkWood, 0.3);
}

/* ---------------- Palembang: Sungai Musi, Ampera, prasasti, Rumah Limas, songket ---------------- */

function buildPalembang(b: Builder) {
  const RZ = 2.6; // river centre line (z)
  // Ampera: deck along z across the river, two towers, simplified cables.
  b.box([0, 1.5, 2.5], [1.7, 0.25, 15.5], C.metal);
  for (const tz of [1.1, 4.1]) {
    for (const sx of [-0.95, 0.95]) b.box([sx, 2.9, tz], [0.28, 5.6, 0.28], C.red);
    b.box([0, 5.3, tz], [2.2, 0.26, 0.3], C.red);
    b.box([0, 3.9, tz], [2.0, 0.2, 0.26], C.red);
    b.box([0, 5.8, tz], [2.4, 0.18, 0.34], C.maroon);
  }
  for (const sx of [-0.95, 0.95]) {
    b.beam([sx, 5.7, 1.1], [sx, 1.6, -5], 0.05, C.chrome);
    b.beam([sx, 5.7, 4.1], [sx, 1.6, 9.8], 0.05, C.chrome);
    b.beam([sx, 5.7, 1.1], [sx, 4.6, 2.6], 0.05, C.chrome);
    b.beam([sx, 4.6, 2.6], [sx, 5.7, 4.1], 0.05, C.chrome);
    for (let i = 1; i <= 4; i++) {
      b.beam([sx, 1.6, 1.1 - i * 1.35], [sx, 5.7 - (i * 4.1) / 4.6 * 1.05, 1.1 - i * 1.35 + 0.0], 0.02, C.chrome);
    }
  }
  b.posts([-0.5, 0.5], [-1.2, 8], 1.5, 0.12, C.stone);
  // Boats on the Musi.
  longBoat(b, -5.5, RZ - 0.4);
  longBoat(b, 5.2, RZ + 0.5);
  longBoat(b, -7.5, RZ + 0.8, false);
  // Rumah Limas on the northern bank (Ilir).
  const lx = -5.2, lz = -5.6;
  b.posts([lx - 1.5, lx - 0.5, lx + 0.5, lx + 1.5], [lz - 1.2, lz + 1.2], 0.9, 0.09, C.darkWood);
  b.box([lx, 0.95, lz], [3.6, 0.14, 3.0], C.plank);
  b.box([lx, 1.35, lz], [2.6, 0.12, 2.2], C.plank);
  b.box([lx, 1.95, lz - 0.1], [2.2, 1.0, 1.8], C.wood);
  b.hip([lx, 2.45, lz - 0.1], 3.0, 2.6, 1.3, C.terracotta);
  b.stairs(lx + 0.2, lz + 1.9, 0.95, 0.9);
  // Songket display: a hung cloth beside the house.
  b.posts([lx + 3.2, lx + 4.7], [lz + 0.4], 1.8, 0.05, C.darkWood);
  b.box([lx + 3.95, 1.55, lz + 0.4], [1.4, 0.05, 0.06], C.darkWood);
  b.box([lx + 3.95, 0.95, lz + 0.4], [1.2, 1.15, 0.03], C.maroon);
  for (const dy of [0.45, 0.95, 1.4]) b.box([lx + 3.95, dy, lz + 0.43], [1.2, 0.06, 0.02], C.gold);
  b.box([lx + 3.95, 1.0, lz + 0.43], [0.35, 0.35, 0.02], C.gold, [0, 0, Math.PI / 4]);
  // Prasasti on a low plinth, east of the bridge.
  const px = 5.3, pz = -5.0;
  b.box([px, 0.12, pz], [1.6, 0.24, 1.2], C.darkStone);
  b.box([px, 1.1, pz], [0.95, 1.7, 0.28], C.stone);
  b.cyl([px, 1.95, pz], 0.4, 0.47, 0.28, C.stone, 14, [Math.PI / 2, 0, 0]);
  for (let i = 0; i < 6; i++) b.box([px, 0.55 + i * 0.22, pz + 0.15], [0.7, 0.04, 0.02], C.darkStone);
  // Southern bank: panggung houses.
  for (const [hx, hz] of [[-6, 7.2], [-3.4, 8.3], [4.2, 8.2], [6.6, 6.6]] as const) {
    b.posts([hx - 0.5, hx + 0.5], [hz - 0.4, hz + 0.4], 0.6, 0.05, C.darkWood);
    b.box([hx, 0.65, hz], [1.3, 0.1, 1.0], C.plank);
    b.box([hx, 1.0, hz], [1.1, 0.6, 0.8], C.wood);
    b.hip([hx, 1.55, hz], 1.5, 1.2, 0.5, C.darkBrick);
  }
}

export function Palembang() {
  const keep: Keep = useMemo(() => (x, z) => Math.hypot(x, z) < 3.2 || (z > -0.5 && z < 5.8) || (Math.abs(x + 5) < 3.5 && Math.abs(z + 5.5) < 3) || z > 5.5 && Math.hypot(x, z) < 9, []);
  return (
    <group>
      <Plinth />
      <Band z={2.6} width={5.2} />
      <Model build={buildPalembang} />
      <Shadow />
      {[[-8.2, -2.2], [8.4, -1.4], [-2.2, -8.1], [2.4, -8.6], [8.6, 5.6]].map(([x, z], i) => <Palm key={i} position={[x, 0, z]} height={3 + (i % 3) * 0.5} turn={i * 1.7} />)}
      <Bushes seed={21} keep={keep} count={30} inner={4.5} />
      <Grass seed={22} keep={keep} count={320} />
    </group>
  );
}

/* ---------------- Pagar Alam: Gunung Dempo, kebun teh, megalit ---------------- */

/** A seated-crouching figure interpreted in rough stone: body leaning forward, head lifted, bent legs. */
function stoneFigure(b: Builder, x: number, z: number, scale = 1, turn = 0) {
  const c = Math.cos(turn), s = Math.sin(turn);
  const at = (dx: number, dy: number, dz: number): V3 => [x + dx * c + dz * s, dy * scale, z - dx * s + dz * c];
  const rot: V3 = [0.22, turn, 0];
  b.rock(at(0, 0.15, 0.05), 0.5 * scale, C.darkStone, [1.5, 0.35, 1.3]);
  for (const side of [-1, 1]) b.cyl(at(side * 0.28, 0.55, 0.28), 0.17 * scale, 0.2 * scale, 0.75 * scale, C.stone, 8, rot);
  b.cyl(at(0, 1.1, 0), 0.34 * scale, 0.42 * scale, 1.0 * scale, C.stone, 9, rot);
  b.ball(at(0, 1.8, 0.16), 0.28 * scale, C.stone, [1, 1.05, 1]);
  for (const side of [-1, 1]) b.cyl(at(side * 0.5, 1.15, 0.2), 0.08 * scale, 0.1 * scale, 0.7 * scale, C.stone, 7, [0.5, turn, side * 0.25]);
}

function buildPagarAlam(b: Builder) {
  // Tea terraces: low, curved-looking rows climbing the foot of the mountain.
  for (let i = 0; i < 9; i++) {
    const z = 1.8 - i * 0.75;
    const w = 9 - i * 0.55;
    b.box([0.4, 0.12 + i * 0.16, z], [w, 0.22, 0.46], i % 2 ? C.leaf : C.darkLeaf);
  }
  b.box([0.4, 0.04, 2.3], [9.4, 0.08, 0.3], C.earth);
  // Tea factory (plain sheds).
  b.box([-5.6, 0.6, 3.6], [2.6, 1.2, 1.5], C.cream);
  b.roof([-5.6, 1.2, 3.6], 0.9, 2.8, 0.5, C.metal);
  b.cyl([-4.2, 1.2, 3.2], 0.12, 0.16, 2.4, C.stone, 8);
  // Road.
  b.box([-1.2, 0.03, 4.6], [7.5, 0.05, 0.7], C.earth);
  // Megalith group in a meadow on the right.
  stoneFigure(b, 5.2, 2.6, 1.0, -0.5);
  stoneFigure(b, 7.0, 0.8, 0.85, -0.9);
  b.rock([6.2, 0.35, 4.3], 0.5, C.darkStone, [1.5, 0.8, 1]);
}

export function PagarAlam() {
  const keep: Keep = useMemo(() => (x, z) => (z > -4.2 && z < 5.2 && Math.abs(x) < 5) || Math.hypot(x - 6, z - 2) < 3.2 || Math.hypot(x + 5.5, z - 3.6) < 2.4 || z < -3, []);
  return (
    <group>
      <Plinth />
      {/* Gunung Dempo: a big, simplified cone behind the tea slope. */}
      <Mountain position={[0, 0, -6.4]} radius={5.6} height={7.2} seed={5} />
      <Mountain position={[-7.4, 0, -4]} radius={3.0} height={3.2} seed={7} />
      <Mountain position={[7.8, 0, -4.6]} radius={3.2} height={3.6} seed={9} />
      <Model build={buildPagarAlam} />
      <Shadow />
      <Pines seed={4} keep={keep} count={22} inner={6} />
      <Bushes seed={6} keep={keep} count={24} inner={5.5} />
      <Grass seed={8} keep={keep} count={500} />
    </group>
  );
}

/* ---------------- OKU Selatan: Danau Ranau, Gunung Seminung, Pulau Marisa ---------------- */

function buildRanau(b: Builder) {
  // Pulau Marisa: a small island with a hut, in the lake.
  b.rock([1.6, 0.25, -1.2], 1.1, C.earth, [1.3, 0.5, 1]);
  b.cyl([1.6, 0.4, -1.2], 0.9, 1.1, 0.3, C.grass, 12);
  b.posts([1.3, 1.9], [-1.4, -0.9], 0.45, 0.05, C.darkWood, 0.4);
  b.box([1.6, 0.9, -1.15], [1.1, 0.12, 0.8], C.plank);
  b.hip([1.6, 1.15, -1.15], 1.3, 1.0, 0.45, C.thatch);
  b.pool([2.7, 0.55, -1.9], 0.4, 0.3);
  // Fishing boats.
  for (const [x, z, t] of [[-2.6, 0.6, 0.3], [3.8, 1.8, -0.4], [-0.2, 2.4, 0.1]] as const) {
    b.box([x, 0.2, z], [1.5, 0.2, 0.45], C.wood, [0, t, 0]);
    b.box([x + 0.55, 0.32, z], [0.3, 0.25, 0.35], C.darkWood, [0, t, 0]);
  }
  // Jetty at the near shore.
  b.box([-5.2, 0.28, 5.4], [0.5, 0.1, 3.4], C.plank, [0, 0.4, 0]);
}

export function OkuSelatan() {
  const keep: Keep = useMemo(() => (x, z) => Math.hypot(x * 0.82, (z + 0.6) * 1.2) < 6.6 || z < -9, []);
  return (
    <group>
      <Plinth />
      {/* Lake with a ring of shore around it. */}
      <mesh position={[0, 0.07, -0.6]} rotation={[-Math.PI / 2, 0, 0]} scale={[1, 0.82, 1]} receiveShadow>
        <circleGeometry args={[7.4, 64]} />
        <meshStandardMaterial color="#2f8aa6" roughness={0.25} metalness={0.1} />
      </mesh>
      <Water position={[-1, 0.09, 1.5]} radius={1.8} scale={[1.4, 0.7]} />
      {/* Caldera rim and Gunung Seminung on the far (southern) shore. */}
      <Mountain position={[-3.8, 0, -8.2]} radius={4.3} height={6.2} seed={11} />
      <Mountain position={[3.6, 0, -8.8]} radius={3.6} height={4.2} seed={13} />
      <Mountain position={[-9.2, 0, 0.5]} radius={2.8} height={3.0} seed={15} />
      <Mountain position={[9.0, 0, 1.4]} radius={2.8} height={3.1} seed={17} />
      <Model build={buildRanau} />
      <Shadow />
      <Pines seed={12} keep={keep} count={24} inner={7.4} />
      <Bushes seed={14} keep={keep} count={28} inner={7.2} />
      <Grass seed={16} keep={keep} count={260} />
      <Rocks seed={18} keep={keep} count={18} inner={7.4} />
    </group>
  );
}

/* ---------------- Lahat: megalit Besemah ---------------- */

function buildLahat(b: Builder) {
  stoneFigure(b, -3.2, 1.2, 1.35, 0.5);
  stoneFigure(b, 0.6, -0.4, 1.7, -0.1);
  stoneFigure(b, 3.8, 1.6, 1.2, -0.7);
  stoneFigure(b, -1.0, 4.2, 0.95, 0.2);
  stoneFigure(b, 5.4, -2.6, 1.0, -1.1);
  // Plain upright slabs in the grass: only placeholders for other stones of the site.
  b.rock([-5.6, 0.45, -1.8], 0.7, C.darkStone, [0.8, 1.2, 0.7]);
  b.rock([2.8, 0.4, 4.6], 0.55, C.darkStone, [1, 1.1, 0.8]);
  // Footpath.
  b.box([0.3, 0.03, 2.6], [1.1, 0.05, 8], C.earth, [0, 0.2, 0]);
}

export function Lahat() {
  const keep: Keep = useMemo(() => (x, z) => Math.abs(x - 0.3 - (z - 2.6) * 0.2) < 0.9 || Math.hypot(x, z) < 1.5 || Math.hypot(x + 3.2, z - 1.2) < 1.2 || Math.hypot(x - 3.8, z - 1.6) < 1.2 || Math.hypot(x - 5.4, z + 2.6) < 1.2 || Math.hypot(x + 1, z - 4.2) < 1.2, []);
  return (
    <group>
      <Plinth />
      <Mountain position={[-7.2, 0, -5.4]} radius={3.6} height={4.4} seed={31} />
      <Mountain position={[6.4, 0, -7.2]} radius={3.4} height={3.8} seed={33} />
      <Water position={[-1.5, 0.07, 8.2]} radius={2.4} scale={[2.2, 0.5]} />
      <Model build={buildLahat} />
      <Shadow />
      <Pines seed={32} keep={keep} count={14} inner={8} />
      <Bushes seed={34} keep={keep} count={40} inner={6} />
      <Grass seed={36} keep={keep} count={620} />
      <Rocks seed={38} keep={keep} count={26} inner={6} />
    </group>
  );
}
