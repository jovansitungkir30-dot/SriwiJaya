import type { ReactNode } from 'react';

/**
 * The atlas guide: a young woman in Palembang wedding dress (songket and gold headdress), drawn as nine sticker
 * poses. The art was generated with Gemini and supplied by the project owner; it is an illustration, not a
 * portrait of a real person. The images are decorative and hidden from screen readers.
 */
export type Pose = 'pempek' | 'tanya' | 'yeay' | 'songket' | 'tunjuk' | 'rumah' | 'salam' | 'ampera' | 'senang';

export const POSES: Pose[] = ['pempek', 'tanya', 'yeay', 'songket', 'tunjuk', 'rumah', 'salam', 'ampera', 'senang'];

export default function Mascot({ pose, className = '' }: { pose: Pose; className?: string }) {
  return <img src={`./illustrations/karakter/${pose}.webp`} alt="" aria-hidden="true" decoding="async" draggable={false} className={`pointer-events-none block h-auto select-none object-contain ${className}`} />;
}

/** A figure card. Add `absolute` and offsets in `className` to float it around the emblem, or leave it in the flow. */
export function StageChip({ value, label, className = '' }: { value: string; label: string; className?: string }) {
  return (
    <div className={`rounded-xl border border-ivory/15 bg-forest-950/85 px-3.5 py-2 text-ivory shadow-lg backdrop-blur ${className}`}>
      <span className="block font-display text-2xl leading-none">{value}</span>
      <span className="block text-xs opacity-75">{label}</span>
    </div>
  );
}

/** The emblem in its own space, with thin rings behind it and optional floating chips. Never overlaps page content. */
export function MascotStage({ pose, className = '', children }: { pose: Pose; className?: string; children?: ReactNode }) {
  return (
    <div className={`relative mx-auto aspect-square w-full ${className}`}>
      <div className="absolute inset-0 rounded-full border border-dashed border-gold-500/30" aria-hidden="true" />
      <div className="absolute inset-[12%] rounded-full border border-gold-500/20 bg-gold-500/[0.04]" aria-hidden="true" />
      <Mascot pose={pose} className="absolute inset-x-0 top-1/2 mx-auto max-h-[88%] w-[78%] -translate-y-1/2" />
      {children}
    </div>
  );
}
