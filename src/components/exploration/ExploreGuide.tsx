/** Butet on the map: short, step-by-step hints on how to explore, ending with an area the visitor has not opened yet. */
import { useMemo, useState } from 'react';
import { ADMIN, fullName, visitedDistricts } from '../../data/atlas';
import { useProgress } from '../../lib/progress';
import Mascot from '../Mascot';

const KEY = 'butet-guide';
const read = () => {
  try {
    return sessionStorage.getItem(KEY) !== 'closed';
  } catch {
    return true;
  }
};
const write = (open: boolean) => {
  try {
    sessionStorage.setItem(KEY, open ? 'open' : 'closed');
  } catch {
    /* Private windows can refuse storage; the guide still works for this visit. */
  }
};

const TIPS = [
  'Klik salah satu rumah kecil di peta untuk membuka wilayahnya.',
  'Geser peta untuk berpindah. Gulir atau pakai tombol ＋ dan － untuk memperbesar.',
  'Cari cepat: ketik nama wilayah atau landmark di kotak pencarian kiri atas.',
  'Pilih “Jalur” untuk menyorot wilayah bertema, misalnya rumah adat atau kuliner.',
];

export default function ExploreGuide({ onOpen }: { onOpen: (id: string) => void }) {
  const { state } = useProgress();
  const [open, setOpen] = useState(read);
  const [step, setStep] = useState(0);
  const visited = visitedDistricts(state);
  const suggestion = useMemo(() => {
    const seen = new Set(visited.map((d) => d.id));
    const left = ADMIN.filter((d) => !seen.has(d.id));
    return left.length ? left[Math.floor(Date.now() / 86_400_000) % left.length] : null;
  }, [visited.length]);

  const last = step === TIPS.length;
  const toggle = (next: boolean) => {
    setOpen(next);
    write(next);
  };

  if (!open) {
    return (
      <button type="button" onClick={() => toggle(true)} aria-label="Buka pemandu Butet" className="map-btn absolute bottom-40 left-3 z-20 grid size-14 place-items-center overflow-hidden !p-0 max-md:hidden">
        <Mascot pose="tunjuk" className="h-12 w-auto" />
      </button>
    );
  }

  return (
    <aside aria-label="Pemandu Butet" className="absolute bottom-40 left-3 z-20 flex w-[19rem] flex-col items-start gap-1 max-md:hidden">
      <div className="hud relative rounded-xl p-3 text-sm leading-snug" aria-live="polite">
        <button type="button" className="absolute top-1 right-1 grid size-7 cursor-pointer place-items-center rounded-full text-base hover:bg-black/10" aria-label="Tutup pemandu" onClick={() => toggle(false)}>✕</button>
        <p className="m-0 pr-6 text-xs font-semibold opacity-70">Butet · langkah {Math.min(step + 1, TIPS.length + 1)} dari {TIPS.length + 1}</p>
        {last ? (
          suggestion ? (
            <p className="mt-1 mb-0">
              {visited.length ? `Kamu sudah menjelajahi ${visited.length} dari ${ADMIN.length} wilayah.` : 'Belum ada wilayah yang kamu jelajahi.'} Coba mulai dari <strong>{fullName(suggestion)}</strong>.
            </p>
          ) : (
            <p className="mt-1 mb-0">Hebat, semua {ADMIN.length} wilayah sudah kamu jelajahi. Buka lagi yang kamu suka.</p>
          )
        ) : (
          <p className="mt-1 mb-0">{TIPS[step]}</p>
        )}
        <div className="mt-2 flex flex-wrap gap-2">
          {last && suggestion && <button type="button" className="btn btn-terra !min-h-9 !px-3 !py-1 text-sm" onClick={() => onOpen(suggestion.id)}>Buka {suggestion.name}</button>}
          <button type="button" className="cursor-pointer text-sm font-semibold underline" onClick={() => setStep(last ? 0 : step + 1)}>{last ? 'Ulangi petunjuk' : 'Berikutnya'}</button>
        </div>
        <span aria-hidden="true" className="absolute -bottom-1.5 left-12 size-3 rotate-45 border-r border-b border-black/15 bg-[rgb(246_240_225)]" />
      </div>
      {/* The mascot sits below the bubble and points right, at the map. */}
      <Mascot pose="tunjuk" className="ml-2 h-36 w-auto drop-shadow-[0_6px_10px_rgb(0_0_0/0.45)]" />
    </aside>
  );
}
