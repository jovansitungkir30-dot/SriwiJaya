import { useMemo, type ReactNode } from 'react';
import { BufferGeometry, DoubleSide, Float32BufferAttribute, Quaternion, Vector3 } from 'three';
import type { ModelId } from '../data/artifacts';
import { ornamentTexture, songketTexture, thatchTexture } from './textures';

type V3 = [number, number, number];

const WOOD = '#6b4326';
const DARK_WOOD = '#3f2718';
const STONE = '#8d877b';

export function Box({ p, s, color = WOOD, r }: { p: V3; s: V3; color?: string; r?: V3 }) {
  return (
    <mesh position={p} rotation={r} castShadow receiveShadow>
      <boxGeometry args={s} />
      <meshStandardMaterial color={color} roughness={0.9} />
    </mesh>
  );
}

/** A timber between two points. */
export function Beam({ a, b, radius = 0.06, color = DARK_WOOD }: { a: V3; b: V3; radius?: number; color?: string }) {
  const { mid, quat, len } = useMemo(() => {
    const from = new Vector3(...a);
    const to = new Vector3(...b);
    const dir = to.clone().sub(from);
    return {
      mid: from.clone().add(to).multiplyScalar(0.5),
      len: dir.length(),
      quat: new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), dir.normalize()),
    };
  }, [a, b]);
  return (
    <mesh position={mid} quaternion={quat} castShadow>
      <cylinderGeometry args={[radius, radius, len, 7]} />
      <meshStandardMaterial color={color} roughness={0.95} />
    </mesh>
  );
}

interface RoofShape {
  eaveY: number;
  ridgeY: number;
  halfWidth: number;
  eaveHalf: number;
  ridgeHalf: number;
  /** Extra rise of the ridge ends, which produces a saddle curve. */
  sweep: number;
}

function useRoofGeometry({ eaveY, ridgeY, halfWidth, eaveHalf, ridgeHalf, sweep }: RoofShape) {
  return useMemo(() => {
    const SEG = 24;
    const ridge = (t: number): V3 => [0, ridgeY + sweep * t * t, t * ridgeHalf];
    const eave = (t: number, side: number): V3 => [side * halfWidth, eaveY + sweep * 0.28 * t * t, t * eaveHalf];

    const slopes: number[] = [];
    const slopeUv: number[] = [];
    for (const side of [-1, 1]) {
      for (let i = 0; i < SEG; i++) {
        const u0 = i / SEG;
        const u1 = (i + 1) / SEG;
        const t0 = u0 * 2 - 1;
        const t1 = u1 * 2 - 1;
        slopes.push(...eave(t0, side), ...eave(t1, side), ...ridge(t1), ...eave(t0, side), ...ridge(t1), ...ridge(t0));
        slopeUv.push(u0, 0, u1, 0, u1, 1, u0, 0, u1, 1, u0, 1);
      }
    }
    const gables: number[] = [];
    const gableUv: number[] = [];
    for (const end of [-1, 1]) {
      // Set the gable slightly inside the roof edge so the roof reads as overhanging.
      const inset = (v: V3): V3 => [v[0] * 0.94, v[1] - 0.04, v[2] * 0.97];
      gables.push(...inset(eave(end, -1)), ...inset(eave(end, 1)), ...inset(ridge(end)));
      gableUv.push(0, 0, 1.5, 0, 0.75, 1.5);
    }
    const make = (pos: number[], uv: number[]) => {
      const g = new BufferGeometry();
      g.setAttribute('position', new Float32BufferAttribute(pos, 3));
      g.setAttribute('uv', new Float32BufferAttribute(uv, 2));
      g.computeVertexNormals();
      return g;
    };
    const ridgeLine = Array.from({ length: SEG + 1 }, (_, i) => ridge((i / SEG) * 2 - 1));
    return { slopes: make(slopes, slopeUv), gables: make(gables, gableUv), ridgeLine };
  }, [eaveY, ridgeY, halfWidth, eaveHalf, ridgeHalf, sweep]);
}

export function Roof({ gable = 'ornament', ...shape }: RoofShape & { gable?: 'ornament' | 'thatch' }) {
  const g = useRoofGeometry(shape);
  return (
    <group>
      <mesh geometry={g.slopes} castShadow receiveShadow>
        <meshStandardMaterial map={thatchTexture()} side={DoubleSide} roughness={1} />
      </mesh>
      <mesh geometry={g.gables}>
        <meshStandardMaterial map={gable === 'ornament' ? ornamentTexture() : thatchTexture()} side={DoubleSide} roughness={0.9} />
      </mesh>
      {g.ridgeLine.slice(1).map((pt, i) => (
        <Beam key={i} a={g.ridgeLine[i]} b={pt} radius={0.07} color="#1d150f" />
      ))}
    </group>
  );
}

export function Posts({ xs, zs, height, radius = 0.12 }: { xs: number[]; zs: number[]; height: number; radius?: number }) {
  return (
    <>
      {xs.flatMap((x) =>
        zs.map((z) => (
          <group key={`${x},${z}`}>
            <mesh position={[x, 0.08, z]} receiveShadow>
              <cylinderGeometry args={[radius * 1.7, radius * 2, 0.16, 8]} />
              <meshStandardMaterial color={STONE} roughness={1} />
            </mesh>
            <Beam a={[x, 0.14, z]} b={[x, height, z]} radius={radius} />
          </group>
        )),
      )}
    </>
  );
}

export function Stairs({ z, top, width = 0.8 }: { z: number; top: number; width?: number }) {
  return (
    <>
      {Array.from({ length: 6 }, (_, i) => (
        <Box key={i} p={[0, (top * (i + 0.5)) / 6, z + (5 - i) * 0.17]} s={[width, 0.08, 0.2]} />
      ))}
    </>
  );
}

/** One piece of a house. `needs` lists the pieces that must stand before it has something to rest on. */
export interface BuildPart {
  id: string;
  name: string;
  role: string;
  needs: string[];
  Node: () => ReactNode;
}

export type BuildId = 'rumah-limas' | 'rumah-panggung-sederhana';

const LIMAS_WOOD = '#8a5a30';
const LIMAS_DARK = '#4a2e1a';
const SLATE = '#8a3a22';

/** Pyramid roof on a rectangle. */
function Pyramid({ y, hx, hz, h, color = SLATE }: { y: number; hx: number; hz: number; h: number; color?: string }) {
  return (
    <mesh position={[0, y + h / 2, 0]} rotation={[0, Math.PI / 4, 0]} scale={[hx * Math.SQRT2, h, hz * Math.SQRT2]} castShadow>
      <coneGeometry args={[1, 1, 4]} />
      <meshStandardMaterial color={color} roughness={0.9} />
    </mesh>
  );
}

export const BUILD_PARTS: Record<BuildId, BuildPart[]> = {
  'rumah-limas': [
    {
      id: 'tiang', name: 'Tiang', role: 'Tiang kayu mengangkat rumah dari tanah, sesuai bentuk rumah panggung.', needs: [],
      Node: () => <Posts xs={[-1.5, -0.5, 0.5, 1.5]} zs={[-2, -1, 0, 1, 2]} height={1.15} />,
    },
    {
      id: 'lantai', name: 'Lantai bertingkat', role: 'Lantai yang dibuat bertingkat; tingkatnya dipakai untuk kepentingan yang berbeda dalam rumah.', needs: ['tiang'],
      Node: () => (
        <>
          <Box p={[0, 1.2, 0]} s={[3.6, 0.14, 4.6]} color={LIMAS_WOOD} />
          <Box p={[0, 1.42, 0]} s={[2.9, 0.14, 3.8]} color={LIMAS_WOOD} />
        </>
      ),
    },
    {
      id: 'dinding', name: 'Dinding dan pintu', role: 'Badan rumah dari papan kayu.', needs: ['lantai'],
      Node: () => (
        <>
          <Box p={[0, 1.95, 0]} s={[2.6, 0.95, 3.5]} color={LIMAS_WOOD} />
          <Box p={[0, 1.8, 1.76]} s={[0.6, 0.65, 0.05]} color="#120c08" />
          {[-0.85, 0.85].map((x) => <Box key={x} p={[x, 2.05, 1.76]} s={[0.4, 0.4, 0.05]} color="#1a110b" />)}
        </>
      ),
    },
    { id: 'atap', name: 'Atap limas', role: 'Atap berbentuk limas, dari situlah rumah ini mendapat namanya.', needs: ['dinding'], Node: () => <Pyramid y={2.4} hx={1.9} hz={2.5} h={1.35} /> },
    { id: 'tangga', name: 'Tangga', role: 'Jalan naik ke lantai yang ditinggikan.', needs: ['lantai'], Node: () => <Stairs z={2.45} top={1.2} width={1} /> },
  ],
  'rumah-panggung-sederhana': [
    { id: 'tiang', name: 'Tiang', role: 'Tiang panggung di tepi sungai atau rawa menjaga lantai tetap di atas air.', needs: [], Node: () => <Posts xs={[-1.2, 0, 1.2]} zs={[-1.4, 0, 1.4]} height={1.3} /> },
    { id: 'lantai', name: 'Lantai', role: 'Alas rumah di atas tiang.', needs: ['tiang'], Node: () => <Box p={[0, 1.3, 0]} s={[3, 0.14, 3.4]} color={LIMAS_WOOD} /> },
    { id: 'dinding', name: 'Dinding', role: 'Badan rumah.', needs: ['lantai'], Node: () => <Box p={[0, 1.85, 0]} s={[2.6, 0.95, 3]} color={LIMAS_WOOD} /> },
    { id: 'atap', name: 'Atap', role: 'Atap pelana sederhana.', needs: ['dinding'], Node: () => <Roof eaveY={2.3} ridgeY={3.1} halfWidth={1.6} eaveHalf={1.8} ridgeHalf={1.8} sweep={0} gable="thatch" /> },
  ],
};

const House = ({ id }: { id: BuildId }) => (
  <group>
    {BUILD_PARTS[id].map((p) => (
      <p.Node key={p.id} />
    ))}
  </group>
);

export const RumahLimas = () => <House id="rumah-limas" />;

/** A stylised stone figure in the manner of Besemah megalithic statues. It copies no particular statue. */
export function ArcaMegalit() {
  const stone = '#7b7f70';
  const dark = '#5f6355';
  return (
    <group>
      <mesh position={[0, 0.12, 0]} receiveShadow>
        <cylinderGeometry args={[1.5, 1.7, 0.24, 14]} />
        <meshStandardMaterial color="#5c5a50" roughness={1} />
      </mesh>
      <mesh position={[0, 1.15, 0]} scale={[0.85, 1.05, 0.62]} castShadow>
        <sphereGeometry args={[1, 18, 14]} />
        <meshStandardMaterial color={stone} roughness={1} />
      </mesh>
      <mesh position={[0, 2.45, 0.05]} scale={[0.5, 0.55, 0.48]} castShadow>
        <sphereGeometry args={[1, 16, 12]} />
        <meshStandardMaterial color={stone} roughness={1} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.95, 1.2, 0.25]} rotation={[0.2, 0, -s * 0.25]} scale={[0.24, 0.8, 0.26]} castShadow>
          <sphereGeometry args={[1, 12, 10]} />
          <meshStandardMaterial color={dark} roughness={1} />
        </mesh>
      ))}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.2, 2.5, 0.48]} scale={[0.1, 0.07, 0.05]}>
          <sphereGeometry args={[1, 8, 6]} />
          <meshStandardMaterial color="#2f3129" roughness={1} />
        </mesh>
      ))}
    </group>
  );
}

/** A stylised inscribed stone slab. The lines are decoration, not Old Malay text. */
export function Prasasti() {
  return (
    <group>
      <Box p={[0, 0.15, 0]} s={[2.4, 0.3, 1.6]} color="#5c5a50" />
      <mesh position={[0, 1.65, 0]} castShadow>
        <boxGeometry args={[1.5, 2.7, 0.55]} />
        <meshStandardMaterial color="#9a9588" roughness={1} />
      </mesh>
      <mesh position={[0, 3.0, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 1, 0.55]} castShadow>
        <cylinderGeometry args={[0.75, 0.75, 0.55, 20]} />
        <meshStandardMaterial color="#9a9588" roughness={1} />
      </mesh>
      {Array.from({ length: 8 }, (_, i) => (
        <Box key={i} p={[0, 0.7 + i * 0.28, 0.285]} s={[1.1 - (i % 3) * 0.14, 0.04, 0.02]} color="#4a463d" />
      ))}
    </group>
  );
}

const fold = (x: number, y: number) => Math.sin(x * 2.6) * 0.14 + Math.sin(y * 1.4) * 0.05;

function clothGeometry() {
  const nx = 60;
  const ny = 40;
  const pos: number[] = [];
  const uv: number[] = [];
  const index: number[] = [];
  for (let j = 0; j <= ny; j++) {
    for (let i = 0; i <= nx; i++) {
      const x = (i / nx) * 3.6 - 1.8;
      const y = (j / ny) * 3 - 1.5;
      pos.push(x, y, fold(x, y));
      uv.push(i / nx, j / ny);
    }
  }
  for (let j = 0; j < ny; j++) {
    for (let i = 0; i < nx; i++) {
      const a = j * (nx + 1) + i;
      index.push(a, a + 1, a + nx + 2, a, a + nx + 2, a + nx + 1);
    }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

/** An original cloth study in red and gold. It is not a copy of any songket motif. */
export function SongketCloth() {
  const geometry = useMemo(() => clothGeometry(), []);
  return (
    <group>
      <mesh geometry={geometry} castShadow>
        <meshStandardMaterial map={songketTexture()} side={DoubleSide} roughness={0.8} />
      </mesh>
      <Beam a={[-2.1, 1.88, 0]} b={[2.1, 1.88, 0]} radius={0.06} />
    </group>
  );
}

export const MODELS: Record<ModelId, () => ReactNode> = {
  'rumah-limas': RumahLimas,
  'arca-megalit': ArcaMegalit,
  prasasti: Prasasti,
  songket: SongketCloth,
};
