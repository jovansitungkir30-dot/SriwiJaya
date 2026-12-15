import type { ReactNode } from 'react';

/**
 * Decorative emblems. The old character art was Batak-specific and has been retired; these are simple
 * original line drawings of an Ampera-style bridge and a Rumah Limas. They are decorative and hidden from screen readers.
 */
export type Pose = 'horas' | 'yeay' | 'terima-kasih' | 'menari' | 'rumah' | 'ulos' | 'baca' | 'hasapi' | 'tunjuk';

const LIMAS: Pose[] = ['rumah', 'ulos', 'baca', 'menari'];

function Bridge() {
  return (
    <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 150h260" />
      <path d="M20 168c30-6 60-6 90 0s60 6 90 0 60-6 80 0" opacity="0.5" />
      <path d="M72 150V52l-9-10h18l-9 10M228 150V52l-9-10h18l-9 10" />
      <path d="M72 62h156M72 150l78-70 78 70M72 150c20-44 56-70 78-70" opacity="0.8" />
      <path d="M100 150v-48M128 150v-68M150 150V80M172 150v-68M200 150v-48" opacity="0.55" />
    </g>
  );
}

function Limas() {
  return (
    <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M60 66 150 22l90 44M60 66h180" />
      <path d="M78 66v42h144V66M78 108h144" />
      <path d="M66 118h168v12H66zM84 130v34M126 130v34M174 130v34M216 130v34" />
      <path d="M138 108V84h24v24M150 22v-8" />
      <path d="M96 84h24M180 84h24" opacity="0.6" />
    </g>
  );
}

export default function Mascot({ pose, className = '' }: { pose: Pose; className?: string }) {
  return (
    <svg viewBox="0 0 300 190" aria-hidden="true" focusable="false" className={`pointer-events-none select-none text-gold-400 ${className}`}>
      {LIMAS.includes(pose) ? <Limas /> : <Bridge />}
    </svg>
  );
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
      <Mascot pose={pose} className="absolute inset-x-0 top-1/2 mx-auto w-[78%] -translate-y-1/2" />
      {children}
    </div>
  );
}
