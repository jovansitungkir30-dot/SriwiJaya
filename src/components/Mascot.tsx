import type { ReactNode } from 'react';

/** The mascot: a girl in Batak dress. Illustrations only, so they are decorative and hidden from screen readers. */
const POSES = {
  horas: { file: 'horas', width: 573, height: 720 },
  yeay: { file: 'yeay', width: 648, height: 720 },
  'terima-kasih': { file: 'terima-kasih', width: 406, height: 720 },
  menari: { file: 'menari', width: 320, height: 720 },
  rumah: { file: 'rumah', width: 900, height: 720 },
  ulos: { file: 'ulos', width: 625, height: 720 },
  baca: { file: 'baca', width: 899, height: 720 },
  hasapi: { file: 'hasapi', width: 718, height: 720 },
  tunjuk: { file: 'tunjuk', width: 665, height: 720 },
} as const;

export type Pose = keyof typeof POSES;

export default function Mascot({ pose, className = '' }: { pose: Pose; className?: string }) {
  const p = POSES[pose];
  return <img src={`./mascot/${p.file}.webp`} alt="" aria-hidden="true" width={p.width} height={p.height} loading="lazy" decoding="async" draggable={false} className={`pointer-events-none select-none ${className}`} />;
}

/** A figure card. Add `absolute` and offsets in `className` to float it around the mascot, or leave it in the flow. */
export function StageChip({ value, label, className = '' }: { value: string; label: string; className?: string }) {
  return (
    <div className={`rounded-xl border border-ivory/15 bg-forest-950/85 px-3.5 py-2 text-ivory shadow-lg backdrop-blur ${className}`}>
      <span className="block font-display text-2xl leading-none">{value}</span>
      <span className="block text-xs opacity-75">{label}</span>
    </div>
  );
}

/** The mascot in its own space: two thin rings behind it, optional floating chips around it. Never overlaps page content. */
export function MascotStage({ pose, className = '', children }: { pose: Pose; className?: string; children?: ReactNode }) {
  return (
    <div className={`relative mx-auto aspect-square w-full ${className}`}>
      <div className="absolute inset-0 rounded-full border border-dashed border-gold-500/30" aria-hidden="true" />
      <div className="absolute inset-[12%] rounded-full border border-gold-500/20 bg-gold-500/[0.04]" aria-hidden="true" />
      <Mascot pose={pose} className="absolute inset-x-0 bottom-[6%] mx-auto h-[88%] w-auto max-w-[94%] object-contain object-bottom" />
      {children}
    </div>
  );
}
