/** The mascot: a girl in Batak dress. Illustrations only, so they are decorative and hidden from screen readers. */
const POSES = {
  horas: { file: 'horas', width: 573, height: 720 },
  yeay: { file: 'yeay', width: 648, height: 720 },
  'terima-kasih': { file: 'terima-kasih', width: 406, height: 720 },
  menari: { file: 'menari', width: 320, height: 720 },
} as const;

export type Pose = keyof typeof POSES;

export default function Mascot({ pose, className = '' }: { pose: Pose; className?: string }) {
  const p = POSES[pose];
  return <img src={`./mascot/${p.file}.webp`} alt="" aria-hidden="true" width={p.width} height={p.height} loading="lazy" decoding="async" draggable={false} className={`pointer-events-none select-none ${className}`} />;
}
